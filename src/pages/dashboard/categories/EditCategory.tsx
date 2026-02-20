import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiSave, FiX } from 'react-icons/fi';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const EditCategory: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    note: '',
    category_id: ''
  });

  useEffect(() => {
    fetchCategory();
  }, [id]);

  const fetchCategory = async () => {
    setLoading(true);
    try {
      // هنا جلب بيانات القسم
      console.log('Fetch category:', id);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // هنا تحديث القسم
      console.log('Update:', formData);
      navigate('/dashboard/categories');
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">تعديل القسم</h1>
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
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              القسم الرئيسي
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
        </div>
      </form>
    </div>
  );
};

export default EditCategory;