import { Award, ShieldCheck, TramFront } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-20 space-y-2 text-sm text-center">
      <p>Designed by <a href="https://nocp.space/">NriotHrreion</a>, modified by stone</p>
      <p>Copyright (c) stone {new Date().getFullYear()}</p>
      <p className="flex flex-wrap px-5 gap-x-6 gap-y-2 justify-center">
        <a href="https://github.com/nocpiun/nocp.space">Template Source</a>
        <a
          className="inline-flex items-center gap-1.5"
          href="https://workers.cloudflare.com/"
          title="本站由 Cloudflare Workers 托管"
          target="_blank" rel="noopener noreferrer">
          <img src="/static/cloudflare.svg" alt="" className="size-5"/><span>Cloudflare Workers</span>
        </a>
        <a
          className="space-x-1"
          href="https://ipw.cn/ipv6webcheck/?site=stone-dev.top"
          title="本站支持IPv6访问"
          target="_blank" rel="noopener noreferrer">
          <Award className="inline-block align-middle stroke-theme-foreground" size={18}/>
          <span>IPv6</span>
        </a>
        <a
          className="space-x-1"
          href="https://ipw.cn/ssl/?site=stone-dev.top"
          title="本站支持SSL安全访问"
          target="_blank" rel="noopener noreferrer">
          <ShieldCheck className="inline-block align-middle stroke-theme-foreground" size={18}/>
          <span>SSL</span>
        </a>
      </p>
      <p>
        <a
          className="space-x-1 text-purple-700 dark:text-purple-400"
          href="https://travellings.cn/go.html"
          title="开往..."
          target="_blank" rel="noopener noreferrer">
          <TramFront className="inline-block align-middle stroke-purple-700 dark:stroke-purple-400" size={18}/>
          <span>Travelling</span>
        </a>
      </p>
    </footer>
  );
}
