import renderMathInElement from "katex/contrib/auto-render"
import "katex/contrib/mhchem"
import "katex/dist/katex.min.css"
export function renderMath(node: HTMLElement) {
  renderMathInElement(node, { delimiters: [
    {left: "$$", right: "$$", display: true},
    {left: "$", right: "$", display: false}
  ], throwOnError: false, trust: false })
}
