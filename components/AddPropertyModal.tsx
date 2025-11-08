import React, { useState, useCallback } from 'react';
import { convertFileToBase64 } from '../utils/fileUtils';
import { ImageIcon } from './icons/ImageIcon';

interface PropertyData {
  title: string;
  location: string;
  price: string;
  imageUrl: string;
}

interface AddPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (property: PropertyData) => void;
}

export const AddPropertyModal: React.FC<AddPropertyModalProps> = ({ isOpen, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [image, setImage] = useState<{ base64: string; mimeType: string; } | null>(null);
  const [error, setError] = useState('');

  const handleImageUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        setError('Image size should not exceed 4MB.');
        return;
      }
      try {
        const base64 = await convertFileToBase64(file);
        setImage({ base64, mimeType: file.type });
        setError('');
      } catch (err) {
        setError('Failed to load image.');
      }
    }
  }, []);
  
  const handleSave = () => {
    if (!title || !price || !location || !image) {
      setError('All fields, including an image, are required.');
      return;
    }
    onSave({
      title,
      price,
      location,
      imageUrl: image.base64,
    });
    // Reset form
    setTitle('');
    setPrice('');
    setLocation('');
    setImage(null);
    setError('');
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 transition-opacity"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg m-4 border border-slate-700 transform transition-all">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <h2 id="modal-title" className="text-2xl font-bold text-slate-100">Add New Property</h2>
            <button onClick={onClose} aria-label="Close modal" className="text-slate-400 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="image" className="block text-sm font-medium text-slate-300 mb-1">Property Image</label>
              <div className="mt-1 w-full aspect-video border-2 border-dashed border-slate-600 rounded-lg text-center cursor-pointer hover:border-cyan-400 hover:bg-slate-800/50 transition-all duration-300 flex items-center justify-center relative">
                <input
                  id="image"
                  type="file"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handleImageUpload}
                />
                {image ? (
                  <img src={image.base64} alt="Property preview" className="w-full h-full object-cover rounded-lg"/>
                ) : (
                  <div className="flex flex-col items-center justify-center space-y-2 text-slate-400">
                    <ImageIcon className="w-10 h-10 text-slate-500" />
                    <p className="font-semibold text-sm"><span className="text-cyan-400">Click to upload</span></p>
                  </div>
                )}
              </div>
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-300">Property Description</label>
              <input type="text" id="description" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-100 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"/>
            </div>
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-slate-300">Price</label>
              <input type="text" id="price" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g., UF 14.500 or $250,000" className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-100 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"/>
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-slate-300">Location</label>
              <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-100 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500"/>
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
          </div>
        </div>
        <div className="bg-slate-900/50 px-6 py-4 flex justify-end space-x-3 rounded-b-2xl">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-slate-500">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500">Save Property</button>
        </div>
      </div>
    </div>
  );
};