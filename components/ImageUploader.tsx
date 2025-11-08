import React, { useCallback, useRef } from 'react';
import { ImageIcon } from './icons/ImageIcon';

interface ImageUploaderProps {
  images: { base64: string; mimeType: string }[];
  onImagesUpload: (files: File[]) => void;
  onRemoveImage: (index: number) => void;
}

const MAX_IMAGES = 4;

export const ImageUploader: React.FC<ImageUploaderProps> = ({ images, onImagesUpload, onRemoveImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      onImagesUpload(Array.from(files));
      // Reset file input to allow re-uploading the same file
      event.target.value = '';
    }
  };

  const handleClick = () => {
    if (images.length < MAX_IMAGES) {
      fileInputRef.current?.click();
    }
  };
  
  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (images.length >= MAX_IMAGES) return;
    
    // Fix: Cast the FileList to an array of Files to resolve TypeScript error on `file.type`.
    const files = (Array.from(event.dataTransfer.files) as File[]).filter(file => file.type.startsWith('image/'));
    if (files.length > 0) {
      onImagesUpload(files);
    }
  }, [onImagesUpload, images.length]);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  
  const renderUploaderSlot = () => {
    if (images.length >= MAX_IMAGES) return null;
    
    return (
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="w-full aspect-video border-2 border-dashed border-slate-600 rounded-lg text-center cursor-pointer hover:border-cyan-400 hover:bg-slate-800 transition-all duration-300 flex flex-col items-center justify-center p-4"
        aria-label="Upload property images"
      >
        <div className="flex flex-col items-center justify-center space-y-2 text-slate-400">
          <ImageIcon className="w-12 h-12 text-slate-500" />
          <p className="font-semibold">
            <span className="text-cyan-400">Click to upload</span> or drag
          </p>
          <p className="text-xs">Add up to {MAX_IMAGES - images.length} more images</p>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div key={index} className="w-full aspect-video relative group">
            <img src={image.base64} alt={`Property preview ${index + 1}`} className="w-full h-full object-cover rounded-lg shadow-lg" />
            <button
              onClick={() => onRemoveImage(index)}
              className="absolute top-1.5 right-1.5 bg-slate-900/70 text-white rounded-full p-1.5 hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-white opacity-0 group-hover:opacity-100 duration-200"
              aria-label={`Remove image ${index + 1}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
        {renderUploaderSlot()}
      </div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
        multiple
      />
    </div>
  );
};