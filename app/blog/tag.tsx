import { ArticleCard } from "./article-card"
import { NoteCard } from "./note-card"
import { all } from "./posts"
export default function TagPage({tag}: {tag:string}) {
  const posts = all.filter(p => p.tags.includes(tag))
  return (
    <div className="flex flex-col gap-10 page-padding">
      <div className="mt-6 space-y-5">
        <h2 className="text-4xl font-bold">{"#"+ tag}</h2>
        <span className="text-secondary-foreground">共 {posts.length} 篇</span>
      </div>
      <div>
        {posts.map((post, i) => post.note ? <NoteCard {...post} key={i}/> : <ArticleCard {...post} key={i}/>)}
      </div>
      <a href="/blog/">← 返回博客</a>
    </div>
  );
}
