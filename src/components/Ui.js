export function StatusBadge({ value }) {
  const color = { pending: "badge-warning", confirmed: "badge-success", cancelled: "badge-error", paid: "badge-success", unpaid: "badge-ghost", succeeded: "badge-success" }[value] || "badge-ghost";
  return <span className={`badge ${color} badge-sm`}>{value}</span>;
}

export function StatCard({ label, value }) {
  return (
    <div className="rounded-box bg-base-100 p-5 ring-1 ring-base-300">
      <p className="text-sm text-base-content/70">{label}</p>
      <p className="mt-1 font-display text-3xl font-bold text-primary">{value}</p>
    </div>
  );
}

export function StatsGrid({ items }) {
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map(([l, v]) => <StatCard key={l} label={l} value={v} />)}</div>;
}

export function TableSkeleton() {
  return <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-12 w-full" />)}</div>;
}

export function Empty({ title, text }) {
  return (
    <div className="rounded-box bg-base-100 p-10 text-center ring-1 ring-base-300">
      <p className="font-semibold">{title}</p>
      <p className="text-sm text-base-content/70">{text}</p>
    </div>
  );
}

export const fmtDate = (d) => new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
