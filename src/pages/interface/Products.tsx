import React, { useState, useEffect } from 'react';
import ProductCard from '../../components/cards/ProductCard';
import Loader from '../../components/common/Loader';
import { FiFilter, FiX } from 'react-icons/fi';
import { Product, Category, ProductFilters } from '../../types';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filters, setFilters] = useState<ProductFilters>({
    category: '',
    priceMin: undefined,
    priceMax: undefined,
    sort: 'newest'
  });
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchProducts = async (): Promise<void> => {
    setLoading(true);
    try {
      // بيانات تجريبية للمنتجات
      const mockProducts: Product[] = [
        {
          id: 1,
          name: 'كريم مرطب للبشرة الجافة',
          price: 189,
          compare_price: 250,
          main_image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 50,
          category_id: 1,
          description: 'كريم مرطب غني بالمكونات الطبيعية لترطيب عميق للبشرة الجافة',
          features: 'يرطب البشرة بعمق\nيغذي البشرة\nيناسب جميع أنواع البشرة',
          sku: 'CRM-001',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: 2,
          name: 'سيروم فيتامين C المشرق',
          price: 245,
          compare_price: 320,
          main_image: 'https://images.unsplash.com/photo-1596462841491-eshd8f8e5b5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 35,
          category_id: 1,
          description: 'سيروم مركز بفيتامين C لتفتيح البشرة وتوحيد لونها',
          features: 'يضيء البشرة\nيوحد لون البشرة\nيحمي من الشوائب',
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
          description: 'تونر منعش ينظف المسام ويشد البشرة',
          features: 'ينظف المسام\nيشد البشرة\nينعش الوجه',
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
          description: 'واقي شمس طبيعي بحماية SPF 50 للوقاية من أشعة الشمس الضارة',
          features: 'حماية عالية SPF 50\nمقاوم للماء\nغني بمضادات الأكسدة',
          sku: 'SUN-001',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ];

      // تطبيق الفلاتر على البيانات التجريبية
      let filteredProducts = [...mockProducts];

      if (filters.category) {
        filteredProducts = filteredProducts.filter(p => p.category_id === Number(filters.category));
      }

      if (filters.priceMin) {
        filteredProducts = filteredProducts.filter(p => p.price >= Number(filters.priceMin));
      }

      if (filters.priceMax) {
        filteredProducts = filteredProducts.filter(p => p.price <= Number(filters.priceMax));
      }

      // تطبيق الترتيب
      switch (filters.sort) {
        case 'price_low':
          filteredProducts.sort((a, b) => a.price - b.price);
          break;
        case 'price_high':
          filteredProducts.sort((a, b) => b.price - a.price);
          break;
        default:
          filteredProducts.sort((a, b) => (b.id || 0) - (a.id || 0));
      }

      setProducts(filteredProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async (): Promise<void> => {
    try {
      // بيانات تجريبية للأقسام
      const mockCategories: Category[] = [
        { id: 1, name: 'العناية بالبشرة', slug: 'skincare', products_count: 45 },
        { id: 2, name: 'العناية بالشعر', slug: 'haircare', products_count: 32 },
        { id: 3, name: 'المكياج', slug: 'makeup', products_count: 28 },
        { id: 4, name: 'العطور', slug: 'perfumes', products_count: 15 },
      ];
      setCategories(mockCategories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value || undefined }));
  };

  const clearFilters = (): void => {
    setFilters({
      category: '',
      priceMin: undefined,
      priceMax: undefined,
      sort: 'newest'
    });
  };

  if (loading && products.length === 0) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom">
        {/* عنوان الصفحة */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">المنتجات</h1>
          <p className="text-xl text-gray-600">
            اكتشفي مجموعتنا المختارة من أفضل منتجات العناية بالبشرة
          </p>
        </div>

        {/* زر الفلتر للشاشات الصغيرة */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden w-full mb-6 btn-primary flex items-center justify-center gap-2"
        >
          <FiFilter className="w-5 h-5" />
          فلتر ومنتجات
        </button>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* الفلاتر - جانب */}
          <div className={`lg:w-1/4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">الفلاتر</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  إعادة تعيين
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden text-gray-500 hover:text-gray-700"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* تصنيف */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">التصنيف</h3>
                <select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                  className="input-field"
                >
                  <option value="">الكل</option>
                  {categories.map((cat: Category) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* السعر */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">السعر</h3>
                <div className="flex gap-2">
                  <input
                    type="number"
                    name="priceMin"
                    value={filters.priceMin || ''}
                    onChange={handleFilterChange}
                    placeholder="من"
                    className="input-field"
                    min="0"
                  />
                  <input
                    type="number"
                    name="priceMax"
                    value={filters.priceMax || ''}
                    onChange={handleFilterChange}
                    placeholder="إلى"
                    className="input-field"
                    min="0"
                  />
                </div>
              </div>

              {/* ترتيب */}
              <div>
                <h3 className="font-semibold mb-3">الترتيب</h3>
                <select
                  name="sort"
                  value={filters.sort}
                  onChange={handleFilterChange}
                  className="input-field"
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

          {/* قائمة المنتجات */}
          <div className="lg:w-3/4">
            {/* عدد النتائج */}
            <div className="bg-white rounded-xl shadow p-4 mb-6">
              <p className="text-gray-600">
                تم العثور على <span className="font-bold text-primary-600">{products.length}</span> منتج
              </p>
            </div>

            {/* المنتجات */}
            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-2xl shadow">
                <p className="text-xl text-gray-600">لا توجد منتجات مطابقة للبحث</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;