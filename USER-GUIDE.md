# DZ-Pro Solutions — دليل المستخدم / User Guide / Guide de l'utilisateur

> **v1.1** — منصة أعمال ثنائية/ثلاثية اللغة: متجر + لوحة إدارة + بوابة عمال

---

## العربية

### 1. البدء السريع

```bash
node setup.mjs      # معالج التنصيب: الهوية، حساب المدير، قاعدة البيانات
npm run build       # بناء نسخة الإنتاج
npm start           # التشغيل على http://localhost:3000
```

بعد التنصيب سجّل الدخول من `/login` بحساب المدير الذي أنشأته في المعالج.

### 2. لوحة الإدارة (`/admin`)

| القسم | ماذا تفعل فيه |
|---|---|
| **لوحة القيادة** | مؤشرات فورية: إجمالي المبيعات، الطلبات المعلقة، فريق العمل، الرسائل الجديدة |
| **إدارة الطلبات** | عرض طلبات البيع وطلبات الخدمة، تأكيد هاتفي، تعيين طلب لعميل ميداني، تغيير الحالة، **طباعة الفاتورة** 🖨️، تصدير CSV، حذف |
| **المنتجات والخدمات** | إضافة/تعديل العتاد والخدمات بالعربية والإنجليزية: الصور، الأسعار، التوفر، الفئات، المواصفات |
| **فريق العمل** | إنشاء حسابات المديرين والعمال، تحديد الصلاحيات بدقة (9 صلاحيات)، تفعيل/تعطيل الحسابات |
| **الرسائل** | رسائل نموذج التواصل وطلبات عروض الأسعار |
| **سجل العمليات** | تدقيق كامل لكل عملية حساسة: من فعل ماذا ومتى (مع فلترة) |
| **الإعدادات** | بيانات الموقع (الاسم، الهاتف، العملة، العنوان)، **الهوية البصرية** (اللونان الأساسي والمميز + الشعار بحد 150KB مع معاينة فورية)، طرق الدفع الظاهرة للزبائن، حسابك (البريد وكلمة المرور) |

> 💡 **الهوية البصرية**: أي لون أو شعار تختاره ينعكس فورًا على الواجهة العامة **والفواتير المطبوعة** — دون لمس الكود.

**حالات الطلب:** قيد المراجعة ← مؤكَّد هاتفيًا ← قيد التجهيز ← مع الموزّع ← تم التسليم / ملغى.

### 3. بوابة العمال (`/employee`)

- **لوحة المهام اليومية**: ملخص المهام والطلبات المعينة لك اليوم.
- **المهام التقنية**: حدّث الحالة (قيد الانتظار/جاري/منجز/معطّل) وأضف **تقرير الإنجاز** والملاحظات.
- **الطلبات للتوصيل**: بيانات الزبون وهاتفه وعنوانه، **المبلغ المطلوب تحصيله نقدًا**، وحالات التوصيل (من المراجعة ← مؤكَّد ← تجهيز ← مع الموزّع ← تم التسليم).
- **الملف الشخصي**: بياناتك المهنية (تغيير كلمة المرور يتم عبر المدير فقط).

### 4. المتجر العام

ثلاث لغات بزر واحد (ع / FR / EN) مع RTL/LTR تلقائي، تتبع الطلب برقم الطلب + الهاتف من `/track`، سلة وcheckout بثلاث طرق دفع (نقدًا عند التسليم / بطاقة / الدفع بالمكتب).

### 5. أسئلة شائعة

- **نسيت كلمة مرور المدير؟** استعمل `node setup.mjs` من جديد (يعيد إنشاء الحساب من إجاباتك) أو عدّل `.env` ثم `npx prisma db seed`.
- **أريد نسخة بدون بيانات تجريبية؟** في المعالج أجب `n` عن سؤال البيانات التجريبية — سينشئ حساب المدير والإعدادات فقط.
- **أين تُحفظ البيانات؟** SQLite في `prisma/dev.db` — خذ نسخة احتياطية دورية منه.

---

## English

### 1. Quick start

```bash
node setup.mjs      # Setup wizard: identity, admin account, database
npm run build       # Production build
npm start           # Serve on http://localhost:3000
```

After setup, sign in at `/login` with the admin account you created in the wizard.

### 2. Admin panel (`/admin`)

| Section | What you do there |
|---|---|
| **Dashboard** | Live KPIs: total sales, pending orders, active team, new messages |
| **Orders** | Sales & service orders, phone confirmation, assign to field worker, change status, **print invoice** 🖨️, CSV export, delete |
| **Catalog** | Add/edit products & services in Arabic + English: images, prices, stock, categories, specs |
| **Team** | Create admin & worker accounts, fine-grained permissions (9 permissions), activate/deactivate |
| **Messages** | Contact-form messages and quote requests |
| **Audit log** | Full trail of every sensitive operation: who did what and when |
| **Settings** | Site data (name, phone, currency, address), **Visual identity** (primary & accent colors + logo up to 150KB with live preview), customer-facing payment methods, your account (email & password) |

> 💡 **Visual identity**: any color or logo you pick reflects instantly on the storefront **and printed invoices** — no code needed.

**Order statuses:** Under review → Phone confirmed → In preparation → With distributor → Delivered / Cancelled.

### 3. Worker portal (`/employee`)

- **Daily board**: today's assigned tasks and orders at a glance.
- **Technical tasks**: update status (Pending / In progress / Done / Blocked), add the **completion report** and notes.
- **Delivery orders**: customer info, phone, address, **cash amount to collect**, delivery statuses.
- **Profile**: your professional info (password changes go through the admin).

### 4. Storefront

Three languages with one button (ع / FR / EN), automatic RTL/LTR, order tracking at `/track` (order number + phone), cart & checkout with three payment methods (COD / card / pay at office).

### 5. FAQ

- **Forgot the admin password?** Re-run `node setup.mjs` (recreates the account from your answers) or edit `.env` then `npx prisma db seed`.
- **Want a clean install without demo data?** Answer `n` to the demo-data question — the wizard creates only the admin account and settings.
- **Where is the data?** SQLite at `prisma/dev.db` — back it up regularly.

---

## Français

### 1. Démarrage rapide

```bash
node setup.mjs      # Assistant d'installation : identité, compte admin, base de données
npm run build       # Build de production
npm start           # Sert sur http://localhost:3000
```

Après l'installation, connectez-vous sur `/login` avec le compte admin créé par l'assistant.

### 2. Panneau d'administration (`/admin`)

| Section | Rôle |
|---|---|
| **Tableau de bord** | KPI en direct : ventes totales, commandes en attente, équipe active, nouveaux messages |
| **Commandes** | Commandes de vente & service, confirmation téléphonique, assignation à un technicien, changement de statut, **impression de facture** 🖨️, export CSV, suppression |
| **Catalogue** | Ajout/modification de produits & services en arabe + anglais : images, prix, stock, catégories, spécifications |
| **Équipe** | Création de comptes admin & employés, permissions fines (9 permissions), activation/désactivation |
| **Messages** | Messages du formulaire de contact et demandes de devis |
| **Journal d'audit** | Traçabilité complète de chaque opération sensible : qui, quoi, quand |
| **Paramètres** | Données du site (nom, téléphone, devise, adresse), **Identité visuelle** (couleurs principale & accent + logo jusqu'à 150 Ko avec aperçu instantané), modes de paiement visibles par les clients, votre compte (e-mail & mot de passe) |

> 💡 **Identité visuelle** : toute couleur ou logo choisi se reflète instantanément sur la vitrine **et les factures imprimées** — sans toucher au code.

**Statuts de commande :** En examen → Confirmée par téléphone → En préparation → Chez le livreur → Livrée / Annulée.

### 3. Portail employé (`/employee`)

- **Tableau du jour** : résumé des tâches et commandes qui vous sont assignées.
- **Tâches techniques** : mettez à jour le statut (En attente / En cours / Terminé / Bloqué) et rédigez le **rapport d'exécution**.
- **Commandes à livrer** : infos client, téléphone, adresse, **montant à encaisser en espèces**, statuts de livraison.
- **Profil** : vos informations professionnelles (le changement de mot de passe passe par l'admin).

### 4. Vitrine

Trois langues en un clic (ع / FR / EN) avec RTL/LTR automatique, suivi de commande sur `/track` (numéro + téléphone), panier et commande avec trois modes de paiement (livraison / carte / retrait au bureau).

### 5. FAQ

- **Mot de passe admin oublié ?** Relancez `node setup.mjs` (recrée le compte d'après vos réponses) ou modifiez `.env` puis `npx prisma db seed`.
- **Installation propre sans données de démo ?** Répondez `n` à la question démo — l'assistant crée seulement le compte admin et les paramètres.
- **Où sont les données ?** SQLite dans `prisma/dev.db` — sauvegardez-le régulièrement.

---

© 2026 Ahmed Koussa — DZ-Pro Solutions. Tous droits réservés.
