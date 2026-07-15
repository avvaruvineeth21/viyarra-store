"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function AdminGuard({ children }) {
  const { user, isAdmin, loading } = useAuth();

  if (loading) return <p className="text-center text-champagne/50 py-24 font-display text-lg">Loading…</p>;

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-6 py-28 text-center">
        <p className="font-display text-3xl">Owner sign-in required</p>
        <Link href="/login" className="inline-block mt-6 text-gold hover:text-gold-bright underline text-sm">
          Sign in
        </Link>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-6 py-28 text-center">
        <p className="font-display text-3xl">Not authorized</p>
        <p className="text-champagne/60 text-sm mt-2">
          This account doesn&apos;t have admin access. See the README for how to grant it.
        </p>
      </div>
    );
  }

  return children;
}
