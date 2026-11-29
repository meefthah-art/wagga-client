"use client";
import toast from "react-hot-toast";
import { api, useApi } from "@/hooks/useApi";
import ConfirmButton from "@/components/ConfirmButton";
import { StatusBadge, TableSkeleton } from "@/components/Ui";

export default function ManageUsers() {
  const { data, loading, error, reload } = useApi("/admin/users");

  async function setBlocked(id, isBlocked) {
    try {
      const r = await api(`/admin/users/${id}/block`, { method: "PATCH", body: { isBlocked } });
      toast.success(r.message);
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Manage Users</h1>
      {loading ? <TableSkeleton /> : error ? <p className="alert alert-error">{error}</p> : (
        <div className="overflow-x-auto rounded-box bg-base-100 ring-1 ring-base-300">
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th /></tr></thead>
            <tbody>
              {data.map((u) => (
                <tr key={u._id}>
                  <td className="font-medium">{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role || "traveller"}</td>
                  <td>{u.isBlocked ? <span className="badge badge-error badge-sm">blocked</span> : <StatusBadge value="confirmed" />}</td>
                  <td>
                    {u.role !== "admin" && (u.isBlocked
                      ? <button className="btn btn-outline btn-xs" onClick={() => setBlocked(u._id, false)}>Unblock</button>
                      : <ConfirmButton title={`Block ${u.name}?`} text="This user will not be able to sign in or use protected features." confirmLabel="Block" onConfirm={() => setBlocked(u._id, true)}>Block</ConfirmButton>)}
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
