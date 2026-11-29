import DashboardShell from "@/components/DashboardShell";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Dashboard" };

export default async function TravellerLayout({ children }) {
  const session = await requireRole("traveller", "/dashboard");
  if (session.user.isBlocked)
    return <div className="mx-auto max-w-lg px-4 py-24 text-center"><h1 className="text-2xl font-bold">Your account is blocked</h1><p className="mt-2">Contact us if you think this is a mistake.</p></div>;
  return (
    <DashboardShell title="My dashboard" links={[{ href: "/dashboard", label: "Overview" }, { href: "/dashboard/bookings", label: "My Bookings" }, { href: "/dashboard/profile", label: "My Profile" }]}>
      {children}
    </DashboardShell>
  );
}
