import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../../components/cards/ProductCard';
import Loader from '../../components/common/Loader';
import { 
  FiArrowRight, 
  FiFilter, 
  FiX, 
  FiChevronDown, 
  FiGrid, 
  FiList,
  FiSliders
} from 'react-icons/fi';

interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  products_count?: number;
  subcategories?: Category[];
}

interface Product {
  id: number;
  name: string;
  price: number;
  compare_price?: number;
  main_image?: string;
  quantity: number;
  rating?: number;
  reviews_count?: number;
  category_id?: number;
  brand?: string;
}

interface FilterState {
  sort: 'newest' | 'price_low' | 'price_high' | 'popular' | 'rating';
  priceRange: {
    min: number;
    max: number;
  };
  brands: string[];
  inStock: boolean;
  onSale: boolean;
}

interface CategoryParams {
  id: string;
  [key: string]: string | undefined;
}

const CategoryPage: React.FC = () => {
  const { id } = useParams<CategoryParams>();
  const navigate = useNavigate();
  
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [subcategories, setSubcategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // حالة الفلاتر
  const [filters, setFilters] = useState<FilterState>({
    sort: 'newest',
    priceRange: { min: 0, max: 1000 },
    brands: [],
    inStock: false,
    onSale: false
  });

  // الفلاتر المتاحة (ستجلب من API)
  const [availableBrands, setAvailableBrands] = useState<string[]>([
    'نيفيا', 'لوريال', 'جونسون', 'بيوديرما', 'سيتافيل', 'لا روش بوزاي'
  ]);

  const [priceLimits, setPriceLimits] = useState({ min: 0, max: 1000 });

  useEffect(() => {
    if (id) {
      fetchCategoryData();
    }
  }, [id]);

  useEffect(() => {
    applyFilters();
  }, [products, filters]);

  const fetchCategoryData = async () => {
    setLoading(true);
    try {
      // محاكاة جلب البيانات - استبدلي بطلبات API الحقيقية
      await new Promise(resolve => setTimeout(resolve, 1000));

      // بيانات تجريبية للقسم
      const categoryData: Category = {
        id: parseInt(id || '1'),
        name: 'العناية بالبشرة',
        slug: 'skincare',
        description: 'اكتشفي مجموعتنا المتنوعة من منتجات العناية بالبشرة الطبيعية والعضوية. نقدم لك أفضل المنتجات لبشرة صحية ومشرقة تناسب جميع أنواع البشرة.',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        products_count: 156,
        subcategories: [
          { id: 101, name: 'منظفات الوجه', slug: 'cleansers', products_count: 24 },
          { id: 102, name: 'مرطبات', slug: 'moisturizers', products_count: 32 },
          { id: 103, name: 'سيروم', slug: 'serums', products_count: 18 },
          { id: 104, name: 'تونر', slug: 'toners', products_count: 15 },
          { id: 105, name: 'مقشرات', slug: 'exfoliators', products_count: 12 },
          { id: 106, name: 'واقي شمس', slug: 'sunscreen', products_count: 9 }
        ]
      };
      setCategory(categoryData);
      setSubcategories(categoryData.subcategories || []);

      // بيانات تجريبية للمنتجات
      const productsData: Product[] = [
        {
          id: 1,
          name: 'كريم مرطب للبشرة الجافة',
          price: 189,
          compare_price: 250,
          main_image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 50,
          rating: 4.5,
          reviews_count: 128,
          brand: 'نيفيا'
        },
        {
          id: 2,
          name: 'سيروم فيتامين C المشرق',
          price: 245,
          compare_price: 320,
          main_image: 'https://images.unsplash.com/photo-1596462841491-eshd8f8e5b5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 35,
          rating: 5,
          reviews_count: 95,
          brand: 'لوريال'
        },
        {
          id: 3,
          name: 'تونر منعش للبشرة',
          price: 125,
          main_image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 100,
          rating: 4,
          reviews_count: 67,
          brand: 'جونسون'
        },
        {
          id: 4,
          name: 'واقي شمس طبيعي SPF 50',
          price: 159,
          compare_price: 199,
          main_image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 75,
          rating: 4.5,
          reviews_count: 156,
          brand: 'بيوديرما'
        },
        {
          id: 5,
          name: 'مقشر طبيعي للوجه',
          price: 99,
          compare_price: 149,
          main_image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 120,
          rating: 4.8,
          reviews_count: 203,
          brand: 'سيتافيل'
        },
        {
          id: 6,
          name: 'ماسك ترطيب عميق',
          price: 179,
          main_image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 60,
          rating: 4.7,
          reviews_count: 178,
          brand: 'لا روش بوزاي'
        },
        {
          id: 7,
          name: 'زيت الأرغان العضوي',
          price: 210,
          main_image: 'https://images.unsplash.com/photo-1608571423902-eed8a5ad5a4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 45,
          rating: 5,
          reviews_count: 34,
          brand: 'نيفيا'
        },
        {
          id: 8,
          name: 'كريم العين المضيء',
          price: 165,
          compare_price: 220,
          main_image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 80,
          rating: 4.5,
          reviews_count: 42,
          brand: 'لوريال'
        }
      ];
      
      setProducts(productsData);
      setFilteredProducts(productsData);
      setTotalPages(Math.ceil(productsData.length / 12));

      // حساب حدود السعر
      const prices = productsData.map(p => p.price);
      setPriceLimits({
        min: Math.min(...prices),
        max: Math.max(...prices)
      });
      setFilters(prev => ({
        ...prev,
        priceRange: { 
          min: Math.min(...prices), 
          max: Math.max(...prices) 
        }
      }));

    } catch (error) {
      console.error('Error fetching category:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    // فلتر السعر
    filtered = filtered.filter(p => 
      p.price >= filters.priceRange.min && 
      p.price <= filters.priceRange.max
    );

    // فلتر الماركات
    if (filters.brands.length > 0) {
      filtered = filtered.filter(p => 
        p.brand && filters.brands.includes(p.brand)
      );
    }

    // فلتر المنتجات المتوفرة
    if (filters.inStock) {
      filtered = filtered.filter(p => p.quantity > 0);
    }

    // فلتر المنتجات المخفضة
    if (filters.onSale) {
      filtered = filtered.filter(p => p.compare_price && p.compare_price > p.price);
    }

    // الترتيب
    switch (filters.sort) {
      case 'price_low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        filtered.sort((a, b) => (b.reviews_count || 0) - (a.reviews_count || 0));
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        // newest - افتراضي
        filtered.sort((a, b) => b.id - a.id);
    }

    setFilteredProducts(filtered);
  };

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1); // الرجوع للصفحة الأولى عند تغيير الفلتر
  };

  const handleBrandToggle = (brand: string) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand]
    }));
  };

  const clearFilters = () => {
    setFilters({
      sort: 'newest',
      priceRange: { min: priceLimits.min, max: priceLimits.max },
      brands: [],
      inStock: false,
      onSale: false
    });
  };

  const handleSubcategoryClick = (subId: number) => {
    // التنقل للقسم الفرعي
    navigate(`/category/${subId}`);
  };

  // أنيميشن
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">القسم غير موجود</h2>
          <p className="text-gray-600 mb-6">عذراً، لم نتمكن من العثور على القسم المطلوب</p>
          <Link to="/categories" className="btn-primary inline-block">
            العودة للأقسام
          </Link>
        </div>
      </div>
    );
  }

  const productsPerPage = 12;
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* رأس الصفحة - صورة الخلفية */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={category.image || 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'}
          alt={category.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 container-custom py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* مسار التنقل */}
            <div className="flex items-center gap-2 text-sm text-gray-300 mb-4">
              <Link to="/" className="hover:text-white transition-colors">الرئيسية</Link>
              <FiArrowRight />
              <Link to="/categories" className="hover:text-white transition-colors">الأقسام</Link>
              <FiArrowRight />
              <span className="text-white">{category.name}</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {category.name}
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl">
              {category.description}
            </p>
            <p className="text-primary-300 mt-4 font-semibold">
              {category.products_count} منتج متوفر
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* الأقسام الفرعية */}
        {subcategories.length > 0 && (
          <motion.div 
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-xl font-bold mb-6">الأقسام الفرعية</h2>
            <div className="flex flex-wrap gap-3">
              {subcategories.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => handleSubcategoryClick(sub.id)}
                  className="px-6 py-3 bg-white rounded-xl shadow-md hover:shadow-lg transition-all group"
                >
                  <span className="font-medium group-hover:text-primary-600 transition-colors">
                    {sub.name}
                  </span>
                  <span className="text-sm text-gray-500 mr-2">
                    ({sub.products_count})
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* شريط الأدوات */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          {/* زر الفلتر للشاشات الصغيرة */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden btn-primary flex items-center justify-center gap-2"
          >
            <FiSliders />
            {showFilters ? 'إخفاء الفلاتر' : 'عرض الفلاتر'}
          </button>

          {/* شريط الأدوات */}
          <div className="flex-1 bg-white rounded-2xl shadow-lg p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* عرض النتائج */}
              <div>
                <p className="text-gray-600">
                  عرض <span className="font-bold text-primary-600">{filteredProducts.length}</span> من أصل{' '}
                  <span className="font-bold">{products.length}</span> منتج
                </p>
              </div>

              <div className="flex items-center gap-4">
                {/* تغيير طريقة العرض */}
                <div className="flex items-center border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-3 transition-colors ${
                      viewMode === 'grid' 
                        ? 'bg-primary-600 text-white' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <FiGrid />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-3 transition-colors ${
                      viewMode === 'list' 
                        ? 'bg-primary-600 text-white' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <FiList />
                  </button>
                </div>

                {/* ترتيب */}
                <select
                  value={filters.sort}
                  onChange={(e) => handleFilterChange('sort', e.target.value as any)}
                  className="input-field w-auto"
                >
                  <option value="newest">الأحدث</option>
                  <option value="price_low">السعر: من الأقل للأعلى</option>
                  <option value="price_high">السعر: من الأعلى للأقل</option>
                  <option value="popular">الأكثر مبيعاً</option>
                  <option value="rating">الأعلى تقييماً</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* الفلاتر - جانب */}
          <AnimatePresence>
            {(showFilters || window.innerWidth >= 1024) && (
              <motion.aside 
                className="lg:w-80"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
              >
                <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">الفلاتر</h3>
                    <button
                      onClick={clearFilters}
                      className="text-sm text-primary-600 hover:text-primary-700"
                    >
                      إعادة تعيين
                    </button>
                  </div>

                  {/* فلتر السعر */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-4">السعر</h4>
                    <div className="space-y-4">
                      <input
                        type="range"
                        min={priceLimits.min}
                        max={priceLimits.max}
                        value={filters.priceRange.max}
                        onChange={(e) => handleFilterChange('priceRange', {
                          ...filters.priceRange,
                          max: Number(e.target.value)
                        })}
                        className="w-full"
                      />
                      <div className="flex gap-4">
                        <div>
                          <label className="text-sm text-gray-600">من</label>
                          <input
                            type="number"
                            value={filters.priceRange.min}
                            onChange={(e) => handleFilterChange('priceRange', {
                              ...filters.priceRange,
                              min: Number(e.target.value)
                            })}
                            className="input-field mt-1"
                            min={priceLimits.min}
                            max={filters.priceRange.max}
                          />
                        </div>
                        <div>
                          <label className="text-sm text-gray-600">إلى</label>
                          <input
                            type="number"
                            value={filters.priceRange.max}
                            onChange={(e) => handleFilterChange('priceRange', {
                              ...filters.priceRange,
                              max: Number(e.target.value)
                            })}
                            className="input-field mt-1"
                            min={filters.priceRange.min}
                            max={priceLimits.max}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* فلتر الماركات */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-4">الماركات</h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {availableBrands.map((brand) => (
                        <label key={brand} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters.brands.includes(brand)}
                            onChange={() => handleBrandToggle(brand)}
                            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="text-gray-700">{brand}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* فلاتر إضافية */}
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.inStock}
                        onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-gray-700">المتوفرة فقط</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.onSale}
                        onChange={(e) => handleFilterChange('onSale', e.target.checked)}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-gray-700">المنتجات المخفضة</span>
                    </label>
                  </div>

                  {/* عدد النتائج */}
                  <div className="mt-6 pt-6 border-t">
                    <p className="text-gray-600 text-center">
                      عدد المنتجات: <span className="font-bold text-primary-600">{filteredProducts.length}</span>
                    </p>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* قائمة المنتجات */}
          <main className="flex-1">
            {filteredProducts.length > 0 ? (
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className={`grid ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                    : 'grid-cols-1'
                } gap-6`}
              >
                {paginatedProducts.map((product) => (
                  <motion.div key={product.id} variants={fadeInUp}>
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-lg p-12 text-center"
              >
                <img
                  src="https://via.placeholder.com/200x200?text=No+Products"
                  alt="لا توجد منتجات"
                  className="w-48 h-48 mx-auto mb-6 opacity-50"
                />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  لا توجد منتجات مطابقة
                </h3>
                <p className="text-gray-600 mb-6">
                  لم نتمكن من العثور على منتجات تطابق معايير البحث. جربي تغيير الفلاتر.
                </p>
                <button
                  onClick={clearFilters}
                  className="btn-primary inline-block"
                >
                  إعادة تعيين الفلاتر
                </button>
              </motion.div>
            )}

            {/* التصفح بين الصفحات */}
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <FiArrowRight />
                  </button>
                  
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                        currentPage === i + 1
                          ? 'bg-primary-600 text-white'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <FiArrowRight className="rotate-180" />
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;