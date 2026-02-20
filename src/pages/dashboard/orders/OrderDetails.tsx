import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FiArrowRight, 
  FiPrinter, 
  FiDownload, 
  FiCheckCircle, 
  FiXCircle,
  FiTruck,
  FiPackage
} from 'react-icons/fi';

const DashboardOrderDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [] = useState<any>(null);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    setLoading(true);
    try {
      // هنا جلب بيانات الطلب
      console.log('Fetch order:', id);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (status: string) => {
    try {
      // هنا تحديث حالة الطلب
      console.log('Change status:', status);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      {/* رأس الصفحة */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/dashboard/orders')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <FiArrowRight className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">تفاصيل الطلب #ORD-2024-001</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* معلومات الطلب */}
        <div className="lg:col-span-2 space-y-6">
          {/* حالة الطلب */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold mb-4">تحديث حالة الطلب</h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleStatusChange('processing')}
                className="flex-1 min-w-[120px] bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <FiPackage />
                قيد المعالجة
              </button>
              <button
                onClick={() => handleStatusChange('shipped')}
                className="flex-1 min-w-[120px] bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
              >
                <FiTruck />
                تم الشحن
              </button>
              <button
                onClick={() => handleStatusChange('completed')}
                className="flex-1 min-w-[120px] bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <FiCheckCircle />
                مكتمل
              </button>
              <button
                onClick={() => handleStatusChange('cancelled')}
                className="flex-1 min-w-[120px] bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                <FiXCircle />
                إلغاء
              </button>
            </div>
          </div>

          {/* المنتجات */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold mb-4">المنتجات</h2>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 border-b pb-4 last:border-0">
                  <img
                    src="https://via.placeholder.com/80x80"
                    alt="منتج"
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">منتج {i}</h3>
                    <p className="text-sm text-gray-500">الكمية: 2</p>
                  </div>
                  <p className="text-lg font-bold text-primary-600">150 ر.س</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* معلومات إضافية */}
        <div className="space-y-6">
          {/* ملخص المبالغ */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold mb-4">ملخص المبالغ</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">المجموع الفرعي</span>
                <span className="font-semibold">450 ر.س</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">الشحن</span>
                <span className="font-semibold text-green-600">مجاني</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">الضريبة</span>
                <span className="font-semibold">67.50 ر.س</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <span className="font-bold">الإجمالي</span>
                  <span className="text-2xl font-bold text-primary-600">517.50 ر.س</span>
                </div>
              </div>
            </div>
          </div>

          {/* معلومات العميل */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold mb-4">معلومات العميل</h2>
            <div className="space-y-2">
              <p><span className="text-gray-600">الاسم:</span> رقية محمد</p>
              <p><span className="text-gray-600">البريد:</span> roka@email.com</p>
              <p><span className="text-gray-600">الجوال:</span> +2010234577</p>
            </div>
          </div>

          {/* عنوان الشحن */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold mb-4">عنوان الشحن</h2>
            <p className="text-gray-600">
              رقية محمد<br />
              الرياض، حي العليا<br />
              شارع التحلية، برج المملكة<br />
              +2010234577
            </p>
          </div>

          {/* أزرار إضافية */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-4 py-3 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors">
              <FiPrinter />
              طباعة
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-4 py-3 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors">
              <FiDownload />
              PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOrderDetails;