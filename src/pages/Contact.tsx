import { useState, useEffect } from 'react';
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageCircle, Phone, Send, HelpCircle, User, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState('contact');
  const [animated, setAnimated] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setAnimated(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !message) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول",
        variant: "destructive",
      });
      return;
    }

    // Here you would typically send the message to your backend
    toast({
      title: "تم الإرسال",
      description: "شكراً لك! سنتواصل معك قريباً",
    });

    // Reset form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 font-cairo">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 relative inline-block">
              <span className="relative z-10">تواصل معنا</span>
              <span className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full z-0"></span>
            </h1>
            <p className="text-gray-300 max-w-xl mx-auto text-lg">
              نحن هنا للإجابة على استفساراتك وتلقي ملاحظاتك
            </p>
          </div>
          
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-gray-800 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('contact')}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTab === 'contact' 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <div className="flex items-center">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  <span>اتصل بنا</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('faq')}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTab === 'faq' 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <div className="flex items-center">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  <span>الأسئلة الشائعة</span>
                </div>
              </button>
            </div>
          </div>
          
          <Card className="p-0 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden shadow-xl">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-cyan-900/20"></div>
              
              <div className="p-8 md:p-10 relative z-10">
                {activeTab === 'contact' ? (
                  <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 transition-all duration-700 ${animated ? 'opacity-100' : 'opacity-0'}`}>
                    {/* معلومات الاتصال */}
                    <div>
                      <div className="mb-8">
                        <h2 className="text-2xl font-bold text-white mb-4">طرق التواصل</h2>
                        <p className="text-gray-300">
                          فريق الدعم متاح على مدار الساعة للإجابة على استفساراتك
                        </p>
                      </div>
                      
                      <div className="space-y-6">
                        <div className="flex items-start p-4 bg-gray-700/30 rounded-xl border border-gray-600">
                          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                            <Mail className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-1">البريد الإلكتروني</h3>
                            <p className="text-cyan-400">support@clashdash.com</p>
                            <p className="text-gray-400 text-sm mt-2">
                              الرد خلال 24 ساعة
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-start p-4 bg-gray-700/30 rounded-xl border border-gray-600">
                          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                            <MessageCircle className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-1">الدردشة المباشرة</h3>
                            <p className="text-cyan-400">متاح في التطبيق</p>
                            <p className="text-gray-400 text-sm mt-2">
                              من الساعة 8 صباحاً إلى 12 مساءً
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-start p-4 bg-gray-700/30 rounded-xl border border-gray-600">
                          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                            <Phone className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-1">الهاتف</h3>
                            <p className="text-cyan-400">+20 100 123 4567</p>
                            <p className="text-gray-400 text-sm mt-2">
                              من الأحد إلى الخميس (9 صباحاً - 5 مساءً)
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-8 p-4 bg-gray-900/50 rounded-xl border border-gray-700">
                        <h3 className="text-white font-semibold mb-2">مكتبنا الرئيسي</h3>
                        <p className="text-gray-300 text-sm">
                          مدينة نصر، القاهرة، مصر
                        </p>
                        <p className="text-gray-300 text-sm mt-1">
                          المبنى التجاري رقم 12، الدور الثالث
                        </p>
                      </div>
                    </div>
                    
                    {/* نموذج الاتصال */}
                    <div>
                      <div className="mb-8">
                        <h2 className="text-2xl font-bold text-white mb-4">أرسل رسالة</h2>
                        <p className="text-gray-300">
                          سنكون سعداء بالاستماع إليك والرد على استفساراتك
                        </p>
                      </div>
                      
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                          <div className="flex items-center mb-2">
                            <User className="w-4 h-4 text-gray-400 mr-2" />
                            <label className="text-gray-300 text-sm font-medium">
                              الاسم
                            </label>
                          </div>
                          <Input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="اسمك الكامل"
                            className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-500 focus:border-blue-500"
                          />
                        </div>
                        
                        <div>
                          <div className="flex items-center mb-2">
                            <Mail className="w-4 h-4 text-gray-400 mr-2" />
                            <label className="text-gray-300 text-sm font-medium">
                              البريد الإلكتروني
                            </label>
                          </div>
                          <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your@email.com"
                            className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-500 focus:border-blue-500"
                          />
                        </div>
                        
                        <div>
                          <div className="flex items-center mb-2">
                            <MessageCircle className="w-4 h-4 text-gray-400 mr-2" />
                            <label className="text-gray-300 text-sm font-medium">
                              الرسالة
                            </label>
                          </div>
                          <Textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="كيف يمكننا مساعدتك؟"
                            rows={5}
                            className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-500 focus:border-blue-500 resize-none"
                          />
                        </div>
                        
                        <Button
                          type="submit"
                          className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-medium py-3 mt-4 shadow-lg shadow-blue-500/20 transition-all duration-300"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          إرسال الرسالة
                        </Button>
                      </form>
                    </div>
                  </div>
                ) : (
                  <div className={`space-y-8 transition-all duration-700 ${animated ? 'opacity-100' : 'opacity-0'}`}>
                    <h2 className="text-2xl font-bold text-white mb-6">الأسئلة الشائعة</h2>
                    
                    <div className="space-y-6">
                      <div className="p-5 bg-gray-700/30 rounded-xl border border-gray-600">
                        <div className="flex items-start">
                          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4 mt-1">
                            <span className="text-white font-bold">1</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-2">كيف يمكنني إنشاء تحدي؟</h3>
                            <p className="text-gray-300">
                              اضغط على زر "إنشاء تحدي" في الصفحة الرئيسية، ارفع صورتك واكتب اسمك واسم التحدي. 
                              يمكنك بعد ذلك مشاركة الرابط مع أصدقائك للمشاركة في التصويت.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-5 bg-gray-700/30 rounded-xl border border-gray-600">
                        <div className="flex items-start">
                          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4 mt-1">
                            <span className="text-white font-bold">2</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-2">كم مدة التحدي؟</h3>
                            <p className="text-gray-300">
                              جميع التحديات تستمر لمدة 24 ساعة من بداية التصويت. يمكنك تحديد وقت بدء التحدي عند 
                              إنشائه، وستظهر النتائج النهائية بعد انتهاء المدة المحددة.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-5 bg-gray-700/30 rounded-xl border border-gray-600">
                        <div className="flex items-start">
                          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4 mt-1">
                            <span className="text-white font-bold">3</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-2">هل يمكنني التصويت أكثر من مرة؟</h3>
                            <p className="text-gray-300">
                              لا، يمكن التصويت مرة واحدة فقط من كل جهاز لضمان العدالة. نستخدم تقنيات متقدمة 
                              للكشف عن محاولات التصويت المتكرر ومنعها للحفاظ على نزاهة التحديات.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-5 bg-gray-700/30 rounded-xl border border-gray-600">
                        <div className="flex items-start">
                          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4 mt-1">
                            <span className="text-white font-bold">4</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-2">هل يمكنني تعديل التحدي بعد نشره؟</h3>
                            <p className="text-gray-300">
                              نعم، يمكنك تعديل التحدي قبل بدء التصويت فقط. بمجرد بدء التصويت، لا يمكن إجراء أي 
                              تعديلات على التحدي لضمان النزاهة والشفافية.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-5 bg-gray-700/30 rounded-xl border border-gray-600">
                        <div className="flex items-start">
                          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center mr-4 mt-1">
                            <span className="text-white font-bold">5</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-2">كيف يمكنني مشاركة نتائج التحدي؟</h3>
                            <p className="text-gray-300">
                              بعد انتهاء التحدي، ستظهر لك صفحة النتائج مع خيارات مشاركة على مختلف المنصات. 
                              يمكنك مشاركة النتائج عبر رابط مباشر أو حفظ الصورة ومشاركتها على وسائل التواصل الاجتماعي.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-8 p-5 bg-gray-900/50 rounded-xl border border-gray-700">
                      <h3 className="text-white font-semibold mb-3">لم تجد إجابة لسؤالك؟</h3>
                      <p className="text-gray-300 mb-4">
                        يمكنك التواصل مع فريق الدعم عبر النموذج في صفحة اتصل بنا
                      </p>
                      <Button
                        onClick={() => setActiveTab('contact')}
                        className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
                      >
                        الانتقال إلى نموذج الاتصال
                      </Button>
                    </div>
                  </div>
                )}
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

export default Contact;