import entries from "virtual:stone-posts"

export interface Post {
  slug: string
  title: string
  author: string
  date: string
  tags: string[]
  excerpt: string
  content: string
  note: boolean
  recommended: boolean
  hasAI: boolean
}
export type Note = Post
export const all: Post[] = entries
export const posts = all.filter(p => !p.note)
export const notes = all.filter(p => p.note)
export function getTags() {
  const counts = new Map<string,number>()
  for (const post of all) for (const tag of post.tags) counts.set(tag,(counts.get(tag) || 0)+1)
  return Array.from(counts, ([tag,amount]) => ({tag,amount}))
}
