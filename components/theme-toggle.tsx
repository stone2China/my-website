"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Button } from "./ui/button";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme: theme, setTheme } = useTheme();

  const handleClick = () => {
    if(theme === "dark") {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  if(!mounted) return null;

  return (
    <Button
      aria-label="切换深浅色" variant="ghost"
      size="icon"
      className="cursor-pointer"
      onClick={() => handleClick()}>
      {
        theme === "dark"
        ? <Moon />
        : <Sun />
      }
    </Button>
  );
}
