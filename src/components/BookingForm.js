"use client";
import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import PayButton from "./PayButton";
import { api } from "@/hooks/useApi";

export default function BookingForm({ destination }) {
  const today = new Date().toISOString().slice(0, 10);
  const [f, setF] = useState({ travelDate: "", people: 1, phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const total = Math.round(destination.pricePerPerson * (Number(f.people) || 0) * 100) / 100;

  async function submit(ev) {
    ev.preventDefault();
    setLoading(true);
    try {
      const b = await api("/bookings", { method: "POST", body: { ...f, people: Number(f.people), destinationId: destination._id } });
      setBooking(b);
      toast.success("Booking saved. Pay now to confirm it.");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  }

  if (booking)
    return (
      <div className="rounded-box bg-base-100 p-6 ring-1 ring-base-300">
        <h2 className="text-xl font-bold">Booking saved</h2>
        <p className="mt-2 text-sm text-base-content/75">Status: pending, payment: unpaid. Pay now to confirm your trip to {destination.name}.</p>
        <p className="mt-3 text-2xl font-bold text-primary">${booking.totalPrice}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <PayButton bookingId={String(booking._id)} className="btn btn-primary" />
          <Link href="/dashboard/bookings" className="btn btn-outline">My Bookings</Link>
        </div>
        <p className="mt-4 text-xs text-base-content/60">Test card: 4242 4242 4242 4242, any future date, any CVC.</p>
      </div>
    );

  return (
    <form onSubmit={submit} className="space-y-4 rounded-box bg-base-100 p-6 ring-1 ring-base-300">
      <label className="form-control">
        <span className="label-text mb-1">Travel date</span>
        <input type="date" required min={today} className="input input-bordered" value={f.travelDate} onChange={set("travelDate")} />
      </label>
      <label className="form-control">
        <span className="label-text mb-1">Number of people (1 to 20)</span>
        <input type="number" required min={1} max={20} className="input input-bordered" value={f.people} onChange={set("people")} />
      </label>
      <label className="form-control">
        <span className="label-text mb-1">Phone number</span>
        <input type="tel" required placeholder="01XXXXXXXXX" className="input input-bordered" value={f.phone} onChange={set("phone")} />
      </label>
      <label className="form-control">
        <span className="label-text mb-1">Message (optional)</span>
        <textarea rows={3} maxLength={500} className="textarea textarea-bordered" value={f.message} onChange={set("message")} />
      </label>
      <div className="flex items-center justify-between rounded-box bg-base-200 p-4">
        <span className="text-sm">${destination.pricePerPerson} x {Number(f.people) || 0} people</span>
        <span className="text-2xl font-bold text-primary">${total}</span>
      </div>
      <button className="btn btn-primary w-full" disabled={loading}>{loading ? <span className="loading loading-spinner" /> : "Book this trip"}</button>
    </form>
  );
}
