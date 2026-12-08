<div align="center">

# بنك أسئلة سبرينج بوت — 248 سؤال

**248 سؤال اختيار من متعدد في Spring وSpring Boot، كل سؤال مع الإجابة الصحيحة وشرح عربي ليه دي الإجابة.**

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![HTML](https://img.shields.io/badge/HTML-single%20file-e34f26)

<img src="docs/screenshots/home.png" alt="صفحة بنك الأسئلة: العنوان، وأول سؤال عن @SpringBootApplication مع الاختيارات والإجابة الصحيحة والشرح" width="860">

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

- ملف واحد، من غير أي JavaScript ولا مكتبات ولا خطوة بناء
- تنسيق طباعة جاهز: كل سؤال مايتقطعش بين صفحتين لو طبعتها
- تصميم موبايل، والخيارات بتتقري على شاشة صغيرة من غير سكرول أفقي
- `vercel.json` جاهز لو حبيت تنشرها على Vercel كموقع ثابت

## التشغيل

```bash
git clone https://github.com/youssef50505/Spring_bank_mcq.git
cd Spring_bank_mcq
```

افتح `spring_boot_questions.html` في المتصفح، خلاص.

للنشر على Vercel: اربط المستودع، والملف `vercel.json` هيوجّه كل الطلبات لصفحة الأسئلة.

## بنية المشروع

```
spring_boot_questions.html   كل حاجة: الـ248 سؤال، الاختيارات، الإجابات، الشرح، والتصميم
vercel.json                  إعداد النشر على Vercel
docs/screenshots/            الصورة اللي فوق
```

## الترخيص

MIT — راجع [LICENSE](LICENSE).

المؤلف: Youssef Hassan.
