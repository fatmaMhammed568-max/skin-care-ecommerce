import React from 'react';
import { FiTruck, FiPackage, FiClock, FiMapPin } from 'react-icons/fi';

const Shipping: React.FC = () => {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">سياسة الشحن والتوصيل</h1>

        <div className="bg-white rounded-3xl shadow-xl p-8 space-y-8">
          {/* طرق الشحن */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FiTruck className="text-primary-600" />
              طرق الشحن
            </h2>
            <div className="space-y-4">
              <div className="border-b pb-4">
                <h3 className="font-semibold mb-2">الشحن العادي</h3>
                <p className="text-gray-600">مدة التوصيل: 3-5 أيام عمل - التكلفة: 25 ريال</p>
              </div>
              <div className="border-b pb-4">
                <h3 className="font-semibold mb-2">الشحن السريع</h3>
                <p className="text-gray-600">مدة التوصيل: 1-2 يوم عمل - التكلفة: 45 ريال</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">الشحن المجاني</h3>
                <p className="text-gray-600">للطلبات التي تزيد قيمتها عن 200 ريال</p>
              </div>
            </div>
          </section>

          {/* مناطق التوصيل */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FiMapPin className="text-primary-600" />
              مناطق التوصيل
            </h2>
            <p className="text-gray-600 mb-4">
              نوفر خدمة التوصيل لجميع مدن المملكة العربية السعودية
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">المدن الرئيسية</h3>
                <p className="text-gray-600">الرياض، جدة، الدمام، مكة، المدينة المنورة</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">المدن الأخرى</h3>
                <p className="text-gray-600">جميع مدن المملكة (قد تختلف مدة التوصيل)</p>
              </div>
            </div>
          </section>

          {/* وقت التوصيل */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FiClock className="text-primary-600" />
              وقت التوصيل
            </h2>
            <p className="text-gray-600 mb-4">
              يتم التوصيل من السبت إلى الخميس من الساعة 9 صباحاً حتى 9 مساءً
            </p>
            <p className="text-gray-600">
              ملاحظة: لا يوجد توصيل يوم الجمعة
            </p>
          </section>

          {/* تتبع الشحنة */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FiPackage className="text-primary-600" />
              تتبع الشحنة
            </h2>
            <p className="text-gray-600 mb-4">
              بعد شحن الطلب، ستصلك رسالة نصية على رقم جوالك تحتوي على:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>رقم تتبع الشحنة</li>
              <li>رابط لتتبع الشحنة</li>
              <li>تاريخ التوصيل المتوقع</li>
            </ul>
          </section>

          {/* ملاحظات مهمة */}
          <section className="bg-primary-50 p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-4">ملاحظات مهمة</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>يجب التأكد من صحة عنوان التوصيل ورقم الجوال</li>
              <li>في حالة عدم وجود المستلم، سيتم التواصل معه لتحديد موعد آخر</li>
              <li>يمكن تغيير عنوان التوصيل قبل شحن الطلب</li>
              <li>نحن غير مسؤولين عن تأخير شركات الشحن</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Shipping;