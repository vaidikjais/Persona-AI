"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PersonaProfile } from "@/components/persona-profile";

export function PersonaCatalog({ personas }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const allCategories = personas.flatMap(
      (persona) => persona.categories || [],
    );
    return ["All", ...Array.from(new Set(allCategories))];
  }, [personas]);

  const filteredPersonas = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return personas.filter((persona) => {
      const categoryMatch =
        activeCategory === "All" ||
        (persona.categories || []).includes(activeCategory);

      const textHaystack = [
        persona.name,
        persona.title,
        persona.description,
        ...(persona.tags || []),
        ...(persona.categories || []).map((item) => item.toLowerCase()),
      ]
        .join(" ")
        .toLowerCase();

      const queryMatch =
        !normalizedQuery || textHaystack.includes(normalizedQuery);

      return categoryMatch && queryMatch;
    });
  }, [personas, query, activeCategory]);

  return (
    <section className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col gap-4">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search personas by name, domain, or expertise..."
          className="h-12 rounded-xl border border-primary/25 bg-card/95 focus-visible:ring-primary/40"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              type="button"
              size="sm"
              variant={activeCategory === category ? "default" : "secondary"}
              className={
                activeCategory === category
                  ? "rounded-full border border-primary/30"
                  : "rounded-full border border-border"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {filteredPersonas.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card/95 p-10 text-center">
          <h2 className="text-xl font-semibold">No personas found</h2>
          <p className="text-sm text-muted-foreground mt-2">
            Try a different search term or switch category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredPersonas.map((persona, index) => (
            <PersonaProfile key={persona.id} persona={persona} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
