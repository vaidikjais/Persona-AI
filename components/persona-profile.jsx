import Link from "next/link";
import Image from "next/image";
import { CheckCircle, Users, Star } from "lucide-react";
import { Button } from "./ui/button";

export function PersonaProfile({ persona, index }) {
  const animationDelay = `${index * 150}ms`;

  return (
    <div
      className="relative group animate-fade-in-up"
      style={{ animationDelay }}
    >
      <div className="absolute -inset-1 rounded-2xl bg-gradient-glow opacity-0 blur-xl transition duration-300 group-hover:opacity-15 z-0"></div>

      <div className="relative flex flex-col h-full rounded-2xl p-5 sm:p-6 shadow-sm border border-border bg-card/95 z-10 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
        <div className="absolute inset-x-0 top-0 h-20 rounded-t-2xl bg-gradient-to-r from-primary/15 via-secondary/20 to-accent/25 pointer-events-none" />
        <div className="flex-1">
          <div className="relative flex items-center gap-4 mb-4 pt-2">
            <Image
              src={persona.avatar}
              alt={`${persona.name}'s avatar`}
              width={68}
              height={68}
              className="rounded-full border-2 border-background object-cover shadow-md transition-transform duration-300 group-hover:scale-105"
            />
            <div>
              <h2 className="text-2xl font-bold leading-tight">
                {persona.name}
              </h2>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {persona.title}
              </p>
            </div>
          </div>
          <p className="text-sm text-foreground/80 mb-4">
            {persona.description}
          </p>
          <ul className="space-y-1.5 mb-5">
            {persona.tags.map((tag) => (
              <li key={tag} className="flex items-start text-sm">
                <CheckCircle className="h-3.5 w-3.5 mr-2 mt-0.5 text-primary flex-shrink-0" />
                <span>{tag}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-border pt-4">
          <div className="flex justify-between items-center text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                <span>{persona.stats.subscribers}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5" />
                <span>{persona.stats.reviews} Reviews</span>
              </div>
            </div>
          </div>
          <Link href={`/chat/${persona.id}`} className="w-full">
            <Button className="w-full text-base py-6 rounded-xl transition-all duration-300 group-hover:-translate-y-0.5 bg-primary text-primary-foreground hover:bg-primary/90">
              Chat Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
