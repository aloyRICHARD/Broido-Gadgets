"use client";
import Link from "next/link";
import { products, ugx, wa, useCart } from "@/lib/shop";

export default function CartPage() {
  const { lines, setQty } = useCart();
  const rows = lines.map((l) => ({ ...l, p: products.find((p) => p.slug === l.slug)! }));
  const total = rows.reduce((s, r) => s + r.p.price * r.qty, 0);
  const text = "Hello, I want to order:\n" + rows.map((r) => `${r.qty} x ${r.p.name}, ${r.storage}, ${r.color}: ${ugx(r.p.price * r.qty)}`).join("\n") + `\nListed total: ${ugx(total)}`;
  if (!rows.length) return <p className="py-16 text-xl">Your cart is empty. <Link href="/" className="underline">Choose a phone</Link></p>;
  return (
    <div className="max-w-2xl py-8">
      <h1 className="text-4xl font-extrabold">Your cart</h1>
      <ul className="my-6 space-y-3">
        {rows.map((r, i) => (
          <li key={i} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card p-4">
            <div><b>{r.p.name}</b><p className="text-sm">{r.storage}, {r.color}</p><p>{ugx(r.p.price * r.qty)}</p></div>
            <div className="flex items-center gap-3">
              <button aria-label="Remove one" onClick={() => setQty(i, r.qty - 1)} className="size-9 rounded-full bg-page">−</button>
              {r.qty}
              <button aria-label="Add one" onClick={() => setQty(i, r.qty + 1)} className="size-9 rounded-full bg-page">+</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-2xl font-extrabold">Total {ugx(total)}</p>
      <a href={wa(text)} target="_blank" rel="noopener" className="mt-4 inline-block rounded-full bg-go px-6 py-3 font-bold text-white">Send order on WhatsApp</a>
    </div>
  );
}
