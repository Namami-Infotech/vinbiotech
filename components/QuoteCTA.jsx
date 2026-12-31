"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function QuoteCTA() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl bg-primary px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-8"
        >
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold leading-tight !text-white sm:text-3xl">
              Request Bulk Pricing
            </h2>
            <p className="mt-3 text-base leading-relaxed !text-white/90">
              Share your requirements for product details, availability, and
              institutional bulk orders.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Link
              href="/contact"
              className="focus-ring inline-flex items-center gap-2 rounded-[0.625rem] bg-white px-5 py-3 text-sm font-semibold !text-primary transition hover:bg-primary-soft active:scale-[0.98]"
            >
              Request a Quote
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="focus-ring inline-flex items-center rounded-[0.625rem] border border-white/40 px-5 py-3 text-sm font-semibold !text-white transition hover:bg-white/10 active:scale-[0.98]"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
