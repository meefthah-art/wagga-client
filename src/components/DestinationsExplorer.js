"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import DestinationCard from "./DestinationCard";
import CardSkeleton from "./CardSkeleton";
import { api } from "@/hooks/useApi";

export default function DestinationsExplorer() {
  const params = useSearchParams();
  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState(params.get("district") || "");
  const [sort, setSort] = useState("");
  const [list, setList] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setList(null);
    setError("");
    const t = setTimeout(async () => {
      const q = new URLSearchParams({ search, district, sort }).toString();
      try {
        setList(await api(`/destinations?${q}`));
      } catch (e) {
        setError(e.message);
        setList([]);
      }
    }, 300); // wait a little while the person types
    return () => clearTimeout(t);
  }, [search, district, sort]);

  return (
    <div>
      <div className="mb-8 grid gap-3 rounded-box bg-base-100 p-4 ring-1 ring-base-300 md:grid-cols-[1fr_200px_220px]">
        <input className="input input-bordered w-full" placeholder="Search by place name" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search destinations" />
        <select className="select select-bordered" value={district} onChange={(e) => setDistrict(e.target.value)} aria-label="Filter by district">
          <option value="">All districts</option>
          <option>Rangamati</option>
          <option>Bandarban</option>
          <option>Khagrachhari</option>
        </select>
        <select className="select select-bordered" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by price">
          <option value="">Newest first</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>

      {list === null ? (
        <CardSkeleton />
      ) : error ? (
        <p className="alert alert-error">{error}</p>
      ) : list.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg font-semibold">No places match your search</p>
          <p className="text-base-content/70">Try another name or clear the district filter.</p>
          <button className="btn btn-outline btn-primary mt-4" onClick={() => { setSearch(""); setDistrict(""); }}>Clear filters</button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => <DestinationCard key={d._id} d={d} />)}
        </div>
      )}
    </div>
  );
}
