import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../../components/cards/ProductCard';
import CategoryCard from '../../components/cards/CategoryCard';
import Loader from '../../components/common/Loader';
import { FiArrowLeft } from 'react-icons/fi';

import { FaLeaf, FaHeart, FaShieldAlt, FaTruck, FaStar } from 'react-icons/fa';

interface Product {
  id: number;
  name: string;
  price: number;
  compare_price?: number;
  main_image?: string;
  quantity: number;
  rating?: number;
  reviews_count?: number;
}

interface Category {
  id: number;
  name: string;
  image?: string;
  products_count?: number;
}

const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      // محاكاة جلب البيانات - استبدليها بطلبات API الحقيقية
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // بيانات تجريبية للمنتجات المميزة
      setFeaturedProducts([
        {
          id: 1,
          name: 'كريم مرطب للبشرة الجافة',
          price: 189,
          compare_price: 250,
          main_image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 50,
          rating: 4.5,
          reviews_count: 128
        },
        {
          id: 2,
          name: 'سيروم فيتامين C المشرق',
          price: 245,
          compare_price: 320,
          main_image: 'https://images.unsplash.com/photo-1596462841491-eshd8f8e5b5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 35,
          rating: 5,
          reviews_count: 95
        },
        {
          id: 3,
          name: 'تونر منعش للبشرة',
          price: 125,
          main_image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 100,
          rating: 4,
          reviews_count: 67
        },
        {
          id: 4,
          name: 'واقي شمس طبيعي SPF 50',
          price: 159,
          compare_price: 199,
          main_image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 75,
          rating: 4.5,
          reviews_count: 156
        }
      ]);

      // الأكثر مبيعاً
      setBestSellers([
        {
          id: 5,
          name: 'مقشر طبيعي للوجه',
          price: 99,
          compare_price: 149,
          main_image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 120,
          rating: 4.8,
          reviews_count: 203
        },
        {
          id: 6,
          name: 'ماسك ترطيب عميق',
          price: 179,
          main_image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 60,
          rating: 4.7,
          reviews_count: 178
        }
      ]);

      // أحدث المنتجات
      setNewArrivals([
        {
          id: 7,
          name: 'زيت الأرغان العضوي',
          price: 210,
          main_image: 'https://images.unsplash.com/photo-1608571423902-eed8a5ad5a4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 45,
          rating: 5,
          reviews_count: 34
        },
        {
          id: 8,
          name: 'كريم العين المضيء',
          price: 165,
          compare_price: 220,
          main_image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          quantity: 80,
          rating: 4.5,
          reviews_count: 42
        }
      ]);

      // الأقسام
      setCategories([
        { id: 1, name: 'العناية بالبشرة', products_count: 156, image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 2, name: 'العناية بالشعر', products_count: 98, image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 3, name: 'المكياج', products_count: 145, image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 4, name: 'العطور', products_count: 67, image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 5, name: 'أدوات التجميل', products_count: 89, image: 'https://images.unsplash.com/photo-1596462841491-eshd8f8e5b5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 6, name: 'العناية بالجسم', products_count: 112, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
      ]);

    } catch (error) {
      console.error('Error fetching home data:', error);
    } finally {
      setLoading(false);
    }
  };

  // أنيميشن للعناصر
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-l from-primary-600 via-primary-500 to-skin-500 text-white overflow-hidden">
        {/* خلفية متحركة */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container-custom relative z-10 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                اكتشفي <span className="text-yellow-300">جمالكِ</span> الطبيعي
              </h1>
              <p className="text-xl mb-8 text-gray-100 leading-relaxed">
                منتجات عناية بالبشرة طبيعية وعضوية 100%، مختارة بعناية لبشرة صحية ومشرقة. 
                انضمي إلى آلاف النساء اللواتي وثقن بنا.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/products" 
                  className="bg-white text-primary-600 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
                >
                  تسوقي الآن
                  <FiArrowLeft />
                </Link>
                <Link 
                  to="/about" 
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-primary-600 transition-all duration-300"
                >
                  تعرفي علينا
                </Link>
              </div>

              {/* إحصائيات سريعة */}
              <div className="flex gap-8 mt-12">
                <div>
                  <p className="text-3xl font-bold">+5000</p>
                  <p className="text-sm opacity-90">عميلة سعيدة</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">+200</p>
                  <p className="text-sm opacity-90">منتج طبيعي</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">8</p>
                  <p className="text-sm opacity-90">سنوات خبرة</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="منتجات عناية بالبشرة"
                className="rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
              
              {/* شارة عائمة */}
              <div className="absolute -bottom-6 -left-6 bg-white text-gray-900 p-4 rounded-2xl shadow-xl">
                <p className="font-bold text-lg">توصيل مجاني</p>
                <p className="text-sm text-gray-600">للطلبات فوق 200 ر.س</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* موجة سفلية */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" 
              fill="white" fillOpacity="0.1"/>
          </svg>
        </div>
      </section>

      {/* المميزات */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { icon: FaLeaf, title: 'منتجات طبيعية', desc: 'مكونات طبيعية 100% خالية من المواد الكيميائية' },
              { icon: FaHeart, title: 'آمنة للبشرة', desc: 'منتجات مناسبة لجميع أنواع البشرة' },
              { icon: FaShieldAlt, title: 'معتمدة ومضمونة', desc: 'جميع المنتجات حاصلة على شهادات الجودة' },
              { icon: FaTruck, title: 'شحن سريع', desc: 'توصيل سريع لجميع المدن خلال 24 ساعة' }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center group"
              >
                <div className="bg-gradient-to-br from-primary-50 to-skin-50 w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <item.icon className="w-12 h-12 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* الأقسام */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div 
            className="flex justify-between items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">تسوقي حسب الأقسام</h2>
              <p className="text-gray-600">استعرضي منتجاتنا المتنوعة حسب احتياجات بشرتك</p>
            </div>
            <Link to="/categories" className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-2 group">
              عرض الكل
              <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {categories.map((category) => (
              <motion.div key={category.id} variants={fadeInUp}>
                <CategoryCard category={category} variant="grid" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* المنتجات المميزة */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div 
            className="flex justify-between items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">منتجات مميزة</h2>
              <p className="text-gray-600">اخترنا لكِ أفضل المنتجات الأكثر طلباً</p>
            </div>
            <Link to="/products" className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-2 group">
              عرض الكل
              <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={fadeInUp}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Banner ترويجي */}
      <section className="py-16 bg-gradient-to-l from-primary-600 to-skin-600">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                خصم 30% على أول طلبية
              </h2>
              <p className="text-xl mb-8 opacity-90">
                اشتركي في النشرة البريدية واحصلي على خصم 30% على أول طلبية لكِ
              </p>
              <form className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="أدخلي بريدك الإلكتروني"
                  className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/30"
                />
                <button className="bg-white text-primary-600 px-8 py-4 rounded-xl font-bold hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                  اشتراك
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="عرض خاص"
                className="rounded-3xl shadow-2xl"
              />
              
              {/* دائرة خصم */}
              <div className="absolute -top-6 -right-6 bg-yellow-400 text-gray-900 w-24 h-24 rounded-full flex flex-col items-center justify-center font-bold animate-pulse">
                <span className="text-sm">خصم</span>
                <span className="text-3xl">30%</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* الأكثر مبيعاً */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div 
            className="flex justify-between items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">الأكثر مبيعاً</h2>
              <p className="text-gray-600">منتجات نالت إعجاب آلاف النساء</p>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {bestSellers.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* أحدث المنتجات */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div 
            className="flex justify-between items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">أحدث المنتجات</h2>
              <p className="text-gray-600">تعرفي على أحدث إضافاتنا</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {newArrivals.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* آراء العملاء */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-2">ماذا قالوا عنا؟</h2>
            <p className="text-gray-600">آلاف النساء وثقن بنا وجربن منتجاتنا</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-lg"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-skin-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-600">ف</span>
                  </div>
                  <div>
                    <h4 className="font-bold">فاطمة محمد</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600">
                  "منتجات رائعة حقاً! بشرتي أصبحت أكثر نضارة وإشراقاً بعد استخدام كريم الترطيب. أنصح الجميع بتجربته"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* علامات الثقة
      <section className="py-12 bg-white border-t">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {[1, 2, 3, 4, 5].map((i) => (
              <img
                key={i}
                src={`/brands/brand-${i}.png`}
                alt={`Brand ${i}`}
                className="h-12 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
              />
            ))}
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Home;