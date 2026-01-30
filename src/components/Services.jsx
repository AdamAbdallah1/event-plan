import { motion } from 'framer-motion';
// Corrected to GiGlassCelebration and GiMicrophone (Verified)
import { GiBigDiamondRing, GiGlassCelebration, GiMicrophone } from 'react-icons/gi'; 
import { BsStars } from 'react-icons/bs';

const Services = () => {
  return (
    <section id="services" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Main Wedding Feature */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 md:row-span-2 glass rounded-[3rem] p-12 flex flex-col justify-between border-white/10 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <GiBigDiamondRing size={60} className="text-gold relative z-10" />
          <div className="relative z-10">
            <h2 className="text-4xl font-black uppercase mb-4 tracking-tighter">Luxury <br/> Weddings</h2>
            <p className="text-white/40 text-lg">Full-scale production including Zaffe, lighting, and hospitality management.</p>
          </div>
        </motion.div>
        
        {/* Gala Dinners */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass rounded-[3rem] p-8 border-white/10 group hover:bg-gold/5 transition-all"
        >
          <BsStars size={32} className="text-gold mb-6" />
          <h3 className="font-black uppercase text-sm tracking-widest">Gala Dinners</h3>
          <p className="text-white/30 text-xs mt-2">Elite corporate gatherings.</p>
        </motion.div>

        {/* Private Soirées - Corrected Icon Here */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass rounded-[3rem] p-8 border-white/10 group hover:bg-gold/5 transition-all"
        >
          <GiGlassCelebration size={32} className="text-gold mb-6" />
          <h3 className="font-black uppercase text-sm tracking-widest">Private Soirées</h3>
          <p className="text-white/30 text-xs mt-2">Intimate luxury celebrations.</p>
        </motion.div>

        {/* Corporate Activations */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:col-span-2 glass rounded-[3rem] p-12 border-white/10 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex justify-between items-start relative z-10">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-widest">Corporate Activations</h3>
              <p className="text-white/40 mt-2">High-stakes product launches in Beirut & beyond.</p>
            </div>
            <GiMicrophone size={32} className="text-gold" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;