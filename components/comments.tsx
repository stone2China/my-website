import { useEffect, useState } from "react"
import { Mail, Send } from "lucide-react"
import { siteEmail } from "@/profile"
import { Button } from "@/components/ui/button"

type Message = {id:number, name:string, body:string, created:number}
const storageKey = (id:number) => "stone-message-" + id

async function request(url:string, method = "GET", data?:object) {
  const response = await fetch(url, {
    method, headers: {"Content-Type":"application/json"},
    body: JSON.stringify(data), signal: AbortSignal.timeout(12000)
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.error || "操作失败，请稍后重试。")
  return result
}

export function Comments({thread = "home"}:{thread?:string}) {
  const url = "/api/messages?thread=" + encodeURIComponent(thread)
  const [items, setItems] = useState<Message[]>([])
  const [more, setMore] = useState(false)
  const [busy, setBusy] = useState(true)
  const [error, setError] = useState("")
  const [body, setBody] = useState("")
  const [mine, setMine] = useState<Record<number,string>>({})

  async function run(action:()=>Promise<void>) {
    setBusy(true)
    setError("")
    try { await action() }
    catch (e) { setError(e instanceof Error && e.name === "Error" ? e.message : "留言服务暂时无法连接，请重试。") }
    finally { setBusy(false) }
  }

  function load(before?:number) {
    return run(async () => {
      const page = await request(before ? url + "&before=" + before : url)
      setItems(prev => before ? [...prev, ...page.items] : page.items)
      setMore(page.more)
      const tokens:Record<number,string> = {}
      try {
        for (const item of page.items) {
          const token = localStorage.getItem(storageKey(item.id))
          if (token) tokens[item.id] = token
        }
      } catch { /* Private browsing may block storage. */ }
      setMine(prev => ({...prev,...tokens}))
    })
  }
  useEffect(() => { void load() }, [url])

  return <section className="mx-auto w-full max-w-3xl pt-8">
    <h2 className="text-4xl text-center font-semibold mb-7">留言板</h2>
    <form className="rounded-xl border p-4 space-y-3" onSubmit={event => {
      event.preventDefault()
      const fields = new FormData(event.currentTarget)
      void run(async () => {
        const token = crypto.randomUUID()
        const item = await request(url, "POST", {...Object.fromEntries(fields), body, token})
        setItems(prev => [item, ...prev])
        setMine(prev => ({...prev,[item.id]:token}))
        setBody("")
        try { localStorage.setItem(storageKey(item.id),token) } catch { /* Session only */ }
      })
    }}>
      <input className="w-full border-b pb-3 bg-transparent" name="name" aria-label="昵称" placeholder="昵称（选填）" maxLength={24}/>
      <input hidden name="website" autoComplete="off"/>
      <textarea className="w-full min-h-28 resize-y bg-transparent" aria-label="留言内容" placeholder="写点什么吧…" value={body} onChange={e=>setBody(e.target.value)} required maxLength={500} readOnly={busy}/>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>公开留言，请勿填写隐私信息</span>
        <div className="flex items-center gap-3">{body.length}/500
          <Button disabled={busy || !body.trim()} className="bg-theme text-white hover:bg-theme/90"><Send/>发表留言</Button>
        </div>
      </div>
    </form>
    <div className="flex justify-between items-center py-4 text-sm">
      <a className="inline-flex items-center gap-2" href={"mailto:"+siteEmail+"?subject="+encodeURIComponent("来自 stone's Site 的留言")}><Mail size={16}/> 发邮件给 Stone</a>
      <button disabled={busy} onClick={()=>load()}>{busy ? "处理中…" : "刷新留言"}</button>
    </div>
    {error && <p role="alert" className="text-red-500">{error}</p>}
    <div aria-live="polite" className="divide-y">
      {!items.length && !busy && !error && <p className="text-center text-muted-foreground py-5">还没有留言，来打个招呼吧！</p>}
      {items.map(item => <article key={item.id} className="py-5 break-words">
        <div className="flex flex-wrap gap-3 items-center text-sm text-muted-foreground">
          <strong className="text-foreground break-all">{item.name}</strong>
          <time>{new Date(item.created).toLocaleString("zh-CN")}</time> #{item.id}
          {mine[item.id] && <button className="ml-auto" disabled={busy} onClick={()=>{
            if (confirm("撤回这条留言？")) void run(async ()=>{
              await request(url,"DELETE",{token:mine[item.id]})
              setItems(prev=>prev.filter(row=>row.id!==item.id))
              if (items.length === 1 && more) await load()
              try { localStorage.removeItem(storageKey(item.id)) } catch { /* Session only */ }
            })
          }}>撤回</button>}
        </div>
        <p className="mt-2 whitespace-pre-wrap break-all">{item.body}</p>
      </article>)}
    </div>
    {more && <Button variant="outline" disabled={busy} onClick={()=>load(items.at(-1)?.id)}>加载更多</Button>}
  </section>
}
