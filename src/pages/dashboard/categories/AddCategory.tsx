import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSave, FiX } from 'react-icons/fi';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import {  FiPlus, FiTrash2 } from 'react-icons/fi';
const AddCategory: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    note: '',
    image: '',
    category_id: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // هنا إرسال البيانات
      console.log('Submit:', formData);
      navigate('/dashboard/categories');
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">إضافة قسم جديد</h1>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard/categories')}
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

      <form id="category-form" onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6">
        <div className="space-y-4">
          <Input
            label="اسم القسم"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <Input
            label="الرابط المختصر (Slug)"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            helper="سيتم استخدامه في الرابط: /category/slug"
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              القسم الرئيسي (اختياري)
            </label>
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              className="input-field"
            >
              <option value="">لا يوجد (قسم رئيسي)</option>
              <option value="1">العناية بالبشرة</option>
              <option value="2">العناية بالشعر</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ملاحظات
            </label>
            <textarea
              name="note"
              value={formData.note}
              onChange={handleChange}
              rows={3}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              صورة القسم
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                id="category-image"
              />
              <label
                htmlFor="category-image"
                className="cursor-pointer"
              >
                <FiPlus className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-gray-600">اضغط لرفع صورة القسم</p>
              </label>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddCategory;