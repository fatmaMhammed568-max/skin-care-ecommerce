import React from 'react';
import { 
  FiFileText, 
  FiShoppingBag, 
  FiTruck, 
  FiRefreshCw,  
  FiShield,
  FiAlertCircle,
  FiCheckCircle
} from 'react-icons/fi';

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom max-w-4xl">
        {/* عنوان الصفحة */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-skin-500 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <FiFileText className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">الشروط والأحكام</h1>
          <p className="text-xl text-gray-600">
            آخر تحديث: 20 فبراير 2026
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 space-y-8">
          {/* مقدمة */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold mb-4">مقدمة</h2>
            <p className="text-gray-600 leading-relaxed">
              مرحباً بك في <span className="font-bold text-primary-600">بيوتي طوما</span>. باستخدامك لموقعنا الإلكتروني وخدماتنا، فإنك توافق على الالتزام بهذه الشروط والأحكام. يرجى قراءتها بعناية قبل استخدام خدماتنا.
            </p>
          </section>

          {/* الحساب والتسجيل */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FiCheckCircle className="text-primary-600" />
              الحساب والتسجيل
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mr-4">
              <li>يجب أن تكون 18 سنة أو أكثر لإنشاء حساب</li>
              <li>أنت مسؤول عن الحفاظ على سرية حسابك وكلمة المرور</li>
              <li>يجب تقديم معلومات دقيقة وكاملة عند التسجيل</li>
              <li>نحن غير مسؤولين عن أي استخدام غير مصرح به لحسابك</li>
              <li>نحتفظ بالحق في تعليق أو إلغاء أي حساب في حالة انتهاك الشروط</li>
            </ul>
          </section>

          {/* الطلبات والدفع */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FiShoppingBag className="text-primary-600" />
              الطلبات والدفع
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">الأسعار:</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1 mr-4">
                  <li>جميع الأسعار بالريال السعودي شاملة الضريبة</li>
                  <li>نحتفظ بالحق في تعديل الأسعار في أي وقت</li>
                  <li>الأسعار سارية وقت تقديم الطلب</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">طرق الدفع:</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1 mr-4">
                  <li>بطاقات الائتمان (فيزا - ماستركارد)</li>
                  <li>الدفع عند الاستلام</li>
                  <li>التحويل البنكي</li>
                  <li>ميزة - البطاقة المصرية</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">تأكيد الطلب:</h3>
                <p className="text-gray-600">
                  يتم تأكيد الطلب عبر البريد الإلكتروني بعد الدفع. نحتفظ بالحق في إلغاء أي طلب لأسباب مشروعة.
                </p>
              </div>
            </div>
          </section>

          {/* الشحن والتوصيل */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FiTruck className="text-primary-600" />
              الشحن والتوصيل
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mr-4">
              <li>مدة التوصيل من 2-5 أيام عمل داخل مصر</li>
              <li>الشحن مجاني للطلبات فوق 500 جنيه</li>
              <li>يتم التوصيل عبر شركات شحن موثوقة</li>
              <li>يجب التأكد من صحة عنوان التوصيل</li>
              <li>نحن غير مسؤولين عن تأخير شركات الشحن</li>
            </ul>
          </section>

          {/* الإرجاع والاستبدال */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FiRefreshCw className="text-primary-600" />
              سياسة الإرجاع والاستبدال
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mr-4">
              <li>يمكن إرجاع المنتج خلال 14 يوم من الاستلام</li>
              <li>يجب أن يكون المنتج بحالته الأصلية وغير مستخدم</li>
              <li>يتم استرداد المبلغ خلال 7-10 أيام عمل</li>
              <li>تكاليف الشحن للإرجاع يتحملها العميل</li>
              <li>المنتجات المخفضة لا تخضع للإرجاع</li>
            </ul>
          </section>

          {/* حقوق الملكية الفكرية */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FiShield className="text-primary-600" />
              حقوق الملكية الفكرية
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              جميع المحتويات على هذا الموقع (صور، نصوص، شعارات) هي ملك لـ <span className="font-bold">بيوتي كير</span> ومحمية بموجب قوانين حقوق النشر.
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mr-4">
              <li>لا يجوز نسخ أو إعادة نشر المحتوى دون إذن كتابي</li>
              <li>العلامات التجارية مسجلة باسم بيوتي كير</li>
              <li>الاستخدام غير المصرح به يعرضك للمساءلة القانونية</li>
            </ul>
          </section>

          {/* إخلاء المسؤولية */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FiAlertCircle className="text-primary-600" />
              إخلاء المسؤولية
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mr-4">
              <li>المنتجات للاستخدام الخارجي فقط</li>
              <li>يجب إجراء اختبار حساسية قبل الاستخدام</li>
              <li>استشيري طبيب الأمراض الجلدية إذا كنت تعانين من حساسية</li>
              <li>النتائج قد تختلف من شخص لآخر</li>
              <li>نحن غير مسؤولين عن أي تفاعلات حساسية فردية</li>
            </ul>
          </section>

          {/* تعديل الشروط */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold mb-4">تعديل الشروط</h2>
            <p className="text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم نشر التعديلات على هذه الصفحة مع تحديث تاريخ آخر تعديل. استمرارك في استخدام الموقع يعني موافقتك على الشروط المعدلة.
            </p>
          </section>

          {/* القانون الواجب التطبيق */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold mb-4">القانون الواجب التطبيق</h2>
            <p className="text-gray-600 leading-relaxed">
              تخضع هذه الشروط وتفسر وفقاً لقوانين جمهورية مصر العربية. أي نزاع ينشأ عن هذه الشروط يتم حله أمام محاكم محافظة القليوبية.
            </p>
          </section>

          {/* التواصل معنا */}
          <section>
            <h2 className="text-2xl font-bold mb-4">للتواصل والدعم</h2>
            <div className="bg-gray-50 p-6 rounded-2xl">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold mb-2">📞 الهاتف:</p>
                  <p className="text-gray-600">013-322-4567</p>
                  <p className="text-gray-600">010 1234 5678 (واتساب)</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">✉️ البريد الإلكتروني:</p>
                  <p className="text-gray-600">support@beautytoma.com</p>
                  <p className="text-gray-600">legal@beautytoma.com</p>
                </div>
                <div className="md:col-span-2">
                  <p className="font-semibold mb-2">📍 العنوان:</p>
                  <p className="text-gray-600">بنها - شارع سعد زغلول - بجوار جامعة بنها - محافظة القليوبية</p>
                </div>
              </div>
            </div>
          </section>

          {/* الموافقة */}
          <div className="bg-green-50 p-6 rounded-2xl mt-8 border-r-4 border-green-500">
            <p className="text-gray-700 font-semibold flex items-center gap-2">
              <FiCheckCircle className="text-green-600 w-6 h-6" />
              باستخدامك لموقعنا، فإنك توافق على جميع الشروط والأحكام المذكورة أعلاه.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;