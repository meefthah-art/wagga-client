"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { api, useApi } from "@/hooks/useApi";
import ConfirmButton from "@/components/ConfirmButton";
import { Empty, TableSkeleton } from "@/components/Ui";

export default function ManageDestinations() {
  const { data, loading, error, reload } = useApi("/destinations");

  async function remove(id) {
    try {
      await api(`/destinations/${id}`, { method: "DELETE" });
      toast.success("Destination deleted");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Manage Destinations</h1>
        <Link href="/admin/destinations/new" className="btn btn-primary btn-sm">Add destination</Link>
      </div>
      {loading ? <TableSkeleton /> : error ? <p className="alert alert-error">{error}</p> : data.length === 0 ? <Empty title="No destinations" text="Add your first place." /> : (
        <div className="overflow-x-auto rounded-box bg-base-100 ring-1 ring-base-300">
          <table className="table">
            <thead><tr><th>Photo</th><th>Name</th><th>District</th><th>Price</th><th>Photos</th><th /></tr></thead>
            <tbody>
              {data.map((d) => (
                <tr key={d._id}>
                  <td><img src={d.coverImage} alt="" className="h-12 w-16 rounded object-cover" /></td>
                  <td className="font-medium">{d.name}</td>
                  <td>{d.district}</td>
                  <td>${d.pricePerPerson}</td>
                  <td>{d.images?.length}</td>
                  <td className="flex gap-2">
                    <Link href={`/admin/destinations/${d._id}`} className="btn btn-outline btn-xs">Edit</Link>
                    <ConfirmButton title={`Delete ${d.name}?`} text="This cannot be undone." confirmLabel="Delete" onConfirm={() => remove(d._id)}>Delete</ConfirmButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
