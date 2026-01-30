import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative grid lg:grid-cols-2 gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/20 rounded-full blur-3xl animate-pulse" />
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000" 
              alt="Luxury Setup" 
              className="rounded-[2rem] shadow-2xl relative z-10 w-full object-cover h-[500px]"
            />
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              className="absolute -bottom-10 -right-10 bg-cedar p-8 rounded-2xl shadow-2xl z-20 hidden md:block"
            >
              <p className="text-gold font-black text-4xl">10+</p>
              <p className="text-white text-sm uppercase tracking-widest font-bold">Years of Excellence</p>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-bold tracking-[0.3em] uppercase block mb-4">Who We Are</span>
            <h2 className="text-4xl md:text-6xl font-black text-cedar mb-8 leading-tight">Authentic Heritage Meets <span className="text-gold">Modern Elegance</span></h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Based in the vibrant heart of Beirut, we are more than event planners. We are storytellers. We specialize in transforming your dreams into meticulously crafted realities.
            </p>
            
            <div className="space-y-4">
              {['Customized Zaffe Arrangements', 'Exclusive Venue Partnerships', 'Premium Catering & Mixology'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-cedar font-bold">
                  <div className="w-2 h-2 bg-gold rotate-45" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;