import { useEffect, useRef } from "react"
import { MarkdownRenderer } from "./markdown-renderer"

export function ArticleMarkdown({ children, wrapper }: { children: string, wrapper?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = root.current
    if (!node) return
    if (node.querySelector("pre code")) {
      import("./highlight").then(({ highlight }) => highlight(node))
    }
    if (children.includes("$")) {
      import("./math").then(({ renderMath }) => renderMath(node))
    }
  }, [children])
  return <div ref={root}><MarkdownRenderer wrapper={wrapper}>{children}</MarkdownRenderer></div>
}
