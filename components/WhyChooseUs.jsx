"use client";

import { motion } from "framer-motion";
import { Headphones, Layers, Package, ShieldCheck, Truck } from "lucide-react";

const icons = {
  ShieldCheck,
  Truck,
  Layers,
  Headset: Headphones,
  Package,
};

export default function WhyChooseUs({ items }) {
  return (
    <section id="why-vinbiotech" className="section-pad bg-white">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="section-eyebrow">Why vinbiotech</span>
          <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
            Why Choose Us
          </h2>
          <p className="mt-3 text-muted">
            A dependable partner for quality products, clear communication, and
            consistent fulfilment.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = icons[item.icon] || ShieldCheck;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="border-t border-border pt-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
