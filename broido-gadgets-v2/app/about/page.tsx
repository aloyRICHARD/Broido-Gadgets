import Link from "next/link";
import { SHOP, ADDRESS } from "@/lib/site";

export const metadata = { title: `About us | ${SHOP}` };
export default function About() {
  return (
    <section className="max-w-2xl py-10">
      <h1 className="text-4xl font-extrabold md:text-5xl">About {SHOP}</h1>
      <p className="mt-4 text-lg">We sell iPhone, Samsung Galaxy and Google Pixel phones, with prices listed in Uganda shillings.</p>
      <p className="mt-3 text-lg">Choose a phone online, order on WhatsApp, or visit us at {ADDRESS}.</p>
      <Link href="/#phones" className="mt-6 inline-block rounded-full bg-strong px-6 py-3 font-bold text-white">See all phones</Link>
    </section>
  );
}
