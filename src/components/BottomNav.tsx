import { Home, Plus, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BottomNav = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex justify-around items-center p-3 max-w-md mx-auto">
        {/* الزر الأول: جديد (تم نقله إلى مكان Home السابق) */}
        <button 
          onClick={() => navigate('/start')} 
          className="flex flex-col items-center"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-red-500 rounded-full flex items-center justify-center shadow-md">
            <Plus className="text-white" size={24} />
          </div>
          <span className="text-xs mt-1 text-gray-600">جديد</span>
        </button>

        {/* الزر الثاني: Vs (بقي في مكانه) */}
        <button 
          onClick={() => navigate('/vs')} 
          className="flex flex-col items-center"
        >
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center shadow-md">
            <Zap className="text-white" size={24} />
          </div>
          <span className="text-xs mt-1 text-gray-600">Vs</span>
        </button>

        {/* الزر الثالث: رئيسية (تم نقله إلى مكان جديد السابق) */}
        <button 
          onClick={() => navigate('/')} 
          className="flex flex-col items-center"
        >
          <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-md">
            <Home className="text-white" size={24} />
          </div>
          <span className="text-xs mt-1 text-gray-600">رئيسية</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;