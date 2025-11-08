import React, { useState, useEffect } from 'react';
import { PropertyCard } from './PropertyCard';
import { Loader } from './Loader';
import { mockListings, Property } from '../data/mockData';
import { AddPropertyModal } from './AddPropertyModal';

export const PropertyListings: React.FC = () => {
  const [listings, setListings] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Simulate a network request to fetch data
    const timer = setTimeout(() => {
      setListings(mockListings);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleAddProperty = (newPropertyData: Omit<Property, 'id' | 'details'>) => {
    const newProperty: Property = {
      id: Date.now(),
      ...newPropertyData,
      details: { // Provide default details for the new card
        bedrooms: 0,
        bathrooms: 0,
        parking: 0,
        area: 'N/A',
      },
    };
    setListings(prevListings => [newProperty, ...prevListings]);
    setIsModalOpen(false);
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
            Property Listings
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Displaying a sample of property listings from aydpropiedades.cl.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          Add Property
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <PropertyCard key={listing.id} listing={listing} />
        ))}
      </div>

      <AddPropertyModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddProperty}
      />
    </div>
  );
};