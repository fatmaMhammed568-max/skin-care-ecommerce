import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiSave, FiX } from 'react-icons/fi';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    price: 0,
    compare_price: undefined,
    quantity: 0,
    description: '',
    features: '',
    category_id: 0
  });

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      // هنا جلب بيانات المنتج
      console.log('Fetch product:', id);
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
      // هنا تحديث المنتج
      console.log('Update:', formData);
      navigate('/dashboard/products');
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
        <h1 className="text-2xl font-bold text-gray-900">تعديل المنتج</h1>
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

      <form id="product-form" onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6">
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

        <div className="mt-4">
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

        <div className="mt-4">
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
      </form>
    </div>
  );
};

export default EditProduct;