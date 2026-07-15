"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { signInWithGoogle } = useAuth();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const handleGoogle = async () => {
    setBusy(true);
    try {
      await signInWithGoogle();
      toast.success("Signed in");
      router.push("/");
    } catch (e) {
      toast.error(e.message || "Google sign-in failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto px-6 py-24">
      <h1 className="font-display text-4xl text-center">Sign In</h1>
      <p className="text-center text-sm text-champagne/60 mt-3">
        Or{" "}
        <button className="text-gold hover:text-gold-bright underline" onClick={() => router.push("/")}>
          continue as guest
        </button>
      </p>

      <div className="mt-11 flex flex-col gap-3">
        <button
          disabled={busy}
          onClick={handleGoogle}
          className="border border-gold/30 py-3.5 text-sm hover:border-gold hover:bg-gold/5 transition-colors"
        >
          Continue with Google
        </button>
      </div>

      <p className="text-center text-xs text-champagne/40 mt-8">
        Signing in lets you track your past orders. You can also check out as a guest — we&apos;ll just
        take your delivery details at checkout.
      </p>
    </div>
  );
}
