import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function About() {
  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-bold text-[#2E4057] mb-8 text-center">
          About Own The Pie 🥧
        </h1>
        
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-[#2E4057] mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            We are democratizing real estate investment. Traditional property investing requires 
            significant capital, hands-on management, and deep expertise. Own The Pie breaks 
            down these barriers by enabling fractional ownership of cash-flowing multi-family 
            properties through our platform.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-[#2E4057] mb-4">How It Works</h2>
          <div className="space-y-6">
            {[
              {
                title: '1. We Scout Properties',
                desc: 'Our team identifies multi-family properties in high-growth markets with strong cash flow potential.'
              },
              {
                title: '2. Community Funding',
                desc: 'When 40 percent of the purchase price is backed by community commitments, we place an offer on the property.'
              },
              {
                title: '3. Tokenized Ownership',
                desc: 'Each property becomes a "Pie" tokenized into slices. Investors own Pie Slices representing their share of rent distributions.'
              },
              {
                title: '4. Professional Management',
                desc: 'We partner with experienced property managers to handle operations, tenants, and maintenance.'
              },
              {
                title: '5. Earn Passive Income',
                desc: 'Monthly rent (minus expenses) is distributed directly to Pie Slice holders. No landlord headaches.'
              },
            ].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 bg-[#FF6B35] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-[#2E4057]">{step.title}</h3>
                  <p className="text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-[#2E4057] mb-6">Pie Lingo</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { term: 'Pie', def: 'A tokenized property' },
              { term: 'Pie Slice', def: 'A fraction of a property' },
              { term: 'Pie Lover', def: 'An investor who owns slices' },
              { term: 'Pie Taster', def: 'A user exploring the platform' },
              { term: 'Chef', def: 'Our property experts' },
              { term: 'Dough', def: 'Funds in your wallet' },
              { term: 'Pie Shop', def: 'The marketplace' },
              { term: 'The Oven', def: 'Properties available for funding' },
              { term: 'Pie Shield', def: 'Reserve fund for repairs/vacancies' },
              { term: 'Pie Ledger', def: 'Transparent expense tracking' },
            ].map((item, i) => (
              <div key={i} className="bg-[#FFF8F0] rounded-xl p-4">
                <span className="font-bold text-[#FF6B35]">{item.term}</span>
                <p className="text-gray-600 text-sm mt-1">{item.def}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-[#2E4057] mb-4">Why Multi-Family?</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We focus on multi-family properties (20+ units) instead of single-family homes or 
            short-term rentals. Here is why:
          </p>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start gap-3">
              <span className="text-[#FF6B35]">✓</span>
              <span><strong>Scale:</strong> One property = many income streams = more stable</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#FF6B35]">✓</span>
              <span><strong>Professional Management:</strong> Easier to justify PM fees on larger properties</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#FF6B35]">✓</span>
              <span><strong>No Mortgages:</strong> Community ownership means no bank debt = higher yields</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#FF6B35]">✓</span>
              <span><strong>Appreciation:</strong> Portfolio grows, token value increases over time</span>
            </li>
          </ul>
        </div>
      </div>

      <Footer />
    </div>
  );
}