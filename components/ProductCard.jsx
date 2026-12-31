"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      className="group card-surface flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-primary/50"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
          {product.category}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-ink">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {product.shortDescription}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="focus-ring inline-flex items-center gap-1.5 rounded-[0.625rem] border border-border bg-white px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary active:scale-[0.98]"
          >
            View Details
            <ArrowRight
              size={15}
              strokeWidth={1.75}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            className="focus-ring inline-flex items-center rounded-[0.625rem] bg-primary px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-dark active:scale-[0.98]"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
