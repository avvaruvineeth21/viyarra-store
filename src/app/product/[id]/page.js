"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { getProduct } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { CURRENCY_SYMBOL } from "@/lib/constants";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(null);

  useEffect(() => {
    getProduct(id).then((p) => {
      setProduct(p);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <p className="text-center text-champagne/50 py-24 font-display text-lg">Loading…</p>;
  if (!product) return <p className="text-center text-champagne/50 py-24">Product not found.</p>;

  const needsSize = product.sizes && product.sizes.length > 0;

  const handleAddToCart = (goToCart) => {
    if (needsSize && !size) {
      toast.error("Please select a size");
      return;
    }
    addItem(product, size);
    toast.success("Added to cart");
    if (goToCart) router.push("/cart");
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-14">
      <div>
        <div className="aspect-[3/4] bg-ink-deep border border-gold/15 overflow-hidden">
          {product.images?.[activeImage] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gold/25 font-display text-3xl">VR</div>
          )}
        </div>
        {product.images?.length > 1 && (
          <div className="flex gap-2 mt-3">
            {product.images.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={`w-16 h-16 border overflow-hidden ${i === activeImage ? "border-gold" : "border-gold/15"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <p className="text-xs tracking-[0.18em] uppercase text-gold">{product.category}</p>
        <h1 className="font-display text-4xl mt-2">{product.name}</h1>
        <p className="font-display text-2xl mt-5 text-gold-bright">
          {CURRENCY_SYMBOL}{Number(product.price).toLocaleString("en-IN")}
          {product.mrp && Number(product.mrp) > Number(product.price) && (
            <span className="ml-3 text-sm text-champagne/40 line-through font-sans">
              {CURRENCY_SYMBOL}{Number(product.mrp).toLocaleString("en-IN")}
            </span>
          )}
        </p>

        {needsSize && (
          <div className="mt-7">
            <p className="text-[11px] uppercase tracking-widest text-champagne/60 mb-2.5">Select Size</p>
            <div className="flex gap-2 flex-wrap">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`w-11 h-11 border text-sm transition-colors ${
                    size === s ? "border-gold bg-gold/10 text-gold-bright" : "border-gold/20 text-champagne/70"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="mt-7 text-sm text-champagne/75 leading-relaxed whitespace-pre-line">
          {product.description}
        </p>

        <div className="mt-9 flex gap-3">
          <button
            onClick={() => handleAddToCart(false)}
            className="flex-1 border border-gold/40 py-3.5 text-xs uppercase tracking-[0.14em] hover:bg-gold/10 hover:border-gold transition-colors"
          >
            Add to Cart
          </button>
          <button
            onClick={() => handleAddToCart(true)}
            className="flex-1 bg-gradient-to-br from-gold-bright to-gold text-ink py-3.5 text-xs uppercase tracking-[0.14em] font-medium hover:shadow-[0_6px_24px_rgba(198,161,91,0.3)] transition-all"
          >
            Buy Now
          </button>
        </div>

        {typeof product.stock === "number" && product.stock <= 5 && (
          <p className="mt-5 text-xs text-red-400">
            {product.stock === 0 ? "Out of stock" : `Only ${product.stock} left`}
          </p>
        )}
      </div>
    </div>
  );
}
