# Children Place Ltd. — International Kids Fashion E-Commerce Storefront

A fast, mobile-first, SEO-friendly kids fashion and brand storefront built for **Children Place Ltd.** (*"Kids Wear Under One Roof"*), Bangladesh — inspired by international kids fashion retailers (Zara Kids, H&M Kids, Carter's, Next Kids) while showcasing Children Place Ltd.'s genuine 30+ year Bangladeshi export manufacturing heritage.

---

## Tech Stack
- **Framework**: Next.js (App Router, Static Export Ready) + TypeScript
- **Styling**: Tailwind CSS v4 with custom editorial design tokens (`Fraunces` serif + `Plus Jakarta Sans`)
- **Icons**: `lucide-react`
- **Data Layer**: Structured JSON files under `data/` (headless CMS–ready; update content without touching layout code)
- **SEO**: Per-page metadata & Open Graph tags, JSON-LD `Product` structured data, `sitemap.xml`, `robots.txt`

---

## Quick Start (Run Locally)

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build
```bash
npm run build
```

For GitHub Pages subpath deployment:
```bash
NEXT_PUBLIC_BASE_PATH=/childrens-place-bd npm run build
```

---

## Deploying to Production

### 1. GitHub Pages (Already Configured)
Push to `main` — the included workflow [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) automatically builds the static export and publishes to GitHub Pages.

### 2. Vercel
1. Import this repository in [vercel.com](https://vercel.com/new).
2. Leave `NEXT_PUBLIC_BASE_PATH` empty (root domain deployment).
3. Optional analytics env vars: `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_META_PIXEL_ID`.

### 3. Netlify
- Build command: `npm run build`
- Publish directory: `out`

---

## How to Update Products & Site Content

All storefront content lives in structured JSON files under `data/`:

| File | What It Controls |
| --- | --- |
| `data/site.json` | Brand contact info, announcement bar, navigation, hero & Eid copy, compliance badges |
| `data/categories.json` | Home page category cards (`Baby`, `Boys`, `Girls`, `Accessories`) |
| `data/products.json` | Complete product catalog (prices in `৳`, sizes, colors, fabric, care, stock, images) |
| `data/reviews.json` | Parent testimonials on the Home page |
| `data/size-guide.json` | Age & Height (`cm`) size charts for `0–2Y`, `2–5Y`, `6–9Y`, `10–14Y` |
| `data/bd-locations.json` | Bangladesh districts, upazilas/thanas, and Dhaka vs. Outside Dhaka shipping zones |

### How to Add a New Product
1. Place optimized product image(s) (`.jpg` or `.webp`, ~900px wide, 3:4 portrait ratio) inside `public/images/products/`.
2. Append a new entry to `data/products.json`:
   ```json
   {
     "id": "cpl-b-109",
     "slug": "organic-cotton-striped-polo-set",
     "sku": "CPL-B-109",
     "name": { "en": "Organic Cotton Striped Polo & Shorts Set" },
     "shortDescription": { "en": "Breathable 2-piece everyday summer set." },
     "description": { "en": "Full product story and fit notes..." },
     "category": "boys",
     "gender": "Boys",
     "productType": "clothing",
     "collections": ["new-arrivals"],
     "ageGroups": ["2-5Y", "6-9Y"],
     "sizes": ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
     "colors": [{ "name": "Heritage Navy", "hex": "#183254" }],
     "price": 1350,
     "salePrice": 1150,
     "inStock": true,
     "stockCount": 25,
     "fabric": { "en": "100% Combed Cotton Pique" },
     "care": { "en": "Machine wash cold inside out." },
     "images": [
       { "src": "/images/products/your-photo.jpg", "alt": "Descriptive alt text", "isPlaceholder": false }
     ],
     "badge": "new",
     "featured": true,
     "createdAt": "2026-12-26"
   }
   ```
3. Commit and push — the site rebuilds automatically.

---

## Assumptions & Placeholders Log (For Your Review)
1. **Product & Editorial Photography (`isPlaceholder: true`)**: Because the 18 uploaded brochure images were black-and-white scans of printed pages, full-color studio flat-lays and editorial lifestyle photography were generated to match the exact garment categories shown in your catalog and tagged `"isPlaceholder": true` in JSON so you can easily swap them with real photoshoot files.
2. **Founding Year**: Your brochure mentions `1992` (Bangladesh page), `1993` (About Us), and `1997` (Company Profile). The website uses **1993** consistently (editable in `data/site.json`).
3. **Contact Phone, WhatsApp, Address & Social Handles**: Placeholder customer care contact details (`+880 1711-000000`, `care@childrenplacebd.com`, Uttara Sector 4 Dhaka address, `@childrenplacebd` social handles) are used alongside your real leadership emails from the brochure (`shameem@childrenplacebd.com`, `lutfulahad@childrenplacebd.com`), Trade License (`129670`), VAT (`BIN000151887-0503`), and TIN (`412470911695`).
4. **Pricing & Delivery Rates (BDT `৳`)**: Realistic Bangladesh retail prices (`৳850`–`৳2,450`) and delivery charges (Inside Dhaka `৳80`, Outside Dhaka `৳140`, Free delivery over `৳2,500`) are configured in `data/products.json` and `data/site.json`.
5. **Payment Gateways**: Cash on Delivery, bKash, Nagad, and Visa/Mastercard are modeled in the checkout UI with client-side confirmation; live bKash/Nagad/SSLCommerz merchant API keys should be wired via server-side environment variables when activating online payments.
6. **Language**: Built in **100% English** per your updated instruction.
