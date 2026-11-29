"use client";
import toast from "react-hot-toast";
import { signIn } from "@/lib/auth-client";

export default function SocialButtons({ callbackURL = "/" }) {
  async function go(provider) {
    const { error } = await signIn.social({ provider, callbackURL, errorCallbackURL: "/signin" });
    if (error) toast.error(error.message || "Could not start sign in.");
  }
  return (
    <div className="grid gap-2">
      <button type="button" className="btn btn-outline" onClick={() => go("google")}>Continue with Google</button>
      <button type="button" className="btn btn-outline" onClick={() => go("github")}>Continue with GitHub</button>
    </div>
  );
}
