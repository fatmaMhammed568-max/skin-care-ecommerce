import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiPackage, 
  FiClock, 
  FiCheckCircle, 
  FiXCircle, 
  FiTruck,
  FiChevronLeft 
} from 'react-icons/fi';
import { Order } from '../../types';

interface OrderCardProps {
  order: Order;
}

const statusConfig = {
  pending: {
    color: 'bg-yellow-100 text-yellow-800',
    icon: FiClock,
    text: 'قيد الانتظار'
  },
  processing: {
    color: 'bg-blue-100 text-blue-800',
    icon: FiPackage,
    text: 'قيد المعالجة'
  },
  shipped: {
    color: 'bg-purple-100 text-purple-800',
    icon: FiTruck,
    text: 'تم الشحن'
  },
  completed: {
    color: 'bg-green-100 text-green-800',
    icon: FiCheckCircle,
    text: 'مكتمل'
  },
  cancelled: {
    color: 'bg-red-100 text-red-800',
    icon: FiXCircle,
    text: 'ملغي'
  }
};

const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
  const status = statusConfig[order.status];
  const StatusIcon = status.icon;

  return (
    <Link
      to={`/order/${order.id}`}
      className="block bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      {/* رأس البطاقة */}
      <div className={`p-4 ${status.color} flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <StatusIcon className="w-5 h-5" />
          <span className="font-semibold">{status.text}</span>
        </div>
        <span className="text-sm opacity-75">
          {new Date(order.created_at || '').toLocaleDateString('ar-SA')}
        </span>
      </div>

      {/* محتوى البطاقة */}
      <div className="p-4">
        {/* رقم الطلب والسعر */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-500">رقم الطلب</p>
            <p className="text-lg font-bold text-primary-600">
              #{order.order_number}
            </p>
          </div>
          <div className="text-left">
            <p className="text-sm text-gray-500">الإجمالي</p>
            <p className="text-xl font-bold text-gray-900">
              {order.total_amount} ر.س
            </p>
          </div>
        </div>

        {/* صورة مصغرة للمنتجات */}
        {order.items && order.items.length > 0 && (
          <div className="flex items-center gap-2 mb-4">
            <div className="flex -space-x-2 rtl:space-x-reverse">
              {order.items.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-100"
                >
                  <img
                    src={item.product?.main_image || 'https://via.placeholder.com/40x40'}
                    alt={item.product?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            {order.items.length > 3 && (
              <span className="text-sm text-gray-500">
                +{order.items.length - 3}
              </span>
            )}
          </div>
        )}

        {/* طريقة الدفع */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">
            الدفع: {order.payment_method === 'bank_transfer' ? 'تحويل بنكي' : 'عند الاستلام'}
          </span>
          <span className="flex items-center gap-1 text-primary-600 group-hover:gap-2 transition-all">
            عرض التفاصيل
            <FiChevronLeft />
          </span>
        </div>

        {/* شريط التقدم للحالة */}
        <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              order.status === 'pending' ? 'w-1/4 bg-yellow-500' :
              order.status === 'processing' ? 'w-1/2 bg-blue-500' :
              order.status === 'shipped' ? 'w-3/4 bg-purple-500' :
              order.status === 'completed' ? 'w-full bg-green-500' :
              'w-0'
            }`}
          />
        </div>
      </div>
    </Link>
  );
};

export default OrderCard;