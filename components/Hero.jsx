"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden gradient-mesh pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
      <div className="container-page relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-xl"
        >
          <span className="section-eyebrow">Healthcare Product Supplier</span>
          <h1 className="mt-3 text-[2.15rem] font-bold leading-[1.12] text-ink sm:text-5xl lg:text-[3.25rem]">
            Quality Medical Supplies
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            vinbiotech supplies reliable medical, hygiene, and disposable
            products to hospitals, clinics, distributors, and businesses.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="btn-primary focus-ring">
              Explore Products
              <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-secondary focus-ring">
              Request a Quote
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-white shadow-sm">
            <Image
              src="/images/hero/hero-medical-products.png"
              alt="Professionally arranged medical supplies including masks, gloves, containers, bandages and gel packs"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
