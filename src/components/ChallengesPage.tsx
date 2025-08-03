import { useState, useRef } from "react";
import { Upload, Copy, Share, ZoomIn, ZoomOut, RotateCw } from "lucide-react";
import Cropper, { Area } from "react-easy-crop";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import BottomNav from "@/components/BottomNav";

const CreateChallenge = () => {
  const [challengerName, setChallengerName] = useState("");
  const [challengeTitle, setChallengeTitle] = useState("");
  const [challengerImage, setChallengerImage] = useState<File | null>(null);
  const [challengerImagePreview, setChallengerImagePreview] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [showImageEditor, setShowImageEditor] = useState(false);
  const [challengeCreated, setChallengeCreated] = useState(false);
  const [inviteLink, setInviteLink] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // محرر الصور الجديد
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setChallengerImage(file);
      setShowImageEditor(true);
      
      const reader = new FileReader();
      reader.onload = () => {
        setChallengerImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = (croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const handleImageEditorSave = async () => {
    if (!croppedAreaPixels || !challengerImagePreview) return;

    try {
      const image = new Image();
      image.src = challengerImagePreview;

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
          setChallengerImage(file);
          
          const reader = new FileReader();
          reader.onload = (e) => {
            setChallengerImagePreview(e.target?.result as string);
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
    setChallengerImage(null);
    setChallengerImagePreview("");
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

  const handleCreateChallenge = async () => {
    if (!challengerName || !challengeTitle || !challengerImage) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول ورفع صورة",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    try {
      const imageUrl = await uploadImageToSupabase(challengerImage);

      const { data: challenge, error } = await supabase
        .from('challenges')
        .insert({
          challenger_name: challengerName,
          title: challengeTitle,
          challenger_image_url: imageUrl,
          status: 'waiting',
          expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "تم إنشاء التحدي",
        description: "تم إنشاء التحدي بنجاح! شارك الرابط مع صديقك",
      });

      const link = `${window.location.origin}/challenge/${challenge.id}`;
      setInviteLink(link);
      
      const createdChallenges = JSON.parse(localStorage.getItem('createdChallenges') || '[]');
      createdChallenges.push(challenge.id);
      localStorage.setItem('createdChallenges', JSON.stringify(createdChallenges));

      setChallengeCreated(true);
    } catch (error) {
      console.error('Error creating challenge:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إنشاء التحدي",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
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
        copyToClipboard();
      }
    } catch (error) {
      console.error('Sharing failed:', error);
      copyToClipboard();
    }
  };

  if (showImageEditor && challengerImagePreview) {
    return (
      <div className="min-h-screen bg-white p-4 flex items-center justify-center">
        <div className="max-w-md w-full mx-auto bg-white rounded-xl shadow-lg p-4">
          <h2 className="text-xl font-bold text-center mb-4">تحرير الصورة</h2>
          
          <div className="relative w-full h-96 bg-gray-100 rounded-lg overflow-hidden">
            <Cropper
              image={challengerImagePreview}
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

  if (challengeCreated) {
    return (
      <div className="min-h-screen bg-white p-4 font-cairo pb-24">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between pt-4 pb-6">
            <div className="text-sm text-gray-600"></div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-gradient-to-br from-blue-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">⚡</span>
              </div>
              <span className="text-gray-800 font-bold">ClashDash</span>
            </div>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-black mb-2 leading-tight">
              تم إنشاء التحدي بنجاح!
            </h1>
            <h2 className="text-2xl font-bold text-black mb-4 leading-tight">
              شارك هذا الرابط مع صديقك
            </h2>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
              <div className="flex items-center justify-between bg-gray-100 rounded-lg p-3 mb-4">
                <span className="text-gray-600 text-sm overflow-hidden whitespace-nowrap overflow-ellipsis max-w-[70%]">
                  {inviteLink}
                </span>
                <Button 
                  variant="outline"
                  size="icon"
                  onClick={copyToClipboard}
                  className="bg-white"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              
              <Button
                onClick={shareInviteLink}
                className="bg-gradient-to-r from-blue-500 to-red-500 hover:from-blue-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-lg text-lg w-full shadow-md"
              >
                <Share className="ml-2" /> مشاركة الرابط
              </Button>
            </div>
            
            <p className="text-gray-600 mt-6">
              بعد قبول صديقك للتحدي، سيبدأ العد التنازلي لمدة 24 ساعة
            </p>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-4 font-cairo pb-24">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between pt-4 pb-6">
          <div className="text-sm text-gray-600"></div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-gradient-to-br from-blue-500 to-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">⚡</span>
            </div>
            <span className="text-gray-800 font-bold">ClashDash</span>
          </div>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
            <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black mb-2 leading-tight">
            واجه خصمك الان
          </h1>
          <h2 className="text-4xl font-bold text-black mb-4 leading-tight">
            وكن نجم التحدي
          </h2>
          
          {/* إطار "بلا تردد!" باللون الأحمر مع زخرفة */}
          <div className="bg-gradient-to-br from-red-500 to-red-600 px-10 py-4 rounded-xl inline-block mb-6 transform -rotate-3 shadow-lg">
            <span className="text-white font-bold text-3xl animate-pulse">بلا تردد!</span>
          </div>
          
          <div className="text-center mb-8">
            <h3 className="text-black text-xl font-bold mb-3">ClashDash</h3>
            <p className="text-black text-base leading-relaxed">
              تحدي صور بينك وبين صديقك لمدة
              <br />
              24 ساعة. الجمهور يصوت والنتيجة
              <br />
              تكشف بعد انتهاء الوقت.
            </p>
          </div>
        </div>

        <div className="mb-6">
          <div 
            className="border-2 border-dashed border-gray-300 rounded-3xl p-8 text-center cursor-pointer hover:border-gray-400 transition-colors bg-white/70"
            onClick={() => fileInputRef.current?.click()}
          >
            {challengerImagePreview ? (
              <div className="w-40 h-52 mx-auto relative"> {/* إطار 3:4 */}
                <img 
                  src={challengerImagePreview} 
                  alt="Preview" 
                  className="w-full h-full object-cover rounded-lg"
                />
                <div className="absolute inset-0 border-2 border-blue-500 rounded-lg pointer-events-none"></div>
              </div>
            ) : (
              <>
                <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                  <div className="bg-gray-200 p-2 rounded-full animate-bounce">
                    <Upload className="w-8 h-8 text-gray-500" />
                  </div>
                </div>
                <p className="text-gray-500 text-lg font-medium">رفع صورة</p>
                <p className="text-gray-400 text-sm mt-2">(نسبة 3:4)</p>
              </>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-white/70 rounded-3xl p-4">
            <label className="text-gray-700 text-sm font-medium block mb-2 text-right">
              اسم التحدي
            </label>
            <Input
              value={challengeTitle}
              onChange={(e) => setChallengeTitle(e.target.value)}
              placeholder="تحدي الأصدقاء"
              className="bg-transparent border-none text-gray-800 placeholder:text-gray-400 text-right font-medium text-lg"
            />
          </div>
          
          <div className="bg-white/70 rounded-3xl p-4">
            <label className="text-gray-700 text-sm font-medium block mb-2 text-right">
              اسم مستعار
            </label>
            <Input
              value={challengerName}
              onChange={(e) => setChallengerName(e.target.value)}
              placeholder="أحمد زاهي"
              className="bg-transparent border-none text-gray-800 placeholder:text-gray-400 text-right font-medium text-lg"
            />
          </div>
          
          <div className="bg-white/70 rounded-3xl p-4 text-right">
            <label className="text-gray-700 text-sm font-medium block mb-2">مدة التحدي</label>
            <p className="text-gray-800 text-lg font-bold">24 ساعة</p>
          </div>
        </div>

        {/* زر إنشاء التحدي باللون الأخضر مع نص "شارك" */}
        <div className="text-center mb-8">
          <Button
            onClick={handleCreateChallenge}
            disabled={isUploading || !challengerName || !challengeTitle || !challengerImage}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 text-xl rounded-3xl shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
          >
            {isUploading ? "جاري الإنشاء..." : "شارك"}
          </Button>
        </div>

        <div className="text-center mb-8">
          <p className="text-black text-sm">
            الصفحة الرئيسية للموقع والواجهة يمكن من
            <br />
            خلالها إنشاء تحدي
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default CreateChallenge;