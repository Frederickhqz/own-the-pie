'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { mockPortfolio, mockDistributions, properties } from '@/data/properties';

export default function Dashboard() {
  const portfolioProperty = properties.find(p => p.id === '2');

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-[#2E4057]">Your Dashboard 🥧</h1>
          <button className="bg-[#FF6B35] text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition">
            Connect Wallet
          </button>
        </div>

        {/* Mock Wallet Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
          <p className="text-amber-800">
            <strong>Demo Mode:</strong> Showing mock portfolio data. Connect wallet to see real holdings.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-gray-500 text-sm mb-1">Total Invested</p>
            <p className="text-3xl font-bold text-[#2E4057]">${mockPortfolio.totalInvested.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-gray-500 text-sm mb-1">Pie Slices Owned</p>
            <p className="text-3xl font-bold text-[#FF6B35]">{mockPortfolio.totalSlices}</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-gray-500 text-sm mb-1">Monthly Earnings</p>
            <p className="text-3xl font-bold text-green-600">${mockPortfolio.monthlyEarnings.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-gray-500 text-sm mb-1">Total Value</p>
            <p className="text-3xl font-bold text-[#2E4057]">${(mockPortfolio.totalInvested * 1.08).toFixed(0)}</p>
          </div>
        </div>

        {/* Active Investments */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-[#2E4057] mb-6">Your Pies</h2>
          
          {portfolioProperty && (
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-[#2E4057]">{portfolioProperty.name}</h3>
                  <p className="text-gray-500">{portfolioProperty.city}, {portfolioProperty.state}</p>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  Earning
                </span>
              </div>
              
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <p className="text-gray-500 text-sm">Slices Owned</p>
                  <p className="font-semibold text-lg">250</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Investment</p>
                  <p className="font-semibold text-lg">$25,000</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Monthly Earnings</p>
                  <p className="font-semibold text-lg text-green-600">$187.50</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Yield</p>
                  <p className="font-semibold text-lg text-green-600">{portfolioProperty.targetAnnualYield}%</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Distribution History */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-[#2E4057] mb-6">Distribution History</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 text-gray-500 font-medium">Property</th>
                  <th className="text-left py-3 text-gray-500 font-medium">Period</th>
                  <th className="text-right py-3 text-gray-500 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {mockDistributions.map((dist, i) => {
                  const prop = properties.find(p => p.id === dist.propertyId);
                  return (
                    <tr key={i} className="border-b border-gray-100">
                      <td className="py-4 font-medium">{prop?.name}</td>
                      <td className="py-4 text-gray-600">{dist.month}</td>
                      <td className="py-4 text-right font-semibold text-green-600">${dist.amount.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}