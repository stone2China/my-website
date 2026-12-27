import "./blog.css"
import "./article.css"
export default function BlogLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="flex flex-col gap-10 overflow-x-hidden pb-10" data-blog>

      <div className="relative w-full min-h-80 max-sm:min-h-64" data-blog-banner>
        <header
          className="absolute bg-black/30 top-0 left-0 w-full h-full flex flex-col justify-center items-center gap-4 z-0 *:text-white">
          <a className="text-4xl font-semibold text-white! no-underline!" href="/blog/">Blog</a>

        </header>
        {/* Banner */}
        <div
          className="absolute top-0 left-0 w-full h-full bg-cover bg-center -z-20"
          style={{ backgroundImage: `url(/static/blog-banner.jpg)` }}/>
        {/* Blurry edge effect */}
        <div
          className="absolute top-0 left-0 w-full h-full bg-cover bg-center -z-30 blur-2xl"
          style={{ backgroundImage: `url(/static/blog-banner.jpg)` }}/>
      </div>

      {children}
    </div>
  );
}
