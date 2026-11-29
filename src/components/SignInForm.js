"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import SocialButtons from "./SocialButtons";
import { authClient, signIn } from "@/lib/auth-client";

const errorMessages = {
  email_not_found: "GitHub did not share your email. Make an email public on GitHub or use Google.",
  unable_to_get_user_info: "We could not read your account details. Try again.",
  access_denied: "Sign in was cancelled.",
};

export default function SignInForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get("redirect");
  const target = redirect && redirect.startsWith("/") && !redirect.startsWith("//") ? redirect : "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [needsVerify, setNeedsVerify] = useState(false);

  useEffect(() => {
    const e = params.get("error");
    if (e) toast.error(errorMessages[e] || "Sign in failed. Please try again.");
  }, [params]);

  async function submit(ev) {
    ev.preventDefault();
    setLoading(true);
    setNeedsVerify(false);
    const { error } = await signIn.email({ email, password });
    setLoading(false);
    if (error) {
      if (error.status === 403) {
        setNeedsVerify(true);
        return toast.error("Verify your email first. We sent you a new link.");
      }
      return toast.error(error.message || "Wrong email or password.");
    }
    toast.success("Welcome back!");
    router.push(target);
    router.refresh();
  }

  async function resend() {
    const { error } = await authClient.sendVerificationEmail({ email, callbackURL: "/" });
    error ? toast.error(error.message || "Could not send the email.") : toast.success("Verification email sent. Check your inbox.");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-box bg-base-100 p-6 shadow-sm ring-1 ring-base-300">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <form onSubmit={submit} className="mt-5 space-y-3">
          <input type="email" required placeholder="Email" className="input input-bordered w-full" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" required placeholder="Password" className="input input-bordered w-full" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="btn btn-primary w-full" disabled={loading}>{loading ? <span className="loading loading-spinner" /> : "Sign in"}</button>
        </form>
        {needsVerify && <button onClick={resend} className="btn btn-link btn-sm mt-2 px-0">Resend verification email</button>}
        <div className="divider text-xs">or</div>
        <SocialButtons callbackURL={target} />
        <p className="mt-5 text-center text-sm">New to Wagga? <Link className="link link-primary" href="/signup">Create an account</Link></p>
      </div>
    </div>
  );
}
