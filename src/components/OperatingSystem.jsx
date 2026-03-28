import { motion as m } from 'framer-motion';
import { Monitor } from 'lucide-react';
import { siLinux } from 'simple-icons';

const OperatingSystem = () => {
  return (
    <section className="section-container bg-linear-to-b from-blue-500/5 to-transparent">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-2">
          <Monitor size={24} className="text-blue-400" />
          <h2 className="gradient-text">Operating Systems</h2>
        </div>
        <p className="text-gray-400 mt-2">Platforms I work with</p>
      </m.div>
      
      <m.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass-card"
      >
        <div className="flex justify-center gap-8">
          <m.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0 }}
            whileHover={{ scale: 1.05, y: -4 }}
            className="flex flex-col items-center justify-center gap-2 p-6 bg-linear-to-br from-blue-500/5 to-cyan-500/5 border border-blue-500/10 rounded-xl cursor-default transition-all duration-300 hover:border-blue-400/40 hover:bg-linear-to-br hover:from-blue-500/15 hover:to-cyan-500/15 group"
          >
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="4" width="22" height="22" fill="#F25022"/>
              <rect x="30" y="4" width="22" height="22" fill="#7FBA00"/>
              <rect x="4" y="30" width="22" height="22" fill="#00A4EF"/>
              <rect x="30" y="30" width="22" height="22" fill="#FFB900"/>
            </svg>
            <span className="text-base text-gray-300 group-hover:text-white transition-colors text-center font-medium">
              Windows
            </span>
          </m.div>

          <m.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
            whileHover={{ scale: 1.05, y: -4 }}
            className="flex flex-col items-center justify-center gap-2 p-6 bg-linear-to-br from-blue-500/5 to-cyan-500/5 border border-blue-500/10 rounded-xl cursor-default transition-all duration-300 hover:border-blue-400/40 hover:bg-linear-to-br hover:from-blue-500/15 hover:to-cyan-500/15 group"
          >
            <div 
              className="w-14 h-14 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
              dangerouslySetInnerHTML={{ __html: siLinux.svg }}
              style={{ color: "#FFFFFF" }}
            />
            <span className="text-base text-gray-300 group-hover:text-white transition-colors text-center font-medium">
              Linux
            </span>
          </m.div>
        </div>
      </m.div>
    </section>
  );
};

export default OperatingSystem;
