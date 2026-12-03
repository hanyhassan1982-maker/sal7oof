# سلحوف — قهوة بمزاج

موقع HTML وCSS وJavaScript جاهز للنشر على GitHub Pages.

## الرفع والنشر

1. فك ضغط الملف على جهازك.
2. أنشئ Repository على GitHub. اختار Public لو هتستخدم GitHub Pages على خطة GitHub Free.
3. ارفع محتويات المجلد إلى جذر المستودع، بحيث يظهر index.html مباشرة بجوار README.md.
4. افتح Settings ثم Pages.
5. تحت Build and deployment اختار Deploy from a branch.
6. اختار main ثم /(root)، واضغط Save.
7. انتظر اكتمال النشر وخذ عنوان الموقع من شاشة Pages.

المرجع الرسمي
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## تعديل المحتوى

افتح cafe-data.js لتعديل الأصناف والأسعار ورقم التليفون ورقم المحفظة ورابط InstaPay وصفحة Facebook.
المنيو الحالية منقولة من المنيو المطبوعة (Salhouf-Menu-New-A3) بأقسامها الستة وأسعارها بالجنيه.
لإضافة صنف: ضيف سطر { name: "اسم الصنف", price: 30 } جوه القسم المناسب.
رقم المحفظة الحالي 01091321160.
رابط InstaPay الحالي مخصص للحساب hany.7assan1982@instapay.
facebookUrl فارغ، ويُظهر الموقع رسالة أن الرابط سيُضاف قريبًا.

يمكن معاينة التصميم بفتح index.html. لاختبار نسخ الرقم استخدم الموقع المنشور عبر HTTPS أو شغّل خادمًا محليًا، لأن نسخ الحافظة يعتمد على سياق آمن.
للمعاينة المحلية يمكن تشغيل python -m http.server 8000 من مجلد الموقع، ثم فتح http://localhost:8000.

## QR الموقع

الـQR الذي تم تسليمه سابقًا، وأي QR مطبوع في المنيو، يشير إلى عنوان ChatGPT Sites القديم.
بعد نشر نسخة GitHub Pages، أنشئ QR جديدًا لعنوانها إن كنت تريد أن يفتح النسخة الجديدة مباشرة.

## الملفات

- index.html — الصفحة الرئيسية
- style.css — التصميم والتجاوب
- cafe-data.js — بيانات المحتوى والدفع
- page.js — عرض المنيو وأزرار الأقسام ونسخ الرقم
- logo.svg — لوجو سلحوف
- instapay.png وvodafone.svg — شعارات الدفع
- changa-arabic.woff2 — الخط العربي
- changa-OFL.txt — ترخيص الخط
- .nojekyll — إعداد النشر المباشر للملفات الثابتة
