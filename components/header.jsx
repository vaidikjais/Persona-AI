"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";
import { Twitter, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { SettingsModal } from "./settings-modal";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="flex items-center gap-3">
          <Image
            src="/brand-logo.svg"
            alt="PersonaVerse logo"
            width={36}
            height={36}
            className="rounded-lg shadow-sm"
            priority
          />
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-semibold text-sm tracking-wide">
              PersonaVerse
            </span>
            <span className="text-[11px] text-muted-foreground tracking-wide">
              Fun AI Chats
            </span>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Link
            href="https://x.com/vaidikjais"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="ghost" size="icon">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </Button>
          </Link>
          <Link
            href="https://www.linkedin.com/in/vaidik-jaiswal/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="ghost" size="icon">
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </Button>
          </Link>
          <ThemeToggle />
          <SettingsModal />
        </div>
      </div>
    </header>
  );
}
