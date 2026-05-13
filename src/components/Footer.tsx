import { Link } from 'react-router-dom';
import { COMPANY_NAME, CONTACT_INFO, NAV_LINKS } from '../constants';
import { Leaf, Phone, Mail, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-gray-300 pt-16 pb-8">
      <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-2">
            <Leaf className="text-primary w-8 h-8" />
            <span className="font-bold text-xl tracking-tight text-white">{COMPANY_NAME}</span>
          </Link>
          <p className="text-sm leading-relaxed text-gray-400">
            Sustainable development solutions tailored for South Africa's evolving built environment. Leadership in town planning, architecture, and environmental consulting.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Quick Links</h3>
          <ul className="flex flex-col gap-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link to={link.href} className="hover:text-primary transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Contact Us</h3>
          <ul className="flex flex-col gap-4 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin className="text-primary w-5 h-5 shrink-0" />
              <span>{CONTACT_INFO.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-primary w-5 h-5 shrink-0" />
              <span>{CONTACT_INFO.phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-primary w-5 h-5 shrink-0" />
              <span>{CONTACT_INFO.email}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-6 text-lg">Business Hours</h3>
          <p className="text-sm text-gray-400 mb-6">{CONTACT_INFO.hours}</p>
          <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Professional Registrations</h3>
          <p className="text-xs text-gray-500">
            SAPI | SACAP | EAPASA | SACPLAN
          </p>
        </div>
      </div>
      
      <div className="container-custom pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        <p>© {currentYear} {COMPANY_NAME}. All Rights Reserved. Built with precision and sustainability in mind.</p>
      </div>
    </footer>
  );
}
