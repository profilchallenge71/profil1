"use client";
import CreateChallenge from "@/components/CreateChallenge";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import { Zap, Users, Timer, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col font-cairo pb-20">
      <Navbar />
      <div className="flex-grow">
        <CreateChallenge />

        {/* Features Section */}
        <div className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
                لماذا تختار منصتنا؟
              </h2>
              <p className="text-gray-700 max-w-2xl mx-auto">
                تجربة فريدة وممتعة لتحدي أصدقائك والحصول على نتائج عادلة
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:border-cyan-300 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                <div className="space-y-5">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-400 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-black">إنشاء سريع</h3>
                  <p className="text-gray-600">
                    أنشئ تحديك في ثوانٍ معدودة دون تعقيد
                  </p>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:border-cyan-300 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                <div className="space-y-5">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-400 flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-black">تصويت الأصدقاء</h3>
                  <p className="text-gray-600">
                    دع أصدقائك يحددون الفائز بطريقة عادلة
                  </p>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:border-cyan-300 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                <div className="space-y-5">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-400 flex items-center justify-center">
                    <Timer className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-black">مدة محددة</h3>
                  <p className="text-gray-600">
                    مدة 24 ساعة لجميع التحديات لضمان الحيادية
                  </p>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 hover:border-cyan-300 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                <div className="space-y-5">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-400 flex items-center justify-center">
                    <Trophy className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-black">نتائج فورية</h3>
                  <p className="text-gray-600">
                    شاهد النتائج والإحصائيات فور انتهاء التحدي
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-200 bg-white backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              تحدي الأصدقاء
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              منصة التحديات الأكثر متعة وعدلاً
            </p>
          </div>
          
          <div className="flex gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-600 hover:text-cyan-600"
              onClick={() => navigate('/privacy')}
            >
              الخصوصية
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-600 hover:text-cyan-600"
              onClick={() => navigate('/terms')}
            >
              الشروط
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-600 hover:text-cyan-600"
              onClick={() => navigate('/contact')}
            >
              الدعم
            </Button>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 mt-6 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 تحدي الأصدقاء. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
};

export default Index;