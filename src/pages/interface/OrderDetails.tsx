import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from '../../api/axios';
import Loader from '../../components/common/Loader';
import { Order } from '../../types';
import { 
  FiPackage, 
  FiClock, 
  FiCheckCircle, 
  FiXCircle, 
  FiTruck,
  FiArrowLeft,
  FiDownload,
  FiPrinter
} from 'react-icons/fi';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800'
};

const statusText = {
  pending: 'قيد الانتظار',
  processing: 'قيد المعالجة',
  shipped: 'تم الشحن',
  completed: 'مكتمل',
  cancelled: 'ملغي'
};

const statusIcon = {
  pending: FiClock,
  processing: FiPackage,
  shipped: FiTruck,
  completed: FiCheckCircle,
  cancelled: FiXCircle
};

// تعريف واحد فقط للـ params
interface OrderParams extends Record<string, string | undefined> {
  id: string;
}

const OrderDetails: React.FC = () => {
  const { id } = useParams<OrderParams>(); // استخدام الـ params هنا
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (id) {
      fetchOrderDetails();
    }
  }, [id]);

  const fetchOrderDetails = async (): Promise<void> => {
    try {
      const response = await axios.get<Order>(`/interface/orders/${id}`);
      setOrder(response.data);
    } catch (error) {
      console.error('Error fetching order:', error);
      navigate('/orders');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <Loader />;
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">الطلب غير موجود</p>
      </div>
    );
  }

  const StatusIcon = statusIcon[order.status];

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom max-w-4xl">
        {/* رأس الصفحة */}
        <div className="mb-6">
          <Link
            to="/orders"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4"
          >
            <FiArrowLeft className="ml-2" />
            العودة إلى الطلبات
          </Link>
        </div>

        {/* بطاقة الطلب */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* حالة الطلب */}
          <div className={`p-6 ${statusColors[order.status]} flex items-center justify-between`}>
            <div className="flex items-center gap-3">
              <StatusIcon className="w-8 h-8" />
              <div>
                <h2 className="text-xl font-bold">{statusText[order.status]}</h2>
                <p className="text-sm opacity-90">
                  آخر تحديث: {new Date(order.updated_at || '').toLocaleDateString('ar-SA')}
                </p>
              </div>
            </div>
            <div className="text-left">
              <p className="text-3xl font-bold">{order.total_amount} ر.س</p>
            </div>
          </div>

          {/* معلومات الطلب */}
          <div className="p-6 space-y-6">
            {/* رقم الطلب والتاريخ */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">رقم الطلب</p>
                <p className="text-lg font-bold text-primary-600">#{order.order_number}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">تاريخ الطلب</p>
                <p className="text-lg font-semibold">
                  {new Date(order.created_at || '').toLocaleDateString('ar-SA', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>

            {/* معلومات التتبع */}
            {order.tracking_number && (
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-sm text-gray-500 mb-2">رقم التتبع</p>
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold">{order.tracking_number}</p>
                  {order.tracking_url && (
                    <a
                      href={order.tracking_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm py-2"
                    >
                      تتبع الشحنة
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* المنتجات */}
            <div>
              <h3 className="text-lg font-bold mb-4">المنتجات</h3>
              <div className="space-y-4">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 border-b pb-4 last:border-0">
                    <img
                      src={item.product?.main_image || 'https://via.placeholder.com/80x80'}
                      alt={item.product?.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <Link 
                        to={`/product/${item.product_id}`}
                        className="font-semibold hover:text-primary-600 transition-colors"
                      >
                        {item.product?.name}
                      </Link>
                      <p className="text-sm text-gray-600">
                        الكمية: {item.quantity} × {item.unit_price} ر.س
                      </p>
                    </div>
                    <p className="text-lg font-bold text-primary-600">
                      {item.subtotal} ر.س
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ملخص المبالغ */}
            <div className="border-t pt-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">المجموع الفرعي</span>
                  <span className="font-semibold">{order.total_amount - (order.total_amount * 0.15)} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الضريبة (15%)</span>
                  <span className="font-semibold">{(order.total_amount * 0.15).toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الشحن</span>
                  <span className="font-semibold text-green-600">مجاني</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
                  <span>الإجمالي</span>
                  <span className="text-primary-600">{order.total_amount} ر.س</span>
                </div>
              </div>
            </div>

            {/* معلومات الشحن */}
            {order.shipping_address && (
              <div className="border-t pt-4">
                <h3 className="text-lg font-bold mb-4">عنوان الشحن</h3>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="font-semibold">{order.shipping_address.name}</p>
                  <p className="text-gray-600">{order.shipping_address.phone}</p>
                  <p className="text-gray-600">{order.shipping_address.address_line1}</p>
                  <p className="text-gray-600">
                    {order.shipping_address.city} {order.shipping_address.postal_code}
                  </p>
                </div>
              </div>
            )}

            {/* طريقة الدفع */}
            <div className="border-t pt-4">
              <h3 className="text-lg font-bold mb-2">طريقة الدفع</h3>
              <p className="text-gray-600">
                {order.payment_method === 'bank_transfer' ? 'تحويل بنكي' : 'الدفع عند الاستلام'}
              </p>
            </div>

            {/* ملاحظات */}
            {order.notes && (
              <div className="border-t pt-4">
                <h3 className="text-lg font-bold mb-2">ملاحظات</h3>
                <p className="text-gray-600">{order.notes}</p>
              </div>
            )}

            {/* أزرار الإجراءات */}
            <div className="border-t pt-6 flex gap-4">
              <button
                onClick={handlePrint}
                className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:border-primary-600 hover:text-primary-600 transition-colors"
              >
                <FiPrinter className="w-5 h-5" />
                طباعة
              </button>
              <button
                onClick={() => {/* تصدير PDF */}}
                className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:border-primary-600 hover:text-primary-600 transition-colors"
              >
                <FiDownload className="w-5 h-5" />
                تحميل PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;