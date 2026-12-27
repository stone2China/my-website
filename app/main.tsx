import { createRoot } from "react-dom/client"
import { ThemeProvider } from "next-themes"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { lazy, Suspense } from "react"
import Home from "./page"
import Donate from "./donate/page"
import Links from "./links/page"
import Sheets from "./sheets/page"
import "./globals.css"

const Blog = lazy(() => import("./blog/page"))
const pages = {blog: Blog, links: Links, sheets: Sheets, donate: Donate}
const route = location.pathname.split("/")[1]
const Current = pages[route as keyof typeof pages] || Home
if(Current === Blog) document.title = "Blog · stone's Site"
createRoot(document.getElementById("root")!).render(
  <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
    <Navbar/>
    <main><Suspense fallback={null}><Current/></Suspense></main>
    <Footer/>
  </ThemeProvider>
)
