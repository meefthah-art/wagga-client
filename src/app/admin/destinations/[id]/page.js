"use client";
import { use } from "react";
import DestinationForm from "@/components/DestinationForm";
import { useApi } from "@/hooks/useApi";

export default function EditDestination({ params }) {
  const { id } = use(params);
  const { data, loading, error } = useApi(`/destinations/${id}`);
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Edit destination</h1>
      {loading ? <div className="skeleton h-96 max-w-3xl" /> : error ? <p className="alert alert-error">{error}</p> : <DestinationForm id={id} initial={data} />}
    </div>
  );
}
