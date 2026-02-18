import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function FAQ() {
  const faqs = [
    {
      q: 'Is this real estate ownership?',
      a: 'Our tokens represent revenue-sharing rights, not equity ownership. You receive a share of the monthly rent income, but you do not own a legal stake in the property. This is an important distinction for regulatory purposes.'
    },
    {
      q: 'How are distributions paid?',
      a: 'Distributions are sent monthly to your connected wallet address. We handle all property management and expense distribution—investors simply receive their passive income.'
    },
    {
      q: 'What happens if a property doesn\'t hit its funding goal?',
      a: 'If a property doesn\'t reach the 40% community backing threshold, no investment is made and all committed funds are returned to investors\' Dough wallets.'
    },
    {
      q: 'Can I sell my Pie Slices?',
      a: 'Secondary market trading is planned for Phase 2. For now, Pie Slices can only be held to earn distributions or resold through our manual transfer process.'
    },
    {
      q: 'What fees does Own The Pie charge?',
      a: 'We charge a competitive property management fee (10-15% of rent) which covers operations. There are no hidden fees—investors see exactly what they\'re getting.'
    },
    {
      q: 'Is this regulated?',
      a: 'We structure our tokens as revenue-sharing agreements rather than securities. We comply with applicable regulations and work with legal counsel to ensure proper structuring. This is not a security offering.'
    },
    {
      q: 'What if a property needs major repairs?',
      a: 'We maintain a "Pie Shield" reserve fund (a small percentage of monthly rent) to cover unexpected repairs. For major capital expenditures, DAO token holders vote on whether to fund repairs or sell the property.'
    },
    {
      q: 'How do you select properties?',
      a: 'Our Chef team conducts thorough due diligence: market analysis, property inspection, financials review, and PM vetting. Only properties meeting our strict criteria make it to the "Cook Book."'
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-bold text-[#2E4057] mb-4 text-center">
          Frequently Asked Questions
        </h1>
        <p className="text-gray-600 text-center mb-12">
          Everything you need to know about Own The Pie
        </p>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-[#2E4057] mb-3">{faq.q}</h3>
              <p className="text-gray-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#2E4057] text-white rounded-2xl p-8 mt-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-gray-300 mb-6">
            Reach out to our team or join our community to learn more.
          </p>
          <button className="bg-[#FF6B35] text-white px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition">
            Contact Us
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}