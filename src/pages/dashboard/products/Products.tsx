import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit, FiTrash2, FiSearch } from 'react-icons/fi';

const DashboardProducts: React.FC = () => {
  const [search, setSearch] = useState('');

  // هنا يمكن جلب المنتجات من API

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">المنتجات</h1>
        <Link
          to="/dashboard/products/add"
          className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-700 transition-colors"
        >
          <FiPlus />
          إضافة منتج جديد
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
            placeholder="بحث عن منتج..."
            className="input-field pr-10"
          />
        </div>
      </div>

      {/* جدول المنتجات */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-right py-4 px-6">المنتج</th>
                <th className="text-right py-4 px-6">السعر</th>
                <th className="text-right py-4 px-6">الكمية</th>
                <th className="text-right py-4 px-6">القسم</th>
                <th className="text-right py-4 px-6">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src="https://via.placeholder.com/50x50"
                        alt="منتج"
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <span>منتج {i}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">150 ر.س</td>
                  <td className="py-4 px-6">50</td>
                  <td className="py-4 px-6">عناية بالبشرة</td>
                  <td className="py-4 px-6">
                    <div className="flex gap-2">
                      <Link
                        to={`/dashboard/products/edit/${i}`}
                        className="text-blue-600 hover:text-blue-800 p-2"
                      >
                        <FiEdit />
                      </Link>
                      <button
                        className="text-red-600 hover:text-red-800 p-2"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardProducts;