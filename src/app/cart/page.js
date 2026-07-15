"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CURRENCY_SYMBOL } from "@/lib/constants";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, hydrated } = useCart();

  if (!hydrated) return null;

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-6 py-28 text-center">
        <p className="font-display text-3xl">Your cart is empty</p>
        <Link href="/" className="inline-block mt-6 text-gold hover:text-gold-bright underline text-sm">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-display text-4xl mb-10">Your Cart</h1>
      <div className="divide-y divide-gold/10 border-y border-gold/15">
        {items.map((item) => (
          <div key={`${item.productId}-${item.size}`} className="py-6 flex gap-4 items-center">
            <div className="w-20 h-24 bg-ink-deep overflow-hidden flex-shrink-0 border border-gold/10">
              {item.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm">{item.name}</p>
              {item.size && <p className="text-xs text-champagne/50 mt-1">Size: {item.size}</p>}
              <p className="font-display mt-2 text-gold-bright">{CURRENCY_SYMBOL}{item.price.toLocaleString("en-IN")}</p>
            </div>
            <div className="flex items-center border border-gold/25">
              <button
                className="w-8 h-8 text-champagne/70 hover:text-gold-bright"
                onClick={() => updateQty(item.productId, item.size, item.qty - 1)}
              >
                −
              </button>
              <span className="w-8 text-center text-sm">{item.qty}</span>
              <button
                className="w-8 h-8 text-champagne/70 hover:text-gold-bright"
                onClick={() => updateQty(item.productId, item.size, item.qty + 1)}
              >
                +
              </button>
            </div>
            <button
              className="text-xs text-champagne/40 hover:text-red-400 ml-2"
              onClick={() => removeItem(item.productId, item.size)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-between items-center">
        <span className="text-champagne/60 text-sm uppercase tracking-wider">Subtotal</span>
        <span className="font-display text-3xl text-gold-bright">{CURRENCY_SYMBOL}{subtotal.toLocaleString("en-IN")}</span>
      </div>

      <Link
        href="/checkout"
        className="mt-9 block text-center bg-gradient-to-br from-gold-bright to-gold text-ink py-3.5 text-xs uppercase tracking-[0.14em] font-medium hover:shadow-[0_6px_24px_rgba(198,161,91,0.3)] transition-all"
      >
        Proceed to Checkout
      </Link>
    </div>
  );
}
