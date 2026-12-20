"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  siteInfo,
  products,
  categoryMeta,
  type Product,
} from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import MenuFilterTabs from "@/components/MenuFilterTabs";

type SortKey = "default" | "price-asc" | "price-desc" | "name";

export default function MenuPage() {
  return (
    <Suspense fallback={<MenuShell />}>
      <MenuContent />
    </Suspense>
  );
}

function MenuContent() {
  const searchParams = useSearchParams();
  const activeCategory = categoryMeta.find(c => c.id === searchParams.get("category"))?.id ?? "all";
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("default");

  const filtered = useMemo(() => {
    let list: Product[] =
      activeCategory === "all"
        ? [...products]
        : products.filter((p) => p.category.includes(activeCategory));

    if (query.trim()) {
      const normalize = (value: string) => value.toLowerCase().replace(/['’]/g, "");
      list = list.filter(p => normalize(p.name).includes(normalize(query.trim())));
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [activeCategory, sort, query]);

  const activeMeta =
    activeCategory === "all"
      ? null
      : categoryMeta.find((c) => c.id === activeCategory);

  return (
    <>
      <div className="relative overflow-hidden bg-bakery-ink pb-7 pt-28 sm:pb-16 sm:pt-36">
        <Image
          src="/images/mini-dream-cake-platter.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bakery-ink/90 via-bakery-ink/55 to-bakery-ink/20" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <p className="section-kicker mb-3 text-bakery-goldLight">
            Moretti Bakery menu
          </p>
          <h1 className="max-w-3xl font-heading text-4xl font-black leading-tight text-white sm:text-6xl md:text-7xl">
            Pick up something sweet
          </h1>
          <p className="mt-3 max-w-xl text-base sm:text-lg text-white/70">
            {activeMeta
              ? activeMeta.description
              : "Freshly baked, made with love — something for every sweet craving."}
          </p>
        </div>
      </div>

      <div className="md:sticky top-[74px] z-40 border-b border-bakery-line bg-bakery-surface/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-8">
          <MenuFilterTabs active={activeCategory} onChange={cat => {
            window.history.pushState(null, "", cat === "all" ? "/menu" : "/menu?category=" + cat);
            setQuery("");
          }} />

          <div className="flex items-center gap-2 font-sub text-xs font-semibold text-bakery-muted">
            <span className="hidden sm:inline">Sort:</span>
            <select
              aria-label="Sort menu"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-lg border border-bakery-line bg-white px-3 py-2 font-sub text-xs font-semibold text-bakery-ink outline-none transition focus:border-bakery-rose"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product grid */}
      <div className="bg-bakery-bg py-4 md:py-10">
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          <input type="search" aria-label="Search menu" placeholder="Search the menu" value={query}
            onChange={event => setQuery(event.target.value)}
            className="mb-5 w-full max-w-md border-b border-bakery-muted bg-transparent py-3"/>
          <p aria-live="polite" className="mb-6 font-sub text-sm font-semibold text-bakery-muted">
            {filtered.length} item{filtered.length !== 1 ? "s" : ""}
            {activeCategory !== "all" && activeMeta
              ? ` in ${activeMeta.label}`
              : ""}
          </p>

          {!filtered.length && (activeCategory === "seasonal"
            ? <a className="btn-line" href={`tel:${siteInfo.phone}`}>Call for seasonal specials · {siteInfo.phone}</a>
            : <button className="btn-line" onClick={() => setQuery("")}>Clear search</button>)}
          <motion.div
            key={`${activeCategory}-${sort}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid gap-x-12 lg:grid-cols-2"
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>

        </div>
      </div>
    </>
  );
}

function MenuShell() {
  return (
    <>
      <div className="bg-bakery-ink pb-16 pt-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="section-kicker mb-3 text-bakery-goldLight">
            Moretti Bakery menu
          </p>
          <h1 className="font-heading text-5xl font-black text-white sm:text-6xl md:text-7xl">
            Pick up something sweet
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/70">
            Freshly baked, made with love — something for every sweet craving.
          </p>
        </div>
      </div>
      <div className="bg-bakery-bg py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="font-sub text-sm font-semibold text-bakery-muted">
            Loading menu...
          </p>
        </div>
      </div>
    </>
  );
}
