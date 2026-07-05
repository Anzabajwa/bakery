import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { CreditCard, Wallet, Banknote, Lock, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { useCart } from "@/lib/cart-store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Crumb & Co." },
      { name: "description", content: "Complete your bakery order with secure checkout." },
    ],
  }),
  component: Checkout,
});

const PAYMENTS = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "wallet", label: "Apple Pay / Google Pay", icon: Wallet },
  { id: "cash", label: "Cash on Delivery", icon: Banknote },
];

function Checkout() {
  const navigate = useNavigate();
  const items = useCart((s) => s.items);
  const total = useCart((s) => s.totalPrice());
  const clear = useCart((s) => s.clear);
  const tax = total * 0.08;
  const grand = total + tax;

  const [pay, setPay] = useState("card");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSubmitting(true);
    const orderId = "CC-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setTimeout(() => {
      clear();
      navigate({
        to: "/order-success",
        search: {
          id: orderId,
          name: String(data.get("name") || "Friend"),
          total: grand.toFixed(2),
        },
      });
    }, 1000);
  };

  if (items.length === 0) {
    return (
      <PageShell>
        <section className="max-w-2xl mx-auto px-6 py-24 text-center">
          <h1 className="font-display text-4xl mb-4">Nothing to check out</h1>
          <p className="text-muted-foreground mb-6">Your cart is empty.</p>
          <Link to="/menu" className="inline-flex items-center gap-2 rounded-full btn-gradient px-6 py-3 text-sm font-semibold">
            Browse menu <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs uppercase tracking-[0.4em] text-primary mb-3">Almost done</p>
          <h1 className="font-display text-5xl md:text-6xl mb-10">Checkout</h1>
        </motion.div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_380px] gap-10">
          <div className="space-y-8">
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 rounded-3xl bg-card border border-border shadow-soft">
              <h2 className="font-display text-2xl mb-5">1. Contact</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
                <div className="sm:col-span-2"><Field label="Email" name="email" type="email" required /></div>
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 rounded-3xl bg-card border border-border shadow-soft">
              <h2 className="font-display text-2xl mb-5">2. Delivery Address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2"><Field label="Street Address" name="address" required /></div>
                <Field label="City" name="city" required />
                <Field label="Postal Code" name="postal" required />
                <div className="sm:col-span-2"><Field label="Delivery notes (optional)" name="notes" /></div>
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="p-6 rounded-3xl bg-card border border-border shadow-soft">
              <h2 className="font-display text-2xl mb-5">3. Payment Method</h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {PAYMENTS.map((p) => (
                  <label key={p.id} className={`relative cursor-pointer p-4 rounded-2xl border-2 transition-all ${pay === p.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                    <input type="radio" name="payment" value={p.id} checked={pay === p.id} onChange={() => setPay(p.id)} className="sr-only" />
                    <p.icon className="w-6 h-6 mb-2 text-primary" />
                    <p className="text-sm font-medium">{p.label}</p>
                  </label>
                ))}
              </div>

              {pay === "card" && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-5 grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2"><Field label="Card Number" name="card" placeholder="1234 5678 9012 3456" /></div>
                  <Field label="Expiry" name="exp" placeholder="MM / YY" />
                  <Field label="CVC" name="cvc" placeholder="123" />
                </motion.div>
              )}
            </motion.section>
          </div>

          <motion.aside initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="h-fit sticky top-28 space-y-4">
            <div className="p-6 rounded-3xl bg-card border border-border shadow-warm">
              <h2 className="font-display text-2xl mb-4">Your order</h2>
              <ul className="space-y-3 mb-4 max-h-64 overflow-y-auto pr-2">
                {items.map((i) => (
                  <li key={i.id} className="flex items-center gap-3 text-sm">
                    <img src={i.image} alt="" loading="lazy" width={80} height={80} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="truncate">{i.name}</p>
                      <p className="text-xs text-muted-foreground">× {i.quantity}</p>
                    </div>
                    <p className="font-medium">${(i.price * i.quantity).toFixed(2)}</p>
                  </li>
                ))}
              </ul>
              <div className="h-px bg-border my-3" />
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>${total.toFixed(2)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Tax</dt><dd>${tax.toFixed(2)}</dd></div>
                <div className="flex justify-between font-semibold text-lg pt-2"><dt>Total</dt><dd className="font-display text-primary">${grand.toFixed(2)}</dd></div>
              </dl>
              <button
                type="submit"
                disabled={submitting}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full btn-gradient py-4 text-sm font-semibold disabled:opacity-60"
              >
                {submitting ? "Placing order…" : (<><Lock className="w-4 h-4" /> Place Order · ${grand.toFixed(2)}</>)}
              </button>
              <p className="mt-3 text-xs text-center text-muted-foreground">Secure checkout · Free delivery over $25</p>
            </div>
          </motion.aside>
        </form>
      </section>
    </PageShell>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">{label}{required && " *"}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl bg-secondary/60 border border-transparent focus:border-primary focus:outline-none focus:bg-background transition text-sm"
      />
    </label>
  );
}
