# حارس تراجع SEO للبوابة

لماذا؟ الموقع يُجمَّع من مئات ملفات الباتش؛ أي باتش لاحق يكتب فوق صفحة عامة قد يعيد
`noindex` أو يحذف وسوم meta بصمت. هذا الحارس يكشف ذلك ويفشل بصوت عالٍ.

## التشغيل اليدوي (مجاني، بلا أي مكتبات)
```bash
python3 tools/check-portal-seo.py            # يفحص الموقع الحي عبر sitemap.xml
python3 tools/check-portal-seo.py --local _site   # يفحص مجلدًا مجمّعًا محليًا
```
يفشل (exit 1) مع قائمة واضحة عند: `noindex`، غياب description/og:title/og:image/
twitter:card، رابط لمنهاج/Classy، أو sitemap أقل من 144 رابطًا.

## التفعيل التلقائي
ملف `tools/seo-guard-workflow.yml` جاهز كـ GitHub Action (عند كل push + يوميًا).
لم يُوضع في `.github/workflows/` لأن تكامل Muse الحالي بلا صلاحية `workflows`
(رُفض تعديل pages.yml بـ 403 في 2026-12-13). عند منح الصلاحية أو النقل اليدوي
من واجهة GitHub إلى `.github/workflows/seo-guard.yml` يعمل فورًا بلا أي تعديل آخر.

## فحص مجدول بديل حتى التفعيل
شغّل الأمر اليدوي بعد كل نشر باتش، أو جدولْه محليًا (cron) مرة يوميًا؛
أي فشل يعني أن باتشًا أعاد noindex ويجب إعادة تطبيق إصلاح SEO كآخر باتش في الترتيب.
