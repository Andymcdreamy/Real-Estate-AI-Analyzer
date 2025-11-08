
import React from 'react';
import { Property } from '../data/mockData';

interface PropertyCardProps {
  listing: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ listing }) => {
  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-700 hover:border-cyan-500 transition-all duration-300 transform hover:-translate-y-1 group">
      <div className="relative">
        <img 
          src={listing.imageUrl} 
          alt={listing.title} 
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-0 right-0 bg-slate-900/80 text-white text-sm px-3 py-1 m-2 rounded-full">
          For Sale
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-slate-100 truncate group-hover:text-cyan-400 transition-colors">
          {listing.title}
        </h3>
        <p className="text-sm text-slate-400 mb-2">{listing.location}</p>
        <p className="text-2xl font-semibold text-cyan-400 mb-4">{listing.price}</p>
        
        <div className="flex justify-between items-center text-sm text-slate-300 border-t border-slate-700 pt-3">
            <div className="flex items-center gap-1.5" title="Bedrooms">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4v16h20V4H2Z"/><path d="M6 8h12"/><path d="M6 12h12"/><path d="M6 16h12"/></svg>
                <span>{listing.details.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1.5" title="Bathrooms">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6 6 9 3 6"/><path d="m3 18 3-3 3 3"/><path d="M15 6h5a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-5"/><path d="M10 6h2v12h-2z"/></svg>
                <span>{listing.details.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1.5" title="Area">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                <span>{listing.details.area} m²</span>
            </div>
        </div>
      </div>
    </div>
  );
};
