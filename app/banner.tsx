"use client";

import SplitText from "@/components/animations/split-text";

import { Music, Github, Mail, Tv } from "lucide-react";
import { bilibili, githubAccount, siteEmail } from "@/profile";
import { Button } from "@/components/ui/button";



export function Banner() {
  return (
    <section className="pt-40 max-md:pt-32 flex justify-between max-md:justify-center items-center">
      <div className="flex flex-col items-start max-md:items-center max-md:gap-2">
        <SplitText
          tag="h1" text="Think Differen."
          className="overflow-visible text-5xl max-md:text-[9vw] md:max-lg:text-[4.9vw] font-normal italic"
          delay={150}
          duration={2}
          ease="power3.out"
          splitType="words"
          onLetterAnimationComplete={() => {}}/>
        
        <img
          className="w-40 h-40 mt-10 rounded-full max-md:block hidden shadow-xl"
          src="/static/avatar.jpg"
          alt="avatar"/>
        
        <span className="mt-10 text-lg max-md:text-center max-sm:text-base max-sm:text-balance *:leading-9">
          一个热爱硬件开发、飞行、Minecraft和furry的人，<br />
          很高兴能见到你！👋
        </span>

        <div className="mt-6 flex flex-wrap max-md:justify-center gap-0 [&>a]:text-foreground [&>a]:no-underline [&>a]:rounded-full">
          <Button
            className="mr-2 bg-theme hover:bg-theme-foreground text-white!"
            size="lg"
            asChild>
            <a href="/sheets/">
              <Music stroke="#fff"/>
              歌单
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            asChild>
            <a aria-label="GitHub" href={githubAccount} target="_blank" rel="noopener noreferrer">
              <Github />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            asChild>
            <a href={bilibili} aria-label="哔哩哔哩" target="_blank" rel="noopener noreferrer">
              <Tv />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            asChild>
            <a aria-label="电子邮件" href={`mailto:${siteEmail}`} target="_blank" rel="noopener noreferrer">
              <Mail />
            </a>
          </Button>
        </div>
      </div>

      <img
        className="w-40 h-40 rounded-full max-md:hidden shadow-xl"
        src="/static/avatar.jpg"
        alt="avatar"/>
    </section>
  );
}
