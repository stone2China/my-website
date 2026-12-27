import { DurableObject } from "cloudflare:workers"
import removed from "./removed-messages.json"

const reply = (data, status = 200) => Response.json(data, {
  status, headers: {"Cache-Control": "no-store"}
})

export class Guestbook extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.sql = ctx.storage.sql
    this.sql.exec(`CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT, thread TEXT, name TEXT,
      body TEXT, created INTEGER, token TEXT UNIQUE
    )`)
    this.sql.exec("CREATE INDEX IF NOT EXISTS timeline ON messages(thread, id)")
    this.cooldown = new Map()
    this.salt = crypto.randomUUID()
    for (const id of removed) this.sql.exec("DELETE FROM messages WHERE id = ?", id)
  }

  async fetch(request) {
    const url = new URL(request.url)
    const thread = url.searchParams.get("thread") || "home"
    if (thread !== "home" && !/^(post|note):[^/]{1,250}$/u.test(thread)) return reply({}, 400)
    if (request.method === "GET") {
      const before = Number(url.searchParams.get("before") || Number.MAX_SAFE_INTEGER)
      if (!Number.isSafeInteger(before)) return reply({}, 400)
      const rows = this.sql.exec(
        "SELECT id,name,body,created FROM messages WHERE thread=? AND id<? ORDER BY id DESC LIMIT 21",
        thread, before
      ).toArray()
      return reply({items: rows.slice(0,20), more: rows.length > 20})
    }
    const data = await request.json().catch(() => null)
    if (typeof data?.token !== "string" || !/^[a-f0-9-]{36}$/.test(data.token)) return reply({}, 400)
    if (request.method === "DELETE") {
      this.sql.exec("DELETE FROM messages WHERE token=? AND thread=?", data.token, thread)
      return reply({ok:true})
    }
    const name = typeof data.name === "string" ? data.name.trim() : ""
    const body = typeof data.body === "string" ? data.body.trim() : ""
    if (!body || body.length > 500 || name.length > 24 || /[\r\n]/.test(name) || data.website)
      return reply({error:"请检查昵称和留言内容。"},400)

    const ip = request.headers.get("CF-Connecting-IP") || "local"
    const key = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(this.salt + ip))
    const visitor = Array.from(new Uint8Array(key)).join(".")
    const now = Date.now()
    for (const [k, expires] of this.cooldown) if (expires <= now) this.cooldown.delete(k)
    if (this.cooldown.has(visitor)) return reply({error:"留言太快了，请稍等 30 秒再试。"},429)
    const [item] = this.sql.exec(
      "INSERT OR IGNORE INTO messages(thread,name,body,created,token) VALUES(?,?,?,?,?) RETURNING id,name,body,created",
      thread, name || "访客", body, now, data.token
    ).toArray()
    if (!item) return reply({error:"留言已提交，请刷新查看。"},409)
    this.cooldown.set(visitor, now + 30000)
    return reply(item,201)
  }
}

export default {
  fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname !== "/api/messages") return env.ASSETS.fetch(request)
    if (request.method !== "GET") {
      if (!["POST","DELETE"].includes(request.method)) return reply({},405)
      if (request.headers.get("Origin") !== url.origin ||
          request.headers.get("Content-Type") !== "application/json") return reply({},403)
      const size = Number(request.headers.get("Content-Length"))
      if (!size || size > 8192) return reply({},413)
    }
    return env.BOARD.getByName("stone").fetch(request)
  }
}
