<div align="center">

# بنك أسئلة سبرينج بوت · 248 سؤال

**248 سؤال اختيار من متعدد في Spring وSpring Boot، كل سؤال مع الإجابة الصحيحة وشرح عربي ليه دي الإجابة.**

[![CI](https://github.com/youssef50505/Spring_bank_mcq/actions/workflows/ci.yml/badge.svg)](https://github.com/youssef50505/Spring_bank_mcq/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![HTML](https://img.shields.io/badge/HTML-single%20file-e34f26)

</div>

## إيه ده؟

ملف HTML واحد فيه 248 سؤال اختيار من متعدد عن Spring Boot. الأسئلة بالإنجليزي (زي ما بتتسأل في الانترفيو والامتحان)، والشرح بالعربي، والصفحة كلها RTL.

كل سؤال متقسّم لأربع حاجات:

- **السؤال** نفسه، وكلمة زي `@SpringBootApplication` مكتوبة بشكل كود
- **الأربع اختيارات**، والخيار الصح متعلّم بلون أخضر
- **الإجابة الصحيحة** مكتوبة تاني لوحدها تحت الاختيارات
- **الشرح** بالعربي: ليه دي الإجابة، وإيه اللي بيحصل فعلاً جوه Spring

## اللي هتتعلمه منه

- **المفاهيم اللي بتتسأل فعلاً.** الأسئلة بتغطي الـannotations (`@SpringBootApplication`, `@Repository`, `@RequestBody`, `@CacheEvict`...)، الـStarters، الـauto-configuration، الـprofiles، الـtesting، والـcaching. دي نفس المواضيع اللي بتتكرر في أي انترفيو Spring.
- **ليه الإجابة صح، مش بس إنها صح.** الشرح بالعربي بيوصّل الفكرة: مثلاً إن `@SpringBootApplication` بتجمع تلات annotations في واحدة، فتفهم ليه "كل ما سبق" هي الإجابة مش واحدة منهم.
- **الفرق بين annotations قريبة من بعض.** لأن الأسئلة بتحط الاختيارات المتشابهة جنب بعض، بتتعلم تفرّق بين `@Repository` و`@Service` و`@Component` من وظيفة كل واحدة.
- **مراجعة سريعة قبل الامتحان.** كل سؤال في بلوك لوحده، والاختيار الصح متلوّن، فتعدّي على 248 سؤال في أقل وقت.

## الميزات

- ملف HTML واحد بالـCSS جواه، من غير أي JavaScript ولا مكتبة خارجية ولا طلب لسيرفر تاني
- تنسيق طباعة جاهز: كل سؤال مايتقطعش بين صفحتين لو طبعتها
- تصميم موبايل، والخيارات بتتقري على شاشة صغيرة من غير سكرول أفقي
- بناء إنتاجي: بيصغّر الصفحة ويطلع `dist/`، ومعاه سيرفر جاهز وDockerfile

## لقطات الشاشة (Screenshots)

<img src="docs/screenshots/home.png" alt="صفحة بنك الأسئلة: العنوان، وأول سؤال عن @SpringBootApplication مع الاختيارات والإجابة الصحيحة والشرح" width="860">

*على الديسكتوب بعرض 1350 بكسل: أول سؤال بالاختيارات الأربعة، الإجابة الصحيحة ملوّنة والشرح تحتها.*

<img src="docs/screenshots/mobile.png" alt="الشكل على الموبايل" width="260">

*على الموبايل بعرض 390 بكسل: نفس السؤال بدون تمرير أفقي.*

## التشغيل

```bash
npm install     # مرة واحدة (أداة البناء فقط)
npm run serve   # يبني dist/ ويخدمه على http://localhost:8080
```

## النشر في الإنتاج (Production)

```bash
npm ci
npm run build          # يكتب dist/index.html و dist/spring_boot_questions.html
PORT=8080 npm start    # يخدم dist/ مع gzip وETag و/healthz
curl -s localhost:8080/healthz   # {"status":"ok","uptime":1}
```

البناء بيصغّر الصفحة بـ`html-minifier-terser`، وبيفشل لو عدد الأسئلة مش 248، أو أي كلاس أساسي ضاع أثناء التصغير، أو الصفحة بتطلب أي أصل خارجي، أو فيه إيموجي في الواجهة. الملف المصدري ما بيتلمسش.

نتيجة البناء الحالية:

| الملف | قبل | بعد | بعد gzip |
|---|---|---|---|
| `index.html` | 343,916 | 268,436 | 41,879 |

### Docker

```bash
docker build -t spring-bank .
docker run --rm -p 8080:8080 spring-bank
```

صورة متعددة المراحل: `node:22-alpine` للبناء ثم `nginx:1.27-alpine` للتشغيل، وفيها `HEALTHCHECK` على `/healthz`.

### إعدادات

| المتغير | الافتراضي | الاستخدام |
|---|---|---|
| `PORT` | `8080` | بورت السيرفر (وسيرفر nginx داخل الصورة) |
| `HOST` | `0.0.0.0` | عنوان الاستماع |

انسخ `.env.example` إلى `.env`. الملف فيه أسماء المتغيرات فقط، بدون أي أسرار.

## النشر على Vercel

`vercel.json` سايبه زي ما هو: بينشر `spring_boot_questions.html` نفسه على `/`، فالنشر الحالي ما اتغيرش. النسخة المصغّرة في `dist/` للسيرفر وDocker، والاتنين من نفس المصدر.

## الاختبارات

```bash
npm test
```

13 اختبار على البناء والسيرفر: 248 سؤال باختياراتهم وإجاباتهم وشروحهم بعد التصغير، النسخة القديمة بنفس المسار مطابقة للصفحة، مفيش أي طلب خارجي ومفيش `<script>`، مفيش إيموجي، الصفحة أصغر من المصدر والنص العربي سليم، والملف المصدري ما اتغيرش. وعلى السيرفر: `/healthz`، ضغط gzip، 304 مع `If-None-Match`، والمسار القديم، ورفض المسارات الغلط والـPOST.

## بنية المشروع

```
spring_boot_questions.html   المصدر: الـ248 سؤال والاختيارات والإجابات والشرح والتصميم
build.mjs                    تصغير الصفحة في dist/ مع الفحوصات
server.mjs                   سيرفر ستاتيك للإنتاج مع gzip وETag و/healthz
nginx.conf                   إعداد nginx داخل صورة Docker
vercel.json                  إعداد النشر على Vercel (بيبني dist/)
tests/                       اختبارات البناء والسيرفر
docs/screenshots/            الصور اللي فوق
```

## لو عايز تعدّل

عدّل `spring_boot_questions.html` مباشرة، وبعدين:

```bash
npm run build
```

لو عدد الأسئلة اتغير، عدّل الرقم في `build.mjs` (بيدور على 248).

## الترخيص

MIT، راجع [LICENSE](LICENSE).

المؤلف: Youssef Hassan.
