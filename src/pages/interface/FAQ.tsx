import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'ما هي طرق الدفع المتاحة؟',
    answer: 'نوفر عدة طرق للدفع: الدفع عند الاستلام، التحويل البنكي، والدفع عبر البطاقات الائتمانية (فيزا/ماستركارد).'
  },
  {
    question: 'كم تكلفة الشحن؟',
    answer: 'الشحن مجاني للطلبات التي تزيد قيمتها عن 200 ريال، أما للطلبات الأقل فتكلفة الشحن 25 ريال فقط.'
  },
  {
    question: 'كم مدة التوصيل؟',
    answer: 'مدة التوصيل من 2-4 أيام عمل داخل المدن الرئيسية، ومن 3-5 أيام للمدن الأخرى.'
  },
  {
    question: 'هل يمكن إرجاع المنتج؟',
    answer: 'نعم، يمكن إرجاع المنتج خلال 14 يوم من تاريخ الاستلام بشرط أن يكون بحالته الأصلية وغير مستخدم.'
  },
  {
    question: 'هل المنتجات أصلية؟',
    answer: 'نعم، جميع منتجاتنا أصلية 100% ومضمونة، ونوفر فاتورة ضريبية مع كل طلب.'
  },
  {
    question: 'كيف يمكنني تتبع طلبي؟',
    answer: 'بعد شحن الطلب، ستصلك رسالة نصية تحتوي على رقم التتبع ورابط لتتبع شحنتك.'
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container-custom max-w-3xl">
        {/* عنوان الصفحة */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            الأسئلة الشائعة
          </h1>
          <p className="text-xl text-gray-600">
            إجابات على أكثر الأسئلة شيوعاً حول منتجاتنا وخدماتنا
          </p>
        </div>

        {/* قائمة الأسئلة */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-right flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <FiChevronUp className="w-5 h-5 text-primary-600" />
                ) : (
                  <FiChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* قسم المساعدة */}
        <div className="mt-12 text-center bg-primary-50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">لم تجد إجابة لسؤالك؟</h2>
          <p className="text-gray-600 mb-6">
            فريقنا جاهز لمساعدتك، تواصل معنا وسنرد عليك في أقرب وقت
          </p>
          <a
            href="/contact"
            className="btn-primary inline-block"
          >
            تواصل معنا
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;