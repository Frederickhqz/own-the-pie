import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-[#FF6B35] rounded-full flex items-center justify-center">
              <span className="text-white text-xl">🥧</span>
            </div>
            <span className="text-xl font-bold text-[#2E4057]">Own The Pie</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/marketplace" className="text-[#2E4057] hover:text-[#FF6B35] font-medium">
              Marketplace
            </Link>
            <Link href="/dashboard" className="text-[#2E4057] hover:text-[#FF6B35] font-medium">
              Dashboard
            </Link>
            <Link href="/about" className="text-[#2E4057] hover:text-[#FF6B35] font-medium">
              About
            </Link>
            <Link href="/faq" className="text-[#2E4057] hover:text-[#FF6B35] font-medium">
              FAQ
            </Link>
            <button className="bg-[#FF6B35] text-white px-5 py-2 rounded-full font-semibold hover:bg-opacity-90 transition">
              Connect Wallet
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}