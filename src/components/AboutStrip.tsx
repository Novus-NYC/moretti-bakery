"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function AboutStrip() {
  return (
    <section className="overflow-hidden bg-bakery-berry py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">

        <motion.div
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="bakery-image-frame min-h-[360px] md:min-h-[460px]"
        >
          <div className="bakery-image-frame-media">
            <Image
              src="/images/seven-layer-cookies.png"
              alt="Moretti Bakery seven layer cookies"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bakery-ink/40 via-transparent to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-kicker mb-4 text-bakery-goldLight">
            Family bakery
          </p>
          <h2 className="font-heading text-4xl font-black leading-tight text-white md:text-5xl lg:text-6xl">
            Recipes with roots.<br/><em>Sweets with a reason.</em>
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/70">
            Every bite tells a story of love, family, and tradition. Explore
            our freshly baked goods, custom cakes, and timeless classics.
            Whether it&apos;s a family gathering, a special occasion, or just a
            moment of indulgence — we&apos;re here to make life sweeter.
          </p>
          <Link
            href="/about"
            className="btn-line mt-10 text-white"
          >
            Learn Our Story
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
