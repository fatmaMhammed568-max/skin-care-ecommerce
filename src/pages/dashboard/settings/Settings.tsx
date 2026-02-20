import React, { useState } from 'react';
import { 
  FiSave, 
  FiUser, 
  FiLock, 
  FiBell, 
  FiGlobe, 
  FiTruck,
  FiCreditCard,
  FiCamera,
  FiTrash2
} from 'react-icons/fi';
import { useAuth } from '../../../context/AuthContext';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import toast from 'react-hot-toast';

interface SettingsTab {
  id: string;
  name: string;
  icon: React.ElementType;
}

const Settings: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('profile');
  const [loading, setLoading] = useState(false);

  // بيانات الملف الشخصي
  const [profileData, setProfileData] = useState({
    name: user?.name || 'رقية محمد',
    email: user?.email || 'roka@beautycare.com',
    phone: user?.phone || '+20012345957',
    address: user?.address || 'الرياض، حي العليا',
    bio: 'مدير نظام في بيوتي طوما'
  });

  // بيانات كلمة المرور
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // بيانات الإشعارات
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    orderUpdates: true,
    promotions: false,
    newUserAlerts: true,
    systemAlerts: true
  });

  // بيانات الموقع والعملة
  const [preferences, setPreferences] = useState({
    language: 'ar',
    currency: 'SAR',
    timezone: 'Asia/Riyadh',
    dateFormat: 'DD/MM/YYYY'
  });

  // بيانات الشحن
  const [shipping, setShipping] = useState({
    defaultWeight: 0.5,
    freeShippingThreshold: 200,
    shippingCost: 25,
    internationalShipping: false
  });

  // بيانات الدفع
  const [payment, setPayment] = useState({
    bankTransfer: true,
    cashOnDelivery: true,
    creditCard: false,
    applePay: false
  });

  // علامات التبويب
  const tabs: SettingsTab[] = [
    { id: 'profile', name: 'الملف الشخصي', icon: FiUser },
    { id: 'security', name: 'الأمان', icon: FiLock },
    { id: 'notifications', name: 'الإشعارات', icon: FiBell },
    { id: 'preferences', name: 'التفضيلات', icon: FiGlobe },
    { id: 'shipping', name: 'الشحن', icon: FiTruck },
    { id: 'payment', name: 'طرق الدفع', icon: FiCreditCard },
  ];

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleNotificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setNotifications(prev => ({ ...prev, [name]: checked }));
  };

  const handlePreferenceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPreferences(prev => ({ ...prev, [name]: value }));
  };

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setShipping(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : parseFloat(value)
    }));
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setPayment(prev => ({ ...prev, [name]: checked }));
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('تم حفظ الملف الشخصي بنجاح');
    } catch (error) {
      toast.error('حدث خطأ في حفظ البيانات');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('كلمة المرور الجديدة غير متطابقة');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('تم تغيير كلمة المرور بنجاح');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      toast.error('حدث خطأ في تغيير كلمة المرور');
    } finally {
      setLoading(false);
    }
  };

  const handleSavePreferences = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('تم حفظ الإعدادات بنجاح');
    } catch (error) {
      toast.error('حدث خطأ في حفظ الإعدادات');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* عنوان الصفحة */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">الإعدادات</h1>
          <p className="text-gray-600">إدارة إعدادات حسابك وتفضيلات النظام</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* الشريط الجانبي للتبويبات */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-4 sticky top-24">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-l from-primary-50 to-skin-50 text-primary-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${
                        activeTab === tab.id ? 'text-primary-600' : ''
                      }`} />
                      <span className="font-medium">{tab.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* محتوى التبويبات */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              {/* الملف الشخصي */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold mb-6">الملف الشخصي</h2>

                  {/* صورة الملف الشخصي */}
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <div className="w-24 h-24 bg-gradient-to-r from-primary-100 to-skin-100 rounded-full flex items-center justify-center">
                        <span className="text-3xl font-bold text-primary-600">
                          {profileData.name.charAt(0)}
                        </span>
                      </div>
                      <button className="absolute bottom-0 right-0 bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 transition-colors">
                        <FiCamera className="w-4 h-4" />
                      </button>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{profileData.name}</h3>
                      <p className="text-gray-500">{profileData.email}</p>
                      <button className="text-sm text-red-600 hover:text-red-700 mt-2 flex items-center gap-1">
                        <FiTrash2 className="w-4 h-4" />
                        حذف الصورة
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="الاسم الكامل"
                      name="name"
                      value={profileData.name}
                      onChange={handleProfileChange}
                    />
                    <Input
                      label="البريد الإلكتروني"
                      name="email"
                      type="email"
                      value={profileData.email}
                      onChange={handleProfileChange}
                    />
                    <Input
                      label="رقم الجوال"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleProfileChange}
                    />
                    <Input
                      label="العنوان"
                      name="address"
                      value={profileData.address}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      نبذة عني
                    </label>
                    <textarea
                      name="bio"
                      value={profileData.bio}
                      onChange={handleProfileChange}
                      rows={4}
                      className="input-field"
                      placeholder="اكتب نبذة عنك..."
                    />
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={handleSaveProfile}
                      isLoading={loading}  // ✅ تم التعديل هنا
                      leftIcon={<FiSave />}
                    >
                      حفظ التغييرات
                    </Button>
                  </div>
                </div>
              )}

              {/* الأمان */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold mb-6">تغيير كلمة المرور</h2>

                  <div className="space-y-4 max-w-md">
                    <Input
                      label="كلمة المرور الحالية"
                      name="currentPassword"
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                    />
                    <Input
                      label="كلمة المرور الجديدة"
                      name="newPassword"
                      type="password"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                    />
                    <Input
                      label="تأكيد كلمة المرور الجديدة"
                      name="confirmPassword"
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                    />
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={handleChangePassword}
                      isLoading={loading}  // ✅ تم التعديل هنا
                      leftIcon={<FiLock />}
                    >
                      تغيير كلمة المرور
                    </Button>
                  </div>

                  {/* المصادقة الثنائية */}
                  <div className="border-t pt-6 mt-6">
                    <h3 className="text-lg font-bold mb-4">المصادقة الثنائية</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">تفعيل المصادقة الثنائية</p>
                          <p className="text-sm text-gray-500">
                            أضف طبقة أمان إضافية لحسابك
                          </p>
                        </div>
                        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                          تفعيل
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* الإشعارات */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold mb-6">إعدادات الإشعارات</h2>

                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">الإشعارات عبر البريد</p>
                        <p className="text-sm text-gray-500">
                          استلام الإشعارات على البريد الإلكتروني
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        name="emailNotifications"
                        checked={notifications.emailNotifications}
                        onChange={handleNotificationChange}
                        className="toggle-checkbox"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">تحديثات الطلبات</p>
                        <p className="text-sm text-gray-500">
                          إشعارات عند إنشاء أو تحديث الطلبات
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        name="orderUpdates"
                        checked={notifications.orderUpdates}
                        onChange={handleNotificationChange}
                        className="toggle-checkbox"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">العروض الترويجية</p>
                        <p className="text-sm text-gray-500">
                          استلام العروض والخصومات الحصرية
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        name="promotions"
                        checked={notifications.promotions}
                        onChange={handleNotificationChange}
                        className="toggle-checkbox"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">مستخدمين جدد</p>
                        <p className="text-sm text-gray-500">
                          إشعارات عند تسجيل مستخدمين جدد
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        name="newUserAlerts"
                        checked={notifications.newUserAlerts}
                        onChange={handleNotificationChange}
                        className="toggle-checkbox"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">تنبيهات النظام</p>
                        <p className="text-sm text-gray-500">
                          إشعارات مهمة عن حالة النظام
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        name="systemAlerts"
                        checked={notifications.systemAlerts}
                        onChange={handleNotificationChange}
                        className="toggle-checkbox"
                      />
                    </label>
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={handleSavePreferences}
                      isLoading={loading}  // ✅ تم التعديل هنا
                      leftIcon={<FiSave />}
                    >
                      حفظ الإعدادات
                    </Button>
                  </div>
                </div>
              )}

              {/* التفضيلات */}
              {activeTab === 'preferences' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold mb-6">التفضيلات</h2>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        اللغة
                      </label>
                      <select
                        name="language"
                        value={preferences.language}
                        onChange={handlePreferenceChange}
                        className="input-field"
                      >
                        <option value="ar">العربية</option>
                        <option value="en">English</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        العملة
                      </label>
                      <select
                        name="currency"
                        value={preferences.currency}
                        onChange={handlePreferenceChange}
                        className="input-field"
                      >
                        <option value="SAR">ريال سعودي (SAR)</option>
                        <option value="USD">دولار أمريكي (USD)</option>
                        <option value="EUR">يورو (EUR)</option>
                        <option value="EUR">جنية مصري (EGP)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        المنطقة الزمنية
                      </label>
                      <select
                        name="timezone"
                        value={preferences.timezone}
                        onChange={handlePreferenceChange}
                        className="input-field"
                      >
                        <option value="Asia/Riyadh">الرياض</option>
                        <option value="Asia/Dubai">دبي</option>
                        <option value="Asia/Kuwait">الكويت</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        تنسيق التاريخ
                      </label>
                      <select
                        name="dateFormat"
                        value={preferences.dateFormat}
                        onChange={handlePreferenceChange}
                        className="input-field"
                      >
                        <option value="DD/MM/YYYY">31/12/2024</option>
                        <option value="MM/DD/YYYY">12/31/2024</option>
                        <option value="YYYY-MM-DD">2024-12-31</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={handleSavePreferences}
                      isLoading={loading}  // ✅ تم التعديل هنا
                      leftIcon={<FiSave />}
                    >
                      حفظ التفضيلات
                    </Button>
                  </div>
                </div>
              )}

              {/* الشحن */}
              {activeTab === 'shipping' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold mb-6">إعدادات الشحن</h2>

                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="الوزن الافتراضي (كجم)"
                      name="defaultWeight"
                      type="number"
                      value={shipping.defaultWeight}
                      onChange={handleShippingChange}
                      step="0.1"
                    />
                    <Input
                      label="الشحن المجاني (أكثر من)"
                      name="freeShippingThreshold"
                      type="number"
                      value={shipping.freeShippingThreshold}
                      onChange={handleShippingChange}
                    />
                    <Input
                      label="تكلفة الشحن"
                      name="shippingCost"
                      type="number"
                      value={shipping.shippingCost}
                      onChange={handleShippingChange}
                    />
                  </div>

                  <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <input
                      type="checkbox"
                      name="internationalShipping"
                      checked={shipping.internationalShipping}
                      onChange={handleShippingChange}
                      className="rounded border-gray-300 text-primary-600"
                    />
                    <div>
                      <p className="font-medium">شحن دولي</p>
                      <p className="text-sm text-gray-500">
                        تفعيل الشحن خارج المملكة
                      </p>
                    </div>
                  </label>

                  <div className="flex justify-end">
                    <Button
                      onClick={handleSavePreferences}
                      isLoading={loading}  // ✅ تم التعديل هنا
                      leftIcon={<FiSave />}
                    >
                      حفظ الإعدادات
                    </Button>
                  </div>
                </div>
              )}

              {/* طرق الدفع */}
              {activeTab === 'payment' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold mb-6">طرق الدفع</h2>

                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">تحويل بنكي</p>
                        <p className="text-sm text-gray-500">
                          قبول الدفع عبر التحويل البنكي
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        name="bankTransfer"
                        checked={payment.bankTransfer}
                        onChange={handlePaymentChange}
                        className="toggle-checkbox"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">الدفع عند الاستلام</p>
                        <p className="text-sm text-gray-500">
                          قبول الدفع نقداً عند استلام الطلب
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        name="cashOnDelivery"
                        checked={payment.cashOnDelivery}
                        onChange={handlePaymentChange}
                        className="toggle-checkbox"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">بطاقات ائتمان</p>
                        <p className="text-sm text-gray-500">
                          قبول فيزا وماستركارد
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        name="creditCard"
                        checked={payment.creditCard}
                        onChange={handlePaymentChange}
                        className="toggle-checkbox"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">Apple Pay</p>
                        <p className="text-sm text-gray-500">
                          قبول الدفع عبر Apple Pay
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        name="applePay"
                        checked={payment.applePay}
                        onChange={handlePaymentChange}
                        className="toggle-checkbox"
                      />
                    </label>
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={handleSavePreferences}
                      isLoading={loading}  // ✅ تم التعديل هنا
                      leftIcon={<FiSave />}
                    >
                      حفظ الإعدادات
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ستايلات toggle checkbox */}
      <style>{`
        .toggle-checkbox {
          width: 3rem;
          height: 1.5rem;
          appearance: none;
          background-color: #e5e7eb;
          border-radius: 9999px;
          position: relative;
          cursor: pointer;
          transition: all 0.3s;
        }
        .toggle-checkbox:checked {
          background-color: #0284c7;
        }
        .toggle-checkbox::before {
          content: '';
          position: absolute;
          width: 1.25rem;
          height: 1.25rem;
          background-color: white;
          border-radius: 50%;
          top: 0.125rem;
          left: 0.125rem;
          transition: transform 0.3s;
        }
        .toggle-checkbox:checked::before {
          transform: translateX(1.5rem);
        }
      `}</style>
    </div>
  );
};

export default Settings;