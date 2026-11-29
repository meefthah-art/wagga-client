"use client";
import { useApi } from "@/hooks/useApi";
import { Empty, StatusBadge, TableSkeleton, fmtDate } from "@/components/Ui";

export default function Transactions() {
  const { data, loading, error } = useApi("/admin/transactions");
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Transactions</h1>
      {loading ? <TableSkeleton /> : error ? <p className="alert alert-error">{error}</p> : data.length === 0 ? <Empty title="No payments yet" text="Paid bookings will appear here." /> : (
        <div className="overflow-x-auto rounded-box bg-base-100 ring-1 ring-base-300">
          <table className="table">
            <thead><tr><th>Customer</th><th>Destination</th><th>Amount</th><th>Currency</th><th>Stripe session</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {data.map((t) => (
                <tr key={t._id}>
                  <td>{t.customer}</td>
                  <td>{t.destinationName}</td>
                  <td>{t.amount}</td>
                  <td className="uppercase">{t.currency}</td>
                  <td className="font-mono text-xs">...{t.stripeSessionId.slice(-10)}</td>
                  <td><StatusBadge value={t.status} /></td>
                  <td>{fmtDate(t.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
