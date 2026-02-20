import React from 'react';
import { FiHeart, FiStar, FiUsers, FiAward, FiMapPin } from 'react-icons/fi';

const About: React.FC = () => {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom">
        {/* عنوان الصفحة */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">من نحن</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            نقدم أفضل منتجات العناية بالبشرة الطبيعية والعضوية لبشرة صحية ومشرقة
          </p>
        </div>

        {/* قصة الشركة */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-6">قصتنا</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                بدأت رحلتنا في عالم العناية بالبشرة منذ عام 2015 في محافظة القليوبية، وتحديداً في مدينة بنها، بهدف تقديم منتجات طبيعية وعضوية 100% تساعد المرأة المصرية على العناية ببشرتها بطريقة آمنة وفعالة.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                نحن نؤمن أن الجمال الحقيقي يأتي من الطبيعة، لذلك نختار بعناية أفضل المكونات الطبيعية من أسواق مصر المحلية مثل سوق بنها والعطارين، بالإضافة إلى استيراد أفضل المكونات العالمية لنقدم لك تجربة عناية فريدة ومميزة.
              </p>
              <p className="text-gray-600 leading-relaxed">
                اليوم، نحن فخورون بكوننا واحدة من العلامات الرائدة في مجال العناية بالبشرة في محافظة القليوبية والقاهرة الكبرى، مع آلاف العملاء الراضين عن منتجاتنا في بنها، شبرا الخيمة، قليوب، طوخ، والخانكة.
              </p>
              <div className="flex items-center gap-2 mt-6 text-primary-600">
                <FiMapPin className="w-5 h-5" />
                <span>المقر الرئيسي: بنها - شارع سعد زغلول - محافظة القليوبية</span>
              </div>
            </div>
            <div className="relative h-64 md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="فريق العمل"
                className="w-full h-full object-cover"
              />
              {/* خريطة صغيرة */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-sm">
                <p className="font-semibold text-gray-800">📍 القليوبية - مصر</p>
              </div>
            </div>
          </div>
        </div>

        {/* القيم */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiHeart className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">حب الطبيعة</h3>
            <p className="text-gray-600">نستخدم مكونات طبيعية 100% خالية من المواد الكيميائية الضارة</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="bg-skin-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiStar className="w-8 h-8 text-skin-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">الجودة العالية</h3>
            <p className="text-gray-600">نلتزم بأعلى معايير الجودة في جميع منتجاتنا</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiUsers className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">رضا العملاء</h3>
            <p className="text-gray-600">نضع عملائنا في المقام الأول ونسعى لإسعادهم دائماً</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="bg-skin-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiAward className="w-8 h-8 text-skin-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">معتمدين</h3>
            <p className="text-gray-600">جميع منتجاتنا حاصلة على شهادات الجودة العالمية</p>
          </div>
        </div>

        {/* الإحصائيات */}
        <div className="bg-gradient-to-r from-primary-600 to-skin-600 text-white rounded-3xl shadow-xl p-12 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold mb-2">+5000</p>
              <p className="text-xl opacity-90">عميل سعيد في القليوبية</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">+200</p>
              <p className="text-xl opacity-90">منتج طبيعي</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">8</p>
              <p className="text-xl opacity-90">سنوات من الخبرة</p>
            </div>
          </div>
        </div>

        {/* معلومات التواصل المحلية */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-6">فروعنا في القليوبية</h3>
            <div className="space-y-4">
              <div className="border-b pb-4">
                <p className="font-semibold text-primary-600">📍 بنها (الفرع الرئيسي)</p>
                <p className="text-gray-600">شارع سعد زغلول - بجوار جامعة بنها</p>
                <p className="text-gray-500 text-sm">📞 013-322-4567</p>
              </div>
              <div className="border-b pb-4">
                <p className="font-semibold text-primary-600">📍 شبرا الخيمة</p>
                <p className="text-gray-600">شارع أحمد عرابي - ميدان المؤسسة</p>
                <p className="text-gray-500 text-sm">📞 02-4478-1234</p>
              </div>
              <div className="border-b pb-4">
                <p className="font-semibold text-primary-600">📍 قليوب</p>
                <p className="text-gray-600">شارع الجمهورية - بجوار المركز الطبي</p>
                <p className="text-gray-500 text-sm">📞 013-244-5678</p>
              </div>
              <div>
                <p className="font-semibold text-primary-600">📍 طوخ</p>
                <p className="text-gray-600">شارع بورسعيد - بجوار المركز التجاري</p>
                <p className="text-gray-500 text-sm">📞 013-255-7890</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-6">مواعيد العمل</h3>
            <div className="space-y-4">
              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold">السبت - الخميس:</span>
                <span className="text-gray-600">9:00 ص - 10:00 م</span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold">الجمعة:</span>
                <span className="text-gray-600">2:00 م - 10:00 م</span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold">الخط الساخن:</span>
                <span className="text-primary-600 font-bold">19581</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">واتساب:</span>
                <span className="text-green-600">010 1234 5678</span>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-semibold mb-3">توصيل سريع لجميع مدن القليوبية:</h4>
              <div className="flex flex-wrap gap-2">
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">بنها</span>
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">شبرا الخيمة</span>
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">قليوب</span>
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">طوخ</span>
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">الخانكة</span>
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">كفر شكر</span>
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">شبين القناطر</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;