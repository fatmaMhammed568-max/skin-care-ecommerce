import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';
import Loader from '../../components/common/Loader';
import { Category } from '../../types';
import { FiArrowLeft } from 'react-icons/fi';

const Categories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async (): Promise<void> => {
    try {
      const response = await axios.get<Category[]>('/interface/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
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
        {/* عنوان الصفحة */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">الأقسام</h1>
          <p className="text-xl text-gray-600">
            استعرضي منتجاتنا حسب الأقسام المختلفة للعناية ببشرتك
          </p>
        </div>

        {/* قائمة الأقسام */}
        {categories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden card-hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image || 'https://via.placeholder.com/600x400'}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-gray-200 mb-3">
                      {category.products_count || 0} منتج
                    </p>
                    <div className="flex items-center text-white text-sm font-semibold">
                      <span>استعرضي المنتجات</span>
                      <FiArrowLeft className="mr-2" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">لا توجد أقسام حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;