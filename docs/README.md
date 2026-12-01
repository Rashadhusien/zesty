# Zesty Website — Plan (Berry Cream)

> خطة موقع Zesty الكاملة · v0.1 · 2026-12-01 · الافتتاح **1 يناير 2027**

## الفكرة في 3 سطور
موقع **عربي (RTL) Mobile-first** خفيف وسريع، بيعرض **San Sebastian الحقيقية** بصور وفيديو بخلفيتها الحقيقية، وبيوصّل الزائر لـ **طلب جاهز على واتساب في أقل من دقيقة**.
يبدأ بصفحة **Pre-launch (عد تنازلي)** الأسبوع ده، ويتقلب لموقع طلبات كامل يوم الافتتاح.
Astro + Cloudflare Pages، مفيش backend، والأسعار والمناطق في ملف JSON واحد.

## الملفات

| # | الملف | فيه إيه |
|---|---|---|
| 1 | [01-PRD.md](01-PRD.md) | المشكلة، الأهداف، الجمهور، الـ scope، الـ KPIs، المخاطر |
| 2 | [02-SRS.md](02-SRS.md) | كل المتطلبات الوظيفية وغير الوظيفية بـ IDs، الـ schemas، acceptance criteria |
| 3 | [03-design-system.md](03-design-system.md) | الهوية على الويب: ألوان + تباين، خطوط، block-and-pills، المكونات، الحركة، الميديا |
| 3a | [design-tokens.css](design-tokens.css) | الـ tokens جاهزة للكود |
| 3b | [design-tokens.json](design-tokens.json) | نفس الـ tokens بصيغة JSON (Figma / Style Dictionary) |
| 4 | [04-sitemap-wireframes.md](04-sitemap-wireframes.md) | خريطة الموقع + wireframes لكل صفحة |
| 5 | [05-content-copy.md](05-content-copy.md) | كل النصوص بالعامية، SEO meta، FAQ، رسالة واتساب، UTM |
| 6 | [06-tech-architecture.md](06-tech-architecture.md) | الـ stack، هيكل المشروع، data flow، media pipeline، deploy، التكلفة |
| 7 | [07-roadmap.md](07-roadmap.md) | 4 أسابيع للافتتاح + dependencies + Phase 2 |
| 8 | [08-qa-launch-checklist.md](08-qa-launch-checklist.md) | checklist الجودة ويوم الافتتاح |

## القواعد اللي مينفعش تتكسر
1. ألوان Berry Cream بس — `berry` عمره ما يبقى نص على `cream` (تباين 1.32).
2. اللوجو على خلفية سادة بس — مش فوق فيديو أو صورة.
3. الفيديو بخلفيته الحقيقية — ممنوع background removal أو تبديلها بلون.
4. المنتج حقيقي — ممنوع صور AI (رخام/نبات) أو كيكة مولّدة.
5. مفيش أسعار/أوزان/مناطق متخترعة — `[PLACEHOLDER]` لحد ما الشيف يأكد.
6. ممنوع "الأفضل في مصر" أو وعود صحية.

## مستني منك (Blocking)
- [ ] الدومين · [ ] ملفات اللوجو SVG (فولدر `zesty-logo/` مش موجود على الجهاز) · [ ] أسماء حسابات السوشيال
- [ ] من الشيف: الأحجام، الأسعار، مناطق التوصيل والرسوم، الطلب قبلها بكام يوم، طرق الدفع، سياسة الإلغاء، المكونات والحساسية
