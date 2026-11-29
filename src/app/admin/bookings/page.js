"use client";
import toast from "react-hot-toast";
import { api, useApi } from "@/hooks/useApi";
import ConfirmButton from "@/components/ConfirmButton";
import { Empty, StatusBadge, TableSkeleton, fmtDate } from "@/components/Ui";

export default function ManageBookings() {
  const { data, loading, error, reload } = useApi("/admin/bookings");

  async function cancel(id) {
    try {
      await api(`/admin/bookings/${id}/cancel`, { method: "PATCH" });
      toast.success("Booking cancelled");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Manage Bookings</h1>
      {loading ? <TableSkeleton /> : error ? <p className="alert alert-error">{error}</p> : data.length === 0 ? <Empty title="No bookings yet" text="Bookings will appear here." /> : (
        <div className="overflow-x-auto rounded-box bg-base-100 ring-1 ring-base-300">
          <table className="table">
            <thead><tr><th>Traveller</th><th>Destination</th><th>Date</th><th>People</th><th>Total</th><th>Status</th><th>Payment</th><th /></tr></thead>
            <tbody>
              {data.map((b) => (
                <tr key={b._id}>
                  <td><div className="font-medium">{b.userName}</div><div className="text-xs opacity-60">{b.userEmail}</div></td>
                  <td>{b.destinationName || "Removed place"}</td>
                  <td>{fmtDate(b.travelDate)}</td>
                  <td>{b.people}</td>
                  <td>${b.totalPrice}</td>
                  <td><StatusBadge value={b.status} /></td>
                  <td><StatusBadge value={b.paymentStatus} /></td>
                  <td>{b.status !== "cancelled" && <ConfirmButton title="Cancel this booking?" text={b.paymentStatus === "paid" ? "This booking is paid. Cancelling does not refund it automatically. Refund in the Stripe Dashboard." : "The traveller will see it as cancelled."} confirmLabel="Cancel booking" onConfirm={() => cancel(b._id)}>Cancel</ConfirmButton>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
