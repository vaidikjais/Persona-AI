import Link from "next/link";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function ChatHeader({ persona }) {
  return (
    <header className="relative z-10 w-full border-b border-border/50 bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
      <div className="w-full px-3 sm:px-4 lg:px-6 flex h-14 items-center">
        <div className="flex min-w-0 items-center gap-2.5">
          <Button asChild variant="ghost" size="icon">
            <Link href="/">
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <Image
            src={persona.avatar}
            alt={`${persona.name}'s avatar`}
            width={36}
            height={36}
            className="rounded-full object-cover border border-border"
          />
          <div className="min-w-0 flex flex-col">
            <h2 className="font-bold text-sm sm:text-base truncate">
              {persona.name}
            </h2>
            <p className="text-xs text-muted-foreground truncate">
              {persona.title}
            </p>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <div className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
            </div>
            <span className="text-sm font-medium text-muted-foreground">
              Online
            </span>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
