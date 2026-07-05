import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Croissant, Cake, Cookie, Star, Clock, Award } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { MenuCard } from "@/components/MenuCard";
import { MENU } from "@/lib/menu-data";
import heroImg from "@/assets/hero-bakery.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featured = MENU.slice(0, 4);

  return (
    <PageShell>
      {/* HERO */}
      <section ref={heroRef} className="relative h-[92vh] min-h-[600px] overflow-hidden grain">
        <motion.div style={{ y }} className="absolute inset-0">
          <img src={heroImg} alt="Artisan bakery interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </motion.div>

        <motion.div style={{ opacity }} className="relative h-full flex flex-col items-center justify-center text-center px-6 text-white">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.4em] mb-4 opacity-90"
          >
            Est. 2014 · Baked Fresh Daily
          </motion.p>

          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.95] max-w-5xl">
            {"Warm From".split("").map((c, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.04, ease: "easeOut" }} className="inline-block">
                {c === " " ? "\u00A0" : c}
              </motion.span>
            ))}
            <br />
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-200 to-amber-300"
            >
              the Oven
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-6 max-w-xl text-lg opacity-90"
          >
            European-style bakery crafting breads, pastries and desserts from scratch every morning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="mt-8 flex flex-wrap gap-3 justify-center"
          >
            <Link to="/menu" className="group inline-flex items-center gap-2 rounded-full btn-gradient px-7 py-4 text-sm font-semibold">
              Order Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/about" className="inline-flex items-center rounded-full px-7 py-4 text-sm font-semibold border border-white/30 backdrop-blur-md hover:bg-white/10 transition">
              Our Story
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-widest opacity-70"
          >
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              Scroll ↓
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* MARQUEE */}
      <section className="py-8 bg-primary text-primary-foreground overflow-hidden border-y border-primary/20">
        <div className="flex whitespace-nowrap animate-marquee font-display text-3xl md:text-5xl italic">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="px-8">
              Sourdough · Croissants · Cakes · Cookies · Macarons · Tiramisu · Muffins · ✦ ·{" "}
            </span>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-primary mb-3">What We Bake</p>
          <h2 className="font-display text-5xl md:text-6xl">Small batches, <em className="text-gradient">big flavor</em></h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Croissant, title: "Pastries", desc: "Laminated dough, layers of butter." },
            { icon: Cake, title: "Cakes", desc: "Custom celebration & everyday slices." },
            { icon: Cookie, title: "Cookies", desc: "Classic and creative flavors." },
          ].map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="p-8 rounded-3xl bg-card border border-border shadow-soft hover:shadow-warm transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-warm flex items-center justify-center mb-4">
                <c.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-2xl mb-2">{c.title}</h3>
              <p className="text-muted-foreground">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-primary mb-3">Today's Picks</p>
            <h2 className="font-display text-4xl md:text-5xl">Fresh from the oven</h2>
          </div>
          <Link to="/menu" className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all">
            View full menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-gradient-cream py-24 grain">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {[
            { icon: Clock, title: "Baked Daily 4 AM", desc: "Every loaf, every pastry — never a day old." },
            { icon: Award, title: "Award-Winning", desc: "Best Neighborhood Bakery, 3 years running." },
            { icon: Star, title: "4.9★ Reviews", desc: "Trusted by over 12,000 happy customers." },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4"
            >
              <div className="shrink-0 w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <f.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display text-xl mb-1">{f.title}</h4>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[2rem] bg-gradient-warm p-14 md:p-20 overflow-hidden shadow-warm grain"
        >
          <div className="relative text-primary-foreground">
            <h2 className="font-display text-4xl md:text-6xl mb-4">Hungry yet?</h2>
            <p className="max-w-lg mx-auto opacity-90 mb-8">Skip the line — order online and pick up in as little as 20 minutes.</p>
            <Link to="/menu" className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-8 py-4 text-sm font-semibold hover:scale-105 transition-transform">
              Browse the menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
