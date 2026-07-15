"use client";

import Link from "next/link";
import { CURRENCY_SYMBOL } from "@/lib/constants";

export default function ProductCard({ product }) {
  const image = product.images?.[0];
  return (
    <Link
      href={`/product/${product.id}`}
      className="group block border border-gold/15 bg-gradient-to-b from-ivory/[0.03] to-transparent hover:border-gold/60 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="aspect-[3/4] bg-ink-deep overflow-hidden flex items-center justify-center">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <span className="text-gold/25 text-3xl font-display">VR</span>
        )}
      </div>
      <div className="p-5">
        <p className="text-[10px] tracking-[0.18em] uppercase text-gold">{product.category}</p>
        <h3 className="mt-1.5 text-sm text-ivory/90">{product.name}</h3>
        <p className="mt-3 font-display text-lg text-gold-bright">
          {CURRENCY_SYMBOL}{Number(product.price).toLocaleString("en-IN")}
          {product.mrp && Number(product.mrp) > Number(product.price) && (
            <span className="ml-2 text-xs text-champagne/40 line-through font-sans">
              {CURRENCY_SYMBOL}{Number(product.mrp).toLocaleString("en-IN")}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
