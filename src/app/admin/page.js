"use client";
import { useApi } from "@/hooks/useApi";
import { StatsGrid } from "@/components/Ui";

export default function AdminOverview() {
  const { data, loading, error } = useApi("/admin/stats");
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Admin overview</h1>
      {loading ? <div className="skeleton h-40 w-full" /> : error ? <p className="alert alert-error">{error}</p> : (
        <StatsGrid items={[["Total users", data.totalUsers], ["Total destinations", data.totalDestinations], ["Total bookings", data.totalBookings], ["Pending bookings", data.pending], ["Confirmed bookings", data.confirmed], ["Successful payments", data.payments]]} />
      )}
    </div>
  );
}
