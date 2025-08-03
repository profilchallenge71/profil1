import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Home, Plus } from "lucide-react";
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

interface VoteResults {
  challenger_votes: number;
  challenged_votes: number;
  total_votes: number;
}

const ResultsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [results, setResults] = useState<VoteResults | null>(null);

  useEffect(() => {
    if (id) {
      fetchChallenge();
      fetchResults();
    }
  }, [id]);

  const fetchChallenge = async () => {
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
    }
  };

  const fetchResults = async () => {
    const { data, error } = await supabase
      .rpc('get_challenge_votes', { challenge_uuid: id });

    if (!error && data && data.length > 0) {
      setResults(data[0]);
    } else {
      setResults({ challenger_votes: 0, challenged_votes: 0, total_votes: 0 });
    }
  };

  if (!challenge || !results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center">
        <div className="text-white text-xl">جاري التحميل...</div>
      </div>
    );
  }

  const challengerPercentage = results.total_votes > 0 
    ? Math.round((results.challenger_votes / results.total_votes) * 100) 
    : 0;
  const challengedPercentage = results.total_votes > 0 
    ? Math.round((results.challenged_votes / results.total_votes) * 100) 
    : 0;

  const winner = results.challenger_votes > results.challenged_votes ? 'challenger' : 'challenged';
  const isDraw = results.challenger_votes === results.challenged_votes;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 p-4">
      <div className="max-w-md mx-auto pt-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-[#FFD700] text-4xl font-bold mb-2">مبروك!</h1>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <h2 className="text-white text-xl font-bold">{challenge.title}</h2>
          </div>
        </div>

        {/* Winner Cards */}
        <div className="space-y-4 mb-6">
          {/* Challenger Card (Red) */}
          <Card className={`bg-gradient-to-br from-red-500 to-red-700 p-6 text-center border-none ${
            winner === 'challenger' && !isDraw ? 'ring-4 ring-[#FFD700]' : ''
          }`}>
            <div className={`${
              winner === 'challenger' && !isDraw ? 'w-40 h-40' : 'w-32 h-32'
            } bg-white/20 rounded-2xl mx-auto mb-4 flex items-center justify-center overflow-hidden transition-all`}>
              <img 
                src={challenge.challenger_image_url} 
                alt={challenge.challenger_name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">{challenge.challenger_name}</h3>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-white text-lg font-bold mb-1">
                {results.challenger_votes} أصوات
              </div>
              <div className="text-white text-3xl font-bold">
                {challengerPercentage}%
              </div>
            </div>
          </Card>

          {/* Lightning Bolt */}
          <div className="text-center">
            <div className="inline-block bg-[#FFD700] w-12 h-12 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl">⚡</span>
            </div>
          </div>

          {/* Challenged Card (Blue) */}
          <Card className={`bg-gradient-to-br from-blue-500 to-blue-700 p-6 text-center border-none ${
            winner === 'challenged' && !isDraw ? 'ring-4 ring-[#FFD700]' : ''
          }`}>
            <div className={`${
              winner === 'challenged' && !isDraw ? 'w-40 h-40' : 'w-32 h-32'
            } bg-white/20 rounded-2xl mx-auto mb-4 flex items-center justify-center overflow-hidden transition-all`}>
              <img 
                src={challenge.challenged_image_url} 
                alt={challenge.challenged_name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">{challenge.challenged_name}</h3>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-white text-lg font-bold mb-1">
                {results.challenged_votes} أصوات
              </div>
              <div className="text-white text-3xl font-bold">
                {challengedPercentage}%
              </div>
            </div>
          </Card>
        </div>

        {/* Winner Announcement */}
        <Card className="p-6 bg-white/10 backdrop-blur-md border border-white/20 text-center mb-6">
          {isDraw ? (
            <div>
              <h2 className="text-[#FFD700] text-2xl font-bold mb-2">تعادل!</h2>
              <p className="text-white">كلاكما رائع!</p>
            </div>
          ) : (
            <div>
              <h2 className="text-[#FFD700] text-2xl font-bold mb-2">الفائز</h2>
              <p className="text-white text-xl font-bold">
                {winner === 'challenger' ? challenge.challenger_name : challenge.challenged_name}
              </p>
              <p className="text-white/80 text-sm mt-2">
                {results.total_votes} صوت إجمالي
              </p>
            </div>
          )}
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 mb-8">
          <Button
            onClick={() => navigate('/')}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-6 text-lg"
          >
            تحدي جديد
          </Button>
          
          <Button
            onClick={() => navigator.share?.({
              title: 'ClashDash - نتائج التحدي',
              text: `شاهد نتائج التحدي: ${challenge.title}`,
              url: window.location.href,
            })}
            variant="outline"
            className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20 py-6 text-lg"
          >
            مشاركة النتائج
          </Button>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
          <Button
            onClick={() => navigate('/')}
            className="w-14 h-14 bg-black/20 rounded-full flex items-center justify-center"
          >
            <Plus className="text-white" size={28} />
          </Button>
          <span className="text-white text-xl font-bold">VS</span>
          <Button
            onClick={() => navigate('/')}
            className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center"
          >
            <Home className="text-white" size={28} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;