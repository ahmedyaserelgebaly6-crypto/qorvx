# QORVX — صفحة الهبوط (موقع ستاتيك)

صفحة واحدة بالعربي (RTL) لبوت تليجرام **QORVX** (@QORVXbot): شرح كامل لميزات البوت، فيديو توضيحي، لقطات شاشة، وأسئلة شائعة.
مفيش أسعار في الصفحة خالص: زرار واحد «اعرف الأسعار من البوت» بيوّدي على البوت نفسه.

## الملفات

```
index.html              الصفحة (المحتوى + SEO + البيانات المنظمة)
style.css               كل التنسيقات
script.js               الإعدادات + الفيديو + اللقطات + قائمة الموبايل
sitemap.xml             خريطة الموقع
robots.txt              توجيهات الزواحف
assets/fonts/           خط QORVX Kufi (نسختين: عادي وعريض) — مستضاف مع الموقع
assets/og-image.png     صورة المشاركة على السوشيال (1200×630)
assets/video-poster.jpg غلاف الفيديو (1280×720)
assets/shots/           مكان لقطات البوت الحقيقية
```

مفيش أي طلب خارجي: الخطوط والصور كلها من نفس الفولدر، فالصفحة بتفتح أوفلاين وبتتحمّل بسرعة.

## 1) الفيديو التوضيحي

مكان الفيديو جاهز في قسم «شوف البوت وهو شغال». عندك طريقتين، وكل واحدة تعديل واحد في `index.html`:

**ملف فيديو** (حطّ الملف في `assets/` مثلاً `assets/demo.mp4`):

```html
<div class="video-frame" id="videoFrame"
     data-video-src="assets/demo.mp4"
     data-video-embed=""
     data-poster="assets/video-poster.jpg">
```

**لينك يوتيوب** (بيتحوّل تلقائي لـ embed، وينفع أي لينك embed جاهز):

```html
data-video-src=""
data-video-embed="https://youtu.be/VIDEO_ID"
```

أول ما واحد منهم يتظبط، الجافاسكريبت بيبني المشغّل مكان الغلاف وبيشيل زرار التشغيل، من غير أي تعديل في التصميم.
لو عايز تغيّر الغلاف، استبدل `assets/video-poster.jpg` بصورة 1280×720.

## 2) لقطات البوت

حطّ الصور في `assets/shots/` بالأسماء دي:

| الملف | الشاشة |
| --- | --- |
| `shot-1.png` | المنيو الرئيسي |
| `shot-2.png` | الرد التلقائي على عميل |
| `shot-3.png` | المخزون والأرباح |
| `shot-4.png` | الباقات والدفع |

المقاس المناسب 1080×1920 (لقطة موبايل طولية). الصفحة بتكتشف الصورة لوحدها: أول ما الملف يتضاف، البلوك المؤقت بيتشال واللقطة بتظهر في مكانها. لو استخدمت صيغة تانية (jpg/webp) غيّر الامتداد في `src` جوه `index.html`.

## 3) الرابط

الرابط المظبوط في الملفات دلوقتي هو رابط GitHub Pages: `https://ahmedyaserelgebaly6-crypto.github.io/qorvx/`. لو اسم المستخدم أو الريبو اتغيّر، استبدل `ahmedyaserelgebaly6-crypto.github.io/qorvx` في:

1. `index.html` — `canonical` و`hreflang` و`og:url` و`og:image` و`twitter:image` و`@id`/`url` جوه JSON-LD
2. `sitemap.xml` — `<loc>` و`xhtml:link`
3. `robots.txt` — سطر `Sitemap:`
4. `script.js` — `siteUrl` (بيحدّث canonical و og:url وقت التحميل، لكن الأفضل تعدّل الـ HTML للزواحف)

## 4) النشر المجاني على GitHub Pages

1. اعمل ريبو **عام** اسمه `qorvx` على GitHub.
2. ارفع **محتويات** الفولدر نفسه (مش الفولدر) في روت الريبو: `index.html` لازم يبقى في أول الريبو، وجنبه `assets/` و`style.css` و`script.js`.
3. من الريبو: **Settings** ← **Pages** ← **Source: Deploy from a branch** ← **Branch: main** و**/(root)** ← **Save**.
4. استنى دقيقة–دقيقتين، والسايت يبقى شغال على `https://ahmedyaserelgebaly6-crypto.github.io/qorvx/` بـ HTTPS مجاني.

كل المسارات في الموقع نسبية (`style.css`، `assets/...`) عشان يشتغل تحت مسار فرعي زي `/qorvx/` من غير أي تعديل. لو GitHub Pages ما نفعش، البدائل المجانية: **Cloudflare Pages** (سحب وإفلات) و**Netlify Drop**.

## 5) بعد النشر

- أضف الموقع في <https://search.google.com/search-console> وارفع `sitemap.xml`.
- نفس الحاجة في Bing Webmaster Tools.
- جرّب اللينك على تليجرام/فيسبوك للتأكد إن صورة المشاركة ظاهرة.

## ملاحظات SEO المطبّقة

- `lang="ar"` و`dir="rtl"`، عنوان ووصف عربي مبني على «بوت بيزنس تليجرام بالعربي» واسم QORVX / كورفكس، من غير حشو.
- عنوان h1 واحد، وh2/h3 لكل قسم ومجموعة ميزات (المحتوى نفسه بيغطي كلمات طويلة كتير: مخزون وأرباح، رد تلقائي، تخزين أرقام، نشر تلقائي…).
- Open Graph + Twitter Card + `hreflang` + صورة مشاركة جاهزة.
- JSON-LD: `WebSite` و`Organization` و`SoftwareApplication` (بقائمة ميزات كاملة) و`FAQPage` مطابق للأسئلة الظاهرة.
- `sitemap.xml` و`robots.txt`.
- صفحة خفيفة: ملف CSS واحد + ملف JS واحد + خطين محليين، بدون أي مكتبات خارجية.

### ليه مفيش Product/Offer
الأسعار مش على الموقع، فمفيش `Product`/`Offer` بالأسعار. لو حبيت تضيفها بعدين، ضيف `offers` بالسعر الحقيقي في نفس ملف الـ JSON-LD.
