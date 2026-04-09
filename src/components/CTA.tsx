
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden bg-navy-900 border-t border-navy-800">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-gold-500 rounded-full opacity-10 filter blur-3xl z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-navy-600 rounded-full opacity-20 filter blur-3xl z-0 pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-poppins font-bold text-white mb-6">
            Secure Your Financial Legacy Today
          </h2>
          <p className="text-gray-300 text-lg mb-10 leading-relaxed">
            Partner with VaultFinance to navigate complexity and achieve absolute financial clarity. Schedule a private consultation with our advisory team.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="w-full sm:w-auto bg-gold-500 hover:bg-gold-400 text-navy-900 px-8 py-4 rounded font-bold transition-all shadow-lg flex items-center justify-center gap-2 group text-lg">
               Schedule Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto border border-white hover:bg-white hover:text-navy-900 text-white px-8 py-4 rounded font-bold transition-all flex items-center justify-center gap-2 text-lg">
              Call Us Directly
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
