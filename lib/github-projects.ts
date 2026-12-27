import excludedNames from "@/data/info/excluded-repos.json"

const excluded = new Set(excludedNames.map(name => name.toLowerCase()))
const visible = (name: string) => !excluded.has(name.toLowerCase())

export type Repository = {
  name: string
  description: string
  pushed: string
}

const hour = 60 * 60 * 1000
const limit = 6
const validName = (value: unknown): value is string =>
  typeof value === "string" && /^[a-zA-Z0-9_.-]+$/.test(value) && value !== "." && value !== ".."

export function savedRepositories(owner: string) {
  try {
    const { time, items } = JSON.parse(localStorage.getItem("github-projects:v1:" + owner) ?? "null") ?? {}
    const age = Date.now() - time
    if (!Number.isFinite(age) || age < 0 || age > 7 * 24 * hour) return
    if (Array.isArray(items) && items.length <= limit && items.every(row =>
      validName(row?.name) && typeof row.description === "string" &&
      typeof row.pushed === "string"
    )) return { items: (items as Repository[]).filter(repo => visible(repo.name)), fresh: age < hour && items.every(repo => visible(repo.name)) }
  } catch {
    // Browsers may disable local storage.
  }
}

export async function fetchRepositories(owner: string, signal: AbortSignal) {
  const url = new URL("https://api.github.com/users/" + encodeURIComponent(owner) + "/repos")
  url.search = new URLSearchParams({
    type: "owner", sort: "pushed", direction: "desc", per_page: "100",
  }).toString()
  const response = await fetch(url, { signal, credentials: "omit", referrerPolicy: "no-referrer" })
  if (!response.ok) throw new Error("GitHub " + response.status)
  const data = await response.json()
  if (!Array.isArray(data)) throw new Error("Invalid repository list")

  const items: Repository[] = data.filter(row =>
    row?.owner?.login?.toLowerCase() === owner.toLowerCase() &&
    row.private === false && row.visibility === "public" && !row.fork &&
    !row.archived && !row.disabled && validName(row.name) && visible(row.name)
  ).slice(0, limit).map(row => ({
    name: row.name,
    description: typeof row.description === "string" ? row.description : "",
    pushed: (row.pushed_at || row.created_at || "").slice(0, 10),
  }))
  try {
    localStorage.setItem("github-projects:v1:" + owner, JSON.stringify({ time: Date.now(), items }))
  } catch {
    // The list can still render without a cache.
  }
  return items
}
