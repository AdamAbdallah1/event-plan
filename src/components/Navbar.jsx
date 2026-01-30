import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMenuAlt4 } from 'react-icons/hi';
import { IoClose } from 'react-icons/io5';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}>
      {/* Scroll Background - This creates the "Liquid Glass" bar only when scrolling */}
      <div className={`absolute inset-0 transition-all duration-500 -z-10 ${
        isScrolled 
        ? 'bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-2xl' 
        : 'bg-transparent'
      }`} />

      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo - Kept WHITE and GOLD for the dark theme consistency */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }} 
          className="text-2xl font-black tracking-tighter uppercase text-white"
        >
          Beirut<span className="text-[#c5a059] italic font-serif lowercase ml-1">Events</span>
        </motion.div>

        {/* Navigation Pill - Adapts its contrast based on scroll */}
        <div className={`hidden lg:flex rounded-full px-8 py-2.5 gap-8 items-center transition-all duration-500 border ${
          isScrolled 
          ? 'bg-white/5 border-white/20' 
          : 'bg-transparent border-transparent'
        }`}>
          {['Services', 'About', 'Portfolio', 'Contact'].map((l) => (
            <a 
              key={l} 
              href={`#${l.toLowerCase()}`} 
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-white hover:text-[#c5a059] transition-colors"
            >
              {l}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Mobile Toggle */}
          <button 
            onClick={() => setMobileNav(true)} 
            className="lg:hidden p-3 rounded-xl bg-white/5 border border-white/10 text-white"
          >
            <HiOutlineMenuAlt4 size={24}/>
          </button>

          {/* Luxury Inquire Button */}
          <button className="hidden lg:block relative overflow-hidden px-8 py-3 rounded-full font-black uppercase tracking-widest text-[10px] transition-all bg-[#c5a059] text-black hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(197,160,89,0.3)]">
            Inquire Now
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay - Full Dark for high-end feel */}
      <AnimatePresence>
        {mobileNav && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }} 
            animate={{ opacity: 1, scale: 1 }} 
            exit={{ opacity: 0, scale: 1.1 }} 
            className="fixed inset-0 bg-[#050505]/95 backdrop-blur-2xl z-[200] p-10 flex flex-col justify-center items-center text-center"
          >
            <button onClick={() => setMobileNav(false)} className="absolute top-10 right-10 text-white hover:text-[#c5a059] transition-colors">
              <IoClose size={40}/>
            </button>
            <div className="flex flex-col gap-10">
              {['Services', 'About', 'Portfolio', 'Contact'].map((l) => (
                <a 
                  key={l} 
                  onClick={() => setMobileNav(false)} 
                  href={`#${l.toLowerCase()}`} 
                  className="text-4xl font-black uppercase tracking-tighter text-white hover:text-[#c5a059] transition-all"
                >
                  {l}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;