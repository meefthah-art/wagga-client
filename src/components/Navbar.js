"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Logo from "./Logo";
import { useSession, signOut } from "@/lib/auth-client";

const links = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/portfolio", label: "Portfolio" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const dash = user?.role === "admin" ? "/admin" : "/dashboard";

  async function handleLogout() {
    await signOut();
    toast.success("Signed out");
    router.push("/");
    router.refresh();
  }

  const nav = links.map((l) => (
    <li key={l.href}>
      <Link href={l.href} className={pathname === l.href ? "font-semibold text-primary" : ""}>{l.label}</Link>
    </li>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/95 backdrop-blur">
      <div className="navbar mx-auto max-w-7xl px-4">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <button tabIndex={0} className="btn btn-ghost btn-square" aria-label="Open menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
            <ul tabIndex={0} className="menu dropdown-content z-50 mt-3 w-52 rounded-box bg-base-100 p-2 shadow">{nav}</ul>
          </div>
          <Logo />
        </div>
        <div className="navbar-center hidden lg:flex"><ul className="menu menu-horizontal gap-1">{nav}</ul></div>
        <div className="navbar-end gap-2">
          {isPending ? (
            <div className="skeleton h-10 w-10 rounded-full" />
          ) : user ? (
            <div className="dropdown dropdown-end">
              <button tabIndex={0} className="btn btn-ghost btn-circle avatar" aria-label="Account menu">
                <div className="w-10 rounded-full bg-primary text-primary-content">
                  {user.image ? <img src={user.image} alt={user.name} referrerPolicy="no-referrer" /> : <span className="flex h-full items-center justify-center font-bold">{user.name?.[0]?.toUpperCase()}</span>}
                </div>
              </button>
              <ul tabIndex={0} className="menu dropdown-content z-50 mt-3 w-56 rounded-box bg-base-100 p-2 shadow">
                <li className="menu-title truncate">{user.name}</li>
                <li><Link href={dash}>Dashboard</Link></li>
                <li><button onClick={handleLogout}>Logout</button></li>
              </ul>
            </div>
          ) : (
            <>
              <Link href="/signin" className="btn btn-ghost btn-sm">Sign In</Link>
              <Link href="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
