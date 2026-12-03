import { motion as m } from 'framer-motion';
import { Award, GraduationCap, Briefcase } from 'lucide-react';

const experiences = [
{
  title: "OK Solutions",
  role: "Full Stack Developer",
  period: "March 2024 - November 2024",
  icon: Briefcase,
  description: "Worked as a Full Stack Developer at OK Solutions, contributing to both frontend and backend development. Built automation tools, WordPress websites, and IoT-based projects using Raspberry Pi and embedded systems.",
  points: [
    "Developed and maintained full-stack web applications supporting both frontend and backend functionalities",
    "Built automation tools for e-commerce product scraping and data processing workflows",
    "Designed and developed WordPress websites for client requirements",
    "Worked on IoT projects using Raspberry Pi, including human presence detection with color indication systems",
    "Implemented smart agriculture solutions and water level indicator systems",
    "Wrote efficient C code for embedded systems and hardware interaction",
    "Collaborated with team members to deliver scalable and practical solutions across domains",
  ]
},
{
  title: "Maxcode Solutions",
  role: "Backend Developer (Freelance)",
  period: "February 2025 - October 2025",
  icon: Briefcase,
  description: "Worked as a freelance Backend Developer on a full-time project basis at Maxcode Solutions, building and deploying scalable web applications using PHP. Contributed to multiple client projects including e-commerce platforms and booking systems.",
  points: [
    "Developed backend systems for multi-vendor e-commerce platforms with product, order, and user management",
    "Built and maintained event booking systems with real-time availability and booking workflows",
    "Designed and optimized database schemas for performance and scalability",
    "Implemented RESTful APIs and handled server-side logic using PHP",
    "Performed end-to-end testing, debugging, and deployment of applications",
    "Collaborated with clients and teams to deliver project requirements on time",
  ]
},
  {
  title: "Exaatto Softtech Pvt Ltd",
  role: "Full Stack Developer",
  period: "September 2025 - Present",
  icon: Briefcase,
  description: "Working as a Full Stack Developer at Exaatto Softtech Pvt Ltd, developing scalable web applications, PWAs, and CRM systems using modern technologies. Responsible for end-to-end development including UI/UX design, backend implementation, and deployment.",
  points: [
    "Developed and maintained multiple web applications and Progressive Web Apps (PWA)",
    "Designed and implemented CRM systems with role-based dashboards and scalable architecture",
    "Built a multi-vendor hotel booking application with complete UI/UX design and backend integration",
    "Worked across full stack including frontend, backend, and database design",
    "Handled deployment, cloud configuration, and DevOps practices for production-ready applications",
    "Collaborated with teams to deliver efficient and user-centric solutions",
  ]
}
];

const Journey = () => {
  return (
    <section className="section-container" id="journey">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h2 className="gradient-text">Professional Journey</h2>
        <p className="text-gray-400 mt-2">My open-source contributions and learning path</p>
      </m.div>
      
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-blue-500/50 via-cyan-500/30 to-transparent" />
        
        <div className="space-y-8 md:space-y-12">
          {experiences.map((exp, index) => (
            <m.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-6 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="hidden md:block md:w-1/2" />
              
              <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-background z-10">
                <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-50" />
              </div>
              
              <div className="md:w-1/2 pl-10 md:pl-0">
                <div className="glass-card group">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="icon-container w-10! h-10! p-2! shrink-0">
                        <exp.icon size={20} className="text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg text-white font-semibold truncate">{exp.title}</h3>
                        <p className="text-blue-400 text-sm font-medium">{exp.role}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20 shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-400 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-linear-to-r from-blue-500 to-cyan-400 mt-2 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
