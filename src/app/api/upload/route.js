// Uploads one image to ImgBB and returns its link. Max 5 MB.
export async function POST(req) {
  const form = await req.formData();
  const file = form.get("file");
  if (!file || typeof file === "string") return Response.json({ message: "No file." }, { status: 400 });
  if (!file.type.startsWith("image/")) return Response.json({ message: "Only images are allowed." }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return Response.json({ message: "Image must be under 5 MB." }, { status: 400 });

  const base64 = Buffer.from(await file.arrayBuffer()).toString("base64");
  const body = new FormData();
  body.append("image", base64);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, { method: "POST", body });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.data?.url) return Response.json({ message: "Image upload failed." }, { status: 502 });
  return Response.json({ url: data.data.url });
}
