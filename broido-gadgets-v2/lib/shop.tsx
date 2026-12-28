"use client";
import { createContext, useContext, useEffect, useState } from "react";
import data from "@/data/products.json";
import Link from "next/link";

export type Product = (typeof data)[number];
export const products: Product[] = data;
import { PHONE } from "./site";
export const ugx = (n: number) => "UGX " + n.toLocaleString("en-US");
export const wa = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export type Line = { slug: string; color: string; storage: string; qty: number };
type Cart = { lines: Line[]; add: (l: Line) => void; setQty: (i: number, q: number) => void };
const Ctx = createContext<Cart>({ lines: [], add: () => {}, setQty: () => {} });
export const useCart = () => useContext(Ctx);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved: Line[] = JSON.parse(localStorage.getItem("cart") ?? "[]");
      setLines(saved.filter((l) => products.some((p) => p.slug === l.slug)));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem("cart", JSON.stringify(lines)); } catch {}
  }, [lines, ready]);
  const add = (n: Line) =>
    setLines((all) => {
      const i = all.findIndex((l) => l.slug === n.slug && l.color === n.color && l.storage === n.storage);
      return i < 0 ? [...all, n] : all.map((l, j) => (j === i ? { ...l, qty: l.qty + n.qty } : l));
    });
  const setQty = (i: number, q: number) =>
    setLines((all) => (q < 1 ? all.filter((_, j) => j !== i) : all.map((l, j) => (j === i ? { ...l, qty: q } : l))));
  return <Ctx.Provider value={{ lines, add, setQty }}>{children}</Ctx.Provider>;
}

export function CartLink() {
  const n = useCart().lines.reduce((s, l) => s + l.qty, 0);
  return <Link href="/cart" className="rounded-full bg-accent px-4 py-2 font-bold text-on-accent">Cart ({n})</Link>;
}
