import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext'; // ✅ إضافة
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { FaStar, FaRegStar } from 'react-icons/fa';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist(); // ✅ إضافة

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    addToCart(product, 1);
  };

  const handleToggleWishlist = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const isFavorite = isInWishlist(product.id);
  const rating = 4.5;
  const reviews = 127;

  const discountPercentage = product.compare_price 
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0;

  return (
    <div className="group relative bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
      <Link to={`/product/${product.id}`}>
        {/* صورة المنتج */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.main_image || 'https://via.placeholder.com/400x400'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* شارة التخفيض */}
          {product.compare_price && product.compare_price > product.price && (
            <div className="absolute top-4 right-4 bg-skin-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
              خصم {discountPercentage}%
            </div>
          )}

          {/* زر المفضلة - في أعلى اليسار */}
          <button
            onClick={handleToggleWishlist}
            className={`absolute top-4 left-4 p-2 rounded-full transition-all duration-300 transform hover:scale-110 ${
              isFavorite 
                ? 'bg-red-500 text-white' 
                : 'bg-white/80 text-gray-700 hover:bg-white'
            }`}
          >
            <FiHeart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>

          {/* أزرار التفاعل */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
              disabled={product.quantity === 0}
            >
              <FiShoppingCart className="w-5 h-5" />
              أضف للسلة
            </button>
          </div>
        </div>

        {/* معلومات المنتج */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* التقييم */}
          <div className="flex items-center mb-2">
            <div className="flex text-yellow-400 ml-2">
              {[...Array(5)].map((_, i: number) => (
                i < Math.floor(rating) 
                  ? <FaStar key={i} className="w-4 h-4" /> 
                  : <FaRegStar key={i} className="w-4 h-4" />
              ))}
            </div>
            <span className="text-sm text-gray-600">({reviews} تقييم)</span>
          </div>

          {/* السعر */}
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary-600">
              {product.price} ر.س
            </span>
            {product.compare_price && product.compare_price > product.price && (
              <span className="text-gray-400 line-through">
                {product.compare_price} ر.س
              </span>
            )}
          </div>

          {/* الكمية المتاحة */}
          <div className="mt-2 text-sm text-gray-600">
            {product.quantity > 0 ? (
              <span className="text-green-600">متوفر</span>
            ) : (
              <span className="text-red-600">غير متوفر</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;