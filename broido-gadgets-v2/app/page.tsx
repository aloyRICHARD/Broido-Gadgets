import Image from "next/image";
import Catalogue from "./Catalogue";
import data from "@/data/products.json";

export default function Home() {
  const hero = ["apple-iphone-17-pro-max", "samsung-galaxy-s24", "apple-iphone-16"]
    .map((s) => data.find((p) => p.slug === s)).filter((p) => p !== undefined);
  return (
    <>
      <section className="grid items-center gap-8 py-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold leading-none sm:text-5xl tracking-tight md:text-7xl">Your next phone, priced up front.</h1>
          <p className="mt-4 max-w-md text-lg">iPhone, Samsung Galaxy and Google Pixel. Pick one and order on WhatsApp.</p>
          <a href="#phones" className="mt-6 inline-block rounded-full bg-strong px-6 py-3 font-bold text-white">See all phones</a>
        </div>
        <div className="flex justify-center rounded-[2.5rem] bg-accent px-4 py-10">
          {hero.map((p, i) => (
            <Image key={p.slug} src={p.images[0]} alt={p.name} width={220} height={300} priority
              className={`h-64 w-1/3 rounded-2xl border-4 border-white object-cover ${["-rotate-6", "z-1 -translate-y-4", "rotate-6"][i]}`} />
          ))}
        </div>
      </section>
      <Catalogue />
    </>
  );
}
