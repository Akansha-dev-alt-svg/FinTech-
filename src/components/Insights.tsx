
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const insights = [
  {
    category: 'Market Analysis',
    date: 'March 15, 2026',
    title: 'Navigating Volatility in Asian Equities',
    summary: 'An advanced look at hedging strategies against unexpected shifts in emerging market monetary policies.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop'
  },
  {
    category: 'Wealth Strategy',
    date: 'March 02, 2026',
    title: 'The Future of Legacy Planning',
    summary: 'How generation Z will inherit and manage wealth differently, and what it means for your trust structures.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop'
  },
  {
    category: 'Alternative Assets',
    date: 'February 18, 2026',
    title: 'Real Estate Syndication in 2026',
    summary: 'Evaluating commercial multifamily residential opportunities in tier-two domestic markets.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'
  }
];

export default function Insights() {
  return (
    <section id="insights" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-gold-500 uppercase tracking-widest mb-3">Market Insights</h2>
            <h3 className="text-3xl md:text-4xl font-poppins font-bold text-navy-900">
              Intellectual Capital
            </h3>
          </div>
          <button className="text-navy-900 font-bold hover:text-gold-600 transition-colors flex items-center gap-2 group">
            View All Research
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group flex flex-col h-full"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-navy-900 text-gold-500 text-xs font-bold px-3 py-1 rounded backdrop-blur-sm">
                  {article.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-gray-400 text-sm mb-3 font-medium">{article.date}</p>
                <h4 className="text-xl font-poppins font-bold text-navy-900 mb-4 group-hover:text-gold-600 transition-colors">
                  {article.title}
                </h4>
                <p className="text-gray-600 mb-6 flex-grow">
                  {article.summary}
                </p>
                <a href="#" className="font-semibold text-navy-800 hover:text-gold-600 flex items-center gap-1.5 transition-colors mt-auto">
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
