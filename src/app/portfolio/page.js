import { developer as dev } from "@/data/developer";

export const metadata = { title: "Developer Portfolio" };

export default function Portfolio() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <section className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
        {dev.photo ? (
          <img src={dev.photo} alt={dev.name} className="h-36 w-36 rounded-full object-cover" />
        ) : (
          <div className="flex h-36 w-36 items-center justify-center rounded-full bg-primary text-5xl font-bold text-primary-content">{dev.name[0]}</div>
        )}
        <div>
          <h1 className="text-4xl font-bold">{dev.name}</h1>
          <p className="text-lg text-secondary">{dev.title}</p>
          <p className="mt-3 max-w-xl text-base-content/80">{dev.bio}</p>
          <a href={dev.resume} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm mt-4">View resume</a>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Skills</h2>
        <div className="mt-3 flex flex-wrap gap-2">{dev.skills.map((s) => <span key={s} className="badge badge-lg badge-outline border-primary text-primary">{s}</span>)}</div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Projects</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {dev.projects.map((p) => (
            <div key={p.name} className="rounded-box bg-base-100 p-5 ring-1 ring-base-300">
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-base-content/75">{p.text}</p>
              <div className="mt-4 flex gap-3 text-sm">
                <a className="link link-primary" href={p.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="link link-primary" href={p.live} target="_blank" rel="noreferrer">Live site</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Contact</h2>
        <div className="mt-3 flex flex-wrap gap-4">{dev.contacts.map((c) => <a key={c.label} className="link link-primary" href={c.href} target="_blank" rel="noreferrer">{c.label}</a>)}</div>
      </section>
    </div>
  );
}
