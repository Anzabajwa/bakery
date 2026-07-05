import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { MenuCard } from "@/components/MenuCard";
import { MENU, CATEGORIES } from "@/lib/menu-data";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Crumb & Co. Bakery" },
      { name: "description", content: "Browse our full menu of freshly baked breads, pastries, cakes, cookies and desserts. Order online." },
      { property: "og:title", content: "Menu — Crumb & Co." },
      { property: "og:description", content: "Freshly baked pastries, breads and desserts. Order online." },
    ],
  }),
  component: Menu,
});

function Menu() {
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");

  const items = useMemo(() => {
    return MENU.filter((m) => (cat === "All" || m.category === cat) && (m.name.toLowerCase().includes(q.toLowerCase()) || m.description.toLowerCase().includes(q.toLowerCase())));
  }, [cat, q]);

  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-xs uppercase tracking-[0.4em] text-primary mb-3">The Menu</p>
          <h1 className="font-display text-6xl md:text-7xl mb-4">Made <em className="text-gradient">this morning</em></h1>
          <p className="text-muted-foreground max-w-xl">Everything is baked fresh in-house daily. Tap the + to add anything to your cart.</p>
        </motion.div>

        <div className="mt-10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all ${cat === c ? "text-primary-foreground" : "bg-secondary hover:bg-secondary/70"}`}
              >
                {cat === c && (
                  <motion.div layoutId="cat-pill" className="absolute inset-0 bg-gradient-warm rounded-full shadow-soft" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search treats..."
              className="pl-11 pr-4 py-3 rounded-full bg-secondary border border-transparent focus:border-primary focus:outline-none w-full md:w-72 text-sm"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <AnimatePresence mode="popLayout">
          {items.length === 0 ? (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 text-muted-foreground">
              Nothing matches your search — try another word.
            </motion.p>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item, i) => (
                <MenuCard key={item.id} item={item} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </PageShell>
  );
}
