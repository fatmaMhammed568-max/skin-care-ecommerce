import React, { useState } from 'react';
import { FiSearch, FiEdit, FiTrash2, FiUserPlus, FiMail, FiPhone } from 'react-icons/fi';
import Table from '../../../components/ui/Table';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: number;
  orders_count: number;
  total_spent: number;
  created_at: string;
}

const DashboardUsers: React.FC = () => {
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  
  const users: User[] = [
    {
      id: 1,
      name: 'رقية محمد',
      email: 'roka@email.com',
      phone: '+20110234350',
      role: 0,
      orders_count: 12,
      total_spent: 2450,
      created_at: '2024-01-01'
    },
    {
      id: 2,
      name: 'سارة أحمد',
      email: 'sara@email.com',
      phone: '+2010234567',
      role: 0,
      orders_count: 8,
      total_spent: 1890,
      created_at: '2024-01-02'
    },
    {
      id: 3,
      name: 'ابراهيم مجدي',
      email: 'hima@beautycare.com',
      phone: '+20100922197',
      role: 1,
      orders_count: 0,
      total_spent: 0,
      created_at: '2024-01-01'
    }
  ];

  const columns = [
    {
      key: 'name',
      title: 'المستخدم',
      render: (item: User) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-primary-100 to-skin-100 rounded-full flex items-center justify-center">
            <span className="text-primary-600 font-bold">{item.name.charAt(0)}</span>
          </div>
          <div>
            <p className="font-medium">{item.name}</p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <FiMail className="w-3 h-3" />
              {item.email}
            </div>
          </div>
        </div>
      )
    },
    {
      key: 'phone',
      title: 'الجوال',
      render: (item: User) => (
        <div className="flex items-center gap-2 text-gray-600">
          <FiPhone className="w-4 h-4" />
          {item.phone}
        </div>
      )
    },
    {
      key: 'role',
      title: 'نوع الحساب',
      render: (item: User) => (
        <span className={`px-3 py-1 rounded-full text-sm ${
          item.role === 1 
            ? 'bg-purple-100 text-purple-800' 
            : 'bg-blue-100 text-blue-800'
        }`}>
          {item.role === 1 ? 'مدير' : 'عميل'}
        </span>
      )
    },
    {
      key: 'orders_count',
      title: 'عدد الطلبات',
      render: (item: User) => (
        <span className="font-semibold">{item.orders_count}</span>
      )
    },
    {
      key: 'total_spent',
      title: 'إجمالي المشتريات',
      render: (item: User) => (
        <span className="font-bold text-primary-600">{item.total_spent} ر.س</span>
      )
    },
    {
      key: 'created_at',
      title: 'تاريخ التسجيل',
      render: (item: User) => new Date(item.created_at).toLocaleDateString('ar-SA')
    },
    {
      key: 'actions',
      title: 'الإجراءات',
      render: (item: User) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(item)}
            className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <FiEdit />
          </button>
          {item.role !== 1 && (
            <button
              onClick={() => handleDelete(item.id)}
              className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded-lg transition-colors"
            >
              <FiTrash2 />
            </button>
          )}
        </div>
      )
    }
  ];

  const handleEdit = (user: User) => {
    console.log('Edit user:', user);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
      console.log('Delete user:', id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">المستخدمين</h1>
        <Button
          onClick={() => setShowAddModal(true)}
          leftIcon={<FiUserPlus />}
        >
          إضافة مستخدم جديد
        </Button>
      </div>

      {/* بحث */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="relative">
          <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث باسم المستخدم أو البريد الإلكتروني..."
            className="input-field pr-10"
          />
        </div>
      </div>

      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <p className="text-sm text-gray-600 mb-1">إجمالي المستخدمين</p>
          <p className="text-3xl font-bold text-primary-600">1,245</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <p className="text-sm text-gray-600 mb-1">العملاء النشطين</p>
          <p className="text-3xl font-bold text-green-600">987</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <p className="text-sm text-gray-600 mb-1">المستخدمين الجدد (هذا الشهر)</p>
          <p className="text-3xl font-bold text-purple-600">124</p>
        </div>
      </div>

      {/* جدول المستخدمين */}
      <Table
        columns={columns}
        data={users}
        emptyMessage="لا يوجد مستخدمين"
      />

      {/* مودال إضافة مستخدم جديد */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowAddModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-6">إضافة مستخدم جديد</h2>
            <form className="space-y-4">
              <Input
                label="الاسم الكامل"
                required
              />
              <Input
                label="البريد الإلكتروني"
                type="email"
                required
              />
              <Input
                label="رقم الجوال"
                type="tel"
              />
              <Input
                label="كلمة المرور"
                type="password"
                required
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  نوع الحساب
                </label>
                <select className="input-field">
                  <option value="0">عميل</option>
                  <option value="1">مدير</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <Button
                  type="submit"
                  className="flex-1"
                >
                  إضافة
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1"
                >
                  إلغاء
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardUsers;