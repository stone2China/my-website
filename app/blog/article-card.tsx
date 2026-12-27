import type { Post } from "./posts";

import { MarkdownRenderer } from "@/components/markdown-renderer";
import { Button } from "@/components/ui/button";


export function ArticleCard({
  slug,
  title,
  date,
  excerpt
}: Post) {
  return (
    <div className="pt-3 pb-5 border-b border-muted last:border-none flex flex-col gap-3">
      <div className="max-sm:block flex justify-between items-start gap-4">
        <Button
          className="min-w-0 h-auto p-0 max-sm:inline-block shrink text-xl text-left font-semibold whitespace-normal break-words"
          variant="link"
          asChild>
          <a href={"/blog/"+ encodeURIComponent(slug) + "/"}>
            {title}
          </a>
        </Button>
        <span className="mt-1 text-yellow-600 text-sm text-nowrap max-sm:float-right">
          {date}
        </span>
      </div>
      <div className="*:text-secondary-foreground *:text-[11pt] *:max-sm:whitespace-normal *:max-sm:break-words">
        <MarkdownRenderer>{excerpt ?? ""}</MarkdownRenderer>
      </div>
    </div>
  );
}
