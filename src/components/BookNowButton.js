"use client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";

export default function BookNowButton({ id, className = "btn btn-primary btn-sm" }) {
  const router = useRouter();
  const { data: session } = useSession();

  function go(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!session) return router.push(`/signin?redirect=${encodeURIComponent(`/booking/${id}`)}`);
    if (session.user.role === "admin") return toast.error("Admins cannot book trips.");
    router.push(`/booking/${id}`);
  }

  return <button onClick={go} className={className}>Booking now</button>;
}
