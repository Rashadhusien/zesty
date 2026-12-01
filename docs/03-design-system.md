# Zesty Website — Design System (Berry Cream)

> مصدر الحقيقة للألوان والخطوط والمكونات على الويب. الـ tokens الجاهزة للكود في [design-tokens.css](design-tokens.css) و [design-tokens.json](design-tokens.json).

---

## 1) الإحساس (Brand feel)

**دافي · ناعم · بيتي · premium من غير برود.**
زي ما تدخل مطبخ نضيف ريحته فانيليا وكراميل. مش مطعم fine dining بارد، ومش محل حلويات صاخب.

| ✅ اعمل | ❌ متعملش |
|---|---|
| مساحات فاضية كتير، حواف دايرية ناعمة | نيون، glitch، gradients صارخة |
| بلوكات لون سادة + pills للعناوين | ألوان خارج الباليت (حتى الأبيض الصريح يتقلل) |
| المنتج الحقيقي بخلفيته الحقيقية في الفيديو | background removal / matting للفيديو |
| حركة بطيئة وهادية (fade, slide 8–16px) | bounce عنيف، parallax تقيل |
| wordmark على بلوك سادة | لوجو فوق فيديو أو صورة |
| نص قصير بالعامية | "الأفضل في مصر"، وعود صحية، emoji كتير |

---

## 2) الألوان

### 2.1 الباليت
| Token | Hex | الاستخدام |
|---|---|---|
| `--z-cream` (vanilla) | `#FCF1D0` | الخلفية الأساسية للموقع (60%) |
| `--z-berry` | `#FFC6C6` | بلوكات تأكيد، pills، خلفية سكاشن متبادلة (10%) |
| `--z-cocoa` | `#4E342E` | النص الأساسي، الأزرار، الهيدر/الفوتر (30%) |
| `--z-dark` | `#2A1C18` | العناوين الكبيرة، سكشن الـ end card، الـ footer |
| `--z-berry-600` | `#9C4F55` | لينكات، hover، تأكيد نصي، أسعار |
| `--z-cocoa-700` | `#6D4C41` | نص ثانوي (captions, hints) |

**درجات مشتقة (مسموحة — نفس الـ hue):**
| Token | Hex | الاستخدام |
|---|---|---|
| `--z-cream-50` | `#FFF9EA` | كروت فوق الـ cream |
| `--z-cream-200` | `#F3E2B8` | borders / dividers |
| `--z-berry-100` | `#FFE3E3` | خلفية input focus، tags خفيفة |
| `--z-cocoa-alpha-12` | `rgba(78,52,46,.12)` | ظلال وborders |

### 2.2 قاعدة 60/30/10
- **60%** cream (خلفيات) · **30%** cocoa/dark (نص، هيدر، فوتر، أزرار) · **10%** berry (بلوكات، pills، تأكيد).
- السكاشن تتبادل: cream → berry → cream → dark (زي الفيد: غامق، وردي، كريمي).

### 2.3 جدول التباين (WCAG)
| النص | على | النسبة | للنص العادي | للنص الكبير (≥24px) |
|---|---|---|---|---|
| cocoa | cream | 10.05 | ✅ | ✅ |
| dark | cream | 14.58 | ✅ | ✅ |
| cocoa | berry | 7.63 | ✅ | ✅ |
| dark | berry | 11.07 | ✅ | ✅ |
| cream | cocoa | 10.05 | ✅ | ✅ |
| berry | cocoa | 7.63 | ✅ | ✅ |
| berry | dark | 11.07 | ✅ | ✅ |
| berry-600 | cream | 5.09 | ✅ | ✅ |
| cream | berry-600 | 5.09 | ✅ | ✅ |
| cocoa-700 | cream | 6.75 | ✅ | ✅ |
| cocoa-700 | berry | 5.12 | ✅ | ✅ |
| berry-600 | berry | 3.86 | ❌ | ✅ عناوين بس |
| **berry** | **cream** | **1.32** | ❌ | ❌ **ممنوع كنص** — زخرفة بس |

---

## 3) الخطوط (Typography)

| الخط | الدور | الأوزان | ملاحظة |
|---|---|---|---|
| **Tajawal** | كل النص العربي (body + عناوين عربي) | 400, 500, 700, 800 | الخط الأساسي للموقع، `dir=rtl` |
| **Fraunces** | العناوين الإنجليزي + الأسعار + الأرقام الكبيرة | 600, 700 (opsz 72–144) | "450 EGP"، "San Sebastian" في العناوين |
| **Playball** | إكسنت — اسم المنتج (كلمة أو اتنين بس) | 400 | عمره ما يبقى body text، ولا جملة كاملة |
| **DM Sans** | نص إنجليزي صغير (labels, EN version) | 400, 500, 700 | |

### 3.1 Type scale (Mobile → Desktop, fluid `clamp`)
| Token | Mobile | Desktop | خط | استخدام |
|---|---|---|---|---|
| `--fs-display` | 40px | 72px | Tajawal 800 / Playball | Hero |
| `--fs-h1` | 32px | 52px | Tajawal 800 | عنوان صفحة |
| `--fs-h2` | 26px | 38px | Tajawal 700 | عنوان سكشن |
| `--fs-h3` | 20px | 24px | Tajawal 700 | عنوان كارت |
| `--fs-body-lg` | 18px | 20px | Tajawal 500 | lead paragraph |
| `--fs-body` | 16px | 18px | Tajawal 400 | نص عادي |
| `--fs-small` | 14px | 15px | Tajawal 500 | hints, captions |
| `--fs-price` | 28px | 36px | Fraunces 700 | الأسعار |

- line-height العربي: **1.7** للنص، **1.25** للعناوين (Tajawal محتاج نَفَس أكتر من اللاتيني).
- letter-spacing: **0** للعربي دايماً (ممنوع tracking على العربي — بيكسر الحروف).
- الأرقام: Western digits في الأسعار (`450 EGP`)، ومسموح أرقام عربية في النص الحكائي (`١ يناير`). الالتزام بنظام واحد في كل صفحة.

### 3.2 Mixed-direction
```html
<h2>جرّب <span lang="en" dir="ltr" class="accent">San Sebastian</span> من إيد الشيف</h2>
<p class="price"><bdi>450 EGP</bdi></p>
```

---

## 4) Spacing, Radius, Shadow, Grid

| Token | قيمة |
|---|---|
| Spacing scale (4px base) | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 |
| `--r-sm` | 10px (inputs) |
| `--r-md` | 18px (كروت) |
| `--r-lg` | 28px (بلوكات / ميديا) |
| `--r-pill` | 999px (pills, أزرار) |
| `--shadow-soft` | `0 8px 24px rgba(42,28,24,.10)` |
| `--shadow-lift` | `0 16px 40px rgba(42,28,24,.16)` |

- **Container:** max 1200px، padding 20px (موبايل) / 32px (تابلت) / 48px (ديسكتوب).
- **Grid:** 4 أعمدة موبايل، 8 تابلت، 12 ديسكتوب، gutter 16/24px.
- **Breakpoints:** `sm 480` · `md 768` · `lg 1024` · `xl 1280`.
- **الميديا:** عرض الفيديو max **720px** على الديسكتوب (لأن المصدر 480p+upscale) — ميتمدش full-bleed على شاشة كبيرة.

---

## 5) نمط Block-and-Pills (توقيع البراند)

العنوان بيتبني من **بلوك لون مستطيل** + **كبسولة (pill)** فوقه أو جنبه:

```
 ┌───────────────────────────────┐
 │  ( وش محروق )  ← pill cocoa   │   ← block berry, radius 28
 │  وقلب كريمي ناعم               │   ← Tajawal 800, cocoa
 └───────────────────────────────┘
```

| النوع | البلوك | الـ pill | النص |
|---|---|---|---|
| A (افتراضي) | berry | cocoa + نص cream | cocoa |
| B (غامق) | dark | berry + نص cocoa | cream |
| C (فاتح) | cream-50 + border cream-200 | berry + نص cocoa | cocoa |

- الـ pill ممكن يكون مائل −3° للإحساس البيتي (اختياري، مرة واحدة في الشاشة بس).
- **ممنوع** الـ block-and-pills فوق اللوجو أو حواليه.

---

## 6) المكونات (Components)

### 6.1 Button
| Variant | الخلفية | النص | Hover | الاستخدام |
|---|---|---|---|---|
| `primary` | cocoa | cream | dark + lift 2px | "اطلب دلوقتي" |
| `whatsapp` | cocoa | cream + أيقونة واتساب (لونها cream مش أخضر) | dark | إرسال الطلب |
| `secondary` | transparent + border cocoa 2px | cocoa | berry-100 bg | "شوف المنيو" |
| `ghost` | transparent | berry-600 underline | cocoa | لينكات |
| `on-dark` | berry | cocoa | cream | جوه سكاشن dark |

- ارتفاع 52px (موبايل) / 56px، padding أفقي 28px، `--r-pill`، Tajawal 700 18px.
- Disabled: opacity .45 + `cursor:not-allowed` + نص بيشرح السبب.
- أيقونة واتساب بلون البراند (cream/cocoa) — **مش الأخضر** عشان نفضل جوه الباليت.

### 6.2 Size card (كارت الحجم)
```
┌────────────────────────┐
│ [صورة حقيقية 4:5]       │  radius 18
│ ( كاملة )   ← pill      │
│ San Sebastian           │  Playball 28
│ لـ [PLACEHOLDER] أفراد   │  cocoa-700
│ 450 EGP  ← Fraunces     │  [PLACEHOLDER سعر]
│ [ اطلب ده ]             │
└────────────────────────┘
```
- خلفية cream-50، selected state: border 3px cocoa + check pill.

### 6.3 Form controls (Order builder)
- Input/select: ارتفاع 52px، bg cream-50، border 1.5px cream-200، radius 10، focus → border cocoa + ring berry-100 4px.
- Radio cards للحجم والاستلام/التوصيل (مش radio صغيرة).
- Stepper للكمية: `[ − ] 2 [ + ]` أزرار 44px.
- Date: native `<input type="date">` + label عربي، أو chips للأيام الـ 7 الجاية المتاحة (أسهل على الموبايل) ✅ مفضّل.
- Error: نص berry-600 14px + أيقونة، تحت الحقل.

### 6.4 Order summary (sticky bottom sheet على الموبايل)
خلفية dark، نص cream، السعر Fraunces berry، زرار `on-dark` "ابعت على واتساب".

### 6.5 Media
- **Hero video:** radius 28، داخل frame cream، ظل soft. الخلفية الحقيقية للفيديو تفضل زي ما هي. النص في بلوك سادة منفصل (تحت الفيديو على الموبايل، جنبه على الديسكتوب).
- **Reel card:** 9:16، poster + زرار play دايري berry، click-to-play مع صوت.
- **Gallery:** صور `enhanced/` 4:5 (دي صور ثابتة اتعملت قبل كده على خلفية cream/pink — مسموحة للصور الثابتة).

### 6.6 FAQ Accordion
سؤال Tajawal 700 18px، أيقونة `+` جوه دايرة berry، الفتح animation height 200ms.

### 6.7 Header / Footer
- Header: cream bg، عند الـ scroll يبقى cream 92% + blur + border سفلي cream-200. wordmark cocoa ارتفاع 28px.
- Footer: dark bg، wordmark cream، نص berry/cream.

### 6.8 Countdown (Pre-launch)
4 خانات (يوم/ساعة/دقيقة/ثانية) — كل خانة بلوك berry radius 18، الرقم Fraunces 700 48px cocoa، الـ label Tajawal 14 cocoa-700. مع reduced-motion: من غير flip animation.

### 6.9 End-card block (CTA ختامي)
نفس الـ end card بتاع الريلز: **خلفية cocoa سادة** + wordmark cream في النص + "اطلب دلوقتي" + `@[PLACEHOLDER handle]`.

### 6.10 Banner (الطلبات مقفولة / إعلان)
شريط berry أعلى الصفحة، نص cocoa 15px، زرار إغلاق.

---

## 7) الأيقونات والرسومات
- مجموعة واحدة: **Phosphor (Regular/Duotone)** أو **Lucide**، stroke 1.75، لون cocoa.
- رسومات خفيفة مسموحة: شكل دايري لـ "الوش المحروق" (doodle) بخط cocoa — اختيارية.
- الـ favicon: حرف Z من الـ wordmark على مربع cocoa radius 22% **[PLACEHOLDER لحد ما ملفات اللوجو توصل]**.

## 8) الحركة (Motion)
| Token | قيمة | استخدام |
|---|---|---|
| `--ease-soft` | `cubic-bezier(.22,.61,.36,1)` | كل حاجة |
| `--dur-fast` | 150ms | hover |
| `--dur-base` | 250ms | accordion, buttons |
| `--dur-slow` | 600ms | reveal on scroll |

- Reveal: fade + translateY(12px)، مرة واحدة، stagger 60ms.
- Hero video: Ken Burns خفيف موجود في الفيديو نفسه — مفيش zoom بالـ CSS.
- `prefers-reduced-motion: reduce` → كل الـ durations = 0، مفيش autoplay.

## 9) التصوير والميديا على الموقع

| الأصل | المصدر | الاستخدام | معالجة |
|---|---|---|---|
| Hero video | كليب `3.21.32` / `3.21.31 (1)` | Home hero | upscale + grade دافي، crop 4:5 أو 9:16، **الخلفية حقيقية**، ≤1.5MB |
| Process strip | كليبات الخلط/الصب/الفرن | "إزاي بتتعمل" | 2–3 ثواني لكل واحد، صامتة |
| Spoon scoop | `3.11.20` (4–6.5s) | صفحة المنتج | slow-mo، 60fps → 30fps |
| Gallery | `enhanced/zesty-sansebastian-*-4x5.jpg` | المنتج + المنيو | AVIF/WebP |
| Reels | `reels/zesty-reel-01..06` | سكشن الريلز | نسخة ويب 720p ≤ 4MB + poster |
| OG image | composition جديد | المشاركة | 1200×630: بلوك cocoa + wordmark + صورة whole-a |

❌ صور الرخام والنبات (AI) — ممنوع.
❌ أي تعديل AI على شكل الكيكة نفسها.

## 10) Voice & Tone على الويب
- **عامية مصرية قصيرة ودافية.** "اطلب دلوقتي"، "بنوصلهالك لحد البيت"، "قبلها بيوم".
- جمل ≤ 12 كلمة في الـ UI.
- رسائل الخطأ لطيفة: "اختار التاريخ الأول 🙂" مش "Invalid date".
- إيموجي: واحد بالكتير في الجملة، وفي أماكن مرحة بس (404، رسالة واتساب).
