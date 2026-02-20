import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit, FiTrash2, FiSearch } from 'react-icons/fi';
import Table from '../../../components/ui/Table';

interface Category {
  id: number;
  name: string;
  slug: string;
  products_count: number;
  created_at: string;
}

const DashboardCategories: React.FC = () => {
  const [search, setSearch] = useState('');
  const [categories] = useState<Category[]>([
    { id: 1, name: 'العناية بالبشرة', slug: 'skincare', products_count: 45, created_at: '2024-01-01' },
    { id: 2, name: 'العناية بالشعر', slug: 'haircare', products_count: 32, created_at: '2024-01-02' },
    { id: 3, name: 'المكياج', slug: 'makeup', products_count: 28, created_at: '2024-01-03' },
  ]);

  const columns = [
    {
      key: 'name',
      title: 'اسم القسم',
      render: (item: Category) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-primary-100 to-skin-100 rounded-lg flex items-center justify-center">
            <span className="text-primary-600 font-bold">{item.name.charAt(0)}</span>
          </div>
          <div>
            <p className="font-medium">{item.name}</p>
            <p className="text-sm text-gray-500">{item.slug}</p>
          </div>
        </div>
      )
    },
    {
      key: 'products_count',
      title: 'عدد المنتجات',
      render: (item: Category) => (
        <span className="px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm">
          {item.products_count} منتج
        </span>
      )
    },
    {
      key: 'created_at',
      title: 'تاريخ الإضافة',
      render: (item: Category) => new Date(item.created_at).toLocaleDateString('ar-SA')
    },
    {
      key: 'actions',
      title: 'الإجراءات',
      render: (item: Category) => (
        <div className="flex gap-2">
          <Link
            to={`/dashboard/categories/edit/${item.id}`}
            className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <FiEdit />
          </Link>
          <button
            onClick={() => handleDelete(item.id)}
            className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded-lg transition-colors"
          >
            <FiTrash2 />
          </button>
        </div>
      )
    }
  ];

  const handleDelete = (id: number) => {
    if (window.confirm('هل أنت متأكد من حذف هذا القسم؟')) {
      console.log('Delete:', id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">الأقسام</h1>
        <Link
          to="/dashboard/categories/add"
          className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-700 transition-colors"
        >
          <FiPlus />
          إضافة قسم جديد
        </Link>
      </div>

      {/* بحث */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="relative">
          <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث عن قسم..."
            className="input-field pr-10"
          />
        </div>
      </div>

      {/* جدول الأقسام */}
      <Table
        columns={columns}
        data={categories}
        emptyMessage="لا توجد أقسام"
      />
    </div>
  );
};

export default DashboardCategories;