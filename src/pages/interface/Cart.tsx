import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { FiTrash2, FiMinus, FiPlus, FiArrowLeft } from 'react-icons/fi';
import { CartItem } from '../../types';

const Cart: React.FC = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = (): void => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen py-12 bg-gray-50">
        <div className="container-custom">
          <div className="text-center py-16">
            <div className="mb-8">
              <img
                src="https://via.placeholder.com/200x200?text=Empty+Cart"
                alt="سلة فارغة"
                className="mx-auto w-48 h-48 opacity-50"
              />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">سلتك فارغة</h2>
            <p className="text-gray-600 mb-8">
              لم تقم بإضافة أي منتجات إلى سلة التسوق بعد
            </p>
            <Link to="/products" className="btn-primary inline-block">
              تسوق الآن
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const subtotal: number = cartTotal;
  const tax: number = subtotal * 0.15;
  const total: number = subtotal + tax;

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom">
        <h1 className="text-3xl font-bold mb-8">سلة التسوق</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* قائمة المنتجات */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {cartItems.map((item: CartItem, index: number) => (
                <div
                  key={item.id}
                  className={`p-6 flex flex-col sm:flex-row gap-6 ${
                    index !== cartItems.length - 1 ? 'border-b' : ''
                  }`}
                >
                  {/* صورة المنتج */}
                  <Link to={`/product/${item.id}`} className="sm:w-32">
                    <img
                      src={item.main_image || 'https://via.placeholder.com/128x128'}
                      alt={item.name}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </Link>

                  {/* معلومات المنتج */}
                  <div className="flex-1">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="text-lg font-semibold hover:text-primary-600 transition-colors mb-2">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-gray-600 mb-4">السعر: {item.price} ر.س</p>

                    <div className="flex items-center justify-between">
                      {/* كمية المنتج */}
                      <div className="flex items-center border rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                          <FiMinus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                          <FiPlus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* الإجمالي */}
                      <div className="text-left">
                        <p className="text-lg font-bold text-primary-600">
                          {item.price * item.quantity} ر.س
                        </p>
                      </div>

                      {/* زر الحذف */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <FiTrash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* أزرار الإجراءات */}
              <div className="p-6 bg-gray-50 flex justify-between">
                <button
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-700 font-semibold"
                >
                  إفراغ السلة
                </button>
                <Link
                  to="/products"
                  className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-2"
                >
                  <FiArrowLeft className="w-4 h-4" />
                  متابعة التسوق
                </Link>
              </div>
            </div>
          </div>

          {/* ملخص الطلب */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">ملخص الطلب</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">المجموع الفرعي</span>
                  <span className="font-semibold">{subtotal.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الشحن</span>
                  <span className="font-semibold text-green-600">مجاني</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الضريبة (15%)</span>
                  <span className="font-semibold">{tax.toFixed(2)} ر.س</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold">الإجمالي</span>
                    <span className="text-2xl font-bold text-primary-600">
                      {total.toFixed(2)} ر.س
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">شامل الضريبة</p>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full btn-primary"
              >
                إتمام الطلب
              </button>

              {/* طرق الدفع */}
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600 mb-3">طرق الدفع المتاحة</p>
                <div className="flex justify-center gap-3">
                  <img src="/visa.png" alt="Visa" className="h-8" />
                  <img src="/mastercard.png" alt="Mastercard" className="h-8" />
                  <img src="/mada.png" alt="Mada" className="h-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;