import { BookOpen, ArrowLeft, ArrowUpRight } from "lucide-react"
import { useEffect } from "react"
import { marked } from "marked"
import DOMPurify from "dompurify"
import { posts } from "./posts"
import { siteName } from "@/profile"
import "./article.css"

export default function Blog() {
  const slug = new URLSearchParams(location.search).get("post")
  const current = posts.find(post => post.slug === slug)
  useEffect(() => {
    document.title = (current?.title || "Blog") + " · " + siteName
  }, [current])

  if (slug) {
    const html = current ? DOMPurify.sanitize(marked.parse(current.body, { async: false }), {
      USE_PROFILES: { html: true },
      FORBID_TAGS: ["style", "form", "input", "button", "video", "audio"],
      FORBID_ATTR: ["style"],
    }) : ""
    return <div className="pt-32 max-w-3xl mx-auto px-6 pb-12">
      <a className="inline-flex gap-2 items-center mb-9" href="/blog/"><ArrowLeft size={16}/>返回博客</a>
      {current ? <article>
        <h1 className="text-4xl max-sm:text-3xl font-bold leading-snug">{current.title}</h1>
        {current.date && <time dateTime={current.date} className="block mt-3 text-secondary-foreground text-sm">{current.date}</time>}
        <div className="blog-article mt-9" dangerouslySetInnerHTML={{ __html: html }}/>
      </article> : <h1>未找到这篇文章</h1>}
    </div>
  }

  return (
    <div data-blog className="pt-20 max-sm:pt-24">
      <header data-blog-banner className="relative isolate flex items-center justify-center min-h-72 max-sm:min-h-52">
        <img src="/static/blog-banner.jpg" alt="" className="absolute inset-0 -z-20 size-full object-cover"/>
        <div className="absolute inset-0 -z-10 bg-black/35"/>
        <h1 className="text-4xl text-white font-semibold">Blog</h1>
      </header>
      {posts.length ? <ul className="max-w-3xl mx-auto py-12 px-6 divide-y">
        {posts.map(({slug,title,date}) => <li key={slug}>
          <a className="flex justify-between items-center py-6 gap-5 group hover:no-underline!" href={"/blog/?post=" + encodeURIComponent(slug)}>
            <div>
              {date && <time dateTime={date} className="text-secondary-foreground text-sm">{date}</time>}
              <h2 className="text-xl text-foreground font-semibold mt-2 group-hover:text-theme-foreground">{title}</h2>
            </div>
            <ArrowUpRight className="shrink-0" size={20}/>
          </a>
        </li>)}
      </ul> : <div className="page-padding py-20 max-sm:py-14 flex flex-col items-center gap-4 text-secondary-foreground">
        <BookOpen aria-hidden="true" size={36} strokeWidth={1.4}/>
        <p>暂无文章</p>
      </div>}
    </div>
  )
}
