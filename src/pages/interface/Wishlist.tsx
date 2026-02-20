import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext'; // ✅ إضافة
import ProductCard from '../../components/cards/ProductCard';
import { FiHeart } from 'react-icons/fi';

const Wishlist: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { wishlist } = useWishlist(); // ✅ استخدام المفضلة الحقيقية

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen py-12 bg-gray-50">
        <div className="container-custom">
          <div className="text-center py-16">
            <FiHeart className="w-20 h-20 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              المفضلة متاحة للأعضاء فقط
            </h2>
            <p className="text-gray-600 mb-8">
              سجل دخولك أو أنشئ حساب جديد للاستفادة من خدمة المفضلة
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/login" className="btn-primary">
                تسجيل دخول
              </Link>
              <Link to="/register" className="btn-secondary">
                إنشاء حساب
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom">
        <h1 className="text-3xl font-bold mb-8">المفضلة</h1>

        {wishlist.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow">
            <FiHeart className="w-20 h-20 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              المفضلة فارغة
            </h2>
            <p className="text-gray-600 mb-8">
              لم تقم بإضافة أي منتجات إلى المفضلة بعد
            </p>
            <Link to="/products" className="btn-primary inline-block">
              تصفح المنتجات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;