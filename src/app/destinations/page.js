import { Suspense } from "react";
import DestinationsExplorer from "@/components/DestinationsExplorer";
import CardSkeleton from "@/components/CardSkeleton";

export const metadata = { title: "Destinations" };

export default function DestinationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-bold">Destinations</h1>
      <p className="mb-8 mt-2 max-w-xl text-base-content/70">Nine places across Rangamati, Bandarban and Khagrachhari. Search, filter by district or sort by price.</p>
      <Suspense fallback={<CardSkeleton />}>
        <DestinationsExplorer />
      </Suspense>
    </div>
  );
}
