"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { listProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, STORE_NAME, STORE_TAGLINE } from "@/lib/constants";

function Storefront() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    activeCategory === "All" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <div>
      <section className="relative min-h-[86vh] flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden bg-[radial-gradient(ellipse_at_50%_-10%,rgba(198,161,91,0.14),transparent_55%),linear-gradient(180deg,var(--ink)_0%,var(--emerald-deep)_78%,var(--ink)_100%)]">
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, rgba(198,161,91,0.05) 0px, rgba(198,161,91,0.05) 1px, transparent 1px, transparent 90px)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo_transparent.png" alt={STORE_NAME} className="relative h-56 md:h-72 w-auto mb-2 drop-shadow-[0_0_30px_rgba(198,161,91,0.18)]" />
        <p className="relative text-xs tracking-[0.32em] uppercase text-gold mt-2">
          Fashion &nbsp;·&nbsp; Jewelry &nbsp;·&nbsp; Gifts &nbsp;·&nbsp; Accessories
        </p>
        <p className="relative mt-6 max-w-lg text-champagne/85 text-sm leading-relaxed">
          A curated house of fine fashion, jewelry and accessories — chosen for the woman who wears
          her taste quietly. Delivered anywhere in India.
        </p>
        <div className="relative mt-10 flex gap-4 flex-wrap justify-center">
          <a
            href="#shop"
            className="px-9 py-3.5 text-xs uppercase tracking-[0.14em] bg-gradient-to-br from-gold-bright to-gold text-ink font-medium hover:shadow-[0_6px_24px_rgba(198,161,91,0.35)] hover:-translate-y-0.5 transition-all"
          >
            Explore the Collection
          </a>
        </div>
        <div className="relative mt-14 flex gap-8 flex-wrap justify-center text-[11px] uppercase tracking-widest text-champagne/70">
          <span>◆ PAN India Delivery</span>
          <span>◆ 1 Week Dispatch</span>
          <span>◆ Secure Ordering</span>
        </div>
      </section>

      <section id="shop" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.28em] uppercase text-gold">The Collection</p>
          <h2 className="font-display text-4xl mt-3">Shop {STORE_NAME}</h2>
          <svg className="branch-divider mx-auto" viewBox="0 0 120 26">
            <path d="M2 13 H118 M30 13 C34 5 42 5 46 13 M30 13 C34 21 42 21 46 13 M74 13 C78 5 86 5 90 13 M74 13 C78 21 86 21 90 13" />
          </svg>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {["All", ...CATEGORIES].map((c) => (
            <a
              key={c}
              href={c === "All" ? "/" : `/?category=${encodeURIComponent(c)}`}
              className={`px-5 py-2.5 text-xs uppercase tracking-wider rounded-full border transition-colors ${
                activeCategory === c
                  ? "border-gold text-gold-bright bg-gold/10"
                  : "border-gold/20 text-champagne/60 hover:border-gold/50"
              }`}
            >
              {c}
            </a>
          ))}
        </div>

        {loading ? (
          <p className="text-center text-champagne/50 py-20 font-display text-lg">Loading the collection…</p>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gold/25 max-w-md mx-auto">
            <p className="font-display text-2xl text-ivory">Nothing here yet</p>
            <p className="text-champagne/60 text-sm mt-2">
              {products.length === 0
                ? "The collection is being curated — check back soon."
                : "No pieces in this category yet."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-gold/15 bg-emerald-deep/40">
        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-gold">The House</p>
          <h2 className="font-display text-4xl mt-3">About {STORE_NAME}</h2>
          <svg className="branch-divider mx-auto" viewBox="0 0 120 26">
            <path d="M2 13 H118 M30 13 C34 5 42 5 46 13 M30 13 C34 21 42 21 46 13 M74 13 C78 5 86 5 90 13 M74 13 C78 21 86 21 90 13" />
          </svg>
          <p className="mt-6 text-champagne/80 leading-8 text-sm">
            {STORE_NAME} was founded on a simple idea — that everyday luxury shouldn&apos;t be
            complicated to find. Every piece is hand-selected and every order placed directly with
            us, so every detail gets our full attention, wherever in India you call home.
          </p>
        </div>
      </section>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<p className="text-center text-champagne/50 py-24">Loading…</p>}>
      <Storefront />
    </Suspense>
  );
}
