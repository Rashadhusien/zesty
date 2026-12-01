# Zesty — Website

موقع Zesty (San Sebastian Cheesecake · القاهرة). عربي RTL، Mobile-first، الطلب على واتساب.

- الخطة الكاملة (PRD / SRS / Design system / Roadmap): [docs/](docs/README.md)
- Stack: Astro (static) → Cloudflare Pages

## Git workflow
- `main` = production. كل merge على `main` = version (tag `vX.Y.Z`).
- `develop` = الشغل اليومي. أي feature على `develop` (أو `feature/*` → `develop`).
- بعد ما version تخلص وتتختبر: `develop` → merge على `main` + tag.

## التشغيل
```powershell
npm install
```
```powershell
npm run dev
```
```powershell
npm run build
```

## تعديل المحتوى (من غير كود)
- `src/content/site.json` — وضع الافتتاح، رقم واتساب، فتح/قفل الطلبات، المناطق.
- `src/content/menu.json` — الأحجام والأسعار (`price: null` = "السعر قريباً").
