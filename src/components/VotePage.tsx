import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Home, Crown, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Challenge {
  id: string;
  challenger_name: string;
  challenger_image_url: string;
  challenged_name: string;
  challenged_image_url: string;
  title: string;
  status: string;
  expires_at: string;
}

interface Results {
  challenger: number;
  challenged: number;
}

const VotePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");
  const [isVoting, setIsVoting] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const [results, setResults] = useState<Results | null>(null);
  const [winner, setWinner] = useState<"challenger" | "challenged" | "tie" | null>(null);
  const [deviceFingerprint, setDeviceFingerprint] = useState("");

  useEffect(() => {
    const getOrCreateFingerprint = () => {
      const storedFingerprint = localStorage.getItem('deviceFingerprint');
      if (storedFingerprint) {
        return storedFingerprint;
      } else {
        const newFingerprint = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem('deviceFingerprint', newFingerprint);
        return newFingerprint;
      }
    };

    const fingerprint = getOrCreateFingerprint();
    setDeviceFingerprint(fingerprint);

    if (id) {
      fetchChallenge(fingerprint);
    }
  }, [id]);

  const fetchChallenge = async (fingerprint: string) => {
    const { data, error } = await supabase
      .from('challenges')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      toast({
        title: "خطأ",
        description: "لم يتم العثور على التحدي",
        variant: "destructive",
      });
      navigate('/');
    } else {
      setChallenge(data);
      setIsExpired(new Date() > new Date(data.expires_at));
      checkIfVoted(data.id, fingerprint);
    }
  };

  const checkIfVoted = async (challengeId: string, fingerprint: string) => {
    const { data, error } = await supabase
      .from('votes')
      .select('id')
      .eq('challenge_id', challengeId)
      .eq('voter_fingerprint', fingerprint)
      .maybeSingle();

    if (!error && data) {
      setHasVoted(true);
    }
  };

  useEffect(() => {
    if (challenge && challenge.status === 'active') {
      const timer = setInterval(() => {
        const now = new Date().getTime();
        const expiry = new Date(challenge.expires_at).getTime();
        const difference = expiry - now;

        if (difference > 0) {
          const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);
          setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
        } else {
          setTimeLeft("00:00:00");
          clearInterval(timer);
          setIsExpired(true);
          updateChallengeStatusToEnded();
        }
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [challenge]);

  useEffect(() => {
    if (challenge && challenge.status === 'ended') {
      fetchResults();
    }
  }, [challenge]);

  const updateChallengeStatusToEnded = async () => {
    if (!challenge) return;
    
    try {
      await supabase
        .from('challenges')
        .update({ status: 'ended' })
        .eq('id', challenge.id);
      
      setChallenge(prev => prev ? { ...prev, status: 'ended' } : null);
    } catch (error) {
      console.error('Error updating challenge status:', error);
    }
  };

  const fetchResults = async () => {
    if (!id) return;

    try {
      const { data: challengerData, error: challengerError } = await supabase
        .from('votes')
        .select('*', { count: 'exact' })
        .eq('challenge_id', id)
        .eq('candidate', 'challenger');

      const { data: challengedData, error: challengedError } = await supabase
        .from('votes')
        .select('*', { count: 'exact' })
        .eq('challenge_id', id)
        .eq('candidate', 'challenged');

      if (challengerError || challengedError) {
        throw new Error('Failed to fetch results');
      }

      const challengerCount = challengerData?.length || 0;
      const challengedCount = challengedData?.length || 0;

      setResults({
        challenger: challengerCount,
        challenged: challengedCount
      });

      if (challengerCount > challengedCount) {
        setWinner('challenger');
      } else if (challengedCount > challengerCount) {
        setWinner('challenged');
      } else {
        setWinner('tie');
      }
    } catch (error) {
      console.error('Error fetching results:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء جلب النتائج",
        variant: "destructive",
      });
    }
  };

  const handleVote = async (candidate: 'challenger' | 'challenged') => {
    if (hasVoted || !deviceFingerprint || !id) {
      toast({
        title: "تم التصويت مسبقاً",
        description: "لقد قمت بالتصويت في هذا التحدي من قبل",
        variant: "destructive",
      });
      return;
    }

    setIsVoting(true);

    try {
      const { error } = await supabase
        .from('votes')
        .insert({
          challenge_id: id,
          candidate: candidate,
          voter_fingerprint: deviceFingerprint
        });

      if (error) throw error;

      setHasVoted(true);
      toast({
        title: "تم التصويت",
        description: "شكراً لك على التصويت!",
      });
    } catch (error) {
      console.error('Error voting:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء التصويت",
        variant: "destructive",
      });
    } finally {
      setIsVoting(false);
    }
  };

  if (!challenge) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center font-cairo">
        <div className="text-black text-xl">جاري التحميل...</div>
      </div>
    );
  }

  if (challenge.status === 'pending') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center font-cairo">
        <Card className="p-8 bg-gray-50 border-2 border-gray-300 text-center">
          <h2 className="text-black text-xl font-bold mb-4">التحدي غير متاح</h2>
          <p className="text-gray-700 mb-4">هذا التحدي لم يبدأ بعد أو انتهى</p>
          <Button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6"
          >
            العودة للرئيسية
          </Button>
        </Card>
      </div>
    );
  }

  // Result Display with Golden Frame and Stars
  if (challenge.status === 'ended' && results && winner) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 p-4 relative overflow-hidden font-cairo">
        {/* Golden Stars Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-yellow-400 animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 24 + 12}px`,
                opacity: Math.random() * 0.5 + 0.3,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              ★
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto pt-8 relative z-10 px-2">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-black font-bold py-3 px-6 rounded-full inline-block">
              <h1 className="text-xl md:text-2xl">نتائج التحدي</h1>
            </div>
            <h2 className="text-white text-xl md:text-2xl font-bold mt-4">{challenge.title}</h2>
          </div>

          {/* Result Cards - Compact and in one row */}
          <div className="flex flex-row justify-center items-stretch gap-2 md:gap-4 w-full max-w-4xl mx-auto mb-6 overflow-x-hidden">
            {/* Challenged Card */}
            <div className="w-1/2 max-w-[160px] md:max-w-xs">
              <Card 
                className={`p-2 md:p-4 text-center transition-all h-full ${
                  winner === 'challenged' 
                    ? 'border-4 border-yellow-400 shadow-[0_0_15px_rgba(255,215,0,0.7)]' 
                    : 'border-2 border-white/50'
                }`}
              >
                <div className="relative h-full flex flex-col">
                  <div className="aspect-[3/4] w-full rounded-xl overflow-hidden mx-auto mb-2 md:mb-3 border-4 border-blue-500">
                    <img 
                      src={challenge.challenged_image_url} 
                      alt={challenge.challenged_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {winner === 'challenged' && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Crown className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 fill-yellow-400 animate-bounce" />
                    </div>
                  )}
                  
                  <h3 className="text-white font-bold text-sm md:text-lg mb-1 truncate">{challenge.challenged_name}</h3>
                  <div className="text-white text-sm md:text-lg font-bold bg-blue-600 py-1 px-2 md:px-4 rounded-full inline-block mt-auto">
                    {results.challenged} صوت
                  </div>
                </div>
              </Card>
            </div>

            {/* Challenger Card */}
            <div className="w-1/2 max-w-[160px] md:max-w-xs">
              <Card 
                className={`p-2 md:p-4 text-center transition-all h-full ${
                  winner === 'challenger' 
                    ? 'border-4 border-yellow-400 shadow-[0_0_15px_rgba(255,215,0,0.7)]' 
                    : 'border-2 border-white/50'
                }`}
              >
                <div className="relative h-full flex flex-col">
                  <div className="aspect-[3/4] w-full rounded-xl overflow-hidden mx-auto mb-2 md:mb-3 border-4 border-red-500">
                    <img 
                      src={challenge.challenger_image_url} 
                      alt={challenge.challenger_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {winner === 'challenger' && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Crown className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 fill-yellow-400 animate-bounce" />
                    </div>
                  )}
                  
                  <h3 className="text-white font-bold text-sm md:text-lg mb-1 truncate">{challenge.challenger_name}</h3>
                  <div className="text-white text-sm md:text-lg font-bold bg-red-600 py-1 px-2 md:px-4 rounded-full inline-block mt-auto">
                    {results.challenger} صوت
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Winner Announcement */}
          <div className="text-center mb-6">
            {winner !== 'tie' ? (
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold text-sm md:text-lg py-2 px-4 rounded-full inline-block">
                الفائز هو: {winner === 'challenger' ? challenge.challenger_name : challenge.challenged_name}
              </div>
            ) : (
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold text-sm md:text-lg py-2 px-4 rounded-full inline-block">
                التعادل! لا يوجد فائز
              </div>
            )}
          </div>

          {/* Home Button */}
          <div className="text-center">
            <Button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-700 hover:to-red-700 text-white font-bold py-3 px-8 rounded-lg"
            >
              <Home className="mr-2" /> العودة للرئيسية
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Active Challenge View
  return (
    <div className="min-h-screen bg-white p-4 font-cairo">
      <div className="max-w-4xl mx-auto pt-4 px-2">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-2xl p-4 border-2 border-purple-700 max-w-md mx-auto">
            <h1 className="text-white text-base md:text-xl font-bold mb-2">{challenge.title}</h1>
            {!isExpired && (
              <div className="text-yellow-300 text-sm md:text-lg font-mono font-bold">{timeLeft}</div>
            )}
          </div>
        </div>

        {/* Vote Cards - Compact and in one row */}
        <div className="flex flex-row justify-center items-stretch gap-2 md:gap-4 w-full max-w-2xl mx-auto mb-6 overflow-x-hidden">
          {/* Challenged Card (Blue) */}
          <div className="w-1/2 max-w-[160px] md:max-w-xs">
            <Card 
              className={`bg-gradient-to-b from-blue-500 to-blue-700 border-4 border-blue-600 p-2 md:p-4 text-center cursor-pointer transition-transform h-full ${
                !hasVoted && !isExpired ? 'hover:scale-105 active:scale-95' : 'cursor-not-allowed opacity-75'
              }`}
              onClick={() => !hasVoted && !isExpired && !isVoting && handleVote('challenged')}
            >
              <div className="aspect-[3/4] w-full bg-white rounded-xl mx-auto mb-2 md:mb-3 overflow-hidden border-4 border-white">
                <img 
                  src={challenge.challenged_image_url} 
                  alt={challenge.challenged_name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-white font-bold text-sm md:text-lg mb-1 truncate">{challenge.challenged_name}</h3>
              <Button
                disabled={hasVoted || isExpired || isVoting}
                className="bg-white text-blue-700 hover:bg-gray-100 font-bold border-2 border-white w-full py-2 text-sm md:text-base"
              >
                {isVoting ? "جاري التصويت..." : "تصويت"}
              </Button>
            </Card>
          </div>

          {/* Challenger Card (Red) */}
          <div className="w-1/2 max-w-[160px] md:max-w-xs">
            <Card 
              className={`bg-gradient-to-b from-red-500 to-red-700 border-4 border-red-600 p-2 md:p-4 text-center cursor-pointer transition-transform h-full ${
                !hasVoted && !isExpired ? 'hover:scale-105 active:scale-95' : 'cursor-not-allowed opacity-75'
              }`}
              onClick={() => !hasVoted && !isExpired && !isVoting && handleVote('challenger')}
            >
              <div className="aspect-[3/4] w-full bg-white rounded-xl mx-auto mb-2 md:mb-3 overflow-hidden border-4 border-white">
                <img 
                  src={challenge.challenger_image_url} 
                  alt={challenge.challenger_name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-white font-bold text-sm md:text-lg mb-1 truncate">{challenge.challenger_name}</h3>
              <Button
                disabled={hasVoted || isExpired || isVoting}
                className="bg-white text-red-700 hover:bg-gray-100 font-bold border-2 border-white w-full py-2 text-sm md:text-base"
              >
                {isVoting ? "جاري التصويت..." : "تصويت"}
              </Button>
            </Card>
          </div>
        </div>

        {/* Challenge Banner - Added below the cards */}
        <div className="bg-white rounded-2xl shadow-lg max-w-2xl mx-auto mb-6 p-4 md:p-6 text-center">
          {/* Title above the button */}
          <h2 className="text-black font-bold text-base md:text-xl mb-4">
            مستعد للتحدي ، ابدأ تحديك الآن
          </h2>
          
          {/* Smaller green button */}
          <Button
            onClick={() => window.open('https://profile-ch.vercel.app/', '_blank')}
            className="bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 text-white font-bold py-2 px-6 rounded-full text-sm md:text-base w-full max-w-[200px] shadow-md"
          >
            ابدأ
          </Button>
        </div>

        {/* Status Messages */}
        {hasVoted && (
          <Card className="p-4 bg-gradient-to-r from-green-600 to-green-700 text-center mb-4 max-w-md mx-auto">
            <div className="flex flex-col items-center">
              <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-white mb-2" />
              <p className="text-white font-bold text-sm md:text-base">شكراً لك على التصويت!</p>
              <p className="text-yellow-200 text-xs md:text-sm mt-1">سيتم إعلان النتيجة بعد انتهاء التحدي</p>
            </div>
          </Card>
        )}

        {isExpired && (
          <Card className="p-4 bg-gradient-to-r from-orange-600 to-orange-700 text-center mb-4 max-w-md mx-auto">
            <p className="text-white font-bold text-sm md:text-base">انتهى وقت التحدي</p>
            <p className="text-yellow-200 text-xs md:text-sm mt-1">جاري حساب النتائج...</p>
          </Card>
        )}

        {/* Home Button */}
        <div className="text-center">
          <Button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-700 hover:to-red-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg"
          >
            <Home className="mr-2" /> العودة للرئيسية
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VotePage;