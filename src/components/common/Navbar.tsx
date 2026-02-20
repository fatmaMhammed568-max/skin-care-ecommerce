import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { 
  FiMenu, 
  FiX, 
  FiShoppingCart,  
  FiLogOut,
  FiHeart,
  FiSearch,
  FiChevronDown
} from 'react-icons/fi';
const logo = 'https://placehold.co/150x50/0284c7/ffffff?text=BeautyToma';

interface Category {
  id: number;
  name: string;
  slug: string;
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [scrolled, setScrolled] = useState(false);
  
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    // هنا يمكن جلب الأقسام من API
    setCategories([
      { id: 1, name: 'العناية بالبشرة', slug: 'skincare' },
      { id: 2, name: 'العناية بالشعر', slug: 'haircare' },
      { id: 3, name: 'المكياج', slug: 'makeup' },
      { id: 4, name: 'العطور', slug: 'perfumes' },
    ]);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = async () => {
    await logout();
    setIsProfileOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* الشعار */}
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="بيوتي طوما" className="h-12 w-auto" />
            <span className="text-2xl font-bold bg-gradient-to-l from-primary-600 to-skin-600 bg-clip-text text-transparent">
              بيوتي طوما
            </span>
          </Link>

          {/* قائمة التصفح للشاشات الكبيرة */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              الرئيسية
            </Link>
            
            {/* القائمة المنسدلة للأقسام */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-700 hover:text-primary-600 font-medium transition-colors">
                الأقسام
                <FiChevronDown className="group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.id}`}
                    className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 first:rounded-t-xl last:rounded-b-xl transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/products" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              المنتجات
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              من نحن
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              اتصل بنا
            </Link>
          </div>

          {/* أيقونات التفاعل */}
          <div className="flex items-center gap-4">
            {/* بحث */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              <FiSearch className="w-5 h-5" />
            </button>

            {/* المفضلة */}
            <Link to="/wishlist" className="relative text-gray-700 hover:text-primary-600 transition-colors">
              <FiHeart className="w-5 h-5" />
            </Link>

            {/* السلة */}
            <Link to="/cart" className="relative text-gray-700 hover:text-primary-600 transition-colors">
              <FiShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-primary-600 to-skin-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* حساب المستخدم */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <div className="w-9 h-9 bg-gradient-to-r from-primary-100 to-skin-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-bold">
                      {user?.name?.charAt(0) || 'أ'}
                    </span>
                  </div>
                  <span className="hidden lg:block">{user?.name?.split(' ')[0]}</span>
                </button>

                {isProfileOpen && (
                  <div className="absolute left-0 mt-2 w-56 bg-white rounded-xl shadow-xl py-2 z-50">
                    <Link
                      to="/profile"
                      className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      الملف الشخصي
                    </Link>
                    <Link
                      to="/orders"
                      className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      طلباتي
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/dashboard"
                        className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        لوحة التحكم
                      </Link>
                    )}
                    <hr className="my-2" />
                    <button
                      onClick={handleLogout}
                      className="w-full text-right px-4 py-3 text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                    >
                      <FiLogOut />
                      تسجيل الخروج
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  دخول
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-primary-600 to-skin-600 text-white px-4 py-2 rounded-lg font-medium hover:from-primary-700 hover:to-skin-700 transition-all transform hover:scale-105"
                >
                  تسجيل
                </Link>
              </div>
            )}

            {/* زر القائمة للشاشات الصغيرة */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-gray-700 hover:text-primary-600 transition-colors"
            >
              {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* شريط البحث */}
        {isSearchOpen && (
          <div className="absolute left-0 right-0 top-full bg-white shadow-lg p-4 animate-fadeIn">
            <form onSubmit={handleSearch} className="container-custom">
              <div className="relative">
                <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن منتجات العناية بالبشرة..."
                  className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                  autoFocus
                />
                <button
                  type="submit"
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  بحث
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* القائمة للشاشات الصغيرة */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg animate-slideDown">
          <div className="container-custom py-4">
            <Link
              to="/"
              className="block py-3 text-gray-700 hover:text-primary-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              الرئيسية
            </Link>
            
            {/* الأقسام للشاشات الصغيرة */}
            <div className="py-2">
              <p className="text-gray-500 text-sm mb-2">الأقسام</p>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.id}`}
                  className="block py-2 pr-4 text-gray-600 hover:text-primary-600 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            <Link
              to="/products"
              className="block py-3 text-gray-700 hover:text-primary-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              المنتجات
            </Link>
            <Link
              to="/about"
              className="block py-3 text-gray-700 hover:text-primary-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              من نحن
            </Link>
            <Link
              to="/contact"
              className="block py-3 text-gray-700 hover:text-primary-600 font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              اتصل بنا
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;