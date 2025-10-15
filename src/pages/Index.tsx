import ParfumCard from "@/components/ParfumCard";
import { useEffect, useState } from "react";
import type { ParfumCardProps } from "@/interfaces/Parfum";

const Index = () => {
  const [parfum, setParfum] = useState<ParfumCardProps | null>(null);

  useEffect(() => {
    fetch('http://localhost:3001/parfums')
      .then(res => {
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      .then(all => {
        const random = all[Math.floor(Math.random() * all.length)];
        setParfum(random);
      })
      .catch(err => console.error("fetch error:", err));
  }, []);

  if (!parfum) return <p>Carregando…</p>;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="text-center mb-12 animate-in fade-in-50 slide-in-from-top-4 duration-700">
            <h2 className="text-sm font-medium text-secondary uppercase tracking-[0.3em] mb-2">
              Random Parfum
            </h2>
            <p className="text-muted-foreground">
              Descubra a essência da sofisticação
            </p>
          </header>

          <ParfumCard {...parfum} />
        </div>
      </div>
    </main>
  );
};

export default Index;