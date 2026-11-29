import Link from "next/link";
import { apiGet } from "@/lib/api";
import Gallery from "@/components/Gallery";
import BookNowButton from "@/components/BookNowButton";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { data, ok } = await apiGet(`/destinations/${id}`);
  return { title: ok ? data.name : "Destination" };
}

export default async function DestinationDetails({ params }) {
  const { id } = await params;
  const { ok, data, status } = await apiGet(`/destinations/${id}`);

  if (!ok) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">{status === 404 ? "Destination not found" : "Cannot open this destination"}</h1>
        <p className="mt-2 text-base-content/70">{data?.message || "Something went wrong."}</p>
        <Link href="/destinations" className="btn btn-primary mt-6">See all destinations</Link>
      </div>
    );
  }

  const facts = [
    ["Best time to visit", data.bestTime],
    ["How to go", data.howToGo],
    ["What to carry", data.whatToCarry],
  ].filter(([, v]) => v);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/destinations" className="text-sm text-primary">&larr; All destinations</Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="text-4xl font-bold">{data.name}</h1>
        <span className="badge badge-secondary">{data.district}</span>
      </div>
      <p className="mt-3 max-w-2xl text-lg text-base-content/80">{data.shortDescription}</p>

      <section className="mt-8">
        <Gallery images={data.images} name={data.name} />
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <BookNowButton id={id} className="btn btn-primary btn-lg" />
          <p><span className="text-2xl font-bold text-primary">${data.pricePerPerson}</span> per person</p>
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold">About this place</h2>
          <p className="mt-2 leading-relaxed text-base-content/80">{data.description}</p>
        </div>
        <dl className="space-y-4 rounded-box bg-base-100 p-5 ring-1 ring-base-300">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="font-semibold text-primary">{k}</dt>
              <dd className="text-sm text-base-content/80">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
