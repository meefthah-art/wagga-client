import Link from "next/link";

export const metadata = { title: "Payment cancelled" };

export default function CancelPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <div className="rounded-box bg-base-100 p-8 ring-1 ring-base-300">
        <h1 className="text-2xl font-bold">Payment cancelled</h1>
        <p className="mt-2">You were not charged. Your booking is still pending, so you can pay later from My Bookings.</p>
        <Link href="/dashboard/bookings" className="btn btn-primary mt-6">My Bookings</Link>
      </div>
    </div>
  );
}
