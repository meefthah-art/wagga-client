"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { api, uploadImage } from "@/hooks/useApi";
import { authClient, useSession } from "@/lib/auth-client";

export default function ProfileForm() {
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const [f, setF] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  if (isPending || !user) return <div className="skeleton h-72 w-full max-w-lg" />;
  const form = f || { name: user.name || "", phone: user.phone || "", image: user.image || "" };
  const set = (k, v) => setF({ ...form, [k]: v });

  async function pick(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      set("image", await uploadImage(file));
      toast.success("Photo uploaded. Press Save changes.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api("/profile", { method: "PATCH", body: form });
      await authClient.getSession({ query: { disableCookieCache: true } });
      toast.success("Profile updated");
      window.location.reload();
    } catch (err) {
      toast.error(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="max-w-lg space-y-4 rounded-box bg-base-100 p-6 ring-1 ring-base-300">
      <div className="flex items-center gap-4">
        {form.image ? <img src={form.image} alt="Profile" referrerPolicy="no-referrer" className="h-20 w-20 rounded-full object-cover" /> : <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl text-primary-content">{form.name?.[0]}</div>}
        <input type="file" accept="image/*" className="file-input file-input-bordered file-input-sm w-full" onChange={pick} />
        {uploading && <span className="loading loading-spinner" />}
      </div>
      <label className="form-control"><span className="label-text mb-1">Name</span><input required className="input input-bordered" value={form.name} onChange={(e) => set("name", e.target.value)} /></label>
      <label className="form-control"><span className="label-text mb-1">Email</span><input disabled className="input input-bordered" value={user.email} /></label>
      <label className="form-control"><span className="label-text mb-1">Phone</span><input className="input input-bordered" value={form.phone} onChange={(e) => set("phone", e.target.value)} /></label>
      <button className="btn btn-primary" disabled={saving || uploading}>{saving ? <span className="loading loading-spinner" /> : "Save changes"}</button>
    </form>
  );
}
