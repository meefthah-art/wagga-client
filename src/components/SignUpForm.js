"use client";
import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import SocialButtons from "./SocialButtons";
import { authClient, signUp } from "@/lib/auth-client";
import { uploadImage } from "@/hooks/useApi";

const strong = (p) => p.length >= 6 && /[A-Z]/.test(p) && /[a-z]/.test(p);

export default function SignUpForm() {
  const [f, setF] = useState({ name: "", email: "", password: "", image: "" });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [sentTo, setSentTo] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function pickFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      setF((p) => ({ ...p }));
      const url = await uploadImage(file);
      setF((p) => ({ ...p, image: url }));
      toast.success("Photo uploaded");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function submit(ev) {
    ev.preventDefault();
    if (!strong(f.password)) return toast.error("Password needs 6+ characters, one uppercase and one lowercase letter.");
    setLoading(true);
    const { error } = await signUp.email({ name: f.name, email: f.email, password: f.password, image: f.image || undefined, callbackURL: "/" });
    setLoading(false);
    if (error) return toast.error(error.message || "Sign up failed.");
    setSentTo(f.email);
  }

  async function resend() {
    const { error } = await authClient.sendVerificationEmail({ email: sentTo, callbackURL: "/" });
    error ? toast.error(error.message || "Could not send the email.") : toast.success("Verification email sent again.");
  }

  if (sentTo)
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="rounded-box bg-base-100 p-8 ring-1 ring-base-300">
          <h1 className="text-2xl font-bold">Check your inbox</h1>
          <p className="mt-3">We sent a verification link to <b>{sentTo}</b>. Please check your inbox. You can sign in after you click the link.</p>
          <button onClick={resend} className="btn btn-outline btn-primary mt-6">Resend verification email</button>
          <p className="mt-4 text-sm"><Link href="/signin" className="link link-primary">Go to sign in</Link></p>
        </div>
      </div>
    );

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-box bg-base-100 p-6 shadow-sm ring-1 ring-base-300">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <form onSubmit={submit} className="mt-5 space-y-3">
          <input required placeholder="Full name" className="input input-bordered w-full" value={f.name} onChange={set("name")} />
          <input type="email" required placeholder="Email (a real address)" className="input input-bordered w-full" value={f.email} onChange={set("email")} />
          <div>
            <input type="password" required placeholder="Password" className="input input-bordered w-full" value={f.password} onChange={set("password")} />
            <p className={`mt-1 text-xs ${f.password && !strong(f.password) ? "text-error" : "text-base-content/60"}`}>At least 6 characters, one uppercase and one lowercase letter.</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Profile photo (upload or paste a link)</label>
            <input type="file" accept="image/*" className="file-input file-input-bordered w-full" onChange={pickFile} />
            <input type="url" placeholder="https://image-link" className="input input-bordered w-full" value={f.image} onChange={set("image")} />
            {uploading && <span className="loading loading-spinner loading-sm" />}
            {f.image && <img src={f.image} alt="Profile preview" className="h-16 w-16 rounded-full object-cover" />}
          </div>
          <button className="btn btn-primary w-full" disabled={loading || uploading}>{loading ? <span className="loading loading-spinner" /> : "Sign up"}</button>
        </form>
        <div className="divider text-xs">or</div>
        <SocialButtons />
        <p className="mt-5 text-center text-sm">Already have an account? <Link className="link link-primary" href="/signin">Sign in</Link></p>
      </div>
    </div>
  );
}
