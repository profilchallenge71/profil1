import { useEffect, useState } from 'react';
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";

const About = () => {
  const [fadeIn, setFadeIn] = useState(false);
  
  useEffect(() => {
    setFadeIn(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 font-cairo">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 relative inline-block">
              <span className="relative z-10">من نحن</span>
              <span className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full z-0"></span>
            </h1>
            <p className="text-gray-300 max-w-xl mx-auto text-lg">
              تعرّف على رؤيتنا ورسالتنا والقيم التي نؤمن بها في ClashDash
            </p>
          </div>
          
          <Card className="p-0 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden shadow-xl">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-cyan-900/20"></div>
              <div className="p-8 md:p-12 relative z-10">
                <div className="flex items-center mb-10">
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-3 rounded-xl mr-5">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">ClashDash</h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mt-2 rounded-full"></div>
                  </div>
                </div>
                
                <p className="text-gray-200 leading-relaxed text-lg mb-10">
                  ClashDash هو منصة مبتكرة للتحديات المرئية بين الأصدقاء. نحن نؤمن بقوة التفاعل 
                  الاجتماعي والمنافسة الودية في جعل الحياة أكثر متعة وإثارة. نقدم تجربة فريدة تتيح 
                  للمستخدمين إنشاء تحديات مرئية ومشاركتها مع أصدقائهم.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className={`p-6 bg-gray-700/50 rounded-xl border border-gray-600 transition-all duration-700 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                    <div className="flex items-center mb-5">
                      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-3 h-3 rounded-full mr-3"></div>
                      <h3 className="text-xl font-semibold text-white">مهمتنا</h3>
                    </div>
                    <p className="text-gray-300">
                      نسعى لتوفير تجربة فريدة ومثيرة للمستخدمين من خلال السماح لهم بإنشاء تحديات 
                      مرئية مع أصدقائهم، حيث يمكن للجمهور التصويت والمشاركة في تحديد الفائز.
                    </p>
                  </div>
                  
                  <div className={`p-6 bg-gray-700/50 rounded-xl border border-gray-600 transition-all duration-700 delay-100 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                    <div className="flex items-center mb-5">
                      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-3 h-3 rounded-full mr-3"></div>
                      <h3 className="text-xl font-semibold text-white">رؤيتنا</h3>
                    </div>
                    <p className="text-gray-300">
                      أن نكون المنصة الرائدة في التحديات الاجتماعية المرئية التي تربط الأصدقاء 
                      وتخلق تجارب ممتعة وآمنة في عالم رقمي يزداد ترابطًا يومًا بعد يوم.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          
          <div className={`mt-16 transition-all duration-700 delay-200 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex items-center mb-8">
              <h2 className="text-2xl font-bold text-white mr-4">كيف نعمل</h2>
              <div className="flex-grow h-px bg-gradient-to-r from-gray-700 to-blue-500"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 backdrop-blur-sm">
                <div className="flex items-start mb-4">
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-8 h-8 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">إنشاء التحدي</h3>
                    <p className="text-gray-300">
                      قم بإنشاء تحديات بسيطة وممتعة في خطوات سهلة وسريعة
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 backdrop-blur-sm">
                <div className="flex items-start mb-4">
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-8 h-8 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">مشاركة آمنة</h3>
                    <p className="text-gray-300">
                      شارك التحدي مع أصدقائك في بيئة آمنة ومراقبة
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 backdrop-blur-sm">
                <div className="flex items-start mb-4">
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-8 h-8 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">التصويت</h3>
                    <p className="text-gray-300">
                      شاهد الجمهور يتفاعل ويصوت بشكل عادل ونزيه
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 backdrop-blur-sm">
                <div className="flex items-start mb-4">
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-8 h-8 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">النتائج</h3>
                    <p className="text-gray-300">
                      استلم نتائج شفافة ومثيرة مع تحليلات مفصلة
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className={`mt-16 transition-all duration-700 delay-300 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex items-center mb-8">
              <h2 className="text-2xl font-bold text-white mr-4">قيمنا الأساسية</h2>
              <div className="flex-grow h-px bg-gradient-to-r from-gray-700 to-cyan-500"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700">
                <div className="mb-4">
                  <div className="bg-gradient-to-r from-blue-600 to-blue-800 w-12 h-12 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">الشفافية</h3>
                <p className="text-gray-300 text-sm">
                  نضمن نتائج عادلة ونزيهة لجميع المستخدمين مع توضيح آلية العمل
                </p>
              </div>
              
              <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700">
                <div className="mb-4">
                  <div className="bg-gradient-to-r from-cyan-600 to-cyan-800 w-12 h-12 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">الأمان</h3>
                <p className="text-gray-300 text-sm">
                  نحافظ على خصوصية وأمان بيانات مستخدمينا وفق أعلى المعايير
                </p>
              </div>
              
              <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700">
                <div className="mb-4">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-12 h-12 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">المتعة</h3>
                <p className="text-gray-300 text-sm">
                  نصمم تجربة ممتعة ومثيرة تخلق ذكريات جميلة بين الأصدقاء
                </p>
              </div>
              
              <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700">
                <div className="mb-4">
                  <div className="bg-gradient-to-r from-blue-700 to-cyan-700 w-12 h-12 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">البساطة</h3>
                <p className="text-gray-300 text-sm">
                  واجهة بسيطة وسهلة الاستخدام بدون تعقيدات للجميع
                </p>
              </div>
            </div>
          </div>
          
          <div className={`mt-16 pt-8 border-t border-gray-700 text-center transition-all duration-700 delay-500 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
            <p className="text-lg text-gray-300 mb-6">
              انضم إلى مجتمعنا المتنامي من المستخدمين الذين يخلقون تجارب ممتعة يوميًا
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/20">
              ابدأ الآن
            </button>
          </div>
        </div>
      </div>
      
      {/* تأثيرات خفية */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-900 rounded-full filter blur-[100px] opacity-20"></div>
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-cyan-900 rounded-full filter blur-[100px] opacity-20"></div>
      </div>
    </div>
  );
};

export default About;