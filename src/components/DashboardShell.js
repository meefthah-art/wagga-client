"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardShell({ title, links, children }) {
  const pathname = usePathname();
  const menu = (
    <ul className="menu w-64 gap-1 p-4">
      <li className="menu-title">{title}</li>
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className={pathname === l.href ? "active" : ""}>{l.label}</Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="drawer lg:drawer-open">
      <input id="dash-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content min-h-[70vh] p-4 md:p-8">
        <label htmlFor="dash-drawer" className="btn btn-outline btn-sm mb-4 lg:hidden">Menu</label>
        {children}
      </div>
      <div className="drawer-side z-30">
        <label htmlFor="dash-drawer" aria-label="close sidebar" className="drawer-overlay" />
        <div className="min-h-full bg-base-100 ring-1 ring-base-300">{menu}</div>
      </div>
    </div>
  );
}
