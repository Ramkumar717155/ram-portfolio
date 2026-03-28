import { motion as m } from 'framer-motion';
import { Github, Linkedin, Twitter, Instagram, Mail, MapPin, ArrowRight, FileText } from 'lucide-react';
import Clock from './Clock';

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-blue-500/5 via-transparent to-transparent" />
      
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
      
      <m.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center text-center max-w-3xl"
      >
        <m.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 relative"
        >
          <div className="absolute -inset-4 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-xl" />
          <img
            src="/images/about/Ram.png"
            alt="Aditya Domle"
            className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-4 border-blue-500/30 relative z-10"
          />
        </m.div>
        
        <m.a 
          href="/"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20"
        >
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm text-blue-300">Available for projects</span>
        </m.a>
        
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mb-6"
        >
          <Clock />
        </m.div>
        
        <m.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="gradient-text mb-2"
        >
          Ramkumar N
        </m.h1>
        
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-2 text-gray-400 mb-6"
        >
          <MapPin size={16} className="text-blue-400" />
          <span className="text-sm">N.Pudur, Karaikudi, India</span>
        </m.div>
        
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <a
            href="https://github.com/Ramkumar717155"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-container hover:border-blue-400/50 transition-all duration-300"
          >
            <Github size={20} className="text-blue-400" />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-container hover:border-blue-400/50 transition-all duration-300"
          >
            <Linkedin size={20} className="text-blue-400" />
          </a>
          
          <a
            href="https://www.instagram.com/its_sujith_11"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-container hover:border-blue-400/50 transition-all duration-300"
          >
            <Instagram size={20} className="text-blue-400" />
          </a>
        </m.div>
        
        <m.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-xl md:text-2xl gradient-text mb-6 font-medium"
        >
          Full-Stack Developer
        </m.p>
        
        <m.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Self-taught Full-Stack Developer from India, specializing in modern web technologies and open-source development. Passionate about building scalable applications with Next.js and contributing to the developer community through open-source projects.
        </m.p>
        
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a href="mailto:ram717155@gmail.com" className="btn-primary">
            <Mail size={18} />
            Get in touch
            <ArrowRight size={16} />
          </a>
          <a href="#projects" className="btn-secondary">
            View Projects
          </a>
          {/* <a 
            href="/resume.pdf" 
            download="Aditya_Domle_Resume.pdf"
            className="btn-secondary"
          >
            <FileText size={18} />
            Resume
          </a> */}
        </m.div>
        
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 flex items-center gap-8 text-sm text-gray-500"
        >
          <div className="flex items-center gap-2">
            <span className="w-8 h-px bg-linear-to-r from-transparent to-blue-500/50" />
            <span>Scroll to explore</span>
          </div>
        </m.div>
      </m.div>
      
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-blue-500/30 rounded-full flex justify-center p-2">
          <m.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 bg-blue-400 rounded-full"
          />
        </div>
      </m.div>
    </section>
  );
};

export default Hero;
