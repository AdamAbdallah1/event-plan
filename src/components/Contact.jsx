import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 px-4 md:px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-[2rem] md:rounded-[4rem] p-8 md:p-20 grid lg:grid-cols-2 gap-12 lg:gap-20 border-white/5"
      >
        {/* Text Side */}
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
            Ready to <br className="hidden md:block"/>
            <span className="text-[#c5a059] italic font-serif lowercase">Create?</span>
          </h2>
          <p className="text-white/40 text-base md:text-xl mb-8 md:mb-12 max-w-md">
            Limited availability for the 2026 season. Consult with our production architects today.
          </p>
          
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-[#c5a059] uppercase tracking-[0.2em] font-bold text-[10px] mb-1">Office</p>
              <p className="text-lg md:text-xl font-bold">Beirut, Lebanon</p>
            </div>
            <div>
              <p className="text-[#c5a059] uppercase tracking-[0.2em] font-bold text-[10px] mb-1">Direct Line</p>
              <p className="text-lg md:text-xl font-bold">+961 03 000 000</p>
            </div>
          </div>
        </div>
        
        {/* Form Side */}
        <form 
          onSubmit={(e) => e.preventDefault()} 
          className="flex flex-col gap-5 md:gap-8 bg-white/5 p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] border border-white/5"
        >
          <div className="flex flex-col gap-1">
            <label className="text-[9px] font-bold tracking-widest text-white/30 uppercase ml-4">Full Name</label>
            <input 
              type="text" 
              placeholder="Ex: Sami Mansour" 
              className="bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-[#c5a059] outline-none font-bold text-sm transition-all" 
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[9px] font-bold tracking-widest text-white/30 uppercase ml-4">Email Address</label>
            <input 
              type="email" 
              placeholder="sami@example.com" 
              className="bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-[#c5a059] outline-none font-bold text-sm transition-all" 
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[9px] font-bold tracking-widest text-white/30 uppercase ml-4">Event Type</label>
            <select className="bg-[#0a1208] border border-white/10 rounded-2xl p-4 focus:border-[#c5a059] outline-none font-bold text-sm transition-all text-white appearance-none">
               <option>WEDDING PRODUCTION</option>
               <option>CORPORATE GALA</option>
               <option>PRIVATE PARTY</option>
            </select>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#c5a059] text-black py-4 md:py-6 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(197,160,89,0.2)] mt-4"
          >
            Inquire via WhatsApp <FaWhatsapp size={18}/>
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;