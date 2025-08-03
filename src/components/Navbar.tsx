import { useState, useEffect } from "react";
import { Home, Info, Shield, MessageCircle, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // التحقق من حجم الشاشة لتحديد إذا كانت نسخة الجوال
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // إغلاق القائمة الجانبية عند تغيير المسار
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // دالة لتحديد إذا كان الرابط نشطاً
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <nav className="bg-background/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CD</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-red-500 bg-clip-text text-transparent">
                ClashDash
              </span>
            </Link>

            {/* روابط التنقل لشاشات الكمبيوتر */}
            <div className="hidden md:flex items-center space-x-6">
              <NavLink to="/" icon={<Home size={18} />} label="الرئيسية" isActive={isActive("/")} />
              <NavLink to="/about" icon={<Info size={18} />} label="من نحن" isActive={isActive("/about")} />
              <NavLink to="/privacy" icon={<Shield size={18} />} label="الخصوصية" isActive={isActive("/privacy")} />
              <NavLink to="/contact" icon={<MessageCircle size={18} />} label="اتصل بنا" isActive={isActive("/contact")} />
            </div>

            {/* زر القائمة لشاشات الجوال */}
            <button 
              className="md:hidden text-foreground focus:outline-none"
              onClick={() => setIsMenuOpen(true)}
              aria-label="فتح القائمة"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* القائمة الجانبية لشاشات الجوال */}
      <div 
        className={`fixed inset-0 z-50 transition-all duration-300 ease-in-out ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {/* طبقة التعتيم الخلفية */}
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        
        {/* محتوى القائمة الجانبية */}
        <div 
          className={`absolute top-0 right-0 h-full w-4/5 max-w-xs bg-white shadow-xl transition-transform duration-300 ease-in-out transform ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            {/* رأس القائمة الجانبية */}
            <div className="flex justify-between items-center p-4 border-b">
              <Link to="/" className="flex items-center space-x-2" onClick={() => setIsMenuOpen(false)}>
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-red-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">CD</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-red-500 bg-clip-text text-transparent">
                  ClashDash
                </span>
              </Link>
              <button 
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
                onClick={() => setIsMenuOpen(false)}
                aria-label="إغلاق القائمة"
              >
                <X size={24} />
              </button>
            </div>
            
            {/* روابط القائمة الجانبية */}
            <div className="flex-1 p-4 flex flex-col space-y-3">
              <MobileNavLink 
                to="/" 
                icon={<Home size={20} />} 
                label="الرئيسية" 
                isActive={isActive("/")}
              />
              <MobileNavLink 
                to="/about" 
                icon={<Info size={20} />} 
                label="من نحن" 
                isActive={isActive("/about")}
              />
              <MobileNavLink 
                to="/privacy" 
                icon={<Shield size={20} />} 
                label="الخصوصية" 
                isActive={isActive("/privacy")}
              />
              <MobileNavLink 
                to="/contact" 
                icon={<MessageCircle size={20} />} 
                label="اتصل بنا" 
                isActive={isActive("/contact")}
              />
            </div>
            
            {/* تذييل القائمة الجانبية */}
            <div className="p-4 border-t text-center text-sm text-gray-500">
              © 2023 ClashDash. جميع الحقوق محفوظة.
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// مكون رابط التنقل لشاشات الكمبيوتر
const NavLink = ({ to, icon, label, isActive }) => (
  <Link
    to={to}
    className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
      isActive
        ? "bg-gradient-to-r from-blue-500 to-red-500 text-white" 
        : "text-muted-foreground hover:text-foreground"
    }`}
  >
    {icon}
    <span>{label}</span>
  </Link>
);

// مكون رابط التنقل لشاشات الجوال
const MobileNavLink = ({ to, icon, label, isActive }) => (
  <Link
    to={to}
    className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-colors ${
      isActive
        ? "bg-gradient-to-r from-blue-500 to-red-500 text-white" 
        : "text-gray-700 hover:bg-gray-100"
    }`}
  >
    {icon}
    <span className="text-lg">{label}</span>
  </Link>
);

export default Navbar;