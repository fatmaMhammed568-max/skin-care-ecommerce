import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiHeart } from 'react-icons/fi';
import { motion } from 'framer-motion';

interface Category {
  id: number;
  name: string;
  slug?: string;
  image?: string;
  products_count?: number;
  description?: string;
  gradient?: string;
  icon?: React.ReactNode;
}

interface CategoryCardProps {
  category: Category;
  variant?: 'grid' | 'list' | 'compact' | 'featured';
  onFavorite?: (id: number) => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ 
  category, 
  variant = 'grid',
  onFavorite 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const getImageUrl = () => {
    if (category.image) {
      return category.image.startsWith('http') 
        ? category.image 
        : `https://via.placeholder.com/400x400?text=${encodeURIComponent(category.name)}`;
    }
    
    // صور افتراضية مناسبة للعناية بالبشرة
    const defaultImages = [
      'https://images.unsplash.com/photo-1596462841491-eshd8f8e5b5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ];
    
    return defaultImages[category.id % defaultImages.length];
  };

  const getGradient = () => {
    if (category.gradient) return category.gradient;
    
    const gradients = [
      'from-pink-500 to-orange-500',
      'from-purple-500 to-pink-500',
      'from-green-500 to-teal-500',
      'from-blue-500 to-purple-500'
    ];
    
    return gradients[category.id % gradients.length];
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsFavorite(!isFavorite);
    onFavorite?.(category.id);
  };

  // تصميم مميز (Featured) - للصفحة الرئيسية
  if (variant === 'featured') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
      >
        <Link to={`/category/${category.id}`}>
          <div 
            className="relative h-80 rounded-3xl overflow-hidden cursor-pointer group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <img
              src={getImageUrl()}
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            
            <div className={`absolute inset-0 bg-gradient-to-t ${getGradient()} opacity-80`} />
            
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
              <motion.h3 
                className="text-3xl font-bold mb-4"
                animate={{ y: isHovered ? -10 : 0 }}
              >
                {category.name}
              </motion.h3>
              
              {category.products_count !== undefined && (
                <motion.p 
                  className="text-lg mb-6"
                  animate={{ y: isHovered ? -5 : 0 }}
                >
                  {category.products_count} منتج
                </motion.p>
              )}
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: isHovered ? 1 : 0 }}
                className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold"
              >
                اكتشفي المجموعة
              </motion.div>
            </div>

            <button
              onClick={handleFavorite}
              className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/40 transition-colors"
            >
              <FiHeart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`} />
            </button>
          </div>
        </Link>
      </motion.div>
    );
  }

  // تصميم الشبكة (Grid) - المحسن
  if (variant === 'grid') {
    return (
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ duration: 0.2 }}
      >
        <Link to={`/category/${category.id}`}>
          <div 
            className="group relative bg-white rounded-2xl shadow-lg overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative aspect-square overflow-hidden">
              <motion.img
                src={getImageUrl()}
                alt={category.name}
                className="w-full h-full object-cover"
                animate={{ scale: isHovered ? 1.1 : 1 }}
                transition={{ duration: 0.6 }}
              />
              
              {/* تدرج متحرك */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                animate={{ opacity: isHovered ? 1 : 0.8 }}
              />
              
              {/* محتوى متحرك */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <motion.h3 
                  className="text-2xl font-bold text-white mb-2"
                  animate={{ y: isHovered ? -5 : 0 }}
                >
                  {category.name}
                </motion.h3>
                
                {category.products_count !== undefined && (
                  <motion.div
                    className="overflow-hidden"
                    animate={{ height: isHovered ? 'auto' : 0 }}
                  >
                    <p className="text-gray-200 text-sm mb-3">
                      {category.products_count} منتج
                    </p>
                  </motion.div>
                )}
                
                <motion.div 
                  className="flex items-center gap-2 text-white text-sm font-semibold"
                  animate={{ x: isHovered ? 0 : -20, opacity: isHovered ? 1 : 0 }}
                >
                  <span>استعرضي المنتجات</span>
                  <FiArrowLeft className="w-4 h-4" />
                </motion.div>
              </div>

              {/* زخرفة خلفية */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  // تصميم القائمة (List) - المحسن
  if (variant === 'list') {
    return (
      <motion.div
        whileHover={{ x: -5 }}
        transition={{ duration: 0.2 }}
      >
        <Link to={`/category/${category.id}`}>
          <div className="group flex items-center gap-4 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="relative w-24 h-24 overflow-hidden">
              <img
                src={getImageUrl()}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-tr ${getGradient()} opacity-0 group-hover:opacity-30 transition-opacity`} />
            </div>
            
            <div className="flex-1 py-3 pl-3">
              <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                {category.name}
              </h3>
              
              {category.description && (
                <p className="text-sm text-gray-600 line-clamp-1 mb-1">
                  {category.description}
                </p>
              )}
              
              {category.products_count !== undefined && (
                <p className="text-sm font-semibold">
                  <span className="text-primary-600">{category.products_count}</span>
                  <span className="text-gray-500 mr-1">منتج</span>
                </p>
              )}
            </div>
            
            <motion.div 
              className="pl-4"
              animate={{ x: isHovered ? -5 : 0 }}
            >
              <FiArrowLeft className="w-5 h-5 text-primary-600" />
            </motion.div>
          </div>
        </Link>
      </motion.div>
    );
  }

  // تصميم مضغوط (Compact)
  return (
    <motion.div whileHover={{ x: -3 }}>
      <Link to={`/category/${category.id}`}>
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group">
          <div className="relative w-10 h-10 rounded-lg overflow-hidden">
            <img
              src={getImageUrl()}
              alt={category.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
          </div>
          
          <div className="flex-1">
            <h4 className="text-sm font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
              {category.name}
            </h4>
            
            {category.products_count !== undefined && (
              <p className="text-xs text-gray-500">
                {category.products_count} منتج
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;