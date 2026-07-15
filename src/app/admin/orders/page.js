"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import AdminGuard from "@/components/AdminGuard";
import { listAllOrders, updateOrderStatus } from "@/lib/orders";
import { ORDER_STATUSES, CURRENCY_SYMBOL } from "@/lib/constants";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => listAllOrders().then(setOrders).finally(() => setLoading(false));

  useEffect(() => {
    refresh();
  }, []);

  const handleStatusChange = async (id, status) => {
    await updateOrderStatus(id, status);
    toast.success("Order updated");
    refresh();
  };

  return (
    <AdminGuard>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-xs tracking-[0.28em] uppercase text-gold">Owner Panel</p>
        <h1 className="font-display text-4xl mt-3 mb-10">Orders</h1>
        {loading ? (
          <p className="text-champagne/50 text-sm">Loading…</p>
        ) : orders.length === 0 ? (
          <p className="text-champagne/50 text-sm">No orders yet.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((o) => (
              <div key={o.id} className="border border-gold/15 p-6">
                <div className="flex flex-wrap justify-between gap-2 text-sm text-champagne/60">
                  <span>Order #{o.id.slice(0, 8)}</span>
                  <span>{o.paymentMethod === "cod" ? "Cash on Delivery" : `Paid Online (${o.paymentStatus})`}</span>
                </div>

                <div className="mt-4 divide-y divide-gold/10">
                  {o.items.map((i, idx) => (
                    <div key={idx} className="py-2.5 flex justify-between text-sm text-champagne/85">
                      <span>{i.name} {i.size ? `(${i.size})` : ""} × {i.qty}</span>
                      <span>{CURRENCY_SYMBOL}{(i.price * i.qty).toLocaleString("en-IN")}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 text-sm text-champagne/80 bg-ivory/[0.03] border border-gold/10 p-3.5">
                  <p>{o.address?.name} · {o.address?.phone}</p>
                  <p>{o.address?.line1}, {o.address?.city}, {o.address?.state} - {o.address?.pincode}</p>
                </div>

                <div className="mt-4 flex justify-between items-center">
                  <span className="font-display text-xl text-gold-bright">{CURRENCY_SYMBOL}{o.total.toLocaleString("en-IN")}</span>
                  <select
                    value={o.orderStatus}
                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    className="border border-gold/25 bg-ink text-ivory text-sm px-3.5 py-2.5 capitalize focus:outline-none focus:border-gold"
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminGuard>
  );
}
