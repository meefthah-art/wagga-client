"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/hooks/useApi";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const r = await api("/contact", { method: "POST", body: f });
      toast.success(r.message);
      setF({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-box bg-base-100 p-6 ring-1 ring-base-300">
      <input required placeholder="Your name" className="input input-bordered w-full" value={f.name} onChange={set("name")} />
      <input required type="email" placeholder="Your email" className="input input-bordered w-full" value={f.email} onChange={set("email")} />
      <textarea required rows={5} maxLength={1000} placeholder="Your message" className="textarea textarea-bordered w-full" value={f.message} onChange={set("message")} />
      <button className="btn btn-primary w-full" disabled={loading}>{loading ? <span className="loading loading-spinner" /> : "Send message"}</button>
    </form>
  );
}
