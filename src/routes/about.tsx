import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import heroImg from "@/assets/hero-bakery.jpg";
import sourdough from "@/assets/sourdough.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Crumb & Co." },
      { name: "description", content: "The story of Crumb & Co., a neighborhood bakery baking European-style breads and pastries since 2014." },
      { property: "og:title", content: "Our Story — Crumb & Co." },
      { property: "og:description", content: "A neighborhood bakery baking European-style breads and pastries since 2014." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.4em] text-primary mb-3">Our Story</p>
          <h1 className="font-display text-6xl md:text-7xl leading-[0.95] mb-6">
            Ten years of <em className="text-gradient">flour, butter</em> and patience.
          </h1>
          <p className="text-lg text-muted-foreground">
            Crumb & Co. started in 2014 as a two-person kitchen with one stone oven and a stubborn love for slow fermentation. A decade later, we're still the same small team, still measuring by feel, and still baking every single loaf in-house before dawn.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl overflow-hidden shadow-warm grain"
        >
          <img src={heroImg} alt="Inside the bakery" className="w-full h-[420px] object-cover" loading="lazy" width={1600} height={1024} />
        </motion.div>

        <div className="mt-20 grid md:grid-cols-2 gap-16 items-center">
          <motion.img
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            src={sourdough}
            alt="Sourdough"
            loading="lazy"
            width={1024}
            height={1024}
            className="rounded-3xl shadow-soft"
          />
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-4xl mb-4">Slow food, on purpose.</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our sourdough ferments for 24 hours. Croissants take three days. We laminate butter by hand and finish every pastry with sea salt from Brittany. Nothing here is made to shortcut a queue — it's made to be worth waiting for.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We source flour from a single family mill in Oregon and dairy from a co-op an hour away. When you buy from us, you're keeping a very short supply chain deliciously in motion.
            </p>
            <Link to="/menu" className="inline-flex items-center gap-2 rounded-full btn-gradient px-6 py-3 text-sm font-semibold">
              Taste the menu <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="mt-24 grid md:grid-cols-4 gap-6">
          {[
            { n: "10", l: "Years baking" },
            { n: "24h", l: "Sourdough ferment" },
            { n: "12k+", l: "Happy regulars" },
            { n: "4am", l: "Ovens on" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-6 rounded-2xl bg-card border border-border text-center"
            >
              <p className="font-display text-5xl text-gradient">{s.n}</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.l}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
