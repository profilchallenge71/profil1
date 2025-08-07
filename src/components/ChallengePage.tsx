import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Upload, Copy, Share, ZoomIn, ZoomOut, RotateCw } from "lucide-react";
import Cropper, { Area } from "react-easy-crop";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import BottomNav from "@/components/BottomNav";

interface Challenge {
  id: string;
  challenger_name: string;
  challenger_image_url: string;
  challenged_name?: string;
  challenged_image_url?: string;
  title: string;
  status: string;
  expires_at: string;
  created_at: string;
}

interface Votes {
  challenger_votes: number;
  challenged_votes: number;
}

const ChallengePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [challengedName, setChallengedName] = useState("");
  const [challengedImage, setChallengedImage] = useState<File | null>(null);
  const [challengedImagePreview, setChallengedImagePreview] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");
  const [showImageEditor, setShowImageEditor] = useState(false);
  const [votes, setVotes] = useState<Votes>({ challenger_votes: 0, challenged_votes: 0 });
  const [inviteLink, setInviteLink] = useState("");
  const [isCreator, setIsCreator] = useState(false);

  // محرر الصور الجديد
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

  // حساب النسبة المئوية للأصوات
  const totalVotes = votes.challenger_votes + votes.challenged_votes;
  const challengerPercentage = totalVotes > 0 
    ? Math.round((votes.challenger_votes / totalVotes) * 100) 
    : 0;
  const challengedPercentage = totalVotes > 0 
    ? Math.round((votes.challenged_votes / totalVotes) * 100) 
    : 0;

  useEffect(() => {
    if (id) {
      fetchChallenge();
      fetchVotes();
      generateInviteLink();
    }
  }, [id]);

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
          updateChallengeStatusToEnded();
        }
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [challenge]);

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
      
      // التحقق مما إذا كان المستخدم هو منشئ التحدي
      const createdChallenges = JSON.parse(localStorage.getItem('createdChallenges') || '[]');
      if (createdChallenges.includes(data.id)) {
        setIsCreator(true);
      }
    }
  };

  const fetchVotes = async () => {
    if (!id) return;
    
    try {
      const { count: challengerCount } = await supabase
        .from('votes')
        .select('*', { count: 'exact' })
        .eq('challenge_id', id)
        .eq('candidate', 'challenger');

      const { count: challengedCount } = await supabase
        .from('votes')
        .select('*', { count: 'exact' })
        .eq('challenge_id', id)
        .eq('candidate', 'challenged');

      setVotes({
        challenger_votes: challengerCount || 0,
        challenged_votes: challengedCount || 0
      });
    } catch (error) {
      console.error('Error fetching votes:', error);
    }
  };

  const generateInviteLink = () => {
    const link = `${window.location.origin}/challenge/${id}`;
    setInviteLink(link);
    return link;
  };

  const updateChallengeStatusToEnded = async () => {
    if (!challenge) return;
    
    try {
      await supabase
        .from('challenges')
        .update({ status: 'ended' })
        .eq('id', challenge.id);
    } catch (error) {
      console.error('Error updating challenge status:', error);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setChallengedImage(file);
      setShowImageEditor(true);
      
      // إنشاء معاينة للصورة
      const reader = new FileReader();
      reader.onload = () => {
        setChallengedImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = (croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const handleImageEditorSave = async () => {
    if (!croppedAreaPixels || !challengedImagePreview) return;

    try {
      const image = new Image();
      image.src = challengedImagePreview;

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // تحديد أبعاد الصورة النهائية بنسبة 3:4
      canvas.width = 300;
      canvas.height = 400;

      // حساب نسبة القطع
      const scaleX = image.width / (image.naturalWidth || 1);
      const scaleY = image.height / (image.naturalHeight || 1);
      const cropX = croppedAreaPixels.x / scaleX;
      const cropY = croppedAreaPixels.y / scaleY;
      const cropWidth = croppedAreaPixels.width / scaleX;
      const cropHeight = croppedAreaPixels.height / scaleY;

      // تدوير الصورة
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.translate(-canvas.width / 2, -canvas.height / 2);

      // رسم الصورة مع التكبير والتدوير
      ctx.drawImage(
        image,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
        0,
        0,
        canvas.width,
        canvas.height
      );

      // تحويل إلى Blob
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], "edited-image.png", { type: "image/png" });
          setChallengedImage(file);
          
          const reader = new FileReader();
          reader.onload = (e) => {
            setChallengedImagePreview(e.target?.result as string);
          };
          reader.readAsDataURL(file);
          setShowImageEditor(false);
        }
      }, 'image/png');
    } catch (error) {
      console.error('Error processing image:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء معالجة الصورة",
        variant: "destructive",
      });
    }
  };

  const handleImageEditorCancel = () => {
    setShowImageEditor(false);
    setChallengedImage(null);
    setChallengedImagePreview("");
  };

  const uploadImageToSupabase = async (file: File): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('challenge-images')
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage
      .from('challenge-images')
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleAcceptChallenge = async () => {
    if (!challengedName || !challengedImage) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول ورفع صورة",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    try {
      const challengedImageUrl = await uploadImageToSupabase(challengedImage);

      const { error } = await supabase
        .from('challenges')
        .update({
          challenged_name: challengedName,
          challenged_image_url: challengedImageUrl,
          status: 'active',
          expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        })
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "تم قبول التحدي",
        description: "تم قبول التحدي بنجاح! بدأ العد التنازلي",
      });

      fetchChallenge();
    } catch (error) {
      console.error('Error accepting challenge:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء قبول التحدي",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const copyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast({
        title: "تم النسخ",
        description: "تم نسخ الرابط بنجاح",
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل في نسخ الرابط",
        variant: "destructive",
      });
    }
  };

  const shareInviteLink = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'ClashDash - دعوة لتحدي',
          text: 'تمت دعوتك لتحدي على ClashDash!',
          url: inviteLink,
        });
      } else {
        copyToClipboard(inviteLink);
      }
    } catch (error) {
      console.error('Sharing failed:', error);
      copyToClipboard(inviteLink);
    }
  };

  const shareVoteLink = async () => {
    const voteUrl = `${window.location.origin}/vote/${id}`;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'ClashDash - تحدي',
          text: 'صوت في هذا التحدي!',
          url: voteUrl,
        });
      } else {
        copyToClipboard(voteUrl);
      }
    } catch (error) {
      console.error('Sharing failed:', error);
      copyToClipboard(voteUrl);
    }
  };

  if (showImageEditor && challengedImagePreview) {
    return (
      <div className="min-h-screen bg-white p-4 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto bg-white rounded-xl shadow-lg p-4">
          <h2 className="text-xl font-bold text-center mb-4">تحرير الصورة</h2>
          
          <div className="relative w-full h-96 bg-gray-100 rounded-lg overflow-hidden">
            <Cropper
              image={challengedImagePreview}
              crop={crop}
              zoom={zoom}
              rotation={rotation}
              aspect={3 / 4} // نسبة 3:4
              onCropChange={setCrop}
              onCropComplete={onCropComplete}
              onZoomChange={setZoom}
              onRotationChange={setRotation}
              showGrid={false}
              objectFit="horizontal-cover"
            />
          </div>
          
          <div className="mt-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setZoom(prev => Math.max(0.5, prev - 0.1))}
                className="p-2 bg-gray-200 rounded-full"
              >
                <ZoomOut className="w-5 h-5" />
              </button>
              
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.1"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              
              <button 
                onClick={() => setZoom(prev => Math.min(3, prev + 0.1))}
                className="p-2 bg-gray-200 rounded-full"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <RotateCw className="w-5 h-5" />
              <input
                type="range"
                min="0"
                max="360"
                value={rotation}
                onChange={(e) => setRotation(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-sm w-10">{rotation}°</span>
            </div>
          </div>
          
          <div className="mt-6 flex justify-between">
            <Button
              onClick={handleImageEditorCancel}
              className="bg-gray-500 hover:bg-gray-600 text-white"
            >
              إلغاء
            </Button>
            <Button
              onClick={handleImageEditorSave}
              className="bg-green-500 hover:bg-green-600 text-white"
            >
              حفظ الصورة
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!challenge) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center">
        <div className="text-white text-xl">جاري التحميل...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-4 pb-24 font-cairo">
      <div className="max-w-2xl mx-auto pt-4 md:pt-8">
        <div className="text-center mb-4 md:mb-6">
          <div className="flex items-center justify-center mb-2 md:mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-blue-500 to-red-500 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm md:text-lg">CD</span>
              </div>
              <span className="text-black text-xl md:text-2xl font-bold">clash dash</span>
            </div>
          </div>
          
          <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-4 border border-gray-200 shadow-sm">
            <h1 className="text-black text-xl md:text-2xl font-bold">{challenge.title}</h1>
          </div>
        </div>

        {/* رابط الدعوة للمنشئ فقط في حالة الانتظار */}
        {isCreator && challenge.status === 'waiting' && (
          <div className="bg-green-100 border border-green-300 rounded-xl md:rounded-2xl p-3 md:p-4 mb-4 md:mb-6">
            <div className="flex flex-col items-center">
              <p className="text-green-700 font-bold text-sm md:text-base mb-1 md:mb-2">تم إنشاء التحدي بنجاح!</p>
              <p className="text-green-600 text-xs md:text-sm mb-2 md:mb-4">شارك هذا الرابط مع صديقك:</p>
              
              <div className="flex items-center w-full">
                <Input
                  value={inviteLink}
                  readOnly
                  className="bg-white border border-gray-300 flex-1 text-xs md:text-base h-8 md:h-10"
                />
                <Button 
                  variant="outline"
                  size="icon"
                  onClick={() => copyToClipboard(inviteLink)}
                  className="ml-1 h-8 w-8 md:h-10 md:w-10"
                >
                  <Copy className="w-3 h-3 md:w-4 md:h-4" />
                </Button>
                <Button
                  onClick={shareInviteLink}
                  className="ml-1 h-8 text-xs px-2 md:h-10 md:text-base md:px-4"
                >
                  <Share className="mr-1 w-3 h-3 md:mr-2 md:w-4 md:h-4" /> مشاركة
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-row items-center justify-center gap-2 md:gap-4 mb-4 md:mb-8">
          {/* بطاقة المتحدي (اليسار) */}
          <div className="w-[45%] min-w-[140px] max-w-[200px]">
            <Card className="bg-red-500 p-3 md:p-6 text-center border-none rounded-xl md:rounded-2xl aspect-[3/4] flex flex-col shadow-lg">
              <div className="flex-1 flex flex-col">
                <div className="w-full h-[60%] bg-white/20 rounded-xl md:rounded-2xl mx-auto mb-2 md:mb-4 flex items-center justify-center overflow-hidden">
                  <img 
                    src={challenge.challenger_image_url} 
                    alt={challenge.challenger_name}
                    className="w-full h-full object-cover rounded-xl md:rounded-2xl"
                  />
                </div>
                <h3 className="text-white font-bold text-sm md:text-lg mb-1 md:mb-2 truncate px-1">{challenge.challenger_name}</h3>
                
                <div className="mt-auto">
                  <div className="bg-white/20 rounded md:rounded-lg py-1 px-2 md:py-2 md:px-4 inline-block">
                    <span className="text-white font-bold text-xs md:text-base">
                      {votes.challenger_votes}
                    </span>
                  </div>
                  <div className="text-white text-xs md:text-sm mt-1 font-bold">
                    {challengerPercentage}%
                  </div>
                  {challenge.status === 'active' && (
                    <Button 
                      className="bg-white/20 hover:bg-white/30 text-white border-white/30 px-1 py-1 md:px-4 md:py-2 rounded md:rounded-lg mt-1 md:mt-3 w-full text-xs md:text-sm"
                      onClick={() => navigate(`/vote/${id}`)}
                    >
                      تصويت
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </div>

          <div className="text-3xl md:text-6xl mx-1 md:mx-2 animate-pulse">⚡</div>

          {/* بطاقة المتحدى (اليمين) - نفس حجم اليسار */}
          <div className="w-[45%] min-w-[140px] max-w-[200px]">
            <Card className="p-3 md:p-6 text-center border-none rounded-xl md:rounded-2xl aspect-[3/4] flex flex-col shadow-lg bg-blue-500">
              {challenge.status === 'waiting' ? (
                !isCreator ? ( // المستخدم ليس المنشئ (المدعو)
                  <div className="flex flex-col h-full">
                    <div 
                      className="w-full h-[60%] bg-white/20 rounded-xl md:rounded-2xl mx-auto mb-2 flex items-center justify-center cursor-pointer border-2 border-dashed border-white/50"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {challengedImagePreview ? (
                        <img 
                          src={challengedImagePreview} 
                          alt="Preview"
                          className="w-full h-full object-cover rounded-xl md:rounded-2xl"
                        />
                      ) : (
                        <div className="flex flex-col items-center text-white/60">
                          <Upload className="w-8 h-8 md:w-12 md:h-12 mb-2" />
                          <span className="text-xs">(نسبة 3:4)</span>
                        </div>
                      )}
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="mt-auto">
                      <Input
                        value={challengedName}
                        onChange={(e) => setChallengedName(e.target.value)}
                        placeholder="اسمك"
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-center py-1 md:py-2 text-xs md:text-sm h-8 md:h-10"
                      />
                      <Button
                        onClick={handleAcceptChallenge}
                        disabled={isUploading || !challengedName || !challengedImage}
                        className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30 py-1 md:py-2 mt-2 flex items-center justify-center text-xs md:text-sm"
                        variant="outline"
                      >
                        {isUploading ? "جاري القبول..." : "قبول التحدي"}
                      </Button>
                    </div>
                  </div>
                ) : ( // المستخدم هو المنشئ
                  <div className="flex flex-col items-center justify-center h-full">
                    <div className="bg-white/20 rounded-xl md:rounded-2xl w-full h-[60%] flex items-center justify-center mb-2">
                      <p className="text-white text-xs md:text-sm text-center px-1">في انتظار قبول التحدي</p>
                    </div>
                    <p className="text-white text-xs md:text-sm">شارك الرابط مع صديقك</p>
                  </div>
                )
              ) : (
                <div className="flex-1 flex flex-col">
                  <div className="w-full h-[60%] bg-white/20 rounded-xl md:rounded-2xl mx-auto mb-2 md:mb-4 flex items-center justify-center overflow-hidden">
                    {challenge.challenged_image_url ? (
                      <img 
                        src={challenge.challenged_image_url} 
                        alt={challenge.challenged_name}
                        className="w-full h-full object-cover rounded-xl md:rounded-2xl"
                      />
                    ) : (
                      <div className="text-white text-xs md:text-sm">لا توجد صورة</div>
                    )}
                  </div>
                  <h3 className="text-white font-bold text-sm md:text-lg mb-1 md:mb-2 truncate px-1">{challenge.challenged_name || "لم يقبل بعد"}</h3>
                  
                  <div className="mt-auto">
                    <div className="bg-white/20 rounded md:rounded-lg py-1 px-2 md:py-2 md:px-4 inline-block">
                      <span className="text-white font-bold text-xs md:text-base">
                        {votes.challenged_votes}
                      </span>
                    </div>
                    <div className="text-white text-xs md:text-sm mt-1 font-bold">
                      {challengedPercentage}%
                    </div>
                    {challenge.status === 'active' && (
                      <Button 
                        className="bg-white/20 hover:bg-white/30 text-white border-white/30 px-1 py-1 md:px-4 md:py-2 rounded md:rounded-lg mt-1 md:mt-3 w-full text-xs md:text-sm"
                        onClick={() => navigate(`/vote/${id}`)}
                      >
                        تصويت
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>

        {challenge.status === 'active' && (
          <div className="space-y-4 md:space-y-6">
            <div className="text-center">
              <div className="text-black text-2xl md:text-4xl font-bold mb-1 md:mb-2">{timeLeft}</div>
              <p className="text-black text-lg md:text-xl font-bold mb-4">مستعد للتحدي ، ابدأ تحديك الآن</p>
            </div>

            <div className="flex flex-col gap-3">
              <Button
                onClick={() => window.open('https://profile-ch.vercel.app/', '_blank')}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-4 rounded-lg text-base shadow-md w-full"
              >
                ابدأ
              </Button>
              
              <Button
                onClick={shareVoteLink}
                className="bg-gradient-to-r from-blue-500 to-red-500 hover:from-blue-600 hover:to-red-600 text-white font-bold py-3 px-4 rounded-lg text-base shadow-md w-full"
              >
                <Share className="mr-2 w-5 h-5" /> مشاركة رابط التصويت
              </Button>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default ChallengePage;
