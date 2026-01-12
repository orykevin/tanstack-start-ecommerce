import { ZoomIn } from 'lucide-react';
import { useState } from 'react';

interface Image {
  id: number;
  src: string;
  alt: string;
}

interface ImageGalleryProps {
  images: Image[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 group">
        <div 
          className="absolute inset-0 bg-center bg-cover bg-no-repeat transition-transform duration-500 hover:scale-105" 
          data-alt={selectedImage.alt} 
          style={{ backgroundImage: `url("${selectedImage.src}")` }}
        >
        </div>
        <button className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full bg-white/90 shadow-sm hover:bg-white transition-colors dark:bg-slate-900/90 dark:hover:bg-slate-900">
          <ZoomIn className="size-5" />
        </button>
      </div>
      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-4">
        {images.slice(1).map((img) => (
          <button 
            key={img.id}
            onClick={() => setSelectedImage(img)}
            className="relative aspect-square overflow-hidden rounded-lg hover:opacity-75 transition-opacity"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              data-alt={img.alt}
              style={{ backgroundImage: `url("${img.src}")` }}
            ></div>
          </button>
        ))}
      </div>
    </div>
  );
}
