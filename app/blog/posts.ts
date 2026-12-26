// Vite collects only the Markdown files directly inside content/blog.
const sources = import.meta.glob<string>("/content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const posts = Object.entries(sources).map(([path, raw]) => {
  const slug = path.slice(path.lastIndexOf("/") + 1, -3)
  const date = slug.match(/^\d{4}-\d{2}-\d{2}(?=-)/)?.[0] || ""
  const text = raw.replace(/^\uFEFF/, "").trim()
  const heading = text.match(/^#\s+([^\r\n]+)/)
  return {
    slug,
    date,
    title: heading?.[1].trim() || slug,
    body: heading ? text.slice(heading[0].length).trim() : text,
  }
}).sort((a, b) => b.slug.localeCompare(a.slug))
