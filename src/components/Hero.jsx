import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Liquid Mesh Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-[#050505]">
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }} 
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-[10%] left-[10%] w-[40%] h-[40%] bg-gold/10 blur-[150px] rounded-full" 
        />
        <motion.div 
          animate={{ x: [0, -40, 0], y: [0, -60, 0] }} 
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-[10%] right-[10%] w-[30%] h-[30%] bg-cedar/20 blur-[150px] rounded-full" 
        />
      </div>

      <div className="text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 inline-block glass px-6 py-2 rounded-full border-white/10"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold">Elite Event Management</span>
        </motion.div>
        
        <h1 className="text-[12vw] md:text-[8vw] leading-[0.85] font-black uppercase tracking-tighter mb-10">
          Unforgettable <br/>
          <span className="text-gold italic font-serif lowercase">Production</span>
        </h1>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <motion.button whileHover={{ scale: 1.05 }} className="btn-liquid text-black">Our Portfolio</motion.button>
          <motion.button whileHover={{ scale: 1.05 }} className="px-8 py-4 rounded-full border border-white/20 font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">Watch Showreel</motion.button>
        </div>
      </div>
    </section>
  );
};
export default Hero;