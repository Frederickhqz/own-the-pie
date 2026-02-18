import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { properties } from '@/data/properties';
import Link from 'next/link';

export default function Home() {
  const fundingProperties = properties.filter(p => p.status === 'funding' || p.status === 'scouting');
  const liveProperties = properties.filter(p => p.status === 'live');

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2E4057] to-[#1a2533] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">🥧</div>
          <div className="absolute bottom-10 right-20 text-8xl">🏢</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Own Real Estate.<br />
              <span className="text-[#FF6B35]">Be The Bank.</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Fractional ownership of multi-family properties. Earn passive income from rent 
              without the headache of being a landlord.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/marketplace" className="bg-[#FF6B35] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-opacity-90 transition hover:scale-105">
                Browse Properties
              </Link>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-[#2E4057] transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-[#FF6B35]">$12.4M</p>
              <p className="text-gray-600 mt-1">Property Value</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#FF6B35]">2,847</p>
              <p className="text-gray-600 mt-1">Pie Lovers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#FF6B35]">$847K</p>
              <p className="text-gray-600 mt-1">Distributions Paid</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#FF6B35]">8.2%</p>
              <p className="text-gray-600 mt-1">Avg. Yield</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-[#2E4057] mb-16">How It Works</h2>
          
          <div className="grid md:grid-cols-5 gap-8">
            {[
              { step: '1', title: 'Scout', desc: 'We find properties with strong cash flow potential' },
              { step: '2', title: 'Fund', desc: 'Community backs the property collectively' },
              { step: '3', title: 'Own', desc: 'Receive Pie Slices representing your stake' },
              { step: '4', title: 'Earn', desc: 'Get weekly/monthly rent distributions' },
              { step: '5', title: 'Grow', desc: 'Reinvest or sell on secondary market' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-[#FF6B35] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-[#2E4057] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-[#2E4057]">The Oven 🔥</h2>
            <Link href="/marketplace" className="text-[#FF6B35] font-semibold hover:underline">
              View All →
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {fundingProperties.slice(0, 3).map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Live Properties */}
      <section className="py-20 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-[#2E4057]">Live & Earning 💰</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {liveProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#2E4057] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Own Your Slice?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of investors building wealth through fractional real estate.
          </p>
          <Link href="/marketplace" className="bg-[#FF6B35] text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-opacity-90 transition hover:scale-105 inline-block">
            Get Started
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}