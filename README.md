# Gayan622 Online — Next.js Frontend

Personal portfolio, blog, and shop site built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Backend: **Laravel 11**.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          ← Root layout (fonts, Navbar, Footer, Toaster)
│   ├── globals.css         ← Tailwind base + custom utilities
│   ├── page.tsx            ← Home page
│   ├── about/page.tsx      ← About / career timeline
│   ├── blog/
│   │   ├── page.tsx        ← Projects showcase grid
│   │   └── [slug]/page.tsx ← Project case study detail
│   ├── shop/
│   │   ├── page.tsx        ← Products + cart + PayHere checkout
│   │   └── order-success/  ← Post-payment confirmation
│   └── contact/page.tsx    ← Contact form + Google Map
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      ← Sticky nav with mobile drawer
│   │   └── Footer.tsx
│   └── sections/
│       ├── HeroSection.tsx     ← Home hero with avatar + stats
│       ├── ProjectsSection.tsx ← Featured project cards
│       ├── ServicesSection.tsx ← What I do (6 services)
│       └── MapSection.tsx      ← Google Maps with project countries
│
├── hooks/
│   └── useScrollReveal.ts  ← Intersection Observer for section animations
│
├── lib/
│   ├── api.ts              ← Axios client + all API calls
│   └── payhere.ts          ← PayHere SDK loader + initiatePayHerePayment()
│
├── store/
│   └── cartStore.ts        ← Zustand cart (persisted to localStorage)
│
└── types/
    └── index.ts            ← All TypeScript interfaces
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your keys

# 3. Start development server
npm run dev
# → http://localhost:3000
```

---

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Laravel backend URL e.g. `http://localhost:8000/api` |
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | Google Maps JavaScript API key |
| `NEXT_PUBLIC_PAYHERE_MERCHANT_ID` | PayHere Merchant ID |
| `NEXT_PUBLIC_PAYHERE_MODE` | `sandbox` or `production` |
| `NEXT_PUBLIC_SITE_URL` | Production URL e.g. `https://gayan622.online` |

---

## PayHere Integration

The checkout flow works as follows:

1. User adds products to cart (Zustand store, persisted)
2. User applies optional coupon → validated via Laravel API
3. User clicks **Pay with PayHere** in the cart drawer
4. Frontend calls `POST /api/orders` → Laravel creates order, generates **MD5 hash server-side**, returns `{ order_id, hash, customer }`
5. Frontend loads PayHere JS SDK and calls `window.payhere.startPayment()`
6. PayHere popup handles payment, redirects to `return_url`
7. PayHere calls `notify_url` (Laravel webhook) to confirm payment server-side
8. On `onCompleted` callback, cart is cleared and user sees order success page

> ⚠️ **Never generate the PayHere hash on the frontend.** It requires your merchant secret and must be done in Laravel.

### Laravel hash generation (PHP)
```php
$hash = strtoupper(md5(
    $merchant_id .
    $order_id .
    number_format($amount, 2, '.', '') .
    $currency .
    strtoupper(md5($merchant_secret))
));
```

---

## Scroll Animations

All page sections use the `useScrollReveal` hook. Add class `reveal` or `reveal-left` to any element — it will animate in when it scrolls into view.

```tsx
const ref = useScrollReveal()

return (
  <section ref={ref}>
    <h2 className="reveal">This fades up on scroll</h2>
    <p className="reveal" style={{ transitionDelay: '100ms' }}>Staggered</p>
  </section>
)
```

---

## Connecting to Laravel Backend

All API calls are in `src/lib/api.ts`. The base URL is set via `NEXT_PUBLIC_API_URL`.

Expected Laravel API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | All projects (blog) |
| GET | `/api/projects/featured` | Featured projects (home) |
| GET | `/api/projects/:slug` | Single project |
| GET | `/api/products` | Shop products |
| GET | `/api/categories` | Product categories |
| POST | `/api/coupons/validate` | Validate coupon code |
| POST | `/api/orders` | Create order + get PayHere hash |
| GET | `/api/orders/:id/invoice` | Download invoice PDF |
| POST | `/api/contact` | Send contact email |
| GET | `/api/seo/:page` | Dynamic SEO settings |
| POST | `/api/payhere/notify` | PayHere payment webhook |

---

## Next Steps

- [ ] **Laravel backend** — API routes, models, migrations
- [ ] **Admin panel** — Filament PHP for blog, shop, orders, reports
- [ ] **Upload real screenshots** — replace emoji placeholders in project cards
- [ ] **Add real profile photo** — replace avatar initial `G` with `<Image>`
- [ ] **SEO dynamic meta** — fetch `seoApi.getPage('home')` in each page
- [ ] **Deploy** — Vercel (frontend) + Laravel Forge/Ploi (backend)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.
