"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import toast from "react-hot-toast";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { createOrder } from "@/lib/orders";
import { CURRENCY_SYMBOL, STORE_NAME } from "@/lib/constants";

const inputClass =
  "border border-gold/25 bg-ivory/[0.03] px-3.5 py-3 text-sm text-ivory placeholder:text-champagne/30 focus:outline-none focus:border-gold";

export default function CheckoutPage() {
  const { items, subtotal, clearCart, hydrated } = useCart();
  const { user, profile } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    name: profile?.displayName || "",
    phone: profile?.phone?.replace("+91", "") || "",
    line1: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [method, setMethod] = useState("cod");
  const [placing, setPlacing] = useState(false);

  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const { name, phone, line1, city, state, pincode } = form;
    if (!name || !phone || !line1 || !city || !state || !pincode) {
      toast.error("Please fill in every field");
      return false;
    }
    if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
      toast.error("Enter a valid 10-digit mobile number");
      return false;
    }
    if (!/^\d{6}$/.test(pincode)) {
      toast.error("Enter a valid 6-digit pincode");
      return false;
    }
    return true;
  };

  const buildOrderPayload = (paymentExtra) => ({
    userId: user?.uid || null,
    items: items.map((i) => ({
      productId: i.productId,
      name: i.name,
      price: i.price,
      qty: i.qty,
      size: i.size,
    })),
    address: { ...form },
    total: subtotal,
    paymentMethod: method,
    ...paymentExtra,
  });

  const placeCodOrder = async () => {
    const orderId = await createOrder(buildOrderPayload({ paymentStatus: "pending" }));
    clearCart();
    toast.success("Order placed!");
    router.push(`/orders?justPlaced=${orderId}`);
  };

  const placeOnlineOrder = async () => {
    const res = await fetch("/api/razorpay/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: subtotal, receipt: `order_${Date.now()}` }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not start payment");

    const rzp = new window.Razorpay({
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: data.order.amount,
      currency: "INR",
      name: STORE_NAME,
      description: "Order payment",
      order_id: data.order.id,
      prefill: { name: form.name, contact: form.phone },
      handler: async function (response) {
        const verifyRes = await fetch("/api/razorpay/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });
        const verifyData = await verifyRes.json();
        if (!verifyData.verified) {
          toast.error("Payment verification failed. Please contact support.");
          return;
        }
        const orderId = await createOrder(
          buildOrderPayload({
            paymentStatus: "paid",
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
          })
        );
        clearCart();
        toast.success("Payment successful — order placed!");
        router.push(`/orders?justPlaced=${orderId}`);
      },
      theme: { color: "#C6A15B" },
    });
    rzp.on("payment.failed", () => toast.error("Payment failed. Please try again."));
    rzp.open();
  };

  const handlePlaceOrder = async () => {
    if (!hydrated || items.length === 0) return;
    if (!validate()) return;
    setPlacing(true);
    try {
      if (method === "cod") {
        await placeCodOrder();
      } else {
        await placeOnlineOrder();
      }
    } catch (e) {
      toast.error(e.message || "Something went wrong");
    } finally {
      setPlacing(false);
    }
  };

  if (hydrated && items.length === 0) {
    return <p className="text-center text-champagne/50 py-28 font-display text-lg">Your cart is empty.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <h1 className="font-display text-4xl mb-10">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-[11px] uppercase tracking-widest text-gold mb-4">Delivery Address</h2>
          <div className="flex flex-col gap-3">
            <input className={inputClass} placeholder="Full Name" value={form.name} onChange={setField("name")} />
            <input className={inputClass} placeholder="Mobile Number" value={form.phone} onChange={setField("phone")} />
            <textarea className={inputClass} rows={3} placeholder="House / street / locality" value={form.line1} onChange={setField("line1")} />
            <div className="grid grid-cols-2 gap-3">
              <input className={inputClass} placeholder="City" value={form.city} onChange={setField("city")} />
              <input className={inputClass} placeholder="State" value={form.state} onChange={setField("state")} />
            </div>
            <input className={inputClass} placeholder="Pincode" value={form.pincode} onChange={setField("pincode")} />
          </div>

          <h2 className="text-[11px] uppercase tracking-widest text-gold mt-9 mb-4">Payment Method</h2>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-3 border border-gold/25 px-4 py-3.5 cursor-pointer hover:border-gold/50 transition-colors">
              <input type="radio" checked={method === "cod"} onChange={() => setMethod("cod")} />
              <span className="text-sm">Cash on Delivery</span>
            </label>
            <label className="flex items-center gap-3 border border-gold/25 px-4 py-3.5 cursor-pointer hover:border-gold/50 transition-colors">
              <input type="radio" checked={method === "online"} onChange={() => setMethod("online")} />
              <span className="text-sm">Pay Online (Card / UPI / Netbanking)</span>
            </label>
          </div>
        </div>

        <div>
          <h2 className="text-[11px] uppercase tracking-widest text-gold mb-4">Order Summary</h2>
          <div className="border border-gold/15 divide-y divide-gold/10">
            {items.map((i) => (
              <div key={`${i.productId}-${i.size}`} className="flex justify-between px-4 py-3.5 text-sm">
                <span className="text-champagne/85">{i.name} {i.size ? `(${i.size})` : ""} × {i.qty}</span>
                <span>{CURRENCY_SYMBOL}{(i.price * i.qty).toLocaleString("en-IN")}</span>
              </div>
            ))}
            <div className="flex justify-between px-4 py-5 font-display text-xl text-gold-bright">
              <span>Total</span>
              <span>{CURRENCY_SYMBOL}{subtotal.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <button
            disabled={placing}
            onClick={handlePlaceOrder}
            className="mt-7 w-full bg-gradient-to-br from-gold-bright to-gold text-ink py-3.5 text-xs uppercase tracking-[0.14em] font-medium hover:shadow-[0_6px_24px_rgba(198,161,91,0.3)] transition-all disabled:opacity-60"
          >
            {placing ? "Placing Order…" : method === "cod" ? "Place Order" : "Pay & Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
}
