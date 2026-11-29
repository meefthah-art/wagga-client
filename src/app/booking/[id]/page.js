import Link from "next/link";
import { redirect } from "next/navigation";
import BookingForm from "@/components/BookingForm";
import { apiGet } from "@/lib/api";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Book your trip" };

export default async function BookingPage({ params }) {
  const { id } = await params;
  const session = await requireRole(null, `/booking/${id}`);
  if (session.user.role === "admin") redirect("/admin");
  if (session.user.isBlocked) redirect("/dashboard");

  const { ok, data } = await apiGet(`/destinations/${id}`);
  if (!ok)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Cannot book this place</h1>
        <p className="mt-2">{data?.message}</p>
        <Link href="/destinations" className="btn btn-primary mt-6">See destinations</Link>
      </div>
    );

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-2">
      <div>
        <img src={data.coverImage} alt={data.name} className="aspect-[4/3] w-full rounded-box object-cover" />
        <h1 className="mt-4 text-3xl font-bold">{data.name}</h1>
        <span className="badge badge-secondary mt-2">{data.district}</span>
        <p className="mt-3 text-base-content/75">{data.shortDescription}</p>
      </div>
      <BookingForm destination={{ _id: id, name: data.name, pricePerPerson: data.pricePerPerson }} />
    </div>
  );
}
