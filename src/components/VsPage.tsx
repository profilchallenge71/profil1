import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Zap, Trophy, Clock, Trash2, Loader } from "lucide-react";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import BottomNav from "@/components/BottomNav";

interface Challenge {
  id: string;
  title: string;
  challenger_name: string;
  challenger_image_url: string;
  challenged_name: string;
  challenged_image_url: string;
  status: string;
  created_at: string;
  expires_at: string;
  updated_at: string;
  creator_device_fingerprint: string;
  challenger_vote_count: number;
  challenged_vote_count: number;
}

const VsPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [activeChallenges, setActiveChallenges] = useState<Challenge[]>([]);
  const [pastChallenges, setPastChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<{[key: string]: string}>({});
  const [deletedChallenges, setDeletedChallenges] = useState<string[]>([]);

  useEffect(() => {
    fetchChallenges();
    const listeners = setupRealtimeListeners();
    
    // إنشاء مؤقت لحذف التحديات القديمة كل ساعة
    const cleanupTimer = setInterval(() => {
      removeOldChallenges();
    }, 60 * 60 * 1000); // كل ساعة
    
    return () => {
      listeners.unsubscribe();
      clearInterval(cleanupTimer);
    };
  }, []);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    
    activeChallenges.forEach(challenge => {
      if (challenge.status === 'active') {
        const timer = setInterval(() => updateTimeForChallenge(challenge), 1000);
        timers.push(timer);
      }
    });

    return () => {
      timers.forEach(timer => clearInterval(timer));
    };
  }, [activeChallenges]);

  const setupRealtimeListeners = () => {
    const challengesListener = supabase
      .channel('challenges-channel')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'challenges'
      }, (payload) => {
        if (payload.eventType === 'DELETE') {
          handleChallengeDeleted(payload.old.id);
        } else {
          fetchChallenges();
        }
      })
      .subscribe();

    return {
      unsubscribe: () => {
        challengesListener.unsubscribe();
      }
    };
  };

  const handleChallengeDeleted = (deletedId: string) => {
    setActiveChallenges(prev => 
      prev.filter(ch => ch.id !== deletedId)
    );
    setPastChallenges(prev => 
      prev.filter(ch => ch.id !== deletedId)
    );
    
    setTimeLeft(prev => {
      const updated = { ...prev };
      delete updated[deletedId];
      return updated;
    });
  };

  const updateTimeForChallenge = (challenge: Challenge) => {
    const now = new Date().getTime();
    const expiry = new Date(challenge.expires_at).getTime();
    const difference = expiry - now;

    if (difference > 0) {
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      
      setTimeLeft(prev => ({
        ...prev,
        [challenge.id]: `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      }));
    } else {
      setTimeLeft(prev => ({
        ...prev,
        [challenge.id]: "00:00:00"
      }));
      
      supabase
        .from('challenges')
        .update({ status: 'ended' })
        .eq('id', challenge.id)
        .then(() => {
          fetchChallenges();
        });
    }
  };

  // إزالة التحديات المنتهية لأكثر من 24 ساعة
  const removeOldChallenges = () => {
    const now = new Date();
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    
    setPastChallenges(prev => 
      prev.filter(challenge => {
        const endedAt = new Date(challenge.expires_at);
        return endedAt > twentyFourHoursAgo;
      })
    );
  };

  const fetchChallenges = async () => {
    try {
      setLoading(true);
      const { data: challenges, error } = await supabase
        .from('challenges')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const now = new Date();
      const active: Challenge[] = [];
      const past: Challenge[] = [];

      // احسب وقت 24 ساعة مضت
      const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

      for (const challenge of challenges) {
        // تخطي التحديات المحذوفة
        if (deletedChallenges.includes(challenge.id)) continue;
        
        const challengeExpiry = new Date(challenge.expires_at);
        
        if (challenge.status === 'active' && challengeExpiry > now) {
          active.push(challenge);
        } 
        else if (challenge.status === 'ended' || challengeExpiry <= now) {
          // إضافة فقط التحديات المنتهية في آخر 24 ساعة
          if (challengeExpiry > twentyFourHoursAgo) {
            past.push(challenge);
          }
        }
      }

      setActiveChallenges(active);
      setPastChallenges(past);
      
      // تحديث الوقت المتبقي لكل تحدي نشط
      active.forEach(challenge => {
        updateTimeForChallenge(challenge);
      });
    } catch (error) {
      console.error('Error fetching challenges:', error);
      toast({
        title: "خطأ",
        description: "فشل في تحميل التحديات",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalVotes = (challenge: Challenge) => {
    return challenge.challenger_vote_count + challenge.challenged_vote_count;
  };

  const calculatePercentage = (votes: number, total: number) => {
    return total > 0 ? Math.round((votes / total) * 100) : 0;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // دالة الحذف مع إخفاء فوري
  const deleteChallenge = async (challengeId: string) => {
    setDeletingId(challengeId);
    
    // إخفاء التحدي فورياً
    setDeletedChallenges(prev => [...prev, challengeId]);
    setActiveChallenges(prev => prev.filter(c => c.id !== challengeId));
    setPastChallenges(prev => prev.filter(c => c.id !== challengeId));
    
    // حذف التحدي من قاعدة البيانات في الخلفية
    try {
      // 1. حذف جميع الأصوات المرتبطة بالتحدي
      await supabase
        .from('votes')
        .delete()
        .eq('challenge_id', challengeId);

      // 2. حذف جميع روابط المشاركة المرتبطة بالتحدي
      await supabase
        .from('challenge_share_urls')
        .delete()
        .eq('challenge_id', challengeId);

      // 3. حذف التحدي نفسه
      await supabase
        .from('challenges')
        .delete()
        .eq('id', challengeId);

      // تحديث localStorage
      const createdChallenges = JSON.parse(localStorage.getItem('createdChallenges') || '[]');
      const updatedChallenges = createdChallenges.filter((id: string) => id !== challengeId);
      localStorage.setItem('createdChallenges', JSON.stringify(updatedChallenges));
      
      toast({
        title: "تم الحذف",
        description: "تم حذف التحدي نهائياً",
      });
    } catch (error) {
      console.error('فشل في حذف التحدي:', error);
      // إذا فشل الحذف، نعيد التحدي للقائمة
      setDeletedChallenges(prev => prev.filter(id => id !== challengeId));
      fetchChallenges();
      
      toast({
        title: "خطأ",
        description: "لم يتم حذف التحدي. يرجى المحاولة مرة أخرى",
        variant: "destructive",
      });
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#f0f5ff] to-[#e6eeff] p-4 flex flex-col items-center justify-center font-cairo">
        <Loader className="w-12 h-12 text-blue-600 animate-spin" />
        <div className="text-black text-xl mt-4">جاري التحميل...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0f5ff] to-[#e6eeff] p-4 pb-24 font-cairo">
      <div className="max-w-md mx-auto">
        {/* Header مع زر إضافة جديد */}
        <div className="flex items-center justify-between pt-4 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-red-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">CD</span>
            </div>
            <span className="text-black text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text text-transparent">
              ClashDash
            </span>
          </div>
          
          <button 
            onClick={() => navigate('/start')}
            className="flex items-center bg-gradient-to-r from-blue-600 to-red-600 text-white py-2 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Plus className="mr-1" size={18} />
            <span className="font-bold">إضافة جديد</span>
          </button>
        </div>

        <h1 className="text-3xl font-extrabold text-center mb-8 text-transparent bg-gradient-to-r from-blue-600 to-red-600 bg-clip-text">
          تحديات الصراع
        </h1>

        {/* التحديات النشطة */}
        {activeChallenges.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="text-yellow-500 fill-yellow-400" size={24} />
              <h2 className="text-xl font-bold text-gray-800">التحديات النشطة</h2>
            </div>
            
            <div className="space-y-6">
              {activeChallenges.map(challenge => (
                <Card 
                  key={challenge.id}
                  className="border-0 rounded-2xl p-6 shadow-xl bg-white cursor-pointer"
                  onClick={() => navigate(`/challenge/${challenge.id}`)}
                >
                  <h3 className="text-xl font-extrabold text-center mb-6 text-gray-800">{challenge.title}</h3>
                  
                  <div className="flex items-center justify-between mb-8">
                    {/* المتحدي (الأحمر) */}
                    <div className="text-center w-[45%]">
                      <div className="w-full aspect-square mx-auto mb-3 flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-red-600 to-red-700 shadow-lg p-1">
                        <div className="w-full h-full bg-white rounded-lg overflow-hidden flex items-center justify-center">
                          <img 
                            src={challenge.challenger_image_url} 
                            alt={challenge.challenger_name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <h4 className="text-gray-800 font-bold mb-2 text-lg truncate">{challenge.challenger_name}</h4>
                      
                      <div className="text-center">
                        <div className="text-red-600 text-2xl font-extrabold">
                          {calculatePercentage(challenge.challenger_vote_count, calculateTotalVotes(challenge))}%
                        </div>
                        <div className="text-gray-700 text-sm">
                          {challenge.challenger_vote_count} أصوات
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-5xl animate-pulse text-yellow-400 drop-shadow-lg">⚡</div>
                    
                    <div className="text-center w-[45%]">
                      <div className="w-full aspect-square mx-auto mb-3 flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg p-1">
                        <div className="w-full h-full bg-white rounded-lg overflow-hidden flex items-center justify-center">
                          <img 
                            src={challenge.challenged_image_url} 
                            alt={challenge.challenged_name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <h4 className="text-gray-800 font-bold mb-2 text-lg truncate">{challenge.challenged_name}</h4>
                      
                      <div className="text-center">
                        <div className="text-blue-600 text-2xl font-extrabold">
                          {calculatePercentage(challenge.challenged_vote_count, calculateTotalVotes(challenge))}%
                        </div>
                        <div className="text-gray-700 text-sm">
                          {challenge.challenged_vote_count} أصوات
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <div className="flex justify-between mb-2">
                      <div className="text-sm font-semibold text-red-600">
                        {calculatePercentage(challenge.challenger_vote_count, calculateTotalVotes(challenge))}%
                      </div>
                      <div className="text-sm font-semibold text-blue-600">
                        {calculatePercentage(challenge.challenged_vote_count, calculateTotalVotes(challenge))}%
                      </div>
                    </div>
                    
                    <div className="flex h-6 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                      <div 
                        className="bg-gradient-to-r from-red-600 to-red-500"
                        style={{ 
                          width: `${calculatePercentage(challenge.challenger_vote_count, calculateTotalVotes(challenge))}%` 
                        }}
                      />
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-blue-600"
                        style={{ 
                          width: `${calculatePercentage(challenge.challenged_vote_count, calculateTotalVotes(challenge))}%` 
                        }}
                      />
                    </div>
                    
                    <div className="flex justify-between mt-2 text-xs text-gray-500">
                      <span className="truncate max-w-[100px]">{challenge.challenger_name}</span>
                      <span className="truncate max-w-[100px] text-right">{challenge.challenged_name}</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center gap-3">
                    <div className="bg-gradient-to-r from-blue-600 to-red-600 text-white py-2 px-4 rounded-xl shadow-md w-[48%]">
                      <div className="text-sm font-medium">إجمالي الأصوات</div>
                      <div className="text-xl font-extrabold text-center">
                        {calculateTotalVotes(challenge)}
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-gray-800 to-black text-white py-2 px-4 rounded-xl shadow-md w-[48%]">
                      <div className="text-sm font-medium">الوقت المتبقي</div>
                      <div className="text-xl font-bold text-center">
                        {timeLeft[challenge.id] || "00:00:00"}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* التحديات المنتهية خلال آخر 24 ساعة */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="text-yellow-500 fill-yellow-400" size={24} />
            <h2 className="text-xl font-bold text-gray-800">تحديات اليوم المنتهية</h2>
          </div>
          
          {pastChallenges.length === 0 ? (
            <Card className="bg-white rounded-2xl p-6 text-center border-0 shadow-lg">
              <p className="text-gray-500 font-medium">لا توجد تحديات منتهية خلال آخر 24 ساعة</p>
            </Card>
          ) : (
            <div className="space-y-5">
              {pastChallenges.map(challenge => {
                const totalVotes = challenge.challenger_vote_count + challenge.challenged_vote_count;
                const challengerPercentage = calculatePercentage(
                  challenge.challenger_vote_count, 
                  totalVotes
                );
                
                const challengedPercentage = calculatePercentage(
                  challenge.challenged_vote_count, 
                  totalVotes
                );
                
                return (
                  <Card 
                    key={challenge.id}
                    className="border-0 rounded-2xl p-4 bg-white shadow-md relative"
                  >
                    {/* زر الحذف في الزاوية العلوية اليمنى */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteChallenge(challenge.id);
                      }}
                      disabled={deletingId === challenge.id}
                      className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1 rounded-full shadow-md z-10 w-8 h-8 flex items-center justify-center"
                    >
                      {deletingId === challenge.id ? (
                        <Loader className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                    
                    <div 
                      className="cursor-pointer pl-1 pr-8"
                      onClick={() => navigate(`/challenge/${challenge.id}`)}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-extrabold text-gray-800 truncate">{challenge.title}</h3>
                        <div className="text-gray-500 text-xs text-right">
                          <div>{formatDate(challenge.created_at)}</div>
                          <div className="mt-1 flex items-center justify-end">
                            <Clock className="mr-1" size={14} />
                            <span>منتهي</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-row items-center justify-between mb-3 gap-2">
                        <div className="flex flex-col items-center flex-1">
                          <div className="w-full aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-red-600 to-red-700 shadow p-1">
                            <div className="w-full h-full bg-white rounded-lg overflow-hidden">
                              <img 
                                src={challenge.challenger_image_url} 
                                alt={challenge.challenger_name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                          <div className="text-center mt-2">
                            <div className="text-sm font-semibold truncate">{challenge.challenger_name}</div>
                            <div className="text-red-600 text-xs font-bold">
                              {challengerPercentage}% ({challenge.challenger_vote_count})
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-2xl text-gray-400 mx-1">vs</div>
                        
                        <div className="flex flex-col items-center flex-1">
                          <div className="w-full aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-blue-600 to-blue-700 shadow p-1">
                            <div className="w-full h-full bg-white rounded-lg overflow-hidden">
                              <img 
                                src={challenge.challenged_image_url} 
                                alt={challenge.challenged_name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                          <div className="text-center mt-2">
                            <div className="text-sm font-semibold truncate">{challenge.challenged_name}</div>
                            <div className="text-blue-600 text-xs font-bold">
                              {challengedPercentage}% ({challenge.challenged_vote_count})
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                        <div 
                          className="bg-gradient-to-r from-red-600 to-red-500"
                          style={{ width: `${challengerPercentage}%` }}
                        />
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-blue-600"
                          style={{ width: `${challengedPercentage}%` }}
                        />
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default VsPage;