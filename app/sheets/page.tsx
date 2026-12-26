import { Page } from "@/components/page"
import { playlist, playlistEmbed } from "@/profile"
import { Music, ExternalLink } from "lucide-react"

export default function Sheets() {
  return (
    <Page title="我的歌单" className="text-center">
      <iframe
        title="我的歌单 · Apple Music"
        className="block mx-auto"
        allow="autoplay *; encrypted-media *;"
        frameBorder="0"
        height="450"
        style={{ width: "100%", maxWidth: "660px", overflow: "hidden", background: "transparent" }}
        sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
        src={playlistEmbed}
      />
      <a href={playlist} target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 py-2 text-sm">
        <Music size={16} />
        在 Apple Music 中打开
        <ExternalLink size={14} />
      </a>
    </Page>
  )
}
