import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-display font-bold text-primary">404</p>
      <h1 className="mt-3 text-2xl font-bold">This trail does not exist</h1>
      <p className="mt-2 text-base-content/70">The page you opened is missing or the link is wrong.</p>
      <Link href="/" className="btn btn-primary mt-6">Back to home</Link>
    </div>
  );
}
