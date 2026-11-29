"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { api } from "@/hooks/useApi";

// This page only READS the status. The webhook changes it.
export default function PaymentStatus() {
  const id = useSearchParams().get("booking_id");
  const [state, setState] = useState({ phase: "checking" });

  useEffect(() => {
    if (!id) return setState({ phase: "error", message: "Booking ID is missing." });
    let tries = 0;
    let timer;
    async function check() {
      try {
        const s = await api(`/payments/status/${id}`);
        if (s.paymentStatus === "paid") return setState({ phase: "paid" });
        if (++tries >= 10) return setState({ phase: "waiting" });
        timer = setTimeout(check, 2000); // wait for the webhook
      } catch (e) {
        setState({ phase: "error", message: e.message });
      }
    }
    check();
    return () => clearTimeout(timer);
  }, [id]);

  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <div className="rounded-box bg-base-100 p-8 ring-1 ring-base-300">
        {state.phase === "checking" && (<><span className="loading loading-spinner loading-lg text-primary" /><p className="mt-4">Confirming your payment...</p></>)}
        {state.phase === "paid" && (<><h1 className="text-2xl font-bold text-success">Payment received</h1><p className="mt-2">Your booking is confirmed. Have a great trip!</p></>)}
        {state.phase === "waiting" && (<><h1 className="text-2xl font-bold">Payment is processing</h1><p className="mt-2">Stripe has not confirmed it yet. Check My Bookings in a minute.</p></>)}
        {state.phase === "error" && (<><h1 className="text-2xl font-bold text-error">Cannot check payment</h1><p className="mt-2">{state.message}</p></>)}
        <Link href="/dashboard/bookings" className="btn btn-primary mt-6">My Bookings</Link>
      </div>
    </div>
  );
}
