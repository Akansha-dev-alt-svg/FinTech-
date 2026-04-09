
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';

const team = [
  {
    name: 'Alexander Sterling',
    role: 'Chief Executive Officer',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop',
    bio: 'Former MD at a premier global investment bank with 25 years in private wealth.',
  },
  {
    name: 'Eleanor Vance',
    role: 'Chief Investment Officer',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop',
    bio: 'Pioneered algorithmic trading strategies for top-tier hedge funds in NYC and London.',
  },
  {
    name: 'Marcus Chen',
    role: 'Head of Alternate Assets',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop',
    bio: 'Specialist in private equity and real estate syndication.',
  },
  {
    name: 'Sarah Jenkins',
    role: 'Director of Estate Planning',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1974&auto=format&fit=crop',
    bio: 'JD/CPA guiding multi-generational wealth preservation strategies.',
  }
];

export default function Leadership() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-gold-500 uppercase tracking-widest mb-3">Leadership</h2>
          <h3 className="text-3xl md:text-4xl font-poppins font-bold text-navy-900 mb-6">
            The Minds Behind the Strategy
          </h3>
          <p className="text-gray-600 text-lg">
            Our executive team brings decades of global financial experience from the world's most prestigious institutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded overflow-hidden shadow-sm hover:shadow-xl transition-shadow group"
            >
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h4 className="text-lg font-poppins font-bold text-navy-900 mb-1">{member.name}</h4>
                <p className="text-gold-600 text-sm font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {member.bio}
                </p>
                <a href="#" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-navy-50 text-navy-700 hover:bg-navy-900 hover:text-white transition-colors" aria-label={`LinkedIn for ${member.name}`}>
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
