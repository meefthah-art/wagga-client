import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold">Contact us</h1>
        <p className="mt-3 text-base-content/75">Questions about a place or a booking? Send a message and we will reply by email.</p>
        <p className="mt-6 text-sm">Chattogram, Bangladesh<br />hello@wagga.example</p>
        <iframe title="Map of Chattogram" className="mt-6 h-64 w-full rounded-box border-0" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=91.7%2C22.25%2C91.95%2C22.45&layer=mapnik" />
      </div>
      <ContactForm />
    </div>
  );
}
