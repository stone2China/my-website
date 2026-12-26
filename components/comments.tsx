import { siteEmail } from "@/profile"
import { Mail } from "lucide-react"
export function Comments(){
  return <section className="text-center pt-8">
    <h2 className="text-4xl font-semibold mb-7">留言板</h2>
    <a className="inline-flex items-center gap-2" href={"mailto:"+siteEmail+"?subject="+encodeURIComponent("来自 stone's Site 的留言")}>
      <Mail size={18}/> 发邮件给 Stone
    </a>
  </section>
}
