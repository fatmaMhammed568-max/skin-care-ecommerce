import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiEye, FiSearch, FiFilter } from 'react-icons/fi';
import Table from '../../../components/ui/Table';

interface Order {
  id: number;
  order_number: string;
  customer: string;
  date: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'completed' | 'cancelled';
  payment_method: string;
}

const DashboardOrders: React.FC = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const orders: Order[] = [
    {
      id: 1,
      order_number: 'ORD-2024-001',
      customer: 'رقية محمد',
      date: '2024-01-15',
      total: 450,
      status: 'completed',
      payment_method: 'bank_transfer'
    },
    {
      id: 2,
      order_number: 'ORD-2024-002',
      customer: 'سارة أحمد',
      date: '2024-01-16',
      total: 280,
      status: 'processing',
      payment_method: 'cod'
    },
    {
      id: 3,
      order_number: 'ORD-2024-003',
      customer: 'فاطمة علي',
      date: '2024-01-17',
      total: 650,
      status: 'shipped',
      payment_method: 'bank_transfer'
    }
  ];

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

  const columns = [
    {
      key: 'order_number',
      title: 'رقم الطلب',
      render: (item: Order) => (
        <span className="font-bold text-primary-600">#{item.order_number}</span>
      )
    },
    {
      key: 'customer',
      title: 'العميل'
    },
    {
      key: 'date',
      title: 'التاريخ',
      render: (item: Order) => new Date(item.date).toLocaleDateString('ar-SA')
    },
    {
      key: 'total',
      title: 'الإجمالي',
      render: (item: Order) => `${item.total} ر.س`
    },
    {
      key: 'status',
      title: 'الحالة',
      render: (item: Order) => (
        <span className={`px-3 py-1 rounded-full text-sm ${statusColors[item.status]}`}>
          {statusText[item.status]}
        </span>
      )
    },
    {
      key: 'payment_method',
      title: 'طريقة الدفع',
      render: (item: Order) => (
        <span>
          {item.payment_method === 'bank_transfer' ? 'تحويل بنكي' : 'الدفع عند الاستلام'}
        </span>
      )
    },
    {
      key: 'actions',
      title: 'الإجراءات',
      render: (item: Order) => (
        <Link
          to={`/dashboard/orders/${item.id}`}
          className="text-primary-600 hover:text-primary-800 p-2 hover:bg-primary-50 rounded-lg transition-colors inline-flex items-center gap-1"
        >
          <FiEye />
          عرض
        </Link>
      )
    }
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-8">الطلبات</h1>

      {/* فلتر وبحث */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative">
            <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="بحث برقم الطلب أو اسم العميل..."
              className="input-field pr-10"
            />
          </div>
          <div className="relative">
            <FiFilter className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field pr-10"
            >
              <option value="all">جميع الحالات</option>
              <option value="pending">قيد الانتظار</option>
              <option value="processing">قيد المعالجة</option>
              <option value="shipped">تم الشحن</option>
              <option value="completed">مكتمل</option>
              <option value="cancelled">ملغي</option>
            </select>
          </div>
        </div>
      </div>

      {/* جدول الطلبات */}
      <Table
        columns={columns}
        data={orders}
        emptyMessage="لا توجد طلبات"
        onRowClick={(item) => window.location.href = `/dashboard/orders/${item.id}`}
      />
    </div>
  );
};

export default DashboardOrders;