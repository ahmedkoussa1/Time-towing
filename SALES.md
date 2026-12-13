# DZ-Pro Solutions — Sales Listing Package

> هذا الملف يجمع كل ما يحتاجه المشتري 或 البائع لتسويق المشروع وبيعه.
> جميع الروابط وأرقام التواصل في الموقع قابلة للتخصيص من لوحة الإدارة.

---

## 1. عنوان الإعلان

**DZ-Pro Solutions — Bilingual (AR/EN) Business Management Platform with E-Commerce, Orders, Staff & Field Operations**

عنوان بديل أقصر:
**Bilingual Business & E-Commerce Management Platform — Next.js + Prisma**

---

## 2. وصف الإعلان (للبيع)

### English

A complete, production-ready **bilingual (Arabic/English) business management platform** built with Next.js 15, React 19, TypeScript, Prisma and SQLite.

It is not just a storefront — it is a full **operations system** that connects the public store, the admin team and field workers in one place.

**Public storefront**
- Bilingual catalog with categories, search, filters and sorting (price asc/desc)
- Product and service pages with images, features and stock status
- Cart, checkout and **three payment methods**: cash on delivery, electronic card payment (Visa/Mastercard) and pay-at-office
- **Real card validation**: Luhn algorithm, brand detection, expiry and CVV checks, plus balance verification through a payment gateway
- Order tracking page for customers (order number + phone)
- Contact form, FAQ, privacy policy and terms pages
- Fully responsive, RTL for Arabic and LTR for English

**Admin panel**
- Dashboard with KPIs, revenue, recent orders and audit activity
- Order management with status updates, employee assignment and deletion
- Catalog management: create/edit products and services, image upload, categories
- Staff management: admins and field workers, roles and activation
- Messages inbox with read status
- Full audit log with clear action (admin only)
- **Settings: site name, currency, phone, email, address, order-number prefix and payment-method toggles**

**Employee portal**
- Daily task dashboard
- Technical tasks with priority, status and due dates
- Assigned orders for delivery
- Profile management

**Technical highlights**
- JWT authentication with bcrypt password hashing
- API-level permission enforcement
- Rate limiting on login and contact forms
- Structured, translatable audit log
- Email notifications (nodemailer, SMTP-ready)
- SEO: dynamic sitemap, Open Graph image, metadata per language, robots.txt
- PWA manifest (installable)
- 23 end-to-end tests included

### العربية

منصة إدارة أعمال متكاملة ثنائية اللغة (عربية/إنجليزية) مبنية بـ Next.js 15 وReact 19 وTypeScript وPrisma وSQLite.

ليست مجرد واجهة عرض، بل **نظام عمليات** يربط المتجر العام وفريق الإدارة والعمال الميدانيين في مكان واحد.

**المتجر العام**
- كتالوج ثنائي اللغة مع فئات وبحث وفلاتر وترتيب
- صفحات منتجات وخدمات بصور ومميزات وحالة المخزون
- سلة ودفع بثلاث طرق: الدفع عند الاستلام، الدفع الإلكتروني (Visa/Mastercard)، الدفع بالمكتب
- **تحقق حقيقي من البطاقة**: خوارزمية Luhn وكشف العلامة والتحقق من الانتهاء وCVV والرصيد عبر بوابة الدفع
- صفحة تتبع الطلب للعملاء
- نموذج اتصال وأسئلة شائعة وخصوصية وشروط
- متجاوب بالكامل، RTL للعربية وLTR للإنجليزية

**لوحة الإدارة**
- لوحة مؤشرات وإحصائيات وطلبات حديثة وسجل عمليات
- إدارة الطلبات مع تحديث الحالة وإسناد العمال
- إدارة الكتالوج والصور والفئات
- إدارة فريق العمل والأدوار
- صندوق الرسائل
- سجل عمليات كامل مع خاصية المسح
- **إعدادات: اسم الموقع والعملة والهاتف والبريد والعنوان وبادئة الطلبات وتفعيل وسائل الدفع**

**بوابة العامل**
- لوحة مهام يومية
- مهام تقنية بأولوية وحالة وتاريخ استحقاق
- طلبات مسندة للتسليم
- إدارة الملف الشخصي

---

## 3. التقنيات

| الطبقة | التقنية |
|---|---|
| الواجهة | Next.js 15 (App Router) + React 19 + TypeScript |
| التصميم | Tailwind CSS 3 + Lucide icons |
| قاعدة البيانات | Prisma ORM + SQLite |
| المصادقة | JWT (jose) + bcryptjs |
| التحقق | Zod |
| البريد | nodemailer (SMTP) |
| الاختبارات | Playwright |

---

## 4. بيانات الدخول التجريبية

| الدور | البريد | كلمة المرور |
|---|---|---|
| مدير النظام | `admin@dzpro.dz` | `Admin@DZ2026!Secure` |
| عامل | `karim.worker@dzpro.dz` | `Worker@DZ2026!Pass` |

> غيّر هذه البيانات قبل التسليم النهائي، ولا تُرسل كلمات المرور في الإعلان.

---

## 5. التشغيل والنشر

```bash
# 1. تثبيت الحزم
npm install

# 2. إعداد البيئة
cp .env.example .env
# عدّل JWT_SECRET و DATABASE_URL

# 3. تجهيز قاعدة البيانات
npm run db:push
npm run db:seed

# 4. البناء والتشغيل
npm run build
npm start
```

**المتطلبات:** Node.js 20+ وnpm 10+

**النشر:** يعمل على أي خدمة Node.js (VPS, Railway, Render, Vercel مع قاعدة خارجية).

---

## 6. الاختبارات

```bash
npm test          # 23 اختبار E2E
npm run verify:i18n   # فحص ثنائية اللغة
```

---

## 7. ما يمكن تخصيصه من لوحة الإدارة

- اسم الموقع والعملة ورمزها
- الهاتف والبريد والعنوان
- بادئة أرقام الطلبات (مثال: ORD)
- تفعيل أو إخفاء وسائل الدفع
- **الهوية البصرية: اللون الأساسي والمميز + الشعار** (ينعكس فورًا على المتجر والفواتير)
- المنتجات والخدمات والفئات
- حسابات الموظفين وأدوارهم وصلاحياتهم

---

## 8. ملاحظات للمشتري

- العملة الافتراضية `$` ويمكن تغييرها من الإعدادات إلى أي رمز.
- بوابة الدفع في الوضع التجريبي، ويمكن تفعيل Stripe بوضع مفتاح واحد.
- بيانات العرض التجريبية موجودة ويمكن حذفها.
- لا توجد أسماء شركات حقيقية في المحتوى — الموقع عام وقابل لإعادة التسمية.

---

## 9. سجل الإصدارات (Changelog)

### v1.1.0
- **معالج تنصيب تفاعلي** `node setup.mjs`: يكتب `.env`، ينشئ قاعدة البيانات، ينشئ حساب المدير، وخيار تركيب البيانات التجريبية أو نسخة نظيفة بدونها.
- **اللغة الفرنسية الثالثة**: قاموس كامل 746 مفتاحًا، مبدّل ثلاثي (ع / FR / EN)، كشف تلقائي من لغة المتصفح، أرقام بتوقيت fr-FR.
- **الهوية البصرية من لوحة الإدارة**: لونان (أساسي/مميز) + شعار (حتى 150KB) ينعكسان فورًا على المتجر والفواتير المطبوعة.
- **فاتورة قابلة للطباعة (A4)** لكل طلب من لوحة الإدارة، مرتبطة بهوية الموقع (الاسم + الشعار).
- **دليل مستخدم ثلاثي اللغة** `USER-GUIDE.md` (عربي/إنجليزي/فرنسي) + دعم كامل في `DEPLOYMENT.md`.
- 23/23 اختبار E2E ناجح.

### v1.0.0
- الإصدار الأول: متجر ثنائي اللغة + لوحة إدارة + بوابة عمال، 3 طرق دفع، صلاحيات RBAC، سجل تدقيق، 23 اختبار E2E، PWA.
