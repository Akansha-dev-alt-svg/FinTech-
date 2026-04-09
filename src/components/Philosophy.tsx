
import { motion } from 'framer-motion';
import { Target, Compass, Anchor, Key } from 'lucide-react';

const philosophyFeatures = [
  {
    icon: Target,
    title: 'Precision Driven',
    description: 'We utilize advanced quantitative models to target precise market opportunities and minimize uncompensated risk.'
  },
  {
    icon: Compass,
    title: 'Strategic Alignment',
    description: 'Our goals are completely aligned with yours. We act strictly as fiduciaries, ensuring unbiased advice.'
  },
  {
    icon: Anchor,
    title: 'Capital Preservation',
    description: 'Growth is meaningless without protection. We engineer portfolios to withstand severe market dislocations.'
  },
  {
    icon: Key,
    title: 'Exclusive Access',
    description: 'Unlock elite alternative investments and private market strategies traditionally reserved for institutional funds.'
  }
];

export default function Philosophy() {
  return (
    <section className="bg-navy-900 py-24 text-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-gold-500 uppercase tracking-widest mb-3">Our Philosophy</h2>
          <h3 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-6">
            The Pillars of Our Success
          </h3>
          <p className="text-gray-300 text-lg">
            A methodical approach to wealth management engineered for absolute long-term total return.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {philosophyFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-navy-800 p-8 rounded border border-navy-700 hover:border-gold-500/50 transition-colors"
            >
              <div className="w-12 h-12 bg-navy-900 rounded-full flex items-center justify-center mb-6 text-gold-500 border border-navy-700">
                <feature.icon className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-poppins font-bold text-white mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
