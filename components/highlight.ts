import hljs from "highlight.js/lib/common"
import bash from "@/lib/hljs/bash"
import "@/app/blog/github-light.css"
import "@/app/blog/github-dark.css"
hljs.registerLanguage("bash", () => bash)
export function highlight(node: HTMLElement) {
  node.querySelectorAll<HTMLElement>("pre code").forEach(code => {
    if (!code.dataset.highlighted) hljs.highlightElement(code)
  })
}
