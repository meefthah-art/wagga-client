import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-16 bg-neutral text-neutral-content">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-3 max-w-xs text-sm opacity-80">
            Trips to Rangamati, Bandarban and Khagrachhari. Pick a place, book a
            date and pay online.
          </p>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Quick links</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li>
              <Link href="/destinations">Destinations</Link>
            </li>
            <li>
              <Link href="/travel-tips">Travel Tips</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/portfolio">Developer Portfolio</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">Contact</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Chattogram, Bangladesh</li>
            <li>hello@wagga.example</li>
            <li className="flex gap-4 pt-1">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">
                YouTube
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs opacity-70">
        &copy; {new Date().getFullYear()} Wagga. All rights reserved.
      </div>
    </footer>
  );
}
