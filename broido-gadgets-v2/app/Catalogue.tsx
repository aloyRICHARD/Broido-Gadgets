"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { products, ugx, wa } from "@/lib/shop";

export default function Catalogue() {
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState("new");
  const [max, setMax] = useState(0);
  const list = products
    .filter((p) => (brand === "All" || p.brand === brand) && (!max || p.price <= max) && p.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (sort === "new" ? b.year - a.year : sort === "low" ? a.price - b.price : b.price - a.price));
  const field = "rounded-full bg-card px-4 py-2";
  return (
    <section id="phones" className="scroll-mt-20">
      <div className="flex flex-wrap gap-2">
        {["All", "Apple", "Samsung", "Google"].map((b) => (
          <button key={b} onClick={() => setBrand(b)} aria-pressed={brand === b}
            className={`rounded-full px-5 py-2 font-bold ${brand === b ? "bg-strong text-white" : "bg-card"}`}>{b}</button>
        ))}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search model" aria-label="Search model" className={field + " w-full sm:w-auto sm:grow"} />
        <select value={max} onChange={(e) => setMax(+e.target.value)} aria-label="Budget" className={field}>
          <option value={0}>Any budget</option>
          {[500000, 1000000, 2000000, 3000000].map((n) => <option key={n} value={n}>Up to {ugx(n)}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className={field}>
          <option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
      </div>
      <p className="my-4" aria-live="polite">{list.length} phones</p>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={`/phones/${p.slug}`} className="block h-full overflow-hidden rounded-3xl bg-card hover:ring-4 hover:ring-ring">
              <div className="relative aspect-[3/4]"><Image src={p.images[0]} alt={p.name} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" /></div>
              <div className="p-3">
                <h2 className="font-bold leading-tight">{p.name}</h2>
                <p className="text-lg font-extrabold">{ugx(p.price)}</p>
                <p className="text-sm opacity-70">{p.condition}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {!list.length && <p>No phone matches. Clear the search or raise the budget.</p>}
      <p className="mt-10 rounded-3xl bg-card p-6">Need a charger, case or earphones? <a className="font-bold underline" href={wa("Hello, which phone accessories do you have?")}>Ask on WhatsApp</a></p>
    </section>
  );
}
