import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { useCart } from "@/lib/cart-store";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Crumb & Co." },
      { name: "description", content: "Review your order before checkout at Crumb & Co. Bakery." },
    ],
  }),
  component: Cart,
});

function Cart() {
  const items = useCart((s) => s.items);
  const updateQty = useCart((s) => s.updateQty);
  const remove = useCart((s) => s.remove);
  const total = useCart((s) => s.totalPrice());
  const tax = total * 0.08;
  const grand = total + tax;

  return (
    <PageShell>
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs uppercase tracking-[0.4em] text-primary mb-3">Your Bag</p>
          <h1 className="font-display text-5xl md:text-6xl mb-10">Cart</h1>
        </motion.div>

        {items.length === 0 ? (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-24 rounded-3xl bg-card border border-border">
            <div className="w-20 h-20 mx-auto rounded-full bg-secondary flex items-center justify-center mb-6">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="font-display text-2xl mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Time to fill it with something delicious.</p>
            <Link to="/menu" className="inline-flex items-center gap-2 rounded-full btn-gradient px-6 py-3 text-sm font-semibold">
              Browse menu <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_380px] gap-10">
            <ul className="space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.li
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="flex gap-4 p-4 rounded-2xl bg-card border border-border shadow-soft"
                  >
                    <img src={item.image} alt={item.name} loading="lazy" width={200} height={200} className="w-24 h-24 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-wider text-muted-foreground">{item.category}</p>
                          <h3 className="font-display text-xl mt-0.5">{item.name}</h3>
                        </div>
                        <button onClick={() => remove(item.id)} className="text-muted-foreground hover:text-destructive transition" aria-label="Remove">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-1 bg-secondary rounded-full p-1">
                          <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-8 h-8 rounded-full hover:bg-background flex items-center justify-center transition" aria-label="Decrease">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-8 h-8 rounded-full hover:bg-background flex items-center justify-center transition" aria-label="Increase">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="font-display text-lg text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <motion.aside initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="h-fit p-6 rounded-3xl bg-card border border-border shadow-warm sticky top-28">
              <h2 className="font-display text-2xl mb-6">Order summary</h2>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>${total.toFixed(2)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Tax (8%)</dt><dd>${tax.toFixed(2)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd className="text-primary">Free</dd></div>
                <div className="h-px bg-border my-3" />
                <div className="flex justify-between text-lg font-semibold"><dt>Total</dt><dd className="font-display text-2xl text-primary">${grand.toFixed(2)}</dd></div>
              </dl>
              <Link to="/checkout" className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full btn-gradient py-4 text-sm font-semibold">
                Checkout <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/menu" className="mt-3 w-full inline-flex items-center justify-center text-sm text-muted-foreground hover:text-primary transition">
                Continue shopping
              </Link>
            </motion.aside>
          </div>
        )}
      </section>
    </PageShell>
  );
}
