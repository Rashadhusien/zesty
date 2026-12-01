# Zesty Website — Roadmap & Milestones

> النهارده 1 ديسمبر 2026 · الافتتاح **1 يناير 2027** → عندنا ~4.5 أسبوع.
> المبدأ: **صفحة Pre-launch تتنشر الأول** (حتى لو الباقي لسه)، والموقع الكامل جاهز قبل الافتتاح بـ 3 أيام.

---

## Timeline

| الأسبوع | التواريخ | المرحلة | المخرجات | Exit criteria |
|---|---|---|---|---|
| **W1** | 1 – 7 ديسمبر | Foundation + Pre-launch | repo + Astro + tokens + Header/Footer + Countdown + hero video v1 + نشر Pre-launch على الدومين | الدومين شغال، العداد صح بتوقيت القاهرة، زرار "فكرني" بيفتح واتساب من IG in-app |
| **W2** | 8 – 14 ديسمبر | Media + Components | upscale/grade لكليبات الـ hero والـ process، نسخ الريلز للويب، كل المكونات (SizeCard, Gallery, Faq, EndCard, BlockPills) | Contact sheet للميديا متوافق عليها من Rashad؛ الخلفية الحقيقية ظاهرة |
| **W3** | 15 – 21 ديسمبر | Pages + Order builder | Home live, /san-sebastian, /order, /faq, /about, /contact, legal, 404 + analytics + UTM | سيناريوهات SRS §5 بتعدي على 3 أجهزة |
| **W4** | 22 – 28 ديسمبر | Content lock + QA | الأسعار/المناطق/lead time الحقيقية من الشيف، copy نهائي، Lighthouse، a11y، اختبار in-app browsers، OG previews | [08-qa-launch-checklist.md](08-qa-launch-checklist.md) كله ✅ ، مفيش [PLACEHOLDER] ظاهر للزائر |
| **Freeze** | 29 – 31 ديسمبر | Code freeze | bugfix بس، dry-run للطلب مع الشيف | طلب تجريبي كامل end-to-end |
| **Launch** | 1 يناير 2027 | 🎉 | `launchMode=live`، لينكات البايو تتغير، ستوري "الموقع نزل" | — |
| **Post** | 2 – 31 يناير | Measure | مراجعة أسبوعية للـ KPIs، تعديلات copy | تقرير 30 يوم |

---

## Dependencies (لازم توصل قبل…)

| المطلوب | من | قبل |
|---|---|---|
| الدومين + حساب Cloudflare | Rashad | 3 ديسمبر |
| ملفات اللوجو SVG (cream/cocoa/berry) | Rashad | 5 ديسمبر |
| أسماء حسابات السوشيال النهائية | Rashad | 7 ديسمبر |
| تأكيد رقم واتساب الطلبات | Rashad | 3 ديسمبر |
| الأحجام + الأوزان + عدد الأفراد | الشيف | 15 ديسمبر |
| الأسعار | الشيف | 22 ديسمبر |
| مناطق التوصيل + الرسوم + lead time + أيام القفل | الشيف | 22 ديسمبر |
| طرق الدفع + سياسة الإلغاء | الشيف | 22 ديسمبر |
| المكونات + الحفظ + الحساسية | الشيف | 22 ديسمبر |
| صورة/فيديو الشيف + نبذة | Rashad | 20 ديسمبر (وإلا /about يتأجل لـ Phase 2) |

---

## Phase 2 (يناير – مارس 2027)

| أولوية | الفيتشر |
|---|---|
| P1 | Tiramisu product page (بعد التصوير) |
| P1 | حفظ الطلبات في Google Sheet (Cloudflare Worker) + إشعار |
| P1 | Reviews حقيقية (screenshots بإذن العميل أو نص) |
| P2 | English `/en` |
| P2 | دفع أونلاين — [PLACEHOLDER Paymob / InstaPay / Fawry] |
| P2 | `/events` — أوردرات المناسبات والشركات |
| P3 | حد أقصى للطلبات اليومي (capacity) أوتوماتيك |

---

## RACI مختصر

| المهمة | Rashad | الشيف | Dev |
|---|---|---|---|
| المحتوى والميديا | R/A | C | I |
| المنيو والأسعار والتوصيل | C | R/A | I |
| البناء والنشر | C | I | R/A |
| QA | A | C | R |
| استقبال الطلبات | R | R/A | — |
