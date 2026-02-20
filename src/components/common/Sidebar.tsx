import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiHome, 
  FiPackage, 
  FiShoppingBag, 
  FiUsers, 
  FiSettings,
  FiLogOut,
  FiChevronDown,
  FiChevronUp,
  FiBarChart2,
  FiStar,
  FiTag,
  FiTruck
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MenuItem {
  title: string;
  icon: React.ElementType;
  path?: string;
  submenu?: SubMenuItem[];
}

interface SubMenuItem {
  title: string;
  path: string;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const [openMenus, setOpenMenus] = useState<string[]>([]);
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems: MenuItem[] = [
    {
      title: 'الرئيسية',
      icon: FiHome,
      path: '/dashboard'
    },
    {
      title: 'المنتجات',
      icon: FiPackage,
      submenu: [
        { title: 'جميع المنتجات', path: '/dashboard/products' },
        { title: 'إضافة منتج', path: '/dashboard/products/add' },
        { title: 'الفئات', path: '/dashboard/categories' },
        { title: 'العلامات التجارية', path: '/dashboard/brands' }
      ]
    },
    {
      title: 'الطلبات',
      icon: FiShoppingBag,
      submenu: [
        { title: 'جميع الطلبات', path: '/dashboard/orders' },
        { title: 'الطلبات الجديدة', path: '/dashboard/orders?status=pending' },
        { title: 'طلبات قيد المعالجة', path: '/dashboard/orders?status=processing' },
        { title: 'الطلبات المكتملة', path: '/dashboard/orders?status=completed' }
      ]
    },
    {
      title: 'المستخدمين',
      icon: FiUsers,
      path: '/dashboard/users'
    },
    {
      title: 'التقارير',
      icon: FiBarChart2,
      submenu: [
        { title: 'المبيعات', path: '/dashboard/reports/sales' },
        { title: 'المنتجات الأكثر مبيعاً', path: '/dashboard/reports/top-products' },
        { title: 'العملاء', path: '/dashboard/reports/customers' }
      ]
    },
    {
      title: 'التقييمات',
      icon: FiStar,
      path: '/dashboard/reviews'
    },
    {
      title: 'العروض',
      icon: FiTag,
      path: '/dashboard/offers'
    },
    {
      title: 'الشحن',
      icon: FiTruck,
      path: '/dashboard/shipping'
    },
    {
      title: 'الإعدادات',
      icon: FiSettings,
      path: '/dashboard/settings'
    }
  ];

  const toggleMenu = (title: string) => {
    setOpenMenus(prev =>
      prev.includes(title)
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleLogout = async () => {
    await logout();
    onClose();
  };

  return (
    <>
      {/* Overlay للشاشات الصغيرة */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:translate-x-0 lg:static lg:shadow-lg overflow-y-auto`}
      >
        {/* الشعار */}
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <Link to="/dashboard" className="flex items-center gap-3" onClick={onClose}>
              <span className="text-2xl font-bold bg-gradient-to-l from-primary-600 to-skin-600 bg-clip-text text-transparent">
                بيوتي طوما
              </span>
            </Link>
            <button
              onClick={onClose}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <FiLogOut className="w-5 h-5 rotate-180" />
            </button>
          </div>
        </div>

        {/* القائمة */}
        <nav className="p-4">
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <li key={item.title}>
                {item.path ? (
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      isActive(item.path)
                        ? 'bg-gradient-to-l from-primary-50 to-skin-50 text-primary-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 ${
                      isActive(item.path) ? 'text-primary-600' : ''
                    }`} />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                ) : (
                  <div>
                    <button
                      onClick={() => toggleMenu(item.title)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                        openMenus.includes(item.title)
                          ? 'bg-gradient-to-l from-primary-50 to-skin-50 text-primary-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className={`w-5 h-5 ${
                          openMenus.includes(item.title) ? 'text-primary-600' : ''
                        }`} />
                        <span className="font-medium">{item.title}</span>
                      </div>
                      {openMenus.includes(item.title) ? (
                        <FiChevronUp className="w-4 h-4" />
                      ) : (
                        <FiChevronDown className="w-4 h-4" />
                      )}
                    </button>

                    {openMenus.includes(item.title) && item.submenu && (
                      <ul className="mr-8 mt-1 space-y-1">
                        {item.submenu.map((subItem) => (
                          <li key={subItem.title}>
                            <Link
                              to={subItem.path}
                              onClick={onClose}
                              className={`block px-4 py-2 rounded-lg text-sm transition-all ${
                                isActive(subItem.path)
                                  ? 'text-primary-600 font-medium'
                                  : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                              }`}
                            >
                              {subItem.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* زر تسجيل الخروج */}
          <div className="border-t mt-6 pt-6">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-all"
            >
              <FiLogOut className="w-5 h-5" />
              <span className="font-medium">تسجيل الخروج</span>
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;