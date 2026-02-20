import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import { Order } from '../../types';
import { FiPackage, FiClock, FiCheckCircle, FiXCircle, FiTruck } from 'react-icons/fi';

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

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchOrders();
    }
  }, [isAuthenticated]);

  const fetchOrders = async (): Promise<void> => {
    try {
      const response = await axios.get<Order[]>('/interface/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom">
        <h1 className="text-3xl font-bold mb-8">طلباتي</h1>

        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow">
            <FiPackage className="w-20 h-20 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">لا توجد طلبات</h2>
            <p className="text-gray-600 mb-8">لم تقم بإنشاء أي طلبات بعد</p>
            <Link to="/products" className="btn-primary inline-block">
              تسوق الآن
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Link
                key={order.id}
                to={`/order/${order.id}`}
                className="block bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-lg font-bold text-primary-600">
                        #{order.order_number}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[order.status]}`}>
                        {statusText[order.status]}
                      </span>
                    </div>
                    <p className="text-gray-600">
                      تاريخ الطلب: {new Date(order.created_at || '').toLocaleDateString('ar-SA')}
                    </p>
                  </div>

                  <div className="text-left">
                    <p className="text-2xl font-bold text-primary-600">
                      {order.total_amount} ر.س
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.items?.length || 0} منتج
                    </p>
                  </div>
                </div>

                {order.items && order.items.length > 0 && (
                  <div className="mt-4 border-t pt-4">
                    <div className="flex flex-wrap gap-4">
                      {order.items.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-center gap-2">
                          <img
                            src={item.product?.main_image || 'https://via.placeholder.com/50x50'}
                            alt={item.product?.name}
                            className="w-10 h-10 object-cover rounded"
                          />
                          <span className="text-sm text-gray-600">
                            {item.product?.name} × {item.quantity}
                          </span>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <span className="text-sm text-gray-500">
                          +{order.items.length - 3} منتجات أخرى
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-center gap-2 text-sm text-primary-600">
                  <span>عرض التفاصيل</span>
                  <FiPackage />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;