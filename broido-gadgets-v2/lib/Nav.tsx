"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CartLink } from "./shop";
import Icon, { IconName } from "./Icon";
import { SHOP, ADDRESS, PHONE, PHONE_LOCAL } from "./site";

const links: [string, string, string, IconName][] = [
  ["/", "Home", "Start here", "home"],
  ["/#phones", "Phones", "iPhone, Galaxy and Pixel", "phone"],
  ["/about", "About us", "Who we are", "info"],
  ["/contact", "Contact us", "Visit, call or chat", "chat"],
];
const themes = ["system", "light", "dark"] as const;
type Theme = (typeof themes)[number];
const round = "grid size-11 place-items-center rounded-full border border-white/40 hover:bg-white/15";

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => { setTheme((document.documentElement.dataset.theme as Theme) ?? "system"); }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [open]);

  const choose = (next: Theme, button: HTMLElement) => {
    const root = document.documentElement;
    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2, y = box.top + box.height / 2;
    const apply = () => {
      if (next === "system") delete root.dataset.theme;
      else root.dataset.theme = next;
      setTheme(next);
      try { localStorage.setItem("theme", next); } catch {}
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() =>
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 600, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
      ),
    ).catch(() => {});
  };

  return (
    <header className="sticky top-0 z-10 bg-head text-white">
      <nav className="mx-auto flex max-w-6xl items-center gap-2 p-3">
        <Link href="/" className="mr-auto text-lg font-extrabold sm:text-xl">{SHOP}</Link>
        <ul className="hidden md:flex">
          {links.map(([href, label]) => (
            <li key={href}><Link href={href} aria-current={path === href ? "page" : undefined} className="block rounded-full px-4 py-2 hover:bg-white/15 aria-[current=page]:bg-white/20">{label}</Link></li>
          ))}
        </ul>
        <button className={round} onClick={(e) => choose(themes[(themes.indexOf(theme) + 1) % 3], e.currentTarget)} aria-label={`Theme: ${theme}. Change theme`} title={`Theme: ${theme}`}><Icon name={theme} /></button>
        <CartLink />
        <button className={`${round} md:hidden`} onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}><Icon name="menu" /></button>
      </nav>

      <div className={`fixed inset-0 z-20 md:hidden ${open ? "visible" : "invisible"} transition-[visibility] duration-300`}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
        <div role="dialog" aria-modal="true" aria-label="Menu" className={`absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col overflow-y-auto bg-page p-4 text-ink transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <b className="text-xl">Menu</b>
            <button autoFocus onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full bg-card"><Icon name="close" /></button>
          </div>
          <ul className="mt-4 divide-y divide-ink/15 rounded-3xl bg-card">
            {links.map(([href, label, hint, icon]) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined} className="flex items-center gap-4 p-4 aria-[current=page]:font-extrabold">
                  <Icon name={icon} />
                  <span className="mr-auto"><span className="block text-lg">{label}</span><span className="block text-sm opacity-70">{hint}</span></span>
                  <span aria-hidden="true">›</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mb-2 mt-5 font-bold">Theme</p>
          <div className="grid grid-cols-3 gap-2">
            {themes.map((t) => (
              <button key={t} onClick={(e) => choose(t, e.currentTarget)} aria-pressed={theme === t} className={`flex flex-col items-center gap-1 rounded-2xl p-3 capitalize ${theme === t ? "bg-strong text-white" : "bg-card"}`}><Icon name={t} />{t}</button>
            ))}
          </div>
          <div className="mt-auto pt-6">
            <p className="mb-2 text-sm">{ADDRESS}</p>
            <div className="grid grid-cols-2 gap-2 text-center font-bold text-white">
              <a href={`tel:+${PHONE}`} className="rounded-full bg-strong p-3" aria-label={`Call ${PHONE_LOCAL}`}>Call</a>
              <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener" className="rounded-full bg-go p-3">WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
