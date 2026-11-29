export const metadata = { title: "Travel Tips" };

const tips = [
  ["Best season", "November to February has the clearest weather. July to September is green with clouds and strong waterfalls, but roads are slippery."],
  ["Safety", "Travel in daylight, go with a local guide on treks, tell someone your plan and keep a charged phone and power bank. Network can be weak in the hills."],
  ["Permission rules", "Some places and treks may need permission from local authorities or the army or police. Rules change, so check before you go."],
  ["What to carry", "Water, rain jacket, comfortable shoes, torch, cash, a copy of your ID, basic medicines and a bag for your waste."],
];

export default function TravelTips() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-bold">Travel tips</h1>
      <div className="mt-8 space-y-6">
        {tips.map(([t, d]) => (
          <section key={t} className="rounded-box bg-base-100 p-5 ring-1 ring-base-300">
            <h2 className="text-xl font-bold text-primary">{t}</h2>
            <p className="mt-1 text-base-content/80">{d}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
