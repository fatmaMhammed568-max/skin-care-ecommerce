import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFacebook, 
  FaInstagram, 
  FaTwitter, 
  FaYoutube,
  FaTiktok,
  FaSnapchatGhost,
  FaWhatsapp,
  FaTelegramPlane
} from 'react-icons/fa';
import { 
  FiMapPin, 
  FiPhone, 
  FiMail, 
  FiClock,
  FiSend,
  FiHeart 
} from 'react-icons/fi';

const logo = 'https://placehold.co/150x50/0284c7/ffffff?text=BeautyToma';

// روابط حقيقية للتواصل الاجتماعي
const socialLinks = {
  facebook: 'https://facebook.com/beautycare',
  instagram: 'https://instagram.com/beautycare',
  twitter: 'https://twitter.com/beautycare',
  youtube: 'https://youtube.com/@beautycare',
  tiktok: 'https://tiktok.com/@beautycare',
  snapchat: 'https://snapchat.com/add/beautycare',
  whatsapp: 'https://wa.me/966501234567',
  telegram: 'https://t.me/beautycare',
  linkedin: 'https://linkedin.com/company/beautycare',
  pinterest: 'https://pinterest.com/beautycare'
};

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا منطق الاشتراك في API حقيقي
    console.log('Subscribe:', email);
    setIsSubscribed(true);
    setEmail('');
    
    // رسالة تأكيد (يمكن استبدالها بـ toast)
    alert('تم الاشتراك بنجاح! شكراً لك');
    
    // إعادة تعيين حالة الاشتراك بعد 3 ثواني
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  // أيقونات التواصل مع ألوانها الحقيقية
  const socialIcons = [
    { 
      icon: FaFacebook, 
      name: 'فيسبوك', 
      link: socialLinks.facebook,
      color: '#1877f2',
      hoverColor: 'hover:bg-[#1877f2]'
    },
    { 
      icon: FaInstagram, 
      name: 'انستغرام', 
      link: socialLinks.instagram,
      color: '#e4405f',
      hoverColor: 'hover:bg-[#e4405f]'
    },
    { 
      icon: FaTwitter, 
      name: 'تويتر', 
      link: socialLinks.twitter,
      color: '#1da1f2',
      hoverColor: 'hover:bg-[#1da1f2]'
    },
    { 
      icon: FaYoutube, 
      name: 'يوتيوب', 
      link: socialLinks.youtube,
      color: '#ff0000',
      hoverColor: 'hover:bg-[#ff0000]'
    },
    { 
      icon: FaTiktok, 
      name: 'تيك توك', 
      link: socialLinks.tiktok,
      color: '#000000',
      hoverColor: 'hover:bg-[#000000]'
    },
    { 
      icon: FaSnapchatGhost, 
      name: 'سناب شات', 
      link: socialLinks.snapchat,
      color: '#fffc00',
      hoverColor: 'hover:bg-[#fffc00]'
    },
    { 
      icon: FaWhatsapp, 
      name: 'واتساب', 
      link: socialLinks.whatsapp,
      color: '#25d366',
      hoverColor: 'hover:bg-[#25d366]'
    },
    { 
      icon: FaTelegramPlane, 
      name: 'تيليغرام', 
      link: socialLinks.telegram,
      color: '#0088cc',
      hoverColor: 'hover:bg-[#0088cc]'
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white pt-16 pb-8 relative overflow-hidden">
      {/* خلفية مزخرفة */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-600 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-skin-600 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* الجزء العلوي */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* عن الشركة */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="بيوتي طوما" className="h-12 w-auto" />
              <span className="text-2xl font-bold bg-gradient-to-l from-primary-400 to-skin-400 bg-clip-text text-transparent">
                بيوتي طوما
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              وجهتك الأولى لمنتجات العناية بالبشرة الطبيعية والعضوية. نقدم لك أفضل المنتجات لبشرة صحية ومشرقة.
            </p>
            
            {/* أيقونات التواصل - تصميم محسن */}
            <div className="flex flex-wrap gap-2">
              {socialIcons.slice(0, 5).map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-gray-800 p-3 rounded-lg transition-all duration-300 transform hover:scale-110 ${social.hoverColor} hover:text-white group relative`}
                  title={social.name}
                  style={{ color: social.color }}
                >
                  <social.icon className="w-5 h-5" />
                  
                  {/* Tooltip */}
                  <span className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {social.name}
                  </span>
                </a>
              ))}
            </div>
            
            {/* باقي الأيقونات */}
            <div className="flex flex-wrap gap-2">
              {socialIcons.slice(5).map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-gray-800 p-3 rounded-lg transition-all duration-300 transform hover:scale-110 ${social.hoverColor} hover:text-white group relative`}
                  title={social.name}
                  style={{ color: social.color }}
                >
                  <social.icon className="w-5 h-5" />
                  
                  {/* Tooltip */}
                  <span className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {social.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              روابط سريعة
              <span className="absolute bottom-0 right-0 w-12 h-0.5 bg-gradient-to-l from-primary-500 to-skin-500"></span>
            </h3>
            <ul className="space-y-3">
              {[
                { to: '/about', text: 'من نحن' },
                { to: '/contact', text: 'اتصل بنا' },
                { to: '/shipping', text: 'سياسة الشحن' },
                { to: '/returns', text: 'سياسة الإرجاع' },
                { to: '/faq', text: 'الأسئلة الشائعة' },
                { to: '/privacy', text: 'سياسة الخصوصية' },
                { to: '/terms', text: 'الشروط والأحكام' }
              ].map((item, index) => (
                <li key={index}>
                  <Link 
                    to={item.to} 
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-primary-500 rounded-full group-hover:scale-150 transition-transform"></span>
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* معلومات الاتصال */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              معلومات الاتصال
              <span className="absolute bottom-0 right-0 w-12 h-0.5 bg-gradient-to-l from-primary-500 to-skin-500"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="bg-primary-500/10 p-2 rounded-lg group-hover:bg-primary-500/20 transition-colors">
                  <FiMapPin className="text-primary-500" />
                </div>
                <span className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  القليوبية،  مركز طوخ،  قرية الدير، شارع جراج الفرانين
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="bg-primary-500/10 p-2 rounded-lg group-hover:bg-primary-500/20 transition-colors">
                  <FiPhone className="text-primary-500" />
                </div>
                <span className="text-gray-400 group-hover:text-gray-300 transition-colors direction-ltr">
                  +20 12 0196 4471   
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="bg-primary-500/10 p-2 rounded-lg group-hover:bg-primary-500/20 transition-colors">
                  <FiMail className="text-primary-500" />
                </div>
                <a 
                  href="mailto:info@beautycare.com"
                  className="text-gray-400 group-hover:text-gray-300 transition-colors hover:text-primary-400"
                >
                  info@beautytoma.com
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="bg-primary-500/10 p-2 rounded-lg group-hover:bg-primary-500/20 transition-colors">
                  <FiClock className="text-primary-500" />
                </div>
                <span className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  السبت - الخميس: 9ص - 9م
                </span>
              </li>
            </ul>
          </div>

          {/* النشرة البريدية */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              النشرة البريدية
              <span className="absolute bottom-0 right-0 w-12 h-0.5 bg-gradient-to-l from-primary-500 to-skin-500"></span>
            </h3>
            <p className="text-gray-400 mb-4">
              اشتركي لتصلك أحدث العروض والمنتجات الحصرية
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <FiMail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="بريدك الإلكتروني"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 pr-10 text-white placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-l from-primary-600 to-skin-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-primary-700 hover:to-skin-700 transition-all transform hover:scale-105 hover:shadow-xl flex items-center justify-center gap-2 group"
              >
                <FiSend className="group-hover:rotate-12 transition-transform" />
                {isSubscribed ? 'تم الاشتراك ✓' : 'اشتراك'}
              </button>
            </form>

            {/* شارة الثقة */}
            <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <FiHeart className="text-primary-500" />
                <span>نحن نهتم بخصوصيتك، ولن نشارك بريدك مع أي طرف ثالث</span>
              </div>
            </div>
          </div>
        </div>

        {/* الجزء السفلي */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-center md:text-right">
              © {new Date().getFullYear()} بيوتي طوما - جميع الحقوق محفوظة. 
              <span className="mx-2 text-primary-500">♥</span>
              صنع في مصر
            </p>
           <div className="flex items-center gap-4">
  <span className="text-gray-400">طرق الدفع:</span>
  <div className="flex gap-3 items-center">
    {/* Visa */}
    <svg className="h-8 w-auto" viewBox="0 0 100 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="32" rx="4" fill="#1A1F71"/>
      <path d="M38 10L32 22H28L25 14L22 22H18L13 10H17L20 18L23 10H27L30 18L33 10H38Z" fill="white"/>
      <path d="M44 22H40L44 10H48L44 22Z" fill="white"/>
      <path d="M58 16C58 19 55 21 51 21C49 21 47 20 46 19L48 16C49 17 50 18 51 18C52 18 53 17 53 16C53 15 52 14 50 13C48 12 46 10 46 8C46 5 48 3 52 3C54 3 56 4 57 5L55 8C54 7 53 6 52 6C50 6 50 7 50 8C50 9 51 10 53 11C55 12 58 14 58 16Z" fill="white"/>
      <path d="M68 16C68 19 65 21 61 21C59 21 57 20 56 19L58 16C59 17 60 18 61 18C62 18 63 17 63 16C63 15 62 14 60 13C58 12 56 10 56 8C56 5 58 3 62 3C64 3 66 4 67 5L65 8C64 7 63 6 62 6C60 6 60 7 60 8C60 9 61 10 63 11C65 12 68 14 68 16Z" fill="white"/>
      <path d="M82 10L77 22H73L71 14L68 22H64L59 10H63L66 18L69 10H73L76 18L79 10H82Z" fill="white"/>
    </svg>

    {/* Mastercard */}
    <svg className="h-8 w-auto" viewBox="0 0 100 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="32" rx="4" fill="black"/>
      <circle cx="36" cy="16" r="10" fill="#EB001B"/>
      <circle cx="56" cy="16" r="10" fill="#F79E1B"/>
      <path d="M46 10C48 12 49 14 49 16C49 18 48 20 46 22C44 20 42 18 42 16C42 14 44 12 46 10Z" fill="#FF5F00"/>
    </svg>


    {/* Apple Pay */}
    <svg className="h-8 w-auto" viewBox="0 0 100 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="32" rx="4" fill="black"/>
      <path d="M28 10V22H25V10H28Z" fill="white"/>
      <path d="M38 16C38 19 35 21 32 21C29 21 26 19 26 16C26 13 29 11 32 11C35 11 38 13 38 16ZM35 16C35 14 34 13 32 13C30 13 29 14 29 16C29 18 30 19 32 19C34 19 35 18 35 16Z" fill="white"/>
      <path d="M46 11V14C45 13 44 12 42 12C39 12 37 14 37 17C37 20 39 22 42 22C44 22 45 21 46 20V22H49V11H46ZM46 18C45 19 44 20 42 20C40 20 40 18 40 17C40 16 40 14 42 14C44 14 45 15 46 16V18Z" fill="white"/>
      <path d="M58 11V14C57 13 56 12 54 12C51 12 49 14 49 17C49 20 51 22 54 22C56 22 57 21 58 20V22H61V11H58ZM58 18C57 19 56 20 54 20C52 20 52 18 52 17C52 16 52 14 54 14C56 14 57 15 58 16V18Z" fill="white"/>
      <path d="M70 16C70 19 67 21 64 21C61 21 58 19 58 16C58 13 61 11 64 11C67 11 70 13 70 16ZM67 16C67 14 66 13 64 13C62 13 61 14 61 16C61 18 62 19 64 19C66 19 67 18 67 16Z" fill="white"/>
      <path d="M79 11V21C79 24 77 26 73 26C70 26 68 24 68 22L71 21C71 22 72 23 73 23C75 23 76 22 76 21V20C75 21 74 22 72 22C69 22 67 20 67 17C67 14 69 12 72 12C74 12 75 13 76 14V11H79ZM76 18C76 16 75 15 73 15C71 15 70 16 70 18C70 20 71 21 73 21C75 21 76 20 76 18Z" fill="white"/>
    </svg>

   {/* Meeza - البطاقة المصرية */}
  <img 
    src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Meeza_logo.svg/1200px-Meeza_logo.svg.png" 
    alt="Meeza" 
    className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-all"
    title="ميزة - البطاقة المصرية"
    onError={(e) => {
      e.currentTarget.src = 'https://seeklogo.com/images/M/meeza-logo-8F5C4F7E9F-seeklogo.com.png';
    }}
  />

  {/* بنك مصر */}
  <img 
    src="https://seeklogo.com/images/B/banque_misr-logo-1F5C4F7E9F-seeklogo.com.png" 
    alt="بنك مصر" 
    className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-all"
    title="بنك مصر"
  />

  {/* البنك الأهلي المصري */}
  <img 
    src="https://seeklogo.com/images/N/nbe-logo-2F5C4F7E9F-seeklogo.com.png" 
    alt="البنك الأهلي المصري" 
    className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-all"
    title="البنك الأهلي المصري"
  />

  {/* فوري */}
  <img 
    src="https://fawry.com/wp-content/uploads/2021/04/fawry-logo-1.png" 
    alt="فوري" 
    className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-all"
    title="فوري"
  />

  {/* أمان */}
  <img 
    src="https://amanpayments.com/wp-content/uploads/2023/01/aman-logo.png" 
    alt="أمان" 
    className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-all"
    title="أمان"
  />

  {/* ValU - تقسيط */}
  <img 
    src="https://valu.com/wp-content/uploads/2022/05/valu-logo.svg" 
    alt="ValU" 
    className="h-6 w-auto object-contain opacity-80 hover:opacity-100 transition-all"
    title="ValU - اشتر الآن وادفع بالتقسيط"
  />

  {/* Contact */}
  <img 
    src="https://www.contactfinancialholding.com/wp-content/uploads/2022/06/contact-logo.png" 
    alt="Contact" 
    className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-all"
    title="Contact"
  />

  </div>
</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;