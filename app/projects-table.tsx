import { useEffect, useState } from "react"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import { githubAccount } from "@/profile"
import { fetchRepositories, savedRepositories } from "@/lib/github-projects"

const owner = new URL(githubAccount).pathname.split("/")[1]

export function ProjectsTable() {
  const [cached] = useState(() => savedRepositories(owner))
  const [repos, setRepos] = useState(cached?.items ?? [])
  const [status, setStatus] = useState(cached?.fresh ? "ready" : "loading")

  useEffect(() => {
    if (cached?.fresh) return
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 6500)
    let active = true
    fetchRepositories(owner, controller.signal).then(items => {
      if (!active) return
      setRepos(items)
      setStatus("ready")
    }).catch(() => {
      if (active) setStatus("offline")
    }).finally(() => window.clearTimeout(timer))
    return () => {
      active = false
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [cached])

  useEffect(() => {
    if (status === "loading" || location.hash !== "#projects") return
    const frame = requestAnimationFrame(() => {
      if (window.scrollY < 5) document.getElementById("projects")?.scrollIntoView()
    })
    return () => cancelAnimationFrame(frame)
  }, [status])

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24 flex max-lg:flex-col gap-20 max-lg:gap-7">
      <div className="shrink-0 flex flex-col gap-4 max-lg:flex-row max-lg:items-center max-lg:justify-between">
        <h2 id="projects-title" className="text-3xl font-semibold">其他项目</h2>
        <a className="flex items-center gap-1 text-sm" href={githubAccount + "?tab=repositories"}
          target="_blank" rel="noopener noreferrer" aria-label="在 GitHub 查看全部仓库">
          查看全部 <ArrowUpRight size={15}/>
        </a>
      </div>
      <div className="flex-1 min-w-0">
        <div role="status" className="text-sm text-secondary-foreground empty:hidden mb-4">
          {status === "loading" && !repos.length && "正在读取 GitHub 项目…"}
          {status === "ready" && !repos.length && "暂无公开项目"}
          {status === "offline" && (repos.length
            ? "暂时无法更新，以下为上次读取的公开项目。"
            : "暂时无法读取公开项目，可在 GitHub 查看全部仓库。")}
        </div>
        <ul className="divide-y">
          {repos.map(repo => (
            <li key={repo.name}>
              <a href={githubAccount + "/" + repo.name} target="_blank" rel="noopener noreferrer"
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 max-sm:gap-x-2 gap-y-2 py-5 no-underline!">
                <span className="min-w-0 break-words text-foreground font-semibold! group-hover:text-theme-foreground">
                  {repo.name}<ExternalLink className="ml-2 inline-block text-secondary-foreground" size={14}/>
                </span>
                {repo.pushed && (
                  <time dateTime={repo.pushed} title="最近推送日期"
                    className="text-sm max-sm:text-xs text-yellow-600 dark:text-yellow-500 whitespace-nowrap">
                    {repo.pushed}
                  </time>
                )}
                {repo.description && <p className="col-span-full text-secondary-foreground text-sm leading-6">{repo.description}</p>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
