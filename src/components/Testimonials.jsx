import { motion } from 'framer-motion';
import { HiStar } from 'react-icons/hi';
import { FaTree } from 'react-icons/fa'; // Stable Lebanese-vibe replacement

const reviews = [
  { name: 'Sami Mansour', city: 'Beirut', text: 'The most professional team in Lebanon. They handled 400 guests without a single hiccup.' },
  { name: 'Lara Khoury', city: 'Jounieh', text: 'Turned our product launch into a masterpiece. The decor was pure Phoenician gold.' },
  { name: 'Rami Haddad', city: 'Zahle', text: 'Excellent service and attention to the traditional Zaffe. Perfection at its best.' },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-10 right-10 text-gold/5 rotate-12 -z-0">
        <FaTree size={400} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="text-center text-5xl font-black uppercase tracking-tighter mb-16">
          Client <span className="text-gold italic font-serif lowercase">Legacy</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((rev, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-10 rounded-[2.5rem] glass border-white/5 hover:border-gold/40 transition-all group"
            >
              <div className="flex text-gold mb-6 gap-1">
                {[...Array(5)].map((_, i) => <HiStar key={i} size={20} />)}
              </div>
              <p className="text-white/60 text-lg italic mb-8 leading-relaxed">"{rev.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-black font-black">
                  {rev.name[0]}
                </div>
                <div>
                  <h4 className="font-extrabold text-white group-hover:text-gold transition-colors">{rev.name}</h4>
                  <p className="text-xs text-gold font-bold uppercase tracking-wider">{rev.city}, LB</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;