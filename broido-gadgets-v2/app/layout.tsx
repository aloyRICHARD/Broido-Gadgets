import "./globals.css";
import { Bricolage_Grotesque } from "next/font/google";
import { CartProvider } from "@/lib/shop";
import Nav from "@/lib/Nav";
import { SHOP, ADDRESS, PHONE, PHONE_LOCAL } from "@/lib/site";

const brico = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-brico" });
export const metadata = { title: SHOP, description: "iPhone, Samsung and Pixel phones priced in UGX. Order on WhatsApp." };
const theme = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={brico.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: theme }} /></head>
      <body className="font-sans antialiased">
        <CartProvider>
          <Nav />
          <main className="mx-auto max-w-6xl px-4 pb-16">{children}</main>
          <footer className="bg-head p-6 text-center text-white">
            <p className="font-bold">{SHOP}</p>
            <p>{ADDRESS}</p>
            <a className="underline" href={`tel:+${PHONE}`}>{PHONE_LOCAL}</a>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
