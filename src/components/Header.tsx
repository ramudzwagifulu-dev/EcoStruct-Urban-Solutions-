import { Link } from 'react-router-dom';
import { COMPANY_NAME, NAV_LINKS } from '../constants';
import { Menu, X, Leaf } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="container-custom py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <Leaf className="text-primary w-8 h-8" />
          <span className="font-bold text-xl tracking-tight text-charcoal">{COMPANY_NAME}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-primary text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-all shadow-sm"
          >
            Request Consultation
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-charcoal"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="container-custom py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-base font-medium text-gray-600 hover:text-primary py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-primary text-white px-6 py-3 rounded-md text-center font-semibold mt-2"
              onClick={() => setIsOpen(false)}
            >
              Request Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
