
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const highlights = [
  'Decades of collective institutional experience',
  'Fiduciary standard of care for all clients',
  'Proprietary risk assessment algorithms',
  'Global network of exclusive investment partners',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold text-gold-500 uppercase tracking-widest mb-3">About VaultFinance</h2>
          <h3 className="text-3xl md:text-4xl font-poppins font-bold text-navy-900 mb-6">
            A Legacy of Trust, Built on Uncompromising Integrity.
          </h3>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Founded with a singular vision to provide uncompromising financial advice, VaultFinance stands as a pillar of stability in an ever-fluctuating global economy. 
          </p>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            We partner with entrepreneurs, corporate executives, and multi-generational families to map their financial futures through rigorous analysis and disciplined execution.
          </p>

          <ul className="space-y-4 mb-10">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-gold-500 flex-shrink-0 mt-0.5" />
                <span className="text-navy-800 font-medium">{highlight}</span>
              </li>
            ))}
          </ul>
          
          <button className="bg-navy-900 hover:bg-navy-800 text-white px-8 py-3.5 rounded font-bold transition-colors shadow-lg">
            Discover Our Heritage
          </button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative rounded overflow-hidden shadow-2xl z-10">
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1932&q=80" 
              alt="Professional Business Meeting"
              className="w-full h-auto object-cover object-center"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-gold-50 rounded z-0 hidden md:block border border-gold-200"></div>
          <div className="absolute -top-8 -right-8 w-40 h-40 bg-navy-50 rounded z-0 hidden md:block"></div>
        </motion.div>
      </div>
    </section>
  );
}
