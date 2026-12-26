import { TramFront } from "lucide-react";
import {
  siteName,
  siteDescription,
  siteEmail,
  siteUrl,
  siteIcon,
  siteThemeColor,
  travellingUrl,
} from "@/profile";
import { Page } from "@/components/page";
import { LinkCard } from "./link-card";
import { Button } from "@/components/ui/button";

import { Comments } from "@/components/comments";
import links from "@/data/info/links.json";

export default function Links() {
  return (
    <Page title="友情链接">
      <p>
        如果你也想与我交换友链，敬请发送邮件到<a href={`mailto:${siteEmail}`}>{siteEmail}</a>，附上你的网站名称、网址、简介和头像链接 😉
      </p>

      <div className="mb-10 grid grid-cols-2 max-xl:grid-cols-1 gap-5">
        {links.map((item, i) => <LinkCard {...item} key={i}/>)}
      </div>

      <h3 className="text-2xl font-semibold">本站信息</h3>
      <div className="space-y-2">
        <p><b>名称</b>：<code>{siteName}</code></p>
        <p><b>简介</b>：{siteDescription}</p>
        <p><b>URL</b>：<a href={siteUrl}>{siteUrl}</a></p>
        <p><b>图标</b>：<a href="/static/avatar.jpg">{siteIcon}</a></p>
        <p><b>颜色</b>：<span className="bg-theme text-white">{siteThemeColor}</span></p>
      </div>

      <h3 className="text-2xl font-semibold">开往</h3>
      <p>本站已加入<a href="https://travellings.cn" target="_blank" rel="noopener noreferrer">开往项目</a>。</p>
      <Button asChild>
        <a
          className="hover:no-underline"
          href={travellingUrl}
          target="_blank" rel="noopener noreferrer">
          <TramFront />
          Travelling 开往...
        </a>
      </Button>
      <Comments />
    </Page>
  );
}
