import DashboardShell from "@/components/DashboardShell";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Admin" };

export default async function AdminLayout({ children }) {
  await requireRole("admin", "/admin");
  return (
    <DashboardShell
      title="Admin"
      links={[
        { href: "/admin", label: "Overview" },
        { href: "/admin/destinations", label: "Manage Destinations" },
        { href: "/admin/bookings", label: "Manage Bookings" },
        { href: "/admin/users", label: "Manage Users" },
        { href: "/admin/transactions", label: "Transactions" },
        { href: "/admin/profile", label: "My Profile" },
      ]}
    >
      {children}
    </DashboardShell>
  );
}
