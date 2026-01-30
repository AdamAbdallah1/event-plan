const Footer = () => {
  return (
    <footer className="bg-offwhite py-12 border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-2xl font-black text-cedar">
          BEIRUT<span className="text-gold">EVENTS</span>
        </div>
        
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} Beirut Events Co. Crafted by <span className="text-cedar font-bold uppercase tracking-tighter">Cedars Tech</span>
        </p>

        <div className="flex gap-6 text-cedar">
          <a href="#" className="hover:text-gold transition-colors font-bold">Instagram</a>
          <a href="#" className="hover:text-gold transition-colors font-bold">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;