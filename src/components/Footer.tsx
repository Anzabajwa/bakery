import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Wheat } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border/40 bg-gradient-cream overflow-hidden grain">
      <div className="absolute inset-x-0 top-0 overflow-hidden pointer-events-none">
        <div className="flex whitespace-nowrap animate-marquee text-8xl md:text-[10rem] font-display font-bold text-foreground/[0.04] leading-none">
          <span className="px-8">Freshly Baked · Crumb & Co · Handmade · Warm From The Oven ·</span>
          <span className="px-8">Freshly Baked · Crumb & Co · Handmade · Warm From The Oven ·</span>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-10 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-warm flex items-center justify-center">
              <Wheat className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-2xl font-bold">Crumb & Co.</span>
          </div>
          <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
            A neighborhood bakery baking European-inspired breads, pastries, and desserts from scratch every morning since 2014.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg mb-3">Visit</h4>
          <p className="text-sm text-muted-foreground">42 Baker Street<br/>Open 7am — 8pm daily</p>
        </div>

        <div>
          <h4 className="font-display text-lg mb-3">Follow</h4>
          <div className="flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Crumb & Co. Baked with love. ·{" "}
        <Link to="/menu" className="hover:text-primary">Order online</Link>
      </div>
    </footer>
  );
}
