import { motion as m } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';

const projects = [
  {
    title: "Mycafe",
    image: "/images/projects/mycafe.png",
    description: "MyCafe is a multi-vendor food ordering platform for malls and IT campuses, offering real-time ordering, centralized management, seamless payments, and RFID-based transactions.",
    tags: ["React", "Express", "postgresql"],
    liveUrl: "https://www.mycafe.exaatto.in/"
  },
  {
    title: "SGFrames ERP",
    image: "/images/projects/sgframes.png",
    description: "SGFrames ERP is a centralized system for managing projects, invoicing, billing, and audits in a glass manufacturing company, improving operational efficiency and workflow control.",
    tags: ["TypeScript", "Express", "postgresql"],
    liveUrl: "https://sgframes.erpsis.com/"
  },
  {
    title: "Event Booking & Product Marketplace Platform",
    image: "/images/projects/njevent.png",
    description: "A platform for managing event bookings and product sales with integrated payments and a seamless user experience.",
    tags: ["Html", "PHP", "MySql"],
    liveUrl: "https://njeventfusion.com/"
  },
  {
    title: "Real Estate CRM",
    image: "/images/projects/realestate.png",
    description: "A Real Estate CRM for managing sales, leads, projects, land records, and role-based operations in a centralized platform.",
    tags: ["React", "Express", "PostgreSQL"],
    liveUrl: "https://news-hub-seven-chi.vercel.app/"
  }
];

const Projects = () => {
  return (
    <section className="section-container" id="projects">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-2">
          <Folder size={24} className="text-blue-400" />
          <h2 className="gradient-text">Featured Projects</h2>
        </div>
        <p className="text-gray-400 mt-2">Things I've built</p>
      </m.div>
      
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <m.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="glass-card group overflow-hidden p-0!"
          >
            <div className="relative overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-blue-900/90 via-blue-900/40 to-transparent" />
              <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl text-white mb-3 font-semibold">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                {project.description}
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors group/link"
                >
                  <ExternalLink size={16} />
                  <span>Live Demo</span>
                  <span className="w-0 group-hover/link:w-4 h-px bg-blue-400 transition-all duration-300" />
                </a>
            
              </div>
            </div>
          </m.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
