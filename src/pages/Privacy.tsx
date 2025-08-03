import { useEffect, useState } from 'react';
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";

const Privacy = () => {
  const [fadeIn, setFadeIn] = useState(false);
  
  useEffect(() => {
    setFadeIn(true);
  }, []);

  // أيقونات لكل قسم
  const sectionIcons = {
    collection: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    usage: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    sharing: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
      </svg>
    ),
    protection: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    rights: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    cookies: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    updates: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    )
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 font-cairo">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 relative inline-block">
              <span className="relative z-10">سياسة الخصوصية</span>
              <span className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full z-0"></span>
            </h1>
            <p className="text-gray-300 max-w-xl mx-auto text-lg">
              نلتزم بحماية خصوصيتك وبياناتك الشخصية وفق أعلى المعايير
            </p>
          </div>
          
          <Card className="p-0 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden shadow-xl">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-cyan-900/20"></div>
              <div className="p-8 md:p-12 relative z-10 space-y-10">
                {/* مقدمة */}
                <div className={`transition-all duration-700 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                  <p className="text-gray-200 leading-relaxed text-lg text-center mb-6">
                    في ClashDash، نأخذ خصوصيتك على محمل الجد. تشرح هذه السياسة كيفية جمعنا واستخدامنا 
                    وحماية معلوماتك الشخصية. باستخدامك لمنصتنا، فإنك توافق على الممارسات الموضحة في هذه السياسة.
                  </p>
                  <div className="bg-gray-700/30 p-4 rounded-lg border border-gray-600">
                    <p className="text-cyan-400 text-center">
                      آخر تحديث: {new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </div>
                
                {/* المعلومات التي نجمعها */}
                <div className={`p-6 bg-gray-700/30 rounded-xl border border-gray-600 transition-all duration-700 delay-100 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex items-center mb-5">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                      {sectionIcons.collection}
                    </div>
                    <h2 className="text-xl font-semibold text-white">المعلومات التي نجمعها</h2>
                  </div>
                  <ul className="space-y-3 mt-4">
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">الصور التي تقوم برفعها للتحديات</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">الأسماء المستعارة التي تختارها</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">معلومات الجهاز للحماية من التصويت المتكرر</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">عنوان IP الخاص بك</span>
                    </li>
                  </ul>
                </div>
                
                {/* كيف نستخدم معلوماتك */}
                <div className={`p-6 bg-gray-700/30 rounded-xl border border-gray-600 transition-all duration-700 delay-200 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex items-center mb-5">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                      {sectionIcons.usage}
                    </div>
                    <h2 className="text-xl font-semibold text-white">كيف نستخدم معلوماتك</h2>
                  </div>
                  <ul className="space-y-3 mt-4">
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">تشغيل المنصة وتقديم الخدمات</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">منع التصويت المتكرر من نفس الجهاز</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">تحسين تجربة المستخدم</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">حماية المنصة من سوء الاستخدام</span>
                    </li>
                  </ul>
                </div>
                
                {/* مشاركة المعلومات */}
                <div className={`p-6 bg-gray-700/30 rounded-xl border border-gray-600 transition-all duration-700 delay-300 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex items-center mb-5">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                      {sectionIcons.sharing}
                    </div>
                    <h2 className="text-xl font-semibold text-white">مشاركة المعلومات</h2>
                  </div>
                  <p className="text-gray-300 mb-4">
                    نحن لا نبيع أو نشارك معلوماتك الشخصية مع أطراف ثالثة، باستثناء:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">الامتثال للقوانين واللوائح</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">حماية حقوقنا والمستخدمين الآخرين</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">منع الأنشطة الضارة أو غير القانونية</span>
                    </li>
                  </ul>
                </div>
                
                {/* حماية البيانات */}
                <div className={`p-6 bg-gray-700/30 rounded-xl border border-gray-600 transition-all duration-700 delay-400 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex items-center mb-5">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                      {sectionIcons.protection}
                    </div>
                    <h2 className="text-xl font-semibold text-white">حماية البيانات</h2>
                  </div>
                  <p className="text-gray-300">
                    نتخذ تدابير أمنية مناسبة لحماية معلوماتك من الوصول غير المصرح به أو التغيير 
                    أو الكشف أو التدمير. جميع البيانات مشفرة أثناء النقل والتخزين باستخدام تقنيات 
                    تشفير متقدمة مثل AES-256 وTLS 1.3.
                  </p>
                </div>
                
                {/* حقوقك */}
                <div className={`p-6 bg-gray-700/30 rounded-xl border border-gray-600 transition-all duration-700 delay-500 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex items-center mb-5">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                      {sectionIcons.rights}
                    </div>
                    <h2 className="text-xl font-semibold text-white">حقوقك</h2>
                  </div>
                  <ul className="space-y-3 mt-4">
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">الوصول إلى بياناتك الشخصية</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">طلب تصحيح البيانات غير الصحيحة</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">طلب حذف بياناتك</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-cyan-500/20 w-6 h-6 rounded-full flex items-center justify-center mt-1 mr-3">
                        <div className="bg-cyan-400 w-2 h-2 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">الاعتراض على معالجة بياناتك</span>
                    </li>
                  </ul>
                  <div className="mt-4 p-4 bg-gray-800/50 rounded-lg">
                    <p className="text-cyan-400 text-sm">
                      لتنفيذ أي من حقوقك، يمكنك التواصل معنا عبر البريد الإلكتروني: privacy@clashdash.com
                    </p>
                  </div>
                </div>
                
                {/* ملفات تعريف الارتباط */}
                <div className={`p-6 bg-gray-700/30 rounded-xl border border-gray-600 transition-all duration-700 delay-600 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex items-center mb-5">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                      {sectionIcons.cookies}
                    </div>
                    <h2 className="text-xl font-semibold text-white">ملفات تعريف الارتباط</h2>
                  </div>
                  <p className="text-gray-300 mb-4">
                    نستخدم ملفات تعريف الارتباط وتقنيات مشابهة لتحسين تجربتك وضمان عمل 
                    الموقع بشكل صحيح. يمكنك التحكم في ملفات تعريف الارتباط من خلال إعدادات متصفحك.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div className="p-3 bg-gray-800/50 rounded-lg">
                      <h3 className="text-cyan-400 font-medium mb-1">الضرورية</h3>
                      <p className="text-gray-400 text-sm">تتيح عمل الموقع الأساسي</p>
                    </div>
                    <div className="p-3 bg-gray-800/50 rounded-lg">
                      <h3 className="text-cyan-400 font-medium mb-1">الأداء</h3>
                      <p className="text-gray-400 text-sm">تحسين تجربة المستخدم</p>
                    </div>
                    <div className="p-3 bg-gray-800/50 rounded-lg">
                      <h3 className="text-cyan-400 font-medium mb-1">التحليلات</h3>
                      <p className="text-gray-400 text-sm">فهم كيفية استخدام الموقع</p>
                    </div>
                  </div>
                </div>
                
                {/* تحديثات السياسة */}
                <div className={`p-6 bg-gray-700/30 rounded-xl border border-gray-600 transition-all duration-700 delay-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex items-center mb-5">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                      {sectionIcons.updates}
                    </div>
                    <h2 className="text-xl font-semibold text-white">تحديثات السياسة</h2>
                  </div>
                  <p className="text-gray-300">
                    قد نقوم بتحديث هذه السياسة من وقت لآخر لتعكس التغييرات في ممارساتنا أو لأسباب تشغيلية 
                    أو قانونية أو تنظيمية. سنعلمك بأي تغييرات مهمة من خلال نشر السياسة المحدثة على هذه الصفحة 
                    وإرسال إشعار عبر تطبيقنا عند الاقتضاء.
                  </p>
                </div>
                
                {/* تذييل */}
                <div className={`pt-6 mt-8 border-t border-gray-700 text-center transition-all duration-700 delay-1000 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
                  <p className="text-gray-400 mb-4">
                    إذا كان لديك أي أسئلة حول سياسة الخصوصية الخاصة بنا، لا تتردد في التواصل معنا
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-medium py-2 px-6 rounded-lg transition-all duration-300">
                      تواصل معنا
                    </button>
                    <button className="bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-6 rounded-lg transition-all duration-300">
                      الأسئلة الشائعة
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
      
      {/* تأثيرات خلفية */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-900 rounded-full filter blur-[100px] opacity-10"></div>
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-cyan-900 rounded-full filter blur-[100px] opacity-10"></div>
      </div>
    </div>
  );
};

export default Privacy;