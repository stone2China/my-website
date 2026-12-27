import { readFileSync, readdirSync, mkdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { parse } from "yaml"

const url = "https://stone-dev.top"
const escape = s => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;")

function segment(value) {
  const name = String(value).trim()
  if (!name || name === "." || name === ".." || /[\\/:*?"<>|\x00-\x1f]/.test(name) || name.endsWith(".")) {
    throw new Error("请检查文章文件名或标签，不能作为路径使用：" + name)
  }
  return name
}

function readFolder(folder, note) {
  return readdirSync(folder).filter(file => file.endsWith(".md")).map(file => {
    const slug = segment(file.slice(0, -3))
    const source = readFileSync(join(folder, file), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n")
    const header = /^---[ \t]*\n([\s\S]*?)^---[ \t]*(?:\n|$)/m.exec(source)
    const hasHeader = header?.index === 0
    const data = hasHeader ? (parse(header[1], {maxAliasCount: 20}) || {}) : {}
    let content = (hasHeader ? source.slice(header[0].length) : source).trim()
    const heading = content.match(/^#[ \t]+([^\n]+)/)
    const title = String(data.title || heading?.[1] || slug).trim()
    if (heading?.[1].trim() === title) content = content.slice(heading[0].length).trim()
    const date = String(data.date || slug.match(/^\d{4}-\d\d-\d\d/)?.[0] || "").slice(0,10)
    if (date && (!/^\d{4}-\d\d-\d\d$/.test(date) || isNaN(Date.parse(date)))) {
      throw new Error(file + " 的日期需使用 YYYY-MM-DD")
    }
    const tags = [...new Set([].concat(data.tags || []).map(t => String(t).trim().replace(/^#/, ""))
      .filter(Boolean).map(segment))]
    const excerpt = String(data.excerpt || content.split("\n").find(line => line && !/^[#>!\x60]/.test(line))?.slice(0,110) || "")
    return {slug, title, author: String(data.author || "stone"), date, tags, content, excerpt, note,
      hasAI: data.hasAI === true, recommended: data.recommended === true}
  })
}

function readEntries() {
  return [...readFolder("content/blog",false), ...readFolder("content/notes",true)]
    .sort((a,b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug))
}

function feeds(entries) {
  const items = entries.filter(p => !p.note).map(p => {
    const link = url + "/blog/" + encodeURIComponent(p.slug) + "/"
    return { id: link, url: link, title: p.title, authors: [{name:p.author}], tags:p.tags,
      content_text:p.excerpt || p.title, date_published:p.date ? new Date(p.date).toISOString() : undefined }
  })
  const epoch = "1970-01-01T00:00:00.000Z"
  const xml = '<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom">' +
    '<title>Stone 的博客</title><id>'+url+'/blog/</id><link href="'+url+'/blog/"/>' +
    '<link rel="self" href="'+url+'/rss/feed.xml"/><updated>'+(items[0]?.date_published || epoch)+'</updated>' +
    items.map(p => '<entry><id>'+escape(p.id)+'</id><title>'+escape(p.title)+'</title><link href="'+escape(p.url)+'"/>'+
      '<author><name>'+escape(p.authors[0].name)+'</name></author><updated>'+(p.date_published || epoch)+
      '</updated><summary>'+escape(p.content_text)+'</summary></entry>').join("") + '</feed>'
  return {xml, json: JSON.stringify({version:"https://jsonfeed.org/version/1.1",title:"Stone 的博客",
    home_page_url:url+"/blog/",feed_url:url+"/rss/feed.json",items})}
}

// Reuse the same article metadata for dev routes, production pages and feeds.
export function blogPlugin() {
  const id = "virtual:stone-posts"
  let entries
  return {
    name: "stone-blog",
    resolveId(source) { if (source === id) return "\0"+id },
    load(source) {
      if (source !== "\0"+id) return
      entries = readEntries()
      return "export default " + JSON.stringify(entries)
    },
    configureServer(server) {
      server.watcher.on("all", (event, path) => {
        if (!/[\\/]content[\\/](blog|notes)[\\/].*\.md$/.test(path)) return
        const mod = server.moduleGraph.getModuleById("\0"+id)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({type:"full-reload"})
      })
      server.middlewares.use((req,res,next) => {
        const path = req.url.split("?")[0]
        if (path === "/rss/feed.xml" || path === "/rss/feed.json") {
          const ext = path.endsWith("xml") ? "xml" : "json"
          res.setHeader("Content-Type","application/"+ext+"; charset=utf-8")
          return res.end(feeds(readEntries())[ext])
        }
        if (/^\/blog\/.+/.test(path) && !path.endsWith(".html")) req.url = "/blog/index.html"
        next()
      })
    },
    writeBundle(options) {
      const dir = resolve(options.dir)
      const template = readFileSync(join(dir,"blog/index.html"),"utf8")
      const pages = new Map()
      for (const p of entries) {
        pages.set((p.note ? "notes/" : "") + p.slug, [p.title,p.excerpt])
        for (const tag of p.tags) pages.set("tag/"+tag, ["#"+tag,"Stone 的博客"])
      }
      for (const [path,[title,description]] of pages) {
        const dest = join(dir,"blog",path)
        mkdirSync(dest,{recursive:true})
        writeFileSync(join(dest,"index.html"),template
          .replace("<title>Blog", () => "<title>"+escape(title))
          .replace('content="Stone 的个人博客"', () => 'content="'+escape(description)+'"'))
      }
      mkdirSync(join(dir,"rss"),{recursive:true})
      for (const [ext,content] of Object.entries(feeds(entries))) {
        writeFileSync(join(dir,"rss/feed."+ext),content)
      }
    }
  }
}
