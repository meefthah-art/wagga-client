import Link from "next/link";
import HeroScene from "@/components/HeroScene";
import DestinationCard from "@/components/DestinationCard";
import { apiGet } from "@/lib/api";

const districts = [
  { name: "Rangamati", text: "Lake, hanging bridge and waterfalls" },
  { name: "Bandarban", text: "High peaks, clouds and mountain lakes" },
  { name: "Khagrachhari", text: "Caves, valleys and quiet villages" },
];

const reasons = [
  { t: "Pick a date, pay once", d: "Book a place and pay by card in a few clicks. Your booking shows as paid right away." },
  { t: "Photos before you go", d: "Every place has a photo gallery, so you know what to expect." },
  { t: "Clear travel notes", d: "Best time, how to go and what to carry are listed on each place." },
];

export default async function Home() {
  const { data } = await apiGet("/destinations?limit=6");
  const featured = Array.isArray(data) ? data : [];
  const all = await apiGet("/destinations");
  const counts = {};
  (Array.isArray(all.data) ? all.data : []).forEach((d) => (counts[d.district] = (counts[d.district] || 0) + 1));

  return (
    <>
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden">
        <HeroScene />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-20">
          <h1 className="max-w-2xl text-5xl font-bold leading-tight text-neutral md:text-6xl">Hills, clouds and lakes of the Hill Tracts</h1>
          <p className="mt-4 max-w-xl text-lg text-neutral/80">Visit Sajek, Kaptai, Nilgiri, Boga Lake and more. Look at the photos, pick a date and book your trip.</p>
          <Link href="/destinations" className="btn btn-primary btn-lg mt-8">Explore Destinations</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold">Featured destinations</h2>
          <Link href="/destinations" className="link link-primary">See all</Link>
        </div>
        {featured.length === 0 ? (
          <p className="alert">No places yet. Run the seed script on the server to add them.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((d) => <DestinationCard key={d._id} d={d} />)}
          </div>
        )}
      </section>

      <section className="bg-base-100 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-8 text-3xl font-bold">Browse by district</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {districts.map((d, i) => (
              <Link key={d.name} href={`/destinations?district=${d.name}`} className={`rounded-box p-6 text-primary-content transition hover:brightness-110 ${["bg-primary", "bg-secondary", "bg-neutral"][i]}`}>
                <h3 className="text-2xl font-bold">{d.name}</h3>
                <p className="mt-1 text-sm opacity-90">{d.text}</p>
                <p className="mt-6 text-sm font-semibold">{counts[d.name] || 0} places</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="mb-8 text-3xl font-bold">Why travel with Wagga</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.t} className="border-l-4 border-accent pl-4">
              <h3 className="text-lg font-bold">{r.t}</h3>
              <p className="mt-1 text-sm text-base-content/75">{r.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-box bg-base-300 p-6">
          <h3 className="font-bold">Best time to visit</h3>
          <p className="mt-1 text-sm text-base-content/80">Most hills are clearest from November to February. July to September brings clouds and full waterfalls, but roads can be slippery. Read each place page for details.</p>
        </div>
      </section>
    </>
  );
}
