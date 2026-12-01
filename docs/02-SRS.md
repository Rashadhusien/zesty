# Zesty Website — SRS (Software Requirements Specification)

> النسخة: v0.1 · 2026-12-01 · مرتبط بـ [01-PRD.md](01-PRD.md)
> صيغة المتطلبات: **FR** = Functional، **NFR** = Non-functional. كلمة "لازم" = MUST، "يُفضل" = SHOULD.

---

## 1) مقدمة

### 1.1 الغرض
الوثيقة دي بتحدد بالظبط الموقع لازم يعمل إيه وإزاي يتقاس، عشان أي مطوّر يقدر يبنيه ويختبره من غير ما يرجع يسأل.

### 1.2 النطاق
موقع static سريع (Jamstack) بالعربي (RTL) لبراند Zesty، فيه:
عرض المنتج، Order builder بيطلّع رسالة واتساب جاهزة، FAQ وتوصيل، وصفحة Pre-launch بعد تنازلي.
**مفيش** backend ولا قاعدة بيانات في MVP.

### 1.3 تعريفات
| المصطلح | المعنى |
|---|---|
| Order builder | فورم خطوات بيجمع تفاصيل الطلب ويحولها لرسالة واتساب |
| wa.me link | `https://wa.me/<number>?text=<urlencoded message>` |
| Content files | ملفات JSON/Markdown فيها كل النصوص والأسعار، بتتعدل من غير كود |
| Launch flag | إعداد بيقلب الموقع من Pre-launch لـ Live |
| Ordering flag | إعداد بيقفل/يفتح استقبال الطلبات (مثلاً المطبخ full) |

### 1.4 المراجع
- [03-design-system.md](03-design-system.md) — الألوان، الخطوط، المكونات.
- [04-sitemap-wireframes.md](04-sitemap-wireframes.md) — هيكل الصفحات.
- [06-tech-architecture.md](06-tech-architecture.md) — الـ stack والـ deployment.

---

## 2) الوصف العام

### 2.1 بيئة التشغيل
- متصفحات: Chrome Android (آخر 2 إصدار)، Safari iOS 15+، Samsung Internet، Chrome/Edge/Safari/Firefox desktop (آخر 2 إصدار).
- الـ in-app browsers: **Instagram / TikTok / Facebook in-app browser** لازم تشتغل (ده أغلب الترافيك).
- شاشات من 320px لحد 1920px.

### 2.2 القيود
- الموقع كله static ويتنشر على CDN.
- مفيش تخزين لبيانات شخصية على أي سيرفر في MVP (البيانات بتروح لواتساب مباشرة من جهاز العميل).
- الهوية Berry Cream إلزامية (انظر Design System).
- الفيديو بخلفيته الحقيقية، ممنوع matting أو بدل الخلفية.

### 2.3 الافتراضات والاعتماديات
- رقم واتساب Business واحد بيستقبل الطلبات.
- الأسعار والمناطق هتتأكد قبل الافتتاح (حالياً **[PLACEHOLDER]**).
- ملفات اللوجو SVG هتتوفر (فولدر `zesty-logo/` غير موجود حالياً).

---

## 3) المتطلبات الوظيفية (Functional Requirements)

### 3.1 عام / Layout
| ID | المتطلب | أولوية |
|---|---|---|
| FR-G-01 | كل صفحة لازم تكون `lang="ar" dir="rtl"`، والكلمات الإنجليزي (San Sebastian, EGP) جواها `<span dir="ltr" lang="en">`. | P0 |
| FR-G-02 | Header ثابت (sticky) فيه: wordmark على خلفية سادة، لينكات (المنيو، الأسئلة، حكايتنا)، وزرار "اطلب" (pill). على الموبايل: wordmark + زرار اطلب + قايمة hamburger. | P0 |
| FR-G-03 | زرار واتساب عائم (FAB) في كل الصفحات ما عدا `/order`، ركن تحت شمال (لأن RTL)، مايغطيش محتوى أساسي. | P0 |
| FR-G-04 | Footer: wordmark، لينكات السوشيال **[PLACEHOLDER handles]**، رقم واتساب، مواعيد استقبال الطلبات **[PLACEHOLDER]**، لينكات privacy/terms، © السنة. | P0 |
| FR-G-05 | لو `orderingOpen=false`: كل أزرار "اطلب" تتحول لـ "الطلبات مقفولة النهارده — ارجعلنا بكرة" وبانر أعلى الصفحة، والـ FAB يفضل شغال للاستفسار. | P0 |

### 3.2 Pre-launch
| ID | المتطلب | أولوية |
|---|---|---|
| FR-P-01 | لو `launchMode="prelaunch"`: الصفحة الرئيسية تعرض Hero + عد تنازلي (أيام/ساعات/دقايق/ثواني) لـ `2027-01-01T00:00:00+02:00` (توقيت القاهرة). | P0 |
| FR-P-02 | زرار "فكرني يوم الافتتاح" يفتح واتساب برسالة: `عايز أعرف أول ما Zesty تفتح 🎂` (أو لينك قناة واتساب لو موجودة **[PLACEHOLDER]**). | P0 |
| FR-P-03 | لما العداد يوصل صفر، يعرض "فتحنا! اطلب دلوقتي" ولينك لـ `/order` من غير ما يحتاج deploy جديد (client-side). | P1 |
| FR-P-04 | في Pre-launch، صفحة `/order` متاحة بس زرار الإرسال بيقول "الطلبات تبدأ 1 يناير — احجز دورك على واتساب". | P1 |

### 3.3 Home
| ID | المتطلب | أولوية |
|---|---|---|
| FR-H-01 | Hero: فيديو حقيقي (loop، muted، playsinline، autoplay) للكيكة الكاملة من كليب `3.21.32` أو `3.21.31 (1)` بخلفيته الحقيقية + poster image. النص والـ CTA في بلوك لون سادة **جنب/تحت** الفيديو مش فوق الكيكة. | P0 |
| FR-H-02 | لو المستخدم مفعّل `prefers-reduced-motion` أو `Save-Data` → يعرض الـ poster بس من غير فيديو. | P0 |
| FR-H-03 | سكشن "الوش المحروق، القلب الكريمي" — 3 نقاط قصيرة + صورة شريحة (`slice-*`). | P0 |
| FR-H-04 | سكشن المنيو المختصر: كروت الأحجام من `menu.json` بالسعر + زرار "اطلب ده" يفتح `/order?item=<id>`. | P0 |
| FR-H-05 | سكشن "إزاي بتتعمل" — شريط 3–4 خطوات (خلط → صب → فرن → تقطيع) بصور/كليبات قصيرة حقيقية. | P1 |
| FR-H-06 | سكشن الريلز: 3–4 فيديوهات من `reels/` (نسخ ويب) بتشتغل عند الضغط (click-to-play)، مش autoplay. | P1 |
| FR-H-07 | سكشن "إزاي تطلب" — 3 خطوات بأيقونات. | P0 |
| FR-H-08 | تيزر التراميسو "قريباً" — بلوك لون + نص بس (مفيش صورة لحد ما يتصور). | P2 |
| FR-H-09 | CTA ختامي بنمط end card: خلفية cocoa سادة + wordmark + "اطلب دلوقتي". | P0 |

### 3.4 صفحة المنتج `/san-sebastian`
| ID | المتطلب | أولوية |
|---|---|---|
| FR-M-01 | معرض صور (gallery) من `enhanced/` (whole / slice / mini)، swipe على الموبايل، thumbnails على الديسكتوب. | P0 |
| FR-M-02 | اختيار الحجم (Whole / Mini / ... من `menu.json`) يغير السعر والوصف وعدد الأفراد **[PLACEHOLDER]**. | P0 |
| FR-M-03 | بلوكات معلومات: المكونات الأساسية **[PLACEHOLDER]**، طريقة الحفظ **[PLACEHOLDER]**، أحسن طريقة للتقديم **[PLACEHOLDER]**، الحساسية (allergens: لبن، بيض، ...) **[PLACEHOLDER — يتأكد من الشيف]**. | P0 |
| FR-M-04 | زرار "اطلب" يودي `/order?item=<id>&size=<size>`. | P0 |
| FR-M-05 | Structured data `Product` + `Offer` (السعر من menu.json، `priceCurrency: EGP`). | P1 |

### 3.5 Order builder `/order`
| ID | المتطلب | أولوية |
|---|---|---|
| FR-O-01 | الخطوات: (1) المنتج/الحجم (2) الكمية 1–`maxQty` (3) تاريخ الاستلام (4) استلام أو توصيل + المنطقة (5) الاسم + ملاحظة اختيارية (6) الملخص. على الموبايل ممكن تبقى صفحة واحدة بسكاشن، المهم ≤ 3 scroll screens. | P0 |
| FR-O-02 | التاريخ: أقل تاريخ = النهارده + `leadTimeDays` **[PLACEHOLDER]**، الأيام المقفولة من `closedDates[]` و `closedWeekdays[]` تبقى disabled. | P0 |
| FR-O-03 | المنطقة: dropdown من `deliveryZones[]` بالرسوم **[PLACEHOLDER]**، + اختيار "منطقة تانية" → الرسوم "هنأكدها على واتساب". | P0 |
| FR-O-04 | الملخص يحسب: subtotal + رسوم التوصيل = إجمالي تقريبي، مع جملة "السعر النهائي بيتأكد على واتساب". | P0 |
| FR-O-05 | زرار "ابعت الطلب على واتساب" يبني رسالة (template في 3.5.1)، يعمل `encodeURIComponent`، ويفتح `https://wa.me/<number>?text=...`. على ديسكتوب يفتح tab جديد؛ على موبايل نفس الـ tab. | P0 |
| FR-O-06 | Validation: الحقول الإلزامية (حجم، كمية، تاريخ، طريقة الاستلام، الاسم) — رسائل خطأ بالعامية تحت الحقل مباشرة، والزرار disabled لحد ما الحقول تكمل. | P0 |
| FR-O-07 | الاختيارات تتحفظ في `localStorage` (مفتاح `zesty_order_draft`) عشان لو رجع ميضيعش اللي اختاره. تتمسح بعد الإرسال. مفيش رقم موبايل بيتطلب (واتساب بيعرفه). | P1 |
| FR-O-08 | الـ query params `item` و `size` و `utm_*` تتقرى وتعمل prefill؛ الـ `utm_source` يتكتب في آخر الرسالة كـ `ref: instagram` عشان Rashad يعرف المصدر. | P0 |
| FR-O-09 | قبل فتح واتساب يتبعت event `order_whatsapp_click` (انظر 3.8). | P0 |

#### 3.5.1 Template رسالة واتساب
```
أهلاً Zesty 👋 عايز أطلب:
• San Sebastian — {size_label} × {qty}
• الاستلام: {pickup|delivery} — {zone_label}
• التاريخ: {date_ar} 
• الاسم: {name}
• ملاحظة: {note|—}
الإجمالي التقريبي: {total} EGP
ref: {utm_source|direct} #{order_code}
```
- `order_code` = 4 حروف/أرقام عشوائية (مثلاً `ZX7K`) للمتابعة.
- التاريخ يتكتب بالعربي: `الجمعة 9 يناير`.

### 3.6 FAQ `/faq`
| ID | المتطلب | أولوية |
|---|---|---|
| FR-F-01 | Accordion بأسئلة من `content/faq.json` (انظر [05-content-copy.md](05-content-copy.md)). سؤال واحد مفتوح في المرة. | P0 |
| FR-F-02 | جدول مناطق التوصيل والرسوم من نفس `deliveryZones[]`. | P0 |
| FR-F-03 | Structured data `FAQPage`. | P1 |

### 3.7 About / Contact / Legal / 404
| ID | المتطلب | أولوية |
|---|---|---|
| FR-A-01 | About: حكاية Zesty + الشيف (صورة/فيديو **[PLACEHOLDER]**) + "إحنا بنعمل إيه بشكل مختلف" من غير مبالغة. | P1 |
| FR-C-01 | Contact: زرار واتساب، لينكات السوشيال، منطقة المطبخ (عامة، مش عنوان كامل) **[PLACEHOLDER]**، مواعيد. مفيش فورم إيميل في MVP. | P1 |
| FR-L-01 | Privacy: نوضح إن الموقع مش بيخزن بيانات، والـ analytics/pixels، وإزاي ترفض. Terms: سياسة الإلغاء والتعديل **[PLACEHOLDER]**. | P1 |
| FR-404 | 404 بنبرة البراند: "الصفحة دي اتاكلت 🍰" + رجوع للرئيسية. | P1 |

### 3.8 Analytics & Tracking
| ID | المتطلب | أولوية |
|---|---|---|
| FR-T-01 | Analytics خفيف (Plausible أو GA4) — pageviews + events. | P0 |
| FR-T-02 | Events: `cta_order_click` (مكانه: hero/menu/footer)، `order_step_complete` (step n)، `order_whatsapp_click` (item, size, qty, zone, value)، `fab_whatsapp_click`، `reel_play` (id)، `remind_me_click`. | P0 |
| FR-T-03 | Meta Pixel + TikTok Pixel **بعد موافقة الكوكيز** بس؛ `order_whatsapp_click` يتبعت كـ `Contact` / `Lead`. | P1 |
| FR-T-04 | الـ UTM يتحفظ في `sessionStorage` من أول صفحة دخلها. | P0 |
| FR-T-05 | لينكات البايو الجاهزة: `/?utm_source=instagram&utm_medium=bio` وهكذا لـ tiktok / facebook / whatsapp_status. | P0 |

### 3.9 إدارة المحتوى
| ID | المتطلب | أولوية |
|---|---|---|
| FR-CMS-01 | كل الإعدادات في `content/site.json` (launchMode، orderingOpen، whatsappNumber، leadTimeDays، closedDates، socials). | P0 |
| FR-CMS-02 | المنيو في `content/menu.json` (schema تحت). | P0 |
| FR-CMS-03 | التعديل بيحصل من GitHub web editor أو Decap/Tina CMS (Phase 1.5)، وكل commit يعمل deploy أوتوماتيك في < 2 دقيقة. | P0 |

#### 3.9.1 Schema `menu.json`
```json
{
  "currency": "EGP",
  "items": [
    {
      "id": "san-sebastian",
      "name_en": "San Sebastian Cheesecake",
      "name_ar": "سان سيباستيان",
      "tagline_ar": "وش محروق وقلب كريمي",
      "available": true,
      "sizes": [
        { "id": "whole", "label_ar": "كاملة", "serves": "[PLACEHOLDER]", "weight": "[PLACEHOLDER]", "price": null },
        { "id": "mini",  "label_ar": "ميني",  "serves": "1",             "weight": "[PLACEHOLDER]", "price": null }
      ],
      "maxQty": 5,
      "images": ["whole-a", "slice-b", "mini-b"]
    },
    { "id": "tiramisu", "name_en": "Tiramisu", "name_ar": "تراميسو", "available": false, "comingSoon": true }
  ]
}
```
- `price: null` → الموقع يعرض "السعر قريباً" ويقفل زرار الإرسال، **عمره ما يخترع رقم**.

#### 3.9.2 Schema `site.json`
```json
{
  "launchMode": "prelaunch",
  "launchAt": "2027-01-01T00:00:00+02:00",
  "orderingOpen": true,
  "whatsappNumber": "20XXXXXXXXXX",
  "leadTimeDays": null,
  "closedWeekdays": [],
  "closedDates": [],
  "pickupAvailable": null,
  "pickupArea_ar": "[PLACEHOLDER]",
  "deliveryZones": [
    { "id": "zone-1", "label_ar": "[PLACEHOLDER منطقة]", "fee": null }
  ],
  "socials": { "instagram": "[PLACEHOLDER]", "tiktok": "[PLACEHOLDER]", "facebook": "[PLACEHOLDER]" },
  "orderHours_ar": "[PLACEHOLDER]"
}
```

---

## 4) المتطلبات غير الوظيفية (NFR)

### 4.1 الأداء
| ID | المتطلب |
|---|---|
| NFR-P-01 | Lighthouse Mobile: Performance ≥ 90، Accessibility ≥ 95، Best Practices ≥ 95، SEO ≥ 95. |
| NFR-P-02 | LCP < 2.5s، CLS < 0.05، INP < 200ms على Moto G Power / 4G (throttled). |
| NFR-P-03 | وزن الصفحة الرئيسية الأولي (بدون فيديو) ≤ 600KB. فيديو الـ hero ≤ 1.5MB (H.264 + WebM/AV1 fallback)، 720×1280 أو أقل، ≤ 8 ثواني loop. |
| NFR-P-04 | الصور: AVIF + WebP + JPEG fallback، `srcset` بأحجام 480/768/1080، lazy-load لكل حاجة تحت الـ fold. |
| NFR-P-05 | الخطوط: self-hosted، subset (عربي + لاتيني أساسي)، `font-display: swap`، preload لـ Tajawal 500/700 و Fraunces بس. إجمالي ≤ 180KB. |
| NFR-P-06 | JS للصفحات العادية ≤ 30KB gz؛ الـ Order builder ≤ 50KB gz. |

### 4.2 Accessibility (WCAG 2.1 AA)
| ID | المتطلب |
|---|---|
| NFR-A-01 | تباين النص ≥ 4.5:1 (انظر جدول التباين في Design System — مثلاً berry-600 على cream ✅، berry على cream ❌ للنص). |
| NFR-A-02 | كل عنصر تفاعلي ≥ 44×44px، focus ring واضح (cocoa 2px + offset). |
| NFR-A-03 | تنقل كامل بالكيبورد، ترتيب منطقي RTL. |
| NFR-A-04 | كل صورة ليها `alt` بالعربي يوصف المنتج الحقيقي. الفيديو الزخرفي `aria-hidden`؛ الريلز ليها captions (SRT موجودة لريل 03). |
| NFR-A-05 | احترام `prefers-reduced-motion`: مفيش autoplay ولا parallax ولا عدّاد متحرك بأنيميشن. |
| NFR-A-06 | رسائل الأخطاء مربوطة بـ `aria-describedby` و `aria-live="polite"`. |

### 4.3 SEO
| ID | المتطلب |
|---|---|
| NFR-S-01 | `title` و `meta description` لكل صفحة (عربي)، `og:image` 1200×630 بخلفية سادة + wordmark + صورة المنتج الحقيقي. |
| NFR-S-02 | Schema.org: `Bakery` (LocalBusiness) + `Product` + `FAQPage` + `BreadcrumbList`. |
| NFR-S-03 | `sitemap.xml`، `robots.txt`، canonical URLs، `hreflang` (لما EN ييجي). |
| NFR-S-04 | كلمات مستهدفة: "سان سيباستيان القاهرة"، "basque cheesecake cairo"، "تشيز كيك محروق"، "حلويات غربية القاهرة". |
| NFR-S-05 | ربط Google Business Profile **[PLACEHOLDER]**. |

### 4.4 الأمان والخصوصية
| ID | المتطلب |
|---|---|
| NFR-SEC-01 | HTTPS إجباري + HSTS. |
| NFR-SEC-02 | Security headers: CSP (يسمح بالـ analytics/pixels بس)، `X-Content-Type-Options`، `Referrer-Policy: strict-origin-when-cross-origin`، `Permissions-Policy`. |
| NFR-SEC-03 | مفيش بيانات شخصية بتتبعت لأي سيرفر غير واتساب (من جهاز العميل). الـ analytics events مفيهاش اسم ولا ملاحظات. |
| NFR-SEC-04 | Cookie banner بالعامية، الرفض بنفس سهولة القبول، الـ pixels مقفولة by default. |

### 4.5 التوافق والاعتمادية
| ID | المتطلب |
|---|---|
| NFR-C-01 | الموقع يشتغل كامل في in-app browsers (IG/TikTok/FB) — اختبار إلزامي لزرار واتساب فيهم. |
| NFR-C-02 | لو JS اتقفل: المنيو والأسعار والـ FAQ تبان، وزرار واتساب عادي (لينك بدون رسالة مفصلة). |
| NFR-C-03 | Uptime ≥ 99.9% (CDN). |

### 4.6 الصيانة
| ID | المتطلب |
|---|---|
| NFR-M-01 | تغيير سعر أو منطقة أو قفل الطلبات = تعديل JSON واحد بدون لمس كود. |
| NFR-M-02 | Design tokens في ملف واحد (`design-tokens.css`) وكل المكونات بتستخدم الـ variables. |
| NFR-M-03 | README فيه خطوات التشغيل والنشر. |

### 4.7 الهوية (Brand compliance)
| ID | المتطلب |
|---|---|
| NFR-B-01 | الألوان من الـ tokens بس. أي hex خارج الباليت = bug. |
| NFR-B-02 | Wordmark على خلفية سادة بس (header, footer, end-card block). ممنوع فوق فيديو/صورة. |
| NFR-B-03 | الفيديو بالخلفية الحقيقية، ممنوع overlays لونية تغطي الكيكة؛ مسموح gradient خفيف جداً عند حافة الكادر للنص لو لازم، بس الأفضل النص في بلوك سادة. |
| NFR-B-04 | صور AI (رخام/نبات) ممنوع تظهر كمنتج. |

---

## 5) Acceptance Criteria (أمثلة Gherkin)

```gherkin
Scenario: طلب كامل من الموبايل
  Given أنا على /order من Instagram in-app browser
  And menu.json فيه أسعار حقيقية
  When أختار "كاملة" × 2، تاريخ بعد leadTimeDays، توصيل "zone-1"، اسمي "سلمى"
  And أدوس "ابعت الطلب على واتساب"
  Then يفتح wa.me بالرقم الصح
  And الرسالة فيها الحجم والكمية والتاريخ والمنطقة والإجمالي و "ref: instagram"
  And event order_whatsapp_click يتسجل

Scenario: سعر مش متأكد
  Given size.price = null
  Then الكارت يعرض "السعر قريباً"
  And زرار الإرسال يقول "اسألنا على واتساب" ويفتح رسالة استفسار عامة

Scenario: الطلبات مقفولة
  Given orderingOpen = false
  Then يظهر بانر "الطلبات مقفولة النهارده"
  And أزرار "اطلب" متعطلة والـ FAB شغال

Scenario: Pre-launch
  Given launchMode = "prelaunch" والوقت قبل 2027-01-01 00:00 القاهرة
  Then الرئيسية تعرض العداد وزرار "فكرني"
  When الوقت يعدي launchAt
  Then العداد يختفي ويظهر "فتحنا! اطلب دلوقتي"
```

---

## 6) Traceability (PRD → SRS)

| PRD | SRS |
|---|---|
| G1 تحويل | FR-O-01..09, FR-G-03, FR-H-04 |
| G2 ثقة | FR-H-01..05, FR-M-01..03, NFR-B-* |
| G3 أسئلة أقل | FR-F-01..02, FR-M-03 |
| G4 قياس | FR-T-01..05, FR-O-08 |
| G5 افتتاح | FR-P-01..04 |
