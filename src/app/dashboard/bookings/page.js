"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { api, useApi } from "@/hooks/useApi";
import PayButton from "@/components/PayButton";
import ConfirmButton from "@/components/ConfirmButton";
import { Empty, StatusBadge, TableSkeleton, fmtDate } from "@/components/Ui";

export default function MyBookings() {
  const { data, loading, error, reload } = useApi("/bookings/mine");

  async function cancel(id) {
    try {
      await api(`/bookings/${id}/cancel`, { method: "PATCH" });
      toast.success("Booking cancelled");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">My Bookings</h1>
      {loading ? <TableSkeleton /> : error ? <p className="alert alert-error">{error}</p> : data.length === 0 ? (
        <div><Empty title="No bookings yet" text="Pick a place and book your first trip." /><Link href="/destinations" className="btn btn-primary mt-4">Explore destinations</Link></div>
      ) : (
        <div className="overflow-x-auto rounded-box bg-base-100 ring-1 ring-base-300">
          <table className="table">
            <thead><tr><th>Destination</th><th>Travel date</th><th>People</th><th>Total</th><th>Status</th><th>Payment</th><th /></tr></thead>
            <tbody>
              {data.map((b) => (
                <tr key={b._id}>
                  <td className="font-medium">{b.destinationName || "Removed place"}</td>
                  <td>{fmtDate(b.travelDate)}</td>
                  <td>{b.people}</td>
                  <td>${b.totalPrice}</td>
                  <td><StatusBadge value={b.status} /></td>
                  <td><StatusBadge value={b.paymentStatus} /></td>
                  <td className="flex gap-2">
                    {b.status === "pending" && b.paymentStatus === "unpaid" && (
                      <>
                        <PayButton bookingId={b._id} className="btn btn-primary btn-xs" />
                        <ConfirmButton title="Cancel this booking?" text="This unpaid booking will be cancelled." confirmLabel="Cancel booking" onConfirm={() => cancel(b._id)}>Cancel</ConfirmButton>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
