import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import type { MenuItem } from "@/lib/menu-data";
import { useCart } from "@/lib/cart-store";

export function MenuCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className="group relative rounded-3xl overflow-hidden bg-card shadow-soft hover:shadow-warm transition-shadow duration-500"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <motion.img
          src={item.image}
          alt={item.name}
          loading="lazy"
          width={1024}
          height={1024}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        {item.badge && (
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-warm text-primary-foreground text-[10px] font-bold uppercase tracking-widest shadow-soft">
            {item.badge}
          </div>
        )}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <p className="text-xs opacity-70 uppercase tracking-wider">{item.category}</p>
          <h3 className="font-display text-2xl mt-1">{item.name}</h3>
        </div>
      </div>

      <div className="p-5 flex items-start justify-between gap-3">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
          <p className="mt-2 font-display text-xl text-primary">${item.price.toFixed(2)}</p>
        </div>
        <motion.button
          onClick={handleAdd}
          whileTap={{ scale: 0.9 }}
          className="shrink-0 w-11 h-11 rounded-full btn-gradient flex items-center justify-center"
          aria-label={`Add ${item.name} to cart`}
        >
          <motion.div
            key={added ? "check" : "plus"}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            {added ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          </motion.div>
        </motion.button>
      </div>
    </motion.article>
  );
}
