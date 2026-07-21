"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { listOrdersForUser } from "@/lib/orders";
import { CURRENCY_SYMBOL } from "@/lib/constants";

function OrdersInner() {
  const { user, loading: authLoading } = useAuth();
  const searchParams = useSearchParams();
  const justPlaced = searchParams.get("justPlaced");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (authLoading) return;
    let cancelled = false;
    const run = async () => {
      try {
        const data = user ? await listOrdersForUser(user.uid) : [];
        if (!cancelled) {
          setOrders(data);
        }
      } catch (err) {
        console.error("Failed to load orders:", err);
        if (!cancelled) setError("We couldn't load your orders. Please try again in a moment.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);

  if (authLoading || loading) return <p className="text-center text-champagne/50 py-24 font-display text-lg">Loading…</p>;

  if (error) {
    return (
      <div className="max-w-md mx-auto px-6 py-28 text-center">
        <p className="text-red-300 bg-red-900/20 border border-red-700/30 px-4 py-3 text-sm">{error}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-6 py-28 text-center">
        {justPlaced && (
          <p className="mb-7 text-emerald-300 bg-emerald-900/20 border border-emerald-700/30 px-4 py-3 text-sm">
            Order placed successfully! Since you checked out as a guest, sign in to track it here next time.
          </p>
        )}
        <p className="font-display text-3xl">Sign in to view your orders</p>
        <Link href="/login" className="inline-block mt-6 text-gold hover:text-gold-bright underline text-sm">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-display text-4xl mb-10">My Orders</h1>
      {justPlaced && (
        <p className="mb-7 text-emerald-300 bg-emerald-900/20 border border-emerald-700/30 px-4 py-3 text-sm">
          Order placed successfully!
        </p>
      )}
      {orders.length === 0 ? (
        <p className="text-champagne/60 text-sm">You haven&apos;t placed any orders yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((o) => (
            <div key={o.id} className="border border-gold/15 p-6">
              <div className="flex justify-between text-sm text-champagne/60">
                <span>Order #{o.id.slice(0, 8)}</span>
                <span className="capitalize text-gold">{o.orderStatus}</span>
              </div>
              <div className="mt-4 divide-y divide-gold/10">
                {o.items.map((i, idx) => (
                  <div key={idx} className="py-2.5 flex justify-between text-sm text-champagne/85">
                    <span>{i.name} {i.size ? `(${i.size})` : ""} × {i.qty}</span>
                    <span>{CURRENCY_SYMBOL}{(i.price * i.qty).toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-between text-sm font-medium">
                <span>Total ({o.paymentMethod === "cod" ? "COD" : "Paid Online"})</span>
                <span className="text-gold-bright">{CURRENCY_SYMBOL}{o.total.toLocaleString("en-IN")}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<p className="text-center text-champagne/50 py-24">Loading…</p>}>
      <OrdersInner />
    </Suspense>
  );
}
