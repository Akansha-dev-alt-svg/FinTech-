
import { motion } from 'framer-motion';
import { Briefcase, Gem, LineChart, Shield, Landmark, Scale } from 'lucide-react';

const services = [
  {
    icon: Gem,
    title: 'Wealth Management',
    description: 'Comprehensive wealth preservation and growth strategies tailored for high-net-worth individuals and families.',
  },
  { icon: Briefcase, title: 'Corporate Advisory', description: 'Strategic guidance on mergers, acquisitions, and capital restructuring for growing enterprises.' },
  { icon: Shield, title: 'Risk Mitigation', description: 'Advanced portfolio hedging and insurance solutions to protect assets against market volatility.' },
  { icon: Landmark, title: 'Institutional Consulting', description: 'Fiduciary services, endowment management, and investment policy statement development.' },
  { icon: LineChart, title: 'Alternative Investments', description: 'Exclusive access to private equity, real estate, and hedge fund opportunities.' },
  { icon: Scale, title: 'Trust & Estate Planning', description: 'Structuring multi-generational wealth transfer to ensure your legacy endures.' },
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-gold-500 uppercase tracking-widest mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-poppins font-bold text-navy-900 mb-6">
            Bespoke Financial Solutions
          </h3>
          <p className="text-gray-600 text-lg">
            We deliver sophisticated financial strategies designed to meet the complex needs of institutions and discerning private clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-navy-50 rounded flex items-center justify-center mb-6 text-navy-600 group-hover:bg-navy-900 group-hover:text-gold-500 transition-colors">
                <service.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-poppins font-bold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors">
                {service.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
