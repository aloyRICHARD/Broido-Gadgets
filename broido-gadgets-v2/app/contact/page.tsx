import { SHOP, ADDRESS, PHONE, PHONE_LOCAL, MAP } from "@/lib/site";

export const metadata = { title: `Contact us | ${SHOP}` };
export default function Contact() {
  const card = "rounded-3xl bg-card p-6";
  return (
    <section className="py-10">
      <h1 className="text-4xl font-extrabold md:text-5xl">Contact us</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className={card}><h2 className="font-bold">Visit</h2><p>{ADDRESS}</p><a className="underline" href={MAP} target="_blank" rel="noopener">Open map</a></div>
        <div className={card}><h2 className="font-bold">Call</h2><a className="underline" href={`tel:+${PHONE}`}>{PHONE_LOCAL}</a></div>
        <div className={card}><h2 className="font-bold">WhatsApp</h2><a className="mt-2 inline-block rounded-full bg-go px-5 py-2 font-bold text-white" href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener">Chat with us</a></div>
      </div>
    </section>
  );
}
