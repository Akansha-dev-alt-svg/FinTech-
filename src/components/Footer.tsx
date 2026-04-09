
import { Linkedin, Twitter, Facebook, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-navy-950 text-gray-300 pt-20 pb-10 border-t border-navy-900 flex-shrink-0">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6 inline-block">
              <div className="w-8 h-8 bg-gold-500 rounded flex items-center justify-center float-left mr-2">
                <span className="text-navy-900 font-poppins font-bold text-lg leading-none">V</span>
              </div>
              <span className="text-xl font-poppins font-bold text-white leading-8 block">
                VaultFinance
              </span>
            </a>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Premier institutional financial services, wealth management, and corporate advisory, ensuring the enduring success of our clients.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-poppins font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold-500 transition-colors">Services</a></li>
              <li><a href="#insights" className="hover:text-gold-500 transition-colors">Insights</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-poppins font-semibold mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Wealth Management</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Corporate Advisory</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Risk Mitigation</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Institutional Consulting</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Alternative Investments</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Estate Planning</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-poppins font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <span>
                  100 Wall Street, Suite 4500<br />
                  New York, NY 10005<br />
                  United States
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <span>+1 (212) 555-0198</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <span>advisory@vaultfinance.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-navy-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-navy-400">
          <p>&copy; {currentYear} VaultFinance LLC. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Disclosures</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
