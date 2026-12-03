import { motion as m } from 'framer-motion';
import { Mail, ExternalLink, ArrowRight, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section className="section-container bg-linear-to-b from-blue-500/5 to-transparent" id="contact">
      <m.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center"
      >
        <m.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-linear-to-br from-blue-500 to-cyan-500 p-px">
            <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center">
              <MessageCircle size={32} className="text-blue-400" />
            </div>
          </div>
          <h2 className="gradient-text text-3xl md:text-4xl mb-4">Let's Work Together</h2>
          <p className="text-gray-400 leading-relaxed">
            Have a project in mind or want to collaborate? I'm always open to discussing new opportunities, creative ideas, or ways to bring your vision to life.
          </p>
        </m.div>
        
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="mailto:ram717155@gmail.com"
            className="btn-primary w-full sm:w-auto justify-center text-sm sm:text-base"
          >
            <Mail size={18} />
            <span className="truncate">ram717155@gmail.com</span>
            <ArrowRight size={16} />
          </a>
          
        </m.div>
        
        <m.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-8 border-t border-blue-500/20"
        >
          <p className="text-sm text-gray-500 mb-4">Or find me on</p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com/Ramkumar717155"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              GitHub
            </a>
            <span className="w-1 h-1 rounded-full bg-gray-600" />
            <a
              href="https://www.linkedin.com/in/ram-kumar-689644239"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              LinkedIn
            </a>
            <span className="w-1 h-1 rounded-full bg-gray-600" />
          
          </div>
        </m.div>
      </m.div>
      
      <m.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="mt-16 text-center"
      >
        <p className="text-sm text-gray-600">
          Designed & Built by <span className="text-blue-400">Ramkumar</span> • {new Date().getFullYear()}
        </p>
      </m.footer>
    </section>
  );
};

export default Contact;
