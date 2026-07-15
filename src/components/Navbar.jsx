"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { STORE_NAME, CATEGORIES } from "@/lib/constants";

export default function Navbar() {
  const { user, profile, isAdmin, signOut } = useAuth();
  const { itemCount } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur border-b transition-colors ${
        scrolled ? "bg-ink/95 border-gold/25" : "bg-ink/80 border-gold/10"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/emblem.png" alt={STORE_NAME} className="h-12 w-auto" />
          <span className="font-display text-2xl tracking-[0.12em]">{STORE_NAME}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-9 text-xs uppercase tracking-[0.14em] text-champagne/80">
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/?category=${encodeURIComponent(c)}`} className="hover:text-gold-bright transition-colors">
              {c}
            </Link>
          ))}
          {isAdmin && (
            <Link href="/admin" className="text-gold hover:text-gold-bright">
              Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-5">
          <Link href="/cart" className="relative">
            <ShoppingBag className="w-5 h-5 text-champagne" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-ink text-[10px] font-medium w-4 h-4 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden md:flex items-center gap-4 text-xs uppercase tracking-wider">
              <Link href="/orders" className="flex items-center gap-1.5 text-champagne/80 hover:text-gold-bright">
                <User className="w-4 h-4" />
                {profile?.displayName || profile?.phone || "Account"}
              </Link>
              <button onClick={signOut} className="text-champagne/40 hover:text-champagne">
                Sign out
              </button>
            </div>
          ) : (
            <Link href="/login" className="hidden md:block text-xs uppercase tracking-wider text-champagne/80 hover:text-gold-bright">
              Sign in
            </Link>
          )}

          <button className="md:hidden text-champagne" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gold/15 px-6 py-5 flex flex-col gap-4 text-sm text-champagne">
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/?category=${encodeURIComponent(c)}`} onClick={() => setOpen(false)}>
              {c}
            </Link>
          ))}
          {isAdmin && <Link href="/admin" onClick={() => setOpen(false)} className="text-gold">Admin</Link>}
          {user ? (
            <>
              <Link href="/orders" onClick={() => setOpen(false)}>My Orders</Link>
              <button onClick={signOut} className="text-left text-champagne/50">Sign out</button>
            </>
          ) : (
            <Link href="/login" onClick={() => setOpen(false)}>Sign in</Link>
          )}
        </div>
      )}
    </header>
  );
}
