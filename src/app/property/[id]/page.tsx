'use client';

import { useParams } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { properties } from '@/data/properties';

export default function PropertyDetail() {
  const params = useParams();
  const property = properties.find(p => p.id === params.id);

  if (!property) {
    return (
      <div className="min-h-screen bg-[#FFF8F0]">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-[#2E4057]">Property not found</h1>
        </div>
        <Footer />
      </div>
    );
  }

  const fundingProgress = (property.fundedAmount / property.purchasePrice) * 100;
  const monthlyNetIncome = property.monthlyRent - property.monthlyExpenses;
  const annualYield = (monthlyNetIncome * 12 / property.purchasePrice) * 100;

  const statusColors = {
    scouting: 'bg-blue-100 text-blue-800',
    funding: 'bg-orange-100 text-orange-800',
    live: 'bg-green-100 text-green-800',
    sold: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${statusColors[property.status]}`}>
            {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
          </span>
          <h1 className="text-4xl font-bold text-[#2E4057] mb-2">{property.name}</h1>
          <p className="text-gray-600 text-lg">{property.address}, {property.city}, {property.state}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image */}
            <div className="relative h-80 rounded-2xl overflow-hidden">
              <img 
                src={property.imageUrl} 
                alt={property.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-[#2E4057] mb-4">About This Property</h2>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
              
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="bg-[#FFF8F0] rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-[#FF6B35]">{property.units}</p>
                  <p className="text-gray-600 text-sm">Units</p>
                </div>
                <div className="bg-[#FFF8F0] rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-[#FF6B35]">${(property.purchasePrice / 1000000).toFixed(1)}M</p>
                  <p className="text-gray-600 text-sm">Purchase Price</p>
                </div>
                <div className="bg-[#FFF8F0] rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-[#FF6B35]">{property.targetAnnualYield}%</p>
                  <p className="text-gray-600 text-sm">Target Yield</p>
                </div>
              </div>
            </div>

            {/* Financial Breakdown */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-[#2E4057] mb-6">Financial Projections</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Monthly Gross Rent</span>
                  <span className="font-semibold text-[#2E4057]">${property.monthlyRent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Monthly Expenses (PM, taxes, insurance)</span>
                  <span className="font-semibold text-red-500">-${property.monthlyExpenses.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100 bg-green-50 -mx-8 px-8">
                  <span className="font-semibold text-[#2E4057]">Monthly Net Income</span>
                  <span className="font-bold text-green-600 text-xl">${monthlyNetIncome.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-600">Annual Yield</span>
                  <span className="font-bold text-green-600 text-xl">{annualYield.toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Funding Card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
              <h3 className="text-xl font-bold text-[#2E4057] mb-4">Investment</h3>
              
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Funded</span>
                  <span className="font-semibold">${(property.fundedAmount / 1000000).toFixed(2)}M / ${(property.purchasePrice / 1000000).toFixed(1)}M</span>
                </div>
                <div className="pie-progress">
                  <div className="pie-progress-bar" style={{ width: `${fundingProgress}%` }} />
                </div>
                <p className="text-sm text-gray-500 mt-2">{fundingProgress.toFixed(0)}% funded</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Price per Slice</span>
                  <span className="font-semibold">$100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Min Investment</span>
                  <span className="font-semibold">$100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Target Yield</span>
                  <span className="font-semibold text-green-600">{property.targetAnnualYield}%</span>
                </div>
              </div>

              <button className="w-full bg-[#FF6B35] text-white py-4 rounded-full font-semibold text-lg hover:bg-opacity-90 transition mb-3">
                Buy Slices
              </button>
              
              <p className="text-xs text-gray-500 text-center">
                Connect wallet to invest. This is a revenue-share token, not equity.
              </p>
            </div>

            {/* Token Info */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-[#2E4057] mb-4">Pie Slice Token</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Slices</span>
                  <span className="font-semibold">{property.purchasePrice / 100}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Available</span>
                  <span className="font-semibold">{((property.purchasePrice - property.fundedAmount) / 100).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Distribution</span>
                  <span className="font-semibold">Monthly</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}