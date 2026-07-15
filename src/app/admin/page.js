"use client";

import Link from "next/link";
import AdminGuard from "@/components/AdminGuard";

export default function AdminHome() {
  return (
    <AdminGuard>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <p className="text-xs tracking-[0.28em] uppercase text-gold">Owner Panel</p>
        <h1 className="font-display text-4xl mt-3 mb-10">Manage Your Store</h1>
        <div className="grid sm:grid-cols-2 gap-5">
          <Link href="/admin/products" className="border border-gold/20 p-7 hover:border-gold hover:bg-gold/5 transition-colors">
            <h2 className="font-display text-2xl text-gold-bright">Products</h2>
            <p className="text-sm text-champagne/60 mt-2">Add, edit, or remove items from the store.</p>
          </Link>
          <Link href="/admin/orders" className="border border-gold/20 p-7 hover:border-gold hover:bg-gold/5 transition-colors">
            <h2 className="font-display text-2xl text-gold-bright">Orders</h2>
            <p className="text-sm text-champagne/60 mt-2">View incoming orders and update their status.</p>
          </Link>
        </div>
      </div>
    </AdminGuard>
  );
}
