import { Header } from "@/components/header";
import { getPersonaList, getPublicPersona } from "@/lib/personas";
import { PersonaCatalog } from "@/components/persona-catalog";

export default function Home() {
  const personaList = getPersonaList().map(getPublicPersona);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center rounded-full border border-primary/35 bg-primary/10 text-primary px-4 py-1.5 text-xs sm:text-sm font-semibold mb-5 tracking-wide">
              Fun AI Playground
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-foreground">
              Chat with Famous AI Personas
            </h1>
            <p className="text-base sm:text-xl text-muted-foreground max-w-3xl mx-auto mt-4">
              Discover celebrity and tech personalities, pick a persona, and
              start a focused AI conversation instantly.
            </p>
          </div>
          <PersonaCatalog personas={personaList} />
        </div>
      </main>
    </div>
  );
}
