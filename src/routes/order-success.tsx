import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, Home, Clock, Truck } from "lucide-react";
import { z } from "zod";
import { PageShell } from "@/components/PageShell";

const searchSchema = z.object({
  id: z.string().default("CC-000000"),
  name: z.string().default("Friend"),
  total: z.string().default("0.00"),
});

export const Route = createFileRoute("/order-success")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Order Confirmed — Crumb & Co." },
      { name: "description", content: "Thanks for your order. It's on the way." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderSuccess,
});

function OrderSuccess() {
  const { id, name, total } = Route.useSearch();

  return (
    <PageShell>
      <section className="max-w-2xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-24 h-24 mx-auto rounded-full bg-gradient-warm flex items-center justify-center shadow-glow mb-8"
        >
          <Check className="w-12 h-12 text-primary-foreground" strokeWidth={3} />
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="font-display text-5xl md:text-6xl mb-4">
          Thank you, <em className="text-gradient">{name}!</em>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-lg text-muted-foreground mb-2">
          Your order is confirmed and being prepared.
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-sm text-muted-foreground mb-10">
          Order ID: <span className="font-mono text-primary">{id}</span> · Total <span className="font-semibold text-foreground">${total}</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid sm:grid-cols-2 gap-4 mb-10 text-left"
        >
          <div className="p-5 rounded-2xl bg-card border border-border">
            <Clock className="w-6 h-6 text-primary mb-2" />
            <p className="font-display text-lg">20–30 minutes</p>
            <p className="text-sm text-muted-foreground">Estimated preparation time</p>
          </div>
          <div className="p-5 rounded-2xl bg-card border border-border">
            <Truck className="w-6 h-6 text-primary mb-2" />
            <p className="font-display text-lg">Out for delivery soon</p>
            <p className="text-sm text-muted-foreground">Track updates by SMS & email</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <Link to="/" className="inline-flex items-center gap-2 rounded-full btn-gradient px-6 py-3 text-sm font-semibold">
            <Home className="w-4 h-4" /> Back to home
          </Link>
        </motion.div>
      </section>
    </PageShell>
  );
}
