"use client";
import Image from "next/image";
import { useState } from "react";
import { Product, ugx, wa, useCart } from "@/lib/shop";

export default function Buy({ p }: { p: Product }) {
  const [img, setImg] = useState(0);
  const [color, setColor] = useState(p.colors[0]);
  const [storage, setStorage] = useState(p.storage[0]);
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const pick = (label: string, all: string[], value: string, set: (v: string) => void) => (
    <fieldset className="mt-4">
      <legend className="mb-2 font-bold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {all.map((o) => (
          <button key={o} onClick={() => { set(o); setAdded(false); }} aria-pressed={o === value}
            className={`rounded-full border-2 border-ink px-4 py-1 ${o === value ? "bg-strong text-white" : "bg-card"}`}>{o}</button>
        ))}
      </div>
    </fieldset>
  );
  return (
    <div className="grid gap-8 py-8 md:grid-cols-2">
      <div>
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-card"><Image src={p.images[img]} alt={p.name} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-contain" /></div>
        <div className="mt-3 flex gap-2">
          {p.images.map((src, i) => (
            <button key={src} onClick={() => setImg(i)} aria-label={`Photo ${i + 1}`} aria-pressed={i === img}
              className={`relative size-20 overflow-hidden rounded-xl border-4 ${i === img ? "border-ring" : "border-transparent"}`}><Image src={src} alt="" fill sizes="80px" className="object-cover" /></button>
          ))}
        </div>
        {p.sharedPhotos && <p className="mt-2 text-sm">Some photos are for illustration. Ask for a photo of the actual phone.</p>}
      </div>
      <div>
        <h1 className="text-4xl font-extrabold">{p.name}</h1>
        <p className="mt-2 text-3xl font-extrabold">{ugx(p.price)}</p>
        <p>{p.condition}. Released {p.year}. Price is confirmed for your storage choice on WhatsApp.</p>
        {pick("Colour", p.colors, color, setColor)}
        {pick("Storage", p.storage, storage, setStorage)}
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={wa(`Hello, I want the ${p.name}, ${storage}, ${color}. Listed price: ${ugx(p.price)}. Is it available?`)} target="_blank" rel="noopener" className="rounded-full bg-go px-6 py-3 font-bold text-white">Order on WhatsApp</a>
          <button onClick={() => { add({ slug: p.slug, color, storage, qty: 1 }); setAdded(true); }} className="rounded-full bg-accent px-6 py-3 font-bold text-on-accent">{added ? "Added to cart" : "Add to cart"}</button>
        </div>
      </div>
    </div>
  );
}
