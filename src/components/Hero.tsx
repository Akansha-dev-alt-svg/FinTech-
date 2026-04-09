
import { ArrowRight, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-navy-900 overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
          alt="Corporate Building Background"
          className="w-full h-full object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 to-navy-900/50 mix-blend-multiply" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-12 gap-6 relative z-10">
        <div className="col-span-12 md:col-span-8 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-800/80 border border-gold-500/30 text-gold-500 text-xs font-semibold uppercase tracking-wider mb-6">
              <BarChart2 className="w-3.5 h-3.5" />
              Institutional Excellence
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold text-white leading-tight mb-6">
              Elevating Wealth
              <span className="block text-gold-500">For The Modern Era.</span>
            </h1>
            <p className="text-gray-300 text-lg mb-10 max-w-lg leading-relaxed">
              We provide premier institutional financial services, tailored wealth management strategies, and exclusive corporate advisory to secure your legacy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gold-500 hover:bg-gold-400 text-navy-900 px-8 py-3.5 rounded font-bold transition-colors flex items-center justify-center gap-2 group">
                Partner With Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-white hover:bg-white hover:text-navy-900 text-white px-8 py-3.5 rounded font-semibold transition-all flex items-center justify-center">
                Explore Our Expertise
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
