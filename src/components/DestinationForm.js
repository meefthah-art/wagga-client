"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api, uploadImage } from "@/hooks/useApi";

const empty = { name: "", district: "Rangamati", shortDescription: "", description: "", pricePerPerson: "", bestTime: "", howToGo: "", whatToCarry: "", images: [] };

export default function DestinationForm({ initial, id }) {
  const router = useRouter();
  const [f, setF] = useState({ ...empty, ...initial });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [url, setUrl] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function pickFiles(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    if (f.images.length + files.length > 12) return toast.error("You can add up to 12 photos.");
    setUploading(true);
    const added = [];
    for (const file of files) {
      try {
        added.push(await uploadImage(file));
      } catch (err) {
        toast.error(`${file.name}: ${err.message}`);
      }
    }
    setF((p) => ({ ...p, images: [...p.images, ...added] }));
    setUploading(false);
    if (added.length) toast.success(`${added.length} photo(s) uploaded`);
    e.target.value = "";
  }

  function addUrl() {
    if (!/^https?:\/\//.test(url)) return toast.error("Paste a full image link.");
    if (f.images.length >= 12) return toast.error("You can add up to 12 photos.");
    setF({ ...f, images: [...f.images, url] });
    setUrl("");
  }

  const removeImage = (i) => setF({ ...f, images: f.images.filter((_, x) => x !== i) });
  const makeCover = (i) => setF({ ...f, images: [f.images[i], ...f.images.filter((_, x) => x !== i)] });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api(id ? `/destinations/${id}` : "/destinations", { method: id ? "PUT" : "POST", body: { ...f, pricePerPerson: Number(f.pricePerPerson) } });
      toast.success(id ? "Destination updated" : "Destination added");
      router.push("/admin/destinations");
      router.refresh();
    } catch (err) {
      toast.error(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="max-w-3xl space-y-4 rounded-box bg-base-100 p-6 ring-1 ring-base-300">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="form-control"><span className="label-text mb-1">Name</span><input required className="input input-bordered" value={f.name} onChange={set("name")} /></label>
        <label className="form-control"><span className="label-text mb-1">District</span>
          <select className="select select-bordered" value={f.district} onChange={set("district")}><option>Rangamati</option><option>Bandarban</option><option>Khagrachhari</option></select>
        </label>
        <label className="form-control"><span className="label-text mb-1">Price per person (USD)</span><input required type="number" min="1" step="0.5" className="input input-bordered" value={f.pricePerPerson} onChange={set("pricePerPerson")} /></label>
        <label className="form-control"><span className="label-text mb-1">Best time to visit</span><input className="input input-bordered" value={f.bestTime} onChange={set("bestTime")} /></label>
      </div>
      <label className="form-control"><span className="label-text mb-1">Short description (shown on the card)</span><input required maxLength={160} className="input input-bordered" value={f.shortDescription} onChange={set("shortDescription")} /></label>
      <label className="form-control"><span className="label-text mb-1">Full description</span><textarea rows={4} className="textarea textarea-bordered" value={f.description} onChange={set("description")} /></label>
      <label className="form-control"><span className="label-text mb-1">How to go</span><textarea rows={2} className="textarea textarea-bordered" value={f.howToGo} onChange={set("howToGo")} /></label>
      <label className="form-control"><span className="label-text mb-1">What to carry</span><textarea rows={2} className="textarea textarea-bordered" value={f.whatToCarry} onChange={set("whatToCarry")} /></label>

      <div>
        <p className="mb-2 font-medium">Photos ({f.images.length}/12, at least 6). The first photo is the cover.</p>
        <input type="file" accept="image/*" multiple className="file-input file-input-bordered w-full" onChange={pickFiles} disabled={uploading} />
        <div className="mt-2 flex gap-2">
          <input type="url" placeholder="or paste an image link" className="input input-bordered input-sm flex-1" value={url} onChange={(e) => setUrl(e.target.value)} />
          <button type="button" className="btn btn-outline btn-sm" onClick={addUrl}>Add link</button>
        </div>
        {uploading && <p className="mt-2 text-sm"><span className="loading loading-spinner loading-xs" /> Uploading...</p>}
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {f.images.map((src, i) => (
            <div key={src + i} className="relative">
              <img src={src} alt="" className="aspect-[4/3] w-full rounded object-cover" />
              {i === 0 && <span className="badge badge-primary badge-sm absolute left-1 top-1">Cover</span>}
              <div className="absolute inset-x-1 bottom-1 flex justify-between">
                {i !== 0 && <button type="button" className="btn btn-xs" onClick={() => makeCover(i)}>Cover</button>}
                <button type="button" className="btn btn-error btn-xs ml-auto" onClick={() => removeImage(i)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="btn btn-primary" disabled={saving || uploading}>{saving ? <span className="loading loading-spinner" /> : id ? "Save changes" : "Add destination"}</button>
    </form>
  );
}
