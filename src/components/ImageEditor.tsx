import { useEffect, useRef, useState } from "react";
import { Canvas as FabricCanvas, FabricImage } from "fabric";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, RotateCw, Crop } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ImageEditorProps {
  imageFile: File;
  onSave: (blob: Blob) => void;
  onCancel: () => void;
}

const ImageEditor = ({ imageFile, onSave, onCancel }: ImageEditorProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [activeImage, setActiveImage] = useState<FabricImage | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 300,
      height: 300,
      backgroundColor: "#f3f4f6",
    });

    setFabricCanvas(canvas);

    // Load the image
    const reader = new FileReader();
    reader.onload = (e) => {
      const imgElement = new Image();
      imgElement.onload = () => {
        FabricImage.fromURL(e.target?.result as string).then((img) => {
          // Scale image to fit canvas
          const scale = Math.min(
            canvas.width! / img.width!,
            canvas.height! / img.height!
          );
          img.scale(scale * 0.8);
          
          // Center the image
          img.set({
            left: canvas.width! / 2,
            top: canvas.height! / 2,
            originX: 'center',
            originY: 'center',
          });

          canvas.add(img);
          canvas.setActiveObject(img);
          setActiveImage(img);
          canvas.renderAll();
        });
      };
      imgElement.src = e.target?.result as string;
    };
    reader.readAsDataURL(imageFile);

    return () => {
      canvas.dispose();
    };
  }, [imageFile]);

  const handleZoomIn = () => {
    if (activeImage) {
      const currentScale = activeImage.scaleX!;
      activeImage.scale(currentScale * 1.2);
      fabricCanvas?.renderAll();
    }
  };

  const handleZoomOut = () => {
    if (activeImage) {
      const currentScale = activeImage.scaleX!;
      activeImage.scale(currentScale * 0.8);
      fabricCanvas?.renderAll();
    }
  };

  const handleRotate = () => {
    if (activeImage) {
      const currentAngle = activeImage.angle || 0;
      activeImage.rotate(currentAngle + 90);
      fabricCanvas?.renderAll();
    }
  };

  const handleSave = () => {
    if (!fabricCanvas) return;

    // Create a circular crop
    const dataURL = fabricCanvas.toDataURL({
      format: 'png',
      quality: 1.0,
      multiplier: 1,
    });

    // Convert to blob
    fetch(dataURL)
      .then(res => res.blob())
      .then(blob => onSave(blob));
  };

  return (
    <Card className="p-6 bg-white/10 backdrop-blur-md border border-white/20">
      <div className="text-center mb-4">
        <h3 className="text-white text-lg font-bold mb-2">تحرير الصورة</h3>
        <p className="text-white/80 text-sm">يمكنك تكبير وتصغير وتدوير الصورة</p>
      </div>

      <div className="flex justify-center mb-4">
        <div className="border-2 border-white/30 rounded-full overflow-hidden">
          <canvas ref={canvasRef} className="block" />
        </div>
      </div>

      <div className="flex justify-center gap-2 mb-6">
        <Button
          onClick={handleZoomIn}
          size="sm"
          className="bg-white/20 hover:bg-white/30 text-white"
        >
          <ZoomIn size={16} />
        </Button>
        <Button
          onClick={handleZoomOut}
          size="sm"
          className="bg-white/20 hover:bg-white/30 text-white"
        >
          <ZoomOut size={16} />
        </Button>
        <Button
          onClick={handleRotate}
          size="sm"
          className="bg-white/20 hover:bg-white/30 text-white"
        >
          <RotateCw size={16} />
        </Button>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={onCancel}
          variant="outline"
          className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
        >
          إلغاء
        </Button>
        <Button
          onClick={handleSave}
          className="flex-1 bg-success-green hover:bg-success-green/90 text-white"
        >
          حفظ
        </Button>
      </div>
    </Card>
  );
};

export default ImageEditor;