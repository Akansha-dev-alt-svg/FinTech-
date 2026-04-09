import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Insights', href: '#insights' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-12 items-center gap-6">
        {/* Logo */}
        <div className="col-span-6 md:col-span-3">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold-500 rounded flex items-center justify-center">
              <span className="text-navy-900 font-poppins font-bold text-lg leading-none">V</span>
            </div>
            <span className={`text-xl font-poppins font-bold ${isScrolled ? 'text-navy-900' : 'text-white'}`}>
              VaultFinance
            </span>
          </a>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex col-span-6 justify-center items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-gold-500 ${
                isScrolled ? 'text-navy-700' : 'text-gray-100'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex col-span-3 justify-end">
          <button className="bg-gold-500 hover:bg-gold-400 text-navy-900 px-6 py-2.5 rounded text-sm font-semibold transition-colors flex items-center gap-2">
            Schedule Consultation
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="col-span-6 flex md:hidden justify-end">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`${isScrolled ? 'text-navy-900' : 'text-white'}`}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl py-4 flex flex-col items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="w-full text-center py-3 text-navy-700 font-medium hover:bg-gray-50 hover:text-gold-500 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="mt-4 bg-gold-500 text-navy-900 px-8 py-3 rounded text-sm font-bold shadow hover:bg-gold-400 transition-colors">
            Schedule Consultation
          </button>
        </div>
      )}
    </nav>
  );
}
