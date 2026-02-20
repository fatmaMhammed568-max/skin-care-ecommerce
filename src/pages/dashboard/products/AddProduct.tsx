import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSave, FiX, FiPlus, FiTrash2 } from 'react-icons/fi';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

interface ProductForm {
  name: string;
  sku: string;
  price: number;
  compare_price?: number;
  quantity: number;
  description: string;
  features: string;
  category_id: number;
  main_image: string;
  images: string[];
  
}

const AddProduct: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ProductForm>({
    name: '',
    sku: '',
    price: 0,
    compare_price: undefined,
    quantity: 0,
    description: '',
    features: '',
    category_id: 0,
    main_image: '',
    images: []
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      // هنا منطق رفع الصور
      console.log('Upload images:', files);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // هنا منطق إرسال البيانات
      console.log('Submit:', formData);
      navigate('/dashboard/products');
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">إضافة منتج جديد</h1>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard/products')}
            leftIcon={<FiX />}
          >
            إلغاء
          </Button>
          <Button
  type="submit"
  form="product-form"
  isLoading={loading}  
  leftIcon={<FiSave />}
>
  حفظ المنتج
</Button>
        </div>
      </div>

      <form id="product-form" onSubmit={handleSubmit} className="space-y-6">
        {/* المعلومات الأساسية */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold mb-4">المعلومات الأساسية</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="اسم المنتج"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <Input
              label="SKU"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
            />
            <Input
              label="السعر"
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
            />
            <Input
              label="سعر المقارنة"
              type="number"
              name="compare_price"
              value={formData.compare_price}
              onChange={handleChange}
            />
            <Input
              label="الكمية"
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                القسم
              </label>
              <select
                name="category_id"
                value={formData.category_id}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">اختر القسم</option>
                <option value="1">العناية بالبشرة</option>
                <option value="2">العناية بالشعر</option>
                <option value="3">المكياج</option>
              </select>
            </div>
          </div>
        </div>

        {/* الوصف والمميزات */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold mb-4">الوصف والمميزات</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الوصف
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                المميزات
              </label>
              <textarea
                name="features"
                value={formData.features}
                onChange={handleChange}
                rows={4}
                className="input-field"
                placeholder="كل ميزة في سطر منفصل"
              />
            </div>
          </div>
        </div>

        {/* الصور */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold mb-4">الصور</h2>
          
          {/* الصورة الرئيسية */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الصورة الرئيسية
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="main-image"
              />
              <label
                htmlFor="main-image"
                className="cursor-pointer"
              >
                <FiPlus className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-gray-600">اضغط لرفع الصورة الرئيسية</p>
              </label>
            </div>
          </div>

          {/* صور إضافية */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              صور إضافية
            </label>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary-500 transition-colors relative group"
                >
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id={`image-${i}`}
                  />
                  <label
                    htmlFor={`image-${i}`}
                    className="cursor-pointer block"
                  >
                    <FiPlus className="w-6 h-6 mx-auto mb-1 text-gray-400" />
                    <span className="text-sm text-gray-600">صورة {i}</span>
                  </label>
                  <button
                    className="absolute top-1 left-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.preventDefault();
                      // حذف الصورة
                    }}
                  >
                    <FiTrash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;