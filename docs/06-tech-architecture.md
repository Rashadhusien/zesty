# Zesty Website — Technical Architecture

> Static-first، سريع، رخيص (≈ 0 EGP شهرياً غير الدومين)، وسهل Rashad يعدّل فيه.

---

## 1) الـ Stack المقترح

| الطبقة | الاختيار | ليه |
|---|---|---|
| Framework | **Astro 5** (static output) | HTML جاهز، JS قليل جداً (islands)، ممتاز للـ SEO والسرعة |
| Styling | CSS + `design-tokens.css` (أو Tailwind v4 بالـ tokens كـ theme) | الهوية في مكان واحد |
| Interactivity | Vanilla TS islands (Order builder, countdown, gallery) — أو Preact لو كبر | ≤ 50KB |
| Content | ملفات `content/*.json` + Markdown | تعديل من غير كود |
| CMS (اختياري Phase 1.5) | Decap CMS أو TinaCMS على نفس الـ repo | Rashad يعدّل الأسعار من واجهة |
| Hosting | **Cloudflare Pages** (أو Netlify / Vercel) | CDN مجاني، HTTPS، deploy من GitHub |
| Media | الصور: `astro:assets` → AVIF/WebP. الفيديو: ملفات ffmpeg مضغوطة على نفس الـ CDN (أو Cloudflare Stream لو الحجم كبر) | |
| Analytics | Plausible (أو GA4) + Meta Pixel + TikTok Pixel بعد الموافقة | |
| Forms/Orders | **مفيش backend** — wa.me deep link | بسيط ومفيش بيانات شخصية عندنا |
| Repo | GitHub (private) | |
| Domain | [PLACEHOLDER] — `.com` أو `.eg` | |

### بدائل لو مفيش مطوّر
- **Framer / Webflow** بنفس الـ tokens — أسرع في البناء، بس الـ Order builder هيبقى أضعف وتحكم أقل في RTL.
- **Higgsfield website builder** (MCP متاح) — ينفع prototype سريع، بس لازم نتأكد من RTL والسرعة قبل ما نعتمده.

> **التوصية:** Astro + Cloudflare Pages. أسرع نتيجة في الأداء والـ RTL، والتكلفة صفر.

---

## 2) هيكل المشروع

```
zesty-web/
├── astro.config.mjs
├── public/
│   ├── fonts/                 tajawal-*.woff2, fraunces-var.woff2, playball-400.woff2, dmsans-var.woff2
│   ├── video/                 hero-whole.mp4, hero-whole.webm, process-*.mp4, reels/*.mp4
│   ├── og/                    og-home.jpg (1200×630)
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── styles/
│   │   └── tokens.css         ← نسخة من website-plan/design-tokens.css
│   ├── assets/images/         ← من D:\zinab\enhanced (نسخ، مش الأصل)
│   ├── components/
│   │   ├── Header.astro  Footer.astro  WhatsAppFab.astro  Banner.astro
│   │   ├── BlockPills.astro  Button.astro  SizeCard.astro
│   │   ├── HeroVideo.astro  ReelCard.astro  ProcessStrip.astro  Gallery.astro
│   │   ├── Countdown.ts (island)  OrderBuilder.ts (island)
│   │   ├── Faq.astro  EndCard.astro  CookieBanner.ts
│   ├── layouts/Base.astro     ← lang=ar dir=rtl, meta, schema, analytics
│   ├── lib/
│   │   ├── whatsapp.ts        ← buildMessage(), waLink()
│   │   ├── dates.ts           ← availableDates(leadTime, closed…), formatArDate()
│   │   ├── utm.ts             ← capture & persist
│   │   └── track.ts           ← analytics wrapper
│   └── pages/
│       ├── index.astro  san-sebastian.astro  order.astro
│       ├── faq.astro  about.astro  contact.astro
│       ├── privacy.astro  terms.astro  404.astro
├── content/
│   ├── site.json   menu.json   faq.json
└── scripts/
    ├── encode-video.ps1       ← ffmpeg presets للويب
    └── check-brand.mjs        ← يفحص إن مفيش hex خارج الباليت
```

---

## 3) Data flow (الطلب)

```
[Browser]
  OrderBuilder island
    ├─ reads  content/menu.json + site.json (مدمجين وقت الـ build)
    ├─ reads  sessionStorage.utm
    ├─ saves  localStorage.zesty_order_draft
    ├─ track('order_whatsapp_click', {item,size,qty,zone,value})   → Plausible/GA4 (+Pixel لو consent)
    └─ window.location = https://wa.me/<number>?text=<encoded>
                                      │
                                      ▼
                         [WhatsApp Business — Rashad/الشيف]
                         تأكيد يدوي + الدفع + التوصيل
```

### `lib/whatsapp.ts` (pseudo)
```ts
export function waLink(number: string, text: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
export function buildMessage(o: Order, utm?: string) {
  const code = Math.random().toString(36).slice(2, 6).toUpperCase();
  return [
    "أهلاً Zesty 👋 عايز أطلب:",
    `• San Sebastian — ${o.sizeLabel} × ${o.qty}`,
    `• الاستلام: ${o.method === "delivery" ? "توصيل" : "استلام"} — ${o.zoneLabel ?? "—"}`,
    `• التاريخ: ${o.dateLabel}`,
    `• الاسم: ${o.name}`,
    `• ملاحظة: ${o.note || "—"}`,
    o.total != null ? `الإجمالي التقريبي: ${o.total} EGP` : "الإجمالي: هيتأكد على واتساب",
    `ref: ${utm ?? "direct"} #${code}`,
  ].join("\n");
}
```

---

## 4) Media pipeline

> القاعدة: الخلفية الحقيقية تفضل زي ما هي. التحسين = upscale + crop/zoom + color grade بس.

| الأصل | الخطوات | الناتج |
|---|---|---|
| Hero (`3.21.32` / `3.21.31 (1)`) | upscale (Real-ESRGAN ×2) → crop 4:5 → grade دافي (contrast 1.06, sat 1.08) → loop سلس 6s → encode | `hero-whole.mp4` (H.264, CRF 26, 720×900, no audio, ≤1.5MB) + `.webm` (AV1/VP9) + `hero-poster.avif` |
| Process (4 كليبات) | trim 2–3s → crop 1:1 → grade | `process-mix/pour/oven/cut.mp4` ≤ 400KB كل واحد |
| Reels | من `reels/` النسخ النهائية → 720×1280 CRF 26 + AAC 128k | ≤ 4MB كل واحد + poster |
| صور | `enhanced/*.jpg` → `astro:assets` | AVIF/WebP 480/768/1080 |

**ffmpeg (hero، مثال):**
```powershell
ffmpeg -i hero-master.mp4 -an -vf "scale=720:-2:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf 26 -profile:v high -movflags +faststart -r 30 public/video/hero-whole.mp4
```
```powershell
ffmpeg -i hero-master.mp4 -an -vf "scale=720:-2:flags=lanczos" -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 public/video/hero-whole.webm
```

```html
<video autoplay muted loop playsinline preload="metadata" poster="/video/hero-poster.avif" aria-hidden="true">
  <source src="/video/hero-whole.webm" type="video/webm">
  <source src="/video/hero-whole.mp4"  type="video/mp4">
</video>
```

---

## 5) SEO / Structured data (مثال Home)

```json
{
  "@context": "https://schema.org",
  "@type": "Bakery",
  "name": "Zesty",
  "url": "https://[PLACEHOLDER domain]",
  "image": "https://[PLACEHOLDER domain]/og/og-home.jpg",
  "servesCuisine": "Desserts",
  "areaServed": "Cairo",
  "address": { "@type": "PostalAddress", "addressLocality": "Cairo", "addressCountry": "EG" },
  "sameAs": ["[PLACEHOLDER instagram]", "[PLACEHOLDER tiktok]", "[PLACEHOLDER facebook]"],
  "potentialAction": { "@type": "OrderAction", "target": "https://[PLACEHOLDER domain]/order" }
}
```
- `Product` + `Offer` يتولدوا من `menu.json` — ولو `price=null` **ميتطلعش Offer** خالص.

---

## 6) Security headers (`public/_headers` على Cloudflare Pages)
```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; img-src 'self' data: https://www.facebook.com; media-src 'self'; script-src 'self' https://plausible.io https://connect.facebook.net https://analytics.tiktok.com; connect-src 'self' https://plausible.io https://www.facebook.com https://analytics.tiktok.com; frame-ancestors 'none'
```

---

## 7) Environments & Deploy

| البيئة | الفرع | URL |
|---|---|---|
| Preview | أي PR | `*.pages.dev` (noindex) |
| Production | `main` | [PLACEHOLDER domain] |

- كل push على `main` → build → deploy (< 2 دقيقة).
- Rollback: من لوحة Cloudflare Pages بضغطة.
- **يوم الافتتاح:** تغيير `launchMode` في `site.json` لـ `"live"` (أو العداد بيقلب client-side أوتوماتيك عند `launchAt`).

## 8) CI checks (GitHub Actions)
1. `astro check` + build.
2. `scripts/check-brand.mjs` — يفشل لو فيه hex لون خارج الـ tokens، أو صورة من قائمة AI الممنوعة.
3. Lighthouse CI على `/` و `/order` (موبايل) — يفشل لو Performance < 90.
4. `pa11y-ci` / axe — صفر أخطاء AA.
5. Link checker.

## 9) التكلفة التقديرية

| البند | التكلفة |
|---|---|
| Cloudflare Pages | مجاني |
| الدومين `.com` | ~ $10–15 / سنة · `.eg` [PLACEHOLDER] |
| Plausible | $9/شهر (أو GA4 مجاني) |
| Decap CMS | مجاني |
| Upscale الفيديو | محلي (Real-ESRGAN) مجاني |
