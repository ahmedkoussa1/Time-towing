/** بيانات عرض واقعية لتسجيل الفيديو — تُحذف لاحقاً */
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const p = new PrismaClient();

(async () => {
  // تنظيف بيانات العرض السابقة
  await p.order.deleteMany({});
  await p.task.deleteMany({});
  await p.contactMessage.deleteMany({});
  await p.notification.deleteMany({});

  const admin = await p.user.findUnique({ where: { email: 'admin@dzpro.dz' } });
  const worker = await p.user.findUnique({ where: { email: 'karim.worker@dzpro.dz' } });

  if (!admin || !worker) {
    console.log('⚠ ينقص حساب — شغّل البذرة أولاً');
    process.exit(1);
  }

  const items = await p.serviceOrProduct.findMany({ where: { isActive: true } });
  const product = items.find((i) => i.type === 'PRODUCT');
  const service = items.find((i) => i.type === 'SERVICE');
  if (!product || !service) {
    console.log('⚠ ينقص منتج أو خدمة');
    process.exit(1);
  }

  // طلبات بأحالات مختلفة
  const orders = [
    {
      orderNumber: 'ORD-2026-1001',
      customerName: 'مؤسسة الأفق للتجارة',
      customerPhone: '0000000000',
      city: 'العاصمة',
      address: 'شارع الاستقلال، عمارة 4',
      totalAmount: 128000,
      deliveryFee: 0,
      status: 'IN_PREPARATION',
      type: 'PRODUCT',
      paymentMethod: 'COD',
      assignedToId: worker.id,
      notes: 'الاتصال بالزبون قبل الخروج',
    },
    {
      orderNumber: 'ORD-2026-1002',
      customerName: 'شركة النور للتقنية',
      customerPhone: '0000000000',
      city: 'وهران',
      address: 'المنطقة الصناعية، قطعة 12',
      totalAmount: 245000,
      deliveryFee: 0,
      status: 'PENDING',
      type: 'PRODUCT',
      paymentMethod: 'CARD',
      assignedToId: null,
      notes: null,
    },
    {
      orderNumber: 'ORD-2026-1003',
      customerName: 'مطعم البحر الأزرق',
      customerPhone: '0000000000',
      city: 'قسنطينة',
      address: 'شارع الأمير عبد القادر',
      totalAmount: 86000,
      deliveryFee: 0,
      status: 'DELIVERED',
      type: 'PRODUCT',
      paymentMethod: 'OFFICE',
      assignedToId: worker.id,
      notes: 'تم التسليم والاستلام',
    },
    {
      orderNumber: 'ORD-2026-1004',
      customerName: 'مكتب المحاسبة الحديثة',
      customerPhone: '0000000000',
      city: 'سطيف',
      address: 'عمارة المكاتب، الطابق 2',
      totalAmount: 45000,
      deliveryFee: 0,
      status: 'PENDING',
      type: 'SERVICE',
      paymentMethod: 'COD',
      assignedToId: null,
      notes: 'طلب صيانة دورية',
    },
  ];

  for (const o of orders) {
    await p.order.create({
      data: {
        ...o,
        items: {
          create: [
            {
              itemId: o.type === 'PRODUCT' ? product.id : service.id,
              quantity: 1,
              unitPrice: o.totalAmount,
            },
          ],
        },
      },
    });
  }

  // مهام للعامل
  await p.task.create({
    data: {
      title: 'تركيب نظام مراقبة 4K',
      description: 'تركيب 8 كاميرات في مقر مؤسسة الأفق مع ضبط التسجيل والريموت.',
      priority: 'HIGH',
      assignedToId: worker.id,
      createdById: admin.id,
      status: 'IN_PROGRESS',
      dueDate: new Date(Date.now() + 3 * 86400000),
    },
  });

  await p.task.create({
    data: {
      title: 'صيانة دورية للشبكة',
      description: 'فحص السويتشات والكابلات وتحديث إعدادات الروتر.',
      priority: 'MEDIUM',
      assignedToId: worker.id,
      createdById: admin.id,
      status: 'PENDING',
      dueDate: new Date(Date.now() + 7 * 86400000),
    },
  });

  // رسائل
  await p.contactMessage.create({
    data: {
      fullName: 'سفيان حميدي',
      email: 'sofiane@example.com',
      phone: '0000000000',
      subject: 'استفسار عن سيرفر',
      message: 'السلام عليكم، أريد معرفة أسعار السيرفرات للشركات الصغيرة مع التركيب.',
      isRead: false,
    },
  });

  // إشعارات
  await p.notification.createMany({
    data: [
      { userId: admin.id, title: 'طلب بيع جديد', message: 'ORD-2026-1002 - شركة النور للتقنية', link: '/admin/orders' },
      { userId: worker.id, title: 'مهمة جديدة', message: 'تركيب نظام مراقبة 4K', link: '/employee/tasks' },
    ],
  });

  console.log('✅ أُضيفت بيانات العرض');
  console.log('   الطلبات:', await p.order.count());
  console.log('   المهام:', await p.task.count());
  process.exit(0);
})();
