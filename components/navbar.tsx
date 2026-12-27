"use client";

import { useState, useEffect } from "react";

import { ExternalLink, Github, TramFront } from "lucide-react";
import { githubAccount, siteName, travellingUrl } from "@/profile";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList
} from "./ui/navigation-menu";
import { ThemeToggle } from "./theme-toggle";


import { Button } from "./ui/button";

interface NavbarItem {
  name: string
  url: string
  external?: boolean
}

const leftList: NavbarItem[] = [
  { name: siteName, url: "/" },
  { name: "歌单", url: "/sheets/" },
  { name: "友链", url: "/links/" },
  { name: "打赏", url: "/donate/" },
];

const rightList: NavbarItem[] = [
  { name: "Blog", url: "/blog/" },
  { name: "Github", url: githubAccount, external: true },
];

export function Navbar() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    let previous = window.scrollY
    function scroll(){
      const next = Math.max(0,window.scrollY)
      if (Math.abs(next-previous)>4 || next<40) {
        setVisible(next<40 || next<previous)
        previous=next
      }
    }
    window.addEventListener("scroll",scroll,{passive:true})
    return () => window.removeEventListener("scroll",scroll)
  },[])

  return (
    <NavigationMenu onFocusCapture={()=>setVisible(true)}
      className="fixed top-0 w-full max-w-none py-5 flex justify-between z-20 nav-padding bg-gradient-to-b from-background via-background/95 to-transparent transition-transform duration-250 max-sm:flex-wrap max-sm:py-2"
      style={{ transform: visible ? "translateY(0)" : "translateY(-105%)" }}>
      <NavigationMenuList className="max-sm:gap-1 text-nowrap max-sm:[&_a]:px-2 max-[370px]:[&_a]:px-1.5 max-sm:[&_a]:text-sm max-sm:[&_li:first-child]:hidden">
        {leftList.map(({ name, url }, i) => (
          <NavigationMenuItem key={i}>
            <NavigationMenuLink asChild>
              <a aria-current={(url === "/" ? location.pathname === "/" : location.pathname.startsWith(url)) ? "page":undefined} href={url}>{name}</a>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>

      <div className="flex items-center gap-1 max-sm:order-first max-sm:justify-between max-sm:w-full">
        <a className="sm:hidden mr-auto pl-2" href="/">{siteName}</a>
        <NavigationMenuList className="max-sm:gap-0 max-sm:[&_a]:px-1.5 max-sm:[&_a]:text-sm">
          {rightList.map(({ name, url, external }, i) => (
            <NavigationMenuItem key={i}>
              <NavigationMenuLink asChild>
                <a href={url} target={external ? "_blank" : "_self"}
                   aria-label={name} aria-current={!external && location.pathname.startsWith(url) ? "page" : undefined}>
                  {external ? <>
                    <Github className="min-[385px]:hidden" />
                    <span className="max-[385px]:hidden">{name}</span>
                    <ExternalLink className="max-[385px]:hidden" />
                  </> : name}
                </a>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>

        <ThemeToggle />

        {/* Travelling */}
        <Button
          variant="ghost"
          size="icon"
          title="开往..."
          asChild>
          <a
            href={travellingUrl}
            target="_blank" rel="noopener noreferrer">
            <TramFront />
          </a>
        </Button>
      </div>
    </NavigationMenu>
  );
}
