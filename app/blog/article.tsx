import { Bot } from "lucide-react"
import { Comments } from "@/components/comments"
import { ArticleMarkdown } from "@/components/article-markdown"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { Post } from "./posts"

export default function Article({article}: {article: Post}) {
  const data = article
  return (
    <div className="flex flex-col gap-10 page-padding">
      <div className="mt-6 flex flex-col gap-12">
        <h1 className="text-4xl max-sm:text-3xl leading-tight font-bold">{data.title}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-2 items-center">
          <span className="text-secondary-foreground">By {data.author}</span>
          <span className="text-yellow-600">{data.date}</span>
          <div className="flex flex-wrap gap-x-2 gap-y-1">
            {data.tags.map((tag, i) => (
              <a
                href={`/blog/tag/${encodeURIComponent(tag)}/`}
                key={i}>
                {"#"+ tag}
              </a>
            ))}
          </div>
        </div>
        {data.hasAI && (
          <Alert className="rounded-md">
            <Bot />
            <AlertTitle>本文包含AI生成内容</AlertTitle>
            <AlertDescription>
              本文内容中有部分内容由AI生成，请仔细甄别
            </AlertDescription>
          </Alert>
        )}
      </div>
      <div className="md:px-4">
        <ArticleMarkdown wrapper>
          {article.content}
        </ArticleMarkdown>
      </div>

      <a href={data.note ? "/blog/#notes" : "/blog/"}>← 返回博客</a>
      <Comments thread={(data.note ? "note:" : "post:") + data.slug} />
    </div>
  );
}
