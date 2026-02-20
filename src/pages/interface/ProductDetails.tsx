import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Loader from '../../components/common/Loader';
import ProductCard from '../../components/cards/ProductCard';
import { FiShoppingCart, FiHeart, FiMinus, FiPlus } from 'react-icons/fi';
import { FaStar, FaRegStar, FaTruck, FaShieldAlt, FaUndo } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { Product } from '../../types';

// ✅ التصحيح الصحيح لـ ProductParams
type ProductParams = {
  id: string;
};

const ProductDetails: React.FC = () => {
  const { id } = useParams<ProductParams>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    if (id) {
      fetchProductDetails();
    }
  }, [id]);

  const fetchProductDetails = async (): Promise<void> => {
    try {
      // بيانات تجريبية للمنتج
      const mockProduct: Product = {
        id: Number(id),
        name: 'كريم مرطب للبشرة الجافة',
        price: 189,
        compare_price: 250,
        main_image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        quantity: 50,
        category_id: 1,
        description: 'كريم مرطب غني بالمكونات الطبيعية لترطيب عميق للبشرة الجافة. يحتوي على زبدة الشيا وزيت جوز الهند وفيتامين E.',
        features: 'يرطب البشرة بعمق\nيغذي البشرة\nيناسب جميع أنواع البشرة\nخالٍ من البارابين\nغير مُختبر على الحيوانات',
        sku: 'CRM-001',
        images: [
          { id: 1, url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
          { id: 2, url: 'https://images.unsplash.com/photo-1596462841491-eshd8f8e5b5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
          { id: 3, url: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
          { id: 4, url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
        ],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      setProduct(mockProduct);
      
      // منتجات مشابهة
      const mockRelated: Product[] = [
        {
          id: 2,
          name: 'سيروم فيتامين C المشرق',
          price: 245,
          compare_price: 320,
          main_image: 'https://images.unsplash.com/photo-1596462841491-eshd8f8e5b5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 35,
          category_id: 1,
          sku: 'SRM-001',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 3,
          name: 'تونر منعش للبشرة',
          price: 125,
          main_image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 100,
          category_id: 1,
          sku: 'TNR-001',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 4,
          name: 'واقي شمس طبيعي SPF 50',
          price: 159,
          compare_price: 199,
          main_image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 75,
          category_id: 1,
          sku: 'SUN-001',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ];
      
      setRelatedProducts(mockRelated);

    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('حدث خطأ في تحميل المنتج');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (): void => {
    if (product) {
      addToCart(product, quantity);
      toast.success('تمت إضافة المنتج إلى السلة');
      setQuantity(1);
    }
  };

  const handleToggleWishlist = (): void => {
    if (!product) return;
    
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast.success('تم إزالة المنتج من المفضلة');
    } else {
      addToWishlist(product);
      toast.success('تمت إضافة المنتج إلى المفضلة');
    }
  };

  const handleQuantityChange = (type: 'increment' | 'decrement'): void => {
    if (!product) return;
    
    if (type === 'increment' && quantity < product.quantity) {
      setQuantity(prev => prev + 1);
    } else if (type === 'decrement' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">المنتج غير موجود</p>
      </div>
    );
  }

  const isFavorite = product ? isInWishlist(product.id) : false;
  const images: string[] = product.images?.map(img => img.url) || 
    (product.main_image ? [product.main_image] : []);

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom">
        {/* تفاصيل المنتج */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* معرض الصور */}
            <div>
              <div className="mb-4 aspect-square rounded-2xl overflow-hidden bg-gray-100">
                <img
                  src={images[selectedImage] || 'https://via.placeholder.com/600x600'}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {images.map((img: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index ? 'border-primary-600' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* معلومات المنتج */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

              {/* التقييم */}
              <div className="flex items-center mb-6">
                <div className="flex text-yellow-400 ml-2">
                  {[...Array(5)].map((_, i: number) => (
                    i < 4 ? <FaStar key={i} className="w-5 h-5" /> : <FaRegStar key={i} className="w-5 h-5" />
                  ))}
                </div>
                <span className="text-gray-600">(127 تقييم)</span>
              </div>

              {/* السعر */}
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold text-primary-600">
                    {product.price} ر.س
                  </span>
                  {product.compare_price && product.compare_price > product.price && (
                    <>
                      <span className="text-2xl text-gray-400 line-through">
                        {product.compare_price} ر.س
                      </span>
                      <span className="bg-skin-600 text-white px-3 py-1 rounded-full text-sm">
                        خصم {Math.round(((product.compare_price - product.price) / product.compare_price) * 100)}%
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-2">شامل الضريبة</p>
              </div>

              {/* الوصف */}
              {product.description && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-2">الوصف</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              )}

              {/* المميزات */}
              {product.features && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-2">المميزات</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    {product.features.split('\n').map((feature: string, index: number) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* الكمية */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-3">الكمية</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => handleQuantityChange('decrement')}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 transition-colors"
                      disabled={quantity <= 1}
                    >
                      <FiMinus className="w-4 h-4" />
                    </button>
                    <span className="w-16 text-center font-semibold">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange('increment')}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 transition-colors"
                      disabled={quantity >= product.quantity}
                    >
                      <FiPlus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.quantity} قطعة متوفرة
                  </span>
                </div>
              </div>

              {/* أزرار الإجراء */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                  disabled={product.quantity === 0}
                >
                  <FiShoppingCart className="w-5 h-5" />
                  أضف إلى السلة
                </button>
                <button 
                  onClick={handleToggleWishlist}
                  className={`p-4 border-2 rounded-lg transition-colors ${
                    isFavorite 
                      ? 'border-red-500 bg-red-50 text-red-500' 
                      : 'border-gray-200 hover:border-primary-600'
                  }`}
                >
                  <FiHeart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* معلومات إضافية */}
              <div className="border-t pt-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3">
                    <FaTruck className="w-6 h-6 text-primary-600" />
                    <div>
                      <h4 className="font-semibold">توصيل سريع</h4>
                      <p className="text-sm text-gray-600">خلال 2-3 أيام عمل</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaShieldAlt className="w-6 h-6 text-primary-600" />
                    <div>
                      <h4 className="font-semibold">منتج أصلي</h4>
                      <p className="text-sm text-gray-600">ضمان الجودة 100%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaUndo className="w-6 h-6 text-primary-600" />
                    <div>
                      <h4 className="font-semibold">إرجاع مجاني</h4>
                      <p className="text-sm text-gray-600">خلال 14 يوم</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* منتجات مشابهة */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-8">منتجات مشابهة</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;