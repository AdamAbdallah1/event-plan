import { motion } from 'framer-motion';

const items = [
  { 
    title: "Phoenicia Grand Ball", 
    date: "2025", 
    img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-2" // Large horizontal card
  },
  { 
    title: "Byblos Seaside", 
    date: "2025", 
    img: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-1" // Square card
  },
  { 
    title: "Faraya Winter Gala", 
    date: "2026", 
    img: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-1" // Square card
  },
  { 
    title: "Beirut Night", 
    date: "2026", 
    img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-2" // Large horizontal card
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-32 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#c5a059] font-bold tracking-[0.4em] uppercase text-xs"
          >
            Our Gallery
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mt-4"
          >
            Recent <span className="text-[#c5a059] italic font-serif lowercase">Productions</span>
          </motion.h2>
        </div>

        {/* Liquid Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.95 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-[2rem] border border-white/10 h-[400px] ${item.size}`}
            >
              {/* Image with Liquid Scale Effect */}
              <img 
                src={item.img} 
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110" 
                alt={item.title}
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000"; }} // Fallback if link breaks
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              
              {/* Content Box */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex flex-col transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-[#c5a059] font-bold tracking-widest uppercase text-[10px] mb-2">{item.date}</span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white">{item.title}</h3>
                  
                  {/* Liquid reveal "View Project" on hover */}
                  <motion.div className="h-0 overflow-hidden group-hover:h-8 transition-all duration-500 flex items-center">
                    <span className="text-white/40 text-[10px] uppercase font-bold tracking-[0.2em] mt-2">View Experience —</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;