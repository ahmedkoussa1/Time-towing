# دليل النشر — Time Towing (Cash for Junk Cars, Chicago)

## المتطلبات
- حساب GitHub (مجاني)
- حساب على Cloudflare Pages أو Vercel (مجاني)
- Node.js 20+ (للتطوير المحلي فقط)

## الخطوات

### 1. رفع الكود على GitHub
```bash
cd /home/ahmed/time-towing
git init
git add .
git commit -m "Initial commit: Time Towing full-stack site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/timetowing.git
git push -u origin main
```

### 2. النشر على Cloudflare Pages (موصى به)
1. ادخل إلى [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. اذهب إلى **Workers & Pages** → **Create application** → **Connect to Git**
3. اختر مستودع `timetowing`
4.oguide الإعدادات:
   - **Framework preset:** Next.js
   - **Build command:** `npm run build`
   - **Build output directory:** `.next`
   - **Node.js version:** 20
5. أضف متغيرات البيئة في قسم **Settings → Environment variables**:
   - `DATABASE_URL` = `file:./dev.db`
   - `JWT_SECRET` = (رابط سري قوي 32 حرفاً على الأقل)
   - `NEXT_PUBLIC_APP_URL` = `https://your-site.pages.dev`
   - `ADMIN_EMAIL` = `admin@timetowing.com`
   - `ADMIN_PASSWORD` = `Admin@Towing2026!Secure`
6. انقر على **Save and Deploy**

### 3. النشر على Vercel (بديل)
1. ادخل إلى [Vercel Dashboard](https://vercel.com/)
2. انقر على **Add New Project** → **Import Git Repository**
3. اختر مستودع `timetowing`
4.oguide الإعدادات افتراضية لـ Next.js
5. أضف متغيرات البيئة نفسها
6. انقر على **Deploy**

### 4. إعداد قاعدة البيانات
بعد النشر الأول، شغّل أمر seeding لإضافة البيانات الأولية:
```bash
npm run db:push
npm run db:seed
```

### 5. بيانات الدخول الافتراضية
- **الأدمن:** admin@timetowing.com / Admin@Towing2026!Secure
- **العامل:** employee@timetowing.com / Worker@Towing2026!Secure

### ملاحظة هامة
لا يمكن بناء المشروع محلياً على أجهزة بذاكرة محدودة (أقل من 4 جيجابايت RAM) بسبب Next.js SWC worker. استخدم النشر عبر السحابة (Cloudflare Pages / Vercel) للبناء والاستضافة.
