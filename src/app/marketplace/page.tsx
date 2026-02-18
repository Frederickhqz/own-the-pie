'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { properties } from '@/data/properties';

export default function Marketplace() {
  const [filter, setFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('yield');

  const filteredProperties = properties
    .filter(p => filter === 'all' || p.status === filter)
    .sort((a, b) => {
      if (sortBy === 'yield') return b.targetAnnualYield - a.targetAnnualYield;
      if (sortBy === 'price') return a.purchasePrice - b.purchasePrice;
      if (sortBy === 'units') return b.units - a.units;
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#2E4057] mb-4">Pie Shop 🏪</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse available properties ready for fractional ownership. Each Pie represents 
            a fully managed multi-family property.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <div className="flex gap-2">
            {['all', 'scouting', 'funding', 'live'].map(status => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  filter === status 
                    ? 'bg-[#FF6B35] text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
          
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-full bg-white text-gray-600 border border-gray-200"
          >
            <option value="yield">Sort by Yield</option>
            <option value="price">Sort by Price</option>
            <option value="units">Sort by Units</option>
          </select>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}