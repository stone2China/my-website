import { useEffect } from "react"
import { siteName } from "@/profile"
import BlogLayout from "./layout"
import BlogOverview from "./overview"
import Article from "./article"
import TagPage from "./tag"
import { posts, notes } from "./posts"

function decode(part: string) {
  try { return decodeURIComponent(part) } catch { return part }
}

export default function Blog() {
  const [,section,child] = location.pathname.split("/").filter(Boolean).map(decode)
  const query = new URLSearchParams(location.search)
  const tag = section === "tag" ? child : null
  const note = section === "notes" && Boolean(child)
  const slug = query.get("post") || (note ? child : section === "index.html" ? "" : section)
  const entry = (note ? notes : posts).find(p => p.slug === slug)
  const title = tag ? "#" + tag : entry?.title || "Blog"
  useEffect(() => { document.title = title + " · " + siteName }, [title])
  return <BlogLayout>
    {tag ? <TagPage tag={tag}/> : entry ? <Article article={entry}/> :
      slug ? <div className="page-padding"><p>未找到这篇文章</p><a href="/blog/">返回博客</a></div> :
      <BlogOverview/>}
  </BlogLayout>
}
