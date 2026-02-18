import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#2E4057] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-[#FF6B35] rounded-full flex items-center justify-center">
                <span className="text-white">🥧</span>
              </div>
              <span className="text-lg font-bold">Own The Pie</span>
            </div>
            <p className="text-gray-300 text-sm">
              Democratizing real estate investment through fractional ownership.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link href="/marketplace" className="hover:text-white">Marketplace</Link></li>
              <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
              <li><Link href="/about" className="hover:text-white">How It Works</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
              <li><a href="#" className="hover:text-white">Pie Academy</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Disclosures</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© 2026 Own The Pie. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}