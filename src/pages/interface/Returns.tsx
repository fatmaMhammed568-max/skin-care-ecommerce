import React from 'react';
import { FiRefreshCw, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';

const Returns: React.FC = () => {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">سياسة الإرجاع والاستبدال</h1>

        <div className="bg-white rounded-3xl shadow-xl p-8 space-y-8">
          {/* شروط الإرجاع */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FiRefreshCw className="text-primary-600" />
              شروط الإرجاع
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <FiCheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">مدة الإرجاع</h3>
                  <p className="text-gray-600">يمكن إرجاع المنتج خلال 14 يوم من تاريخ الاستلام</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <FiCheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">حالة المنتج</h3>
                  <p className="text-gray-600">يجب أن يكون المنتج بحالته الأصلية وغير مستخدم</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <FiCheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">العبوة الأصلية</h3>
                  <p className="text-gray-600">يجب إرجاع المنتج مع العبوة الأصلية وجميع الملحقات</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <FiCheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">الفاتورة</h3>
                  <p className="text-gray-600">يجب إرفاق فاتورة الشراء مع المنتج المرتجع</p>
                </div>
              </div>
            </div>
          </section>

          {/* حالات لا يمكن إرجاعها */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FiXCircle className="text-red-600" />
              حالات لا يمكن إرجاعها
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>المنتجات التي تم استخدامها أو فتحها</li>
              <li>المنتجات التي مضى على شرائها أكثر من 14 يوم</li>
              <li>المنتجات المخصصة للعناية الشخصية بعد فتحها</li>
              <li>المنتجات المخفضة بنسبة تزيد عن 50%</li>
              <li>المنتجات التي تم شراؤها من خلال عروض التخفيضات الموسمية</li>
            </ul>
          </section>

          {/* خطوات الإرجاع */}
          <section>
            <h2 className="text-2xl font-bold mb-6">خطوات الإرجاع</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <p className="text-gray-700">تسجيل الدخول إلى حسابك واختيار الطلب المراد إرجاعه</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <p className="text-gray-700">اختيار المنتجات المراد إرجاعها وسبب الإرجاع</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <p className="text-gray-700">انتظار موافقة فريق الدعم على طلب الإرجاع</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <p className="text-gray-700">شحن المنتج إلينا عبر شركة الشحن المتفق عليها</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  5
                </div>
                <p className="text-gray-700">استرداد المبلغ خلال 5-7 أيام عمل بعد استلام المنتج</p>
              </div>
            </div>
          </section>

          {/* مدة استرداد المبلغ */}
          <section className="bg-primary-50 p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FiClock className="text-primary-600" />
              مدة استرداد المبلغ
            </h2>
            <p className="text-gray-700 mb-4">
              بعد استلامنا للمنتج المرتجع والتأكد من مطابقته للشروط، سيتم استرداد المبلغ خلال:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>الدفع عند الاستلام: 5-7 أيام عمل</li>
              <li>التحويل البنكي: 3-5 أيام عمل</li>
              <li>بطاقات الائتمان: 7-14 يوم عمل (حسب سياسة البنك)</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Returns;