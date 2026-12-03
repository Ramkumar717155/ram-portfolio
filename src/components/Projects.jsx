
import { useState } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
import { ExternalLink, Folder, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "CafeyPay / MyCafe",
    category: "POS & FoodTech",
    status: "Live Feature",
    description:
      "A cafeteria management platform with RFID-based food collection, employee food tracking and cafeteria operations. Multi-vendor food ordering functionality is currently under development.",
    tags: ["React", "Express", "PostgreSQL", "Socket.IO", "RFID"],
    image: "/images/projects/mycafe.png",
    liveUrl: "https://cafeypay.com"
  },
  {
    title: "SGFrames ERP",
    category: "Enterprise",
    status: "UAT",
    description:
      "A centralized ERP system for a glass manufacturing company, covering project management, invoicing, billing and audit workflows.",
    tags: ["TypeScript", "Express", "PostgreSQL"],
    image: "/images/projects/sgframes.png",
    liveUrl: "https://sgframes.erpsis.com/"
  },
  {
    title: "Real Estate CRM",
    category: "Enterprise",
    status: "UAT",
    description:
      "A real estate CRM designed to manage leads, sales activities, projects, land records and role-based business operations.",
    tags: ["React", "Express", "PostgreSQL"],
    image: "/images/projects/realestate.png",
    liveUrl: "https://recrm.erpsis.com/login"
  },
  {
    title: "Exaatto ERP",
    category: "Enterprise",
    status: "UAT",
    description:
      "An enterprise resource planning application designed to centralize business processes and operational management.",
    tags: ["ERP", "Business Management"],
    image: "/images/projects/ERP.png",
    liveUrl: "http://erp.exaatto.in/"
  },
  {
    title: "UniversalOps",
    category: "Enterprise",
    status: "UAT",
    description:
      "A workforce and operations management platform focused on employee management, workforce activities and time tracking.",
    tags: ["Workforce Management", "Time Tracking"],
    image: "/images/projects/universalops.png",
    liveUrl: "https://universalops.erpsis.com/"
  },
  {
    title: "Universal Web POS",
    category: "POS & FoodTech",
    status: "UAT",
    description:
      "A web-based point-of-sale application designed to support billing, sales transactions and business operations.",
    tags: ["POS", "Billing", "Business Management"],
    image: "/images/projects/universalwebpos.png",
    liveUrl: "https://universalwebpos.erpsis.com/"
  },
  {
    title: "Thizcountz",
    category: "E-commerce",
    status: "UAT",
    description:
      "An e-commerce platform designed to provide an online shopping experience with product browsing and purchasing workflows.",
    tags: ["E-commerce", "Online Shopping"],
    image: "/images/projects/thizcountz.png",
    liveUrl: "http://thizcountz.com/"
  },
  {
    title: "Elampillai Collections",
    category: "E-commerce",
    status: "Live",
    description:
      "An online fashion and saree shopping website featuring product collections and an e-commerce storefront.",
    tags: ["E-commerce", "Fashion", "Online Store"],
    image: "/images/projects/elampillaicollections.png",
    liveUrl: "https://www.elampillaicollections.com/"
  },
  {
    title: "SRK ADS",
    category: "Business Websites",
    status: "Live",
    description:
      "A business website showcasing advertising services, brand promotions, outdoor advertising and customer enquiries.",
    tags: ["Business Website", "Advertising"],
    image: "/images/projects/srkads.png",
    liveUrl: "https://www.srkads.in/"
  },
  {
    title: "SRK Event Management",
    category: "Business Websites",
    status: "Live",
    description:
      "An event management website presenting event planning services, event categories and customer enquiry options.",
    tags: ["Business Website", "Event Management"],
    image: "/images/projects/srkevent.png",
    liveUrl: "https://www.srkeventmanagement.in/"
  }
];

const categories = [
  "All Projects",
  "Enterprise",
  "POS & FoodTech",
  "E-commerce",
  "Business Websites"
];

const statusStyles = {
  Live: "bg-emerald-400 text-emerald-950 border-emerald-300",
  "Live Feature": "bg-emerald-400 text-emerald-950 border-emerald-300",
  UAT: "bg-amber-400 text-amber-950 border-amber-300"
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="section-container py-16" id="projects">

      {/* Section Heading */}
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-3">
          <Folder size={24} className="text-blue-400" />
          <h2 className="gradient-text">Projects</h2>
        </div>

        <p className="text-gray-400 max-w-2xl">
          A collection of business applications, enterprise
          solutions and web platforms I've worked on.
        </p>

        <div className="flex flex-wrap gap-6 mt-7">
          <div>
            <p className="text-2xl font-bold text-white">
              {projects.length}+
            </p>
            <p className="text-xs text-gray-500">Projects</p>
          </div>

          <div>
            <p className="text-2xl font-bold text-white">
              5
            </p>
            <p className="text-xs text-gray-500">Project Categories</p>
          </div>
        </div>
      </m.div>

      {/* Category Tabs */}
      <div className="relative mb-8 overflow-x-auto pb-3 scrollbar-hide">
        <div className="flex items-center gap-2 min-w-max">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium
                transition-colors duration-300
                ${
                  activeCategory === category
                    ? "text-white bg-blue-500/15"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
            >
              {category}

              {activeCategory === category && (
                <m.span
                  layoutId="activeProjectTab"
                  className="absolute inset-0 rounded-full border border-blue-400/40"
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Project Cards */}
      <AnimatePresence mode="wait">
        <m.div
          key={activeCategory}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <m.article
              key={project.title}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.07
              }}
              whileHover={{ y: -7 }}
              className="glass-card group overflow-hidden p-0 flex flex-col"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-52 bg-slate-800">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  className="w-full h-full object-cover
                    transition-transform duration-500
                    group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t
                  from-slate-950/80 via-transparent to-transparent" />

                <div className="absolute top-4 left-4">
                  <span
  className={`inline-flex items-center px-3 py-1.5
    rounded-full text-xs font-bold
    border shadow-lg z-20 relative
    ${statusStyles[project.status]}`}
>
  {project.status === "UAT" ? "UAT Testing" : project.status}
</span>
                </div>

                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full text-xs
                    bg-black/40 text-white border border-white/10
                    backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                <div className="absolute bottom-4 left-5 right-5
                  flex flex-wrap gap-2">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs rounded-full
                        bg-blue-500/20 border border-blue-400/20
                        text-blue-100 backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-white
                  mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="mt-auto pt-4 border-t border-white/10">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2
                      text-sm font-medium text-blue-400
                      hover:text-blue-300 transition-colors"
                  >
                    View Project
                    <ArrowUpRight
                      size={17}
                      className="transition-transform
                        group-hover:translate-x-1
                        group-hover:-translate-y-1"
                    />
                  </a>
                </div>
              </div>
            </m.article>
          ))}
        </m.div>
      </AnimatePresence>

      {/* Footer */}
      <m.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <p className="text-gray-500 text-sm">
          Interested in working together?
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 mt-3
            text-blue-400 hover:text-blue-300 font-medium
            transition-colors"
        >
          Let's discuss your project
          <ArrowUpRight size={17} />
        </a>
      </m.div>

    </section>
  );
};

export default Projects;
