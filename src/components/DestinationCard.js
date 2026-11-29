import Link from "next/link";
import BookNowButton from "./BookNowButton";

export default function DestinationCard({ d }) {
  const id = String(d._id);
  return (
    <article className="card relative h-full overflow-hidden bg-base-100 shadow-sm ring-1 ring-base-300">
      {/* the whole card opens the details page */}
      <Link href={`/destinations/${id}`} className="absolute inset-0 z-0" aria-label={`Open ${d.name}`} />
      <figure className="aspect-[4/3] w-full bg-base-300">
        <img src={d.coverImage} alt={d.name} loading="lazy" className="h-full w-full object-cover" />
      </figure>
      <div className="card-body flex-1 gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold leading-snug line-clamp-1">{d.name}</h3>
          <span className="badge badge-secondary badge-sm shrink-0">{d.district}</span>
        </div>
        <p className="line-clamp-2 min-h-[2.5rem] text-sm text-base-content/70">{d.shortDescription}</p>
        <p className="mt-auto pt-1 text-sm"><span className="text-lg font-bold text-primary">${d.pricePerPerson}</span> / person</p>
        <div className="relative z-10 mt-1 grid grid-cols-2 gap-2">
          <Link href={`/destinations/${id}`} className="btn btn-outline btn-primary btn-sm">View Photos</Link>
          <BookNowButton id={id} />
        </div>
      </div>
    </article>
  );
}
