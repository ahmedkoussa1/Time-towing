import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@timetowing.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@Towing2026!Secure';
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await db.user.upsert({
    where: { email: adminEmail },
    update: { role: 'ADMIN', active: true, password: passwordHash, fullName: 'System Administrator' },
    create: {
      email: adminEmail,
      password: passwordHash,
      fullName: 'System Administrator',
      role: 'ADMIN',
      active: true,
    },
  });

  console.log(`[seed] admin user ensured: id=${admin.id} email=${adminEmail}`);

  const defaultServices = [
    {
      name: 'سحب سيارات',
      description: 'سحب السيارات المعطلة والمصدومة من موقع الحادث أو التعطل',
      price: 150,
      active: true,
    },
    {
      name: 'مساعدة على الطريق',
      description: 'تبديل إطارات، شحن بطاريات، تزويد وقود، فتح سيارات مقفلة',
      price: 100,
      active: true,
    },
    {
      name: 'نقل سيارات تالفة',
      description: 'نقل السيارات التالفة إلى الورش أو مراكز الخردة',
      price: 200,
      active: true,
    },
    {
      name: 'شراء سيارات خردة',
      description: 'نشتري سيارات الخردة بأسعار تنافسية مع سحب مجاني',
      price: 150,
      active: true,
    },
    {
      name: 'فتح أقفال سيارات',
      description: 'خدمة فتح أقفال السيارات على مدار الساعة',
      price: 60,
      active: true,
    },
  ];

  for (const s of defaultServices) {
    const existing = await db.service.findFirst({ where: { name: s.name } });
    if (existing) {
      await db.service.update({
        where: { id: existing.id },
        data: { description: s.description, price: s.price, active: s.active },
      });
    } else {
      await db.service.create({ data: s });
    }
  }
  console.log(`[seed] ${defaultServices.length} services ensured`);

  const defaultSettings = [
    { key: 'site_name', value: process.env.NEXT_PUBLIC_SITE_NAME || 'Time Towing' },
    { key: 'site_phone', value: process.env.NEXT_PUBLIC_SITE_PHONE || '+1-312-555-0199' },
    { key: 'site_email', value: process.env.NEXT_PUBLIC_SITE_EMAIL || 'info@timetowing.com' },
    { key: 'site_address', value: process.env.NEXT_PUBLIC_SITE_ADDRESS || 'Chicago, IL, USA' },
    { key: 'payment_gateway', value: process.env.PAYMENT_GATEWAY || 'demo' },
  ];

  for (const s of defaultSettings) {
    await db.setting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }
  console.log(`[seed] ${defaultSettings.length} settings ensured`);

  // موظفون تجريبيون
  const emp1 = await db.user.upsert({
    where: { email: 'employee1@timetowing.com' },
    update: {},
    create: {
      email: 'employee1@timetowing.com',
      password: await bcrypt.hash('Employee@123', 10),
      fullName: 'أحمد السائق',
      phone: '+1-312-555-0101',
      role: 'EMPLOYEE',
      active: true,
    },
  });
  const emp2 = await db.user.upsert({
    where: { email: 'employee2@timetowing.com' },
    update: {},
    create: {
      email: 'employee2@timetowing.com',
      password: await bcrypt.hash('Employee@123', 10),
      fullName: 'سارة فني',
      phone: '+1-312-555-0102',
      role: 'EMPLOYEE',
      active: true,
    },
  });
  await db.user.upsert({
    where: { email: 'employee3@timetowing.com' },
    update: {},
    create: {
      email: 'employee3@timetowing.com',
      password: await bcrypt.hash('Employee@123', 10),
      fullName: 'محمد مساعد',
      phone: '+1-312-555-0103',
      role: 'EMPLOYEE',
      active: false,
    },
  });
  console.log('[seed] 3 employees ensured');

  // عميل تجريبي
  let customer = await db.customer.findFirst({ where: { phone: '+1-312-555-0200' } });
  if (customer) {
    // ensure data up to date
    await db.customer.update({
      where: { id: customer.id },
      data: { name: 'عميل تجريبي', email: 'customer@example.com', address: '123 Main St', city: 'Chicago', state: 'IL', zipCode: '60601' },
    });
  } else {
    customer = await db.customer.create({
      data: {
        name: 'عميل تجريبي',
        phone: '+1-312-555-0200',
        email: 'customer@example.com',
        address: '123 Main St',
        city: 'Chicago',
        state: 'IL',
        zipCode: '60601',
      },
    });
  }

  const towService = await db.service.findFirst({ where: { name: 'سحب سيارات' } });
  const junkService = await db.service.findFirst({ where: { name: 'شراء سيارات خردة' } });
  const lockService = await db.service.findFirst({ where: { name: 'فتح أقفال سيارات' } });

  // طلبات عرض
  const q1 = await db.quote.create({
    data: {
      customerId: customer.id,
      serviceId: towService?.id,
      userId: emp1.id,
      vehicleYear: 2018,
      vehicleMake: 'Toyota',
      vehicleModel: 'Camry',
      vehicleVin: '1HGCM82633A123456',
      pickupAddress: '456 Oak Ave, Chicago, IL',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60610',
      status: 'PENDING',
      estimatedPrice: 75,
      paid: false,
      notes: 'السيارة لا تعمل، تحتاج إلى سحب',
    },
  });
  const q2 = await db.quote.create({
    data: {
      customerId: customer.id,
      serviceId: junkService?.id,
      userId: emp2.id,
      vehicleYear: 2010,
      vehicleMake: 'Ford',
      vehicleModel: 'Focus',
      vehicleVin: null,
      pickupAddress: '789 Pine St, Chicago, IL',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60622',
      status: 'ACCEPTED',
      estimatedPrice: 150,
      finalPrice: 150,
      paid: true,
      notes: 'سيارة خردة للبيع',
    },
  });
  await db.quote.create({
    data: {
      customerId: customer.id,
      serviceId: lockService?.id,
      userId: null,
      vehicleYear: 2022,
      vehicleMake: 'Honda',
      vehicleModel: 'Civic',
      vehicleVin: null,
      pickupAddress: '321 Maple Dr, Chicago, IL',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60614',
      status: 'PENDING',
      estimatedPrice: 60,
      paid: false,
      notes: 'مفاتيح محبوسة داخل السيارة',
    },
  });
  console.log('[seed] 3 quotes ensured');

  // مهام
  await db.task.create({
    data: {
      title: 'سحب تويوتا كامري',
      description: 'سحب السيارة من موقع العميل إلى الورشة',
      employeeId: emp1.id,
      quoteId: q1.id,
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      dueDate: new Date(Date.now() + 86400000),
    },
  });
  await db.task.create({
    data: {
      title: 'معاينة سيارة فورد فوكاس',
      description: 'تقييم حالة السيارة الخردة وتحديد السعر النهائي',
      employeeId: emp2.id,
      quoteId: q2.id,
      status: 'COMPLETED',
      priority: 'MEDIUM',
      completedAt: new Date(),
    },
  });
  await db.task.create({
    data: {
      title: 'فتح قفل هوندا سيفك',
      description: 'وصول العميل، الحاجة إلى فتح القفل',
      employeeId: emp1.id,
      status: 'OPEN',
      priority: 'URGENT',
      dueDate: new Date(Date.now() + 3600000),
    },
  });
  console.log('[seed] 3 tasks ensured');

  // رسائل اتصالات
  await db.contactMessage.create({
    data: {
      name: 'زائر موقع',
      phone: '+1-312-555-0300',
      email: 'visitor@example.com',
      message: 'أريد معرفة أسعار سحب السيارات في ضاحية أوك لاند',
      city: 'Chicago',
      status: 'NEW',
    },
  });
  await db.contactMessage.create({
    data: {
      name: 'عميل محتمل',
      phone: '+1-312-555-0301',
      email: null,
      message: 'هل تعملون في أيام العطل الرسمية؟',
      city: 'Cicero',
      status: 'REPLIED',
    },
  });
  console.log('[seed] 2 contact messages ensured');

  // سجلات عمليات
  await db.auditLog.createMany({
    data: [
      { userId: admin.id, action: 'LOGIN', entity: 'User', entityId: admin.id, details: 'تسجيل دخول الأدمن الرئيسي' },
      { userId: emp1.id, action: 'UPDATE_QUOTE', entity: 'Quote', entityId: q1.id, details: 'تعديل حالة طلب عرض إلى قيد التنفيذ' },
      { userId: admin.id, action: 'CREATE_EMPLOYEE', entity: 'User', entityId: emp2.id, details: 'إضافة موظف جديد: سارة فني' },
    ],
  });
  console.log('[seed] audit logs ensured');

  console.log('[seed] completed successfully');
}

main()
  .catch((e) => {
    console.error('[seed] failed:', e);
    process.exit(1);
  })
  .finally(() => {
    void db.$disconnect();
  });
