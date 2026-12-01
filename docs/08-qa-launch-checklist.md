# Zesty Website — QA & Launch Checklist

---

## 1) Brand compliance
- [ ] مفيش لون خارج الـ tokens (`scripts/check-brand.mjs` عدى)
- [ ] الـ wordmark على خلفية سادة بس (header / footer / end card) — مش فوق فيديو أو صورة
- [ ] الفيديو بخلفيته الحقيقية — مفيش matting ولا بدل خلفية بلون سادة
- [ ] مفيش صور AI (رخام/نبات) في أي مكان
- [ ] Playball مستخدم لاسم المنتج بس (1–2 كلمة)
- [ ] مفيش "الأفضل في مصر" ولا وعود صحية
- [ ] مفيش أي `[PLACEHOLDER]` ظاهر للزائر في production (search في الـ build output)
- [ ] كل الأسعار/الأوزان/المناطق جاية من الشيف ومكتوبة صح

## 2) Functional
- [ ] Order builder: كل الحجوم × توصيل/استلام × منطقة تانية → رسالة واتساب صح
- [ ] التواريخ: أقل تاريخ = النهارده + leadTimeDays، الأيام المقفولة disabled
- [ ] الإجمالي = (السعر × الكمية) + رسوم المنطقة
- [ ] `price=null` → "السعر قريباً" + "اسألنا على واتساب"
- [ ] `orderingOpen=false` → بانر + أزرار disabled + FAB شغال
- [ ] Pre-launch: العداد بتوقيت القاهرة (UTC+2)، بيقلب لوحده عند 00:00 1/1/2027
- [ ] الـ draft بيتحفظ ويرجع بعد refresh، وبيتمسح بعد الإرسال
- [ ] `ref:` في الرسالة بيطلع صح من `utm_source`
- [ ] الـ FAQ accordion + جدول المناطق من نفس البيانات
- [ ] 404 شغالة

## 3) Devices & browsers (إلزامي)
| | iPhone Safari | Android Chrome | Samsung Internet | IG in-app | TikTok in-app | FB in-app | Desktop Chrome | Desktop Safari |
|---|---|---|---|---|---|---|---|---|
| Hero video autoplay | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |
| زرار واتساب يفتح التطبيق | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ (web) | ☐ (web) |
| RTL والخطوط سليمة | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |
| Order builder كامل | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |

## 4) Performance
- [ ] Lighthouse mobile `/` ≥ 90 · `/order` ≥ 90
- [ ] LCP < 2.5s · CLS < 0.05 · INP < 200ms
- [ ] Hero video ≤ 1.5MB، poster موجود
- [ ] الخطوط ≤ 180KB وsubset
- [ ] كل الصور تحت الـ fold lazy

## 5) Accessibility
- [ ] axe / pa11y: صفر أخطاء AA
- [ ] التنقل بالكيبورد كامل والـ focus ظاهر
- [ ] alt text عربي لكل صورة منتج
- [ ] reduced-motion: مفيش autoplay/animation
- [ ] زوم 200% من غير ما حاجة تتقطع
- [ ] الأزرار ≥ 44px

## 6) SEO & Sharing
- [ ] title/description لكل صفحة
- [ ] OG image بتظهر صح في واتساب وفيسبوك (Sharing Debugger) وتيليجرام
- [ ] `sitemap.xml` + `robots.txt` + canonical
- [ ] Schema validator: Bakery, Product, FAQPage بدون أخطاء
- [ ] Preview deployments عليها `noindex`
- [ ] Google Search Console + Business Profile متربطين

## 7) Analytics & Privacy
- [ ] كل الـ events من SRS FR-T-02 بتوصل (Realtime)
- [ ] Pixels مش بتشتغل قبل الموافقة
- [ ] مفيش اسم/ملاحظة في أي event
- [ ] صفحة privacy بتشرح ده

## 8) Security
- [ ] HTTPS + HSTS
- [ ] Headers (securityheaders.com ≥ A)
- [ ] مفيش secrets في الـ repo

## 9) Launch day (1 يناير 2027)
- [ ] `launchMode = "live"` و `orderingOpen = true`
- [ ] طلب تجريبي حقيقي من موبايل خارجي
- [ ] لينكات البايو (IG/TikTok/FB/WhatsApp) اتغيرت بالـ UTM
- [ ] ستوري + بوست "الموقع نزل"
- [ ] حد مسؤول يراقب واتساب أول 12 ساعة
- [ ] خطة: لو الطلبات زادت عن الطاقة → `orderingOpen=false` (deploy < 2 دقيقة)
