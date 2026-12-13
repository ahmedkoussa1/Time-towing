/**
 * مصدر واحد لحقائق الموقع المستخدمة في جميع أنحاء الواجهة والـ API.
 * حدّث هذه القيم لتغيير الاسم، الهاتف، البريد، العنوان، وساعات العمل.
 */
export const SITE = {
  name: 'Time Towing',
  tagline: 'Cash for Junk Cars in Chicago and suburbs',
  phone: process.env.NEXT_PUBLIC_SITE_PHONE || '+1-312-555-0199',
  email: process.env.NEXT_PUBLIC_SITE_EMAIL || 'info@timetowing.com',
  address: process.env.NEXT_PUBLIC_SITE_ADDRESS || 'Chicago, IL, USA',
  city: 'Chicago',
  state: 'IL',
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  officeHours: 'Mon – Sat: 7:00 AM – 7:00 PM CST',
}
