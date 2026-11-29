import Link from "next/link";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#1F5F46" />
        <path d="M3 24 L12 11 L18 19 L22 14 L29 24 Z" fill="#F6EFE0" />
        <path d="M3 27 H29" stroke="#2A7F9E" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className={light ? "text-sand" : "text-primary"}>Wagga</span>
    </Link>
  );
}
