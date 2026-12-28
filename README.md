# Broido Gadgets

Phone shop website built with Next.js, TypeScript and Tailwind CSS. Orders are sent through WhatsApp.

## Features
- Phone catalogue with search, brand, budget and price sorting
- Product pages with colour and storage choices
- Cart saved in the visitor's browser
- Order on WhatsApp with the details filled in
- About and Contact pages
- Light, dark and system themes

## Getting started
Needs a current Node.js LTS.

```bash
npm install
npm run dev     # http://localhost:3000
```

## Production
```bash
npm run build
npm start
```

## Project structure
| Path | Contents |
|---|---|
| `app/` | Pages and global styles (theme colours in `globals.css`) |
| `lib/` | Shop details, cart, navigation and icons |
| `data/products.json` | Phones, prices and options |
| `public/phones/` | Product photos |

## Editing
- **Shop name, address and phone:** `lib/site.ts`
- **Prices and products:** `data/products.json`. Keep each `slug` unique and list at least one photo in `images`.
- **Browser tab icon:** add `app/icon.png`

## Before launch
- [ ] Check every product photo shows the right model (many are shared between models)
- [ ] Add prices per storage size (there is one price per model now)
- [ ] Confirm you have the right to use the photos
- [ ] Confirm 0704 176 366 is on WhatsApp
- [ ] Check the map link lands on Pioneer Mall
- [ ] Add warranty, delivery and opening hours
- [ ] Test on a phone and a desktop, in both themes

## Limits
No online payment, admin panel or automatic stock control.
