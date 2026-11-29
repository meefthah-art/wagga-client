"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/hooks/useApi";

export default function PayButton({ bookingId, className = "btn btn-primary btn-sm" }) {
  const [loading, setLoading] = useState(false);

  async function pay() {
    setLoading(true);
    try {
      const { url } = await api("/payments/checkout", { method: "POST", body: { bookingId } });
      window.location.href = url; // go to Stripe Checkout
    } catch (e) {
      toast.error(e.message);
      setLoading(false);
    }
  }

  return (
    <button onClick={pay} disabled={loading} className={className}>
      {loading ? <><span className="loading loading-spinner loading-xs" /> Opening Stripe</> : "Pay Now"}
    </button>
  );
}
