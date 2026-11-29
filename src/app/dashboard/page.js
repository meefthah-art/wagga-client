"use client";
import { useApi } from "@/hooks/useApi";
import { StatsGrid } from "@/components/Ui";

export default function Overview() {
  const { data, loading, error } = useApi("/bookings/mine/stats");
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Overview</h1>
      {loading ? <div className="skeleton h-32 w-full" /> : error ? <p className="alert alert-error">{error}</p> : (
        <StatsGrid items={[["Total bookings", data.total], ["Pending", data.pending], ["Confirmed", data.confirmed], ["Cancelled", data.cancelled]]} />
      )}
    </div>
  );
}
