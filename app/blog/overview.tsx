import { BookMarked, Rss, Tag } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";


import { BlogTabs } from "./blog-tabs";

import { posts, notes, getTags } from "./posts"

export default function BlogOverview() {
  const tags = getTags()
  const recommended = posts.filter(p => p.recommended)
  return (
    <div className="flex max-md:flex-col gap-10 page-padding">
      <BlogTabs posts={posts} notes={notes}/>

      <div className="blog-sidebar flex-1/3 flex flex-col gap-7">
        {recommended.length > 0 && <Card className="rounded-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookMarked size={20}/>
              推荐阅读
            </CardTitle>
            <CardDescription>
              精选文章
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-10 flex flex-col gap-2">
            <ul className="space-y-2">
              {recommended.map(({title,slug}, i) => (
                <li className="list-disc marker:text-muted-foreground" key={i}>
                  <a
                    href={`/blog/${encodeURIComponent(slug)}/`}>
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>}
        {tags.length > 0 && <Card className="rounded-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tag size={20}/>
              标签
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap justify-center gap-x-2 gap-y-1">
            {tags.map(({ tag, amount }, i) => (
              <a
                href={`/blog/tag/${encodeURIComponent(tag)}/`}
                className="break-all text-secondary-foreground"
                style={{ fontSize: `${11 + 6 * amount / (posts.length + notes.length)}pt` }}
                key={i}>
                {"#"+ tag}
              </a>
            ))}
          </CardContent>
        </Card>}
        <Card className="rounded-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Rss size={20}/>
              订阅 RSS Feed
            </CardTitle>
            <CardDescription>
              欢迎订阅 Stone 的博客
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ButtonGroup className="w-full [&>*]:flex-1 *:text-foreground *:hover:no-underline">
              <Button variant="outline" asChild>
                <a href="/rss/feed.xml">atom</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/rss/feed.json">json</a>
              </Button>
            </ButtonGroup>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
