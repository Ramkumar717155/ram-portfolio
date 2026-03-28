import { motion as m } from 'framer-motion';
import { Wrench } from 'lucide-react';
import {
  siJavascript,
  siReact,
  siNextdotjs,
  siNodedotjs,
  siTailwindcss,
  siExpress,
  siMongodb,
  siMysql,
  siPostgresql,
  siSupabase,
  siDocker,
  siVercel,
  siGit,
  siGithub,
  siPostman,
  siRedis,
  siCloudflare,
  siPython,
  siFlask,
  siPhp,
} from 'simple-icons';

const skills = [
  { name: "JavaScript", icon: siJavascript, color: "#F7DF1E" },
  { name: "React", icon: siReact, color: "#61DAFB" },
  { name: "Next.js", icon: siNextdotjs, color: "#ffffff" },
  { name: "Node.js", icon: siNodedotjs, color: "#339933" },
  { name: "Tailwind", icon: siTailwindcss, color: "#06B6D4" },
  { name: "Express", icon: siExpress, color: "#ffffff" },
  { name: "MongoDB", icon: siMongodb, color: "#47A248" },
  { name: "MySQL", icon: siMysql, color: "#4479A1" },
  { name: "PostgreSQL", icon: siPostgresql, color: "#4169E1" },
  { name: "Supabase", icon: siSupabase, color: "#3FCF8E" },
  { name: "Vercel", icon: siVercel, color: "#ffffff" },
  { name: "Git", icon: siGit, color: "#F05032" },
  { name: "GitHub", icon: siGithub, color: "#ffffff" },
  { name: "Postman", icon: siPostman, color: "#FF6C37" },
  { name: "Redis", icon: siRedis, color: "#DC382D" },
  { name: "Cloudflare", icon: siCloudflare, color: "#F38020" },
  { name: "Python", icon: siPython, color: "#3776AB" },
  { name: "Flask", icon: siFlask, color: "#ffffff" },
  { name: "PHP", icon: siPhp, color: "#777BB4" },
  { name: "FlutterFlow", badge: true, color: "#4C49E0" },
];

const TechStack = () => {
  return (
    <section className="section-container bg-linear-to-b from-blue-500/5 to-transparent" id="tech">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-2">
          <Wrench size={24} className="text-blue-400" />
          <h2 className="gradient-text">Tech Arsenal</h2>
        </div>
        <p className="text-gray-400 mt-2">Technologies I work with</p>
      </m.div>
      
      <m.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass-card"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill, index) => (
              <m.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="flex flex-col items-center justify-center gap-2 p-4 bg-linear-to-br from-blue-500/5 to-cyan-500/5 border border-blue-500/10 rounded-xl cursor-default transition-all duration-300 hover:border-blue-400/40 hover:bg-linear-to-br hover:from-blue-500/15 hover:to-cyan-500/15 group"
              >
                {skill.badge ? (
                  <div 
                    className="tech-icon w-10 h-10 flex items-center justify-center rounded-lg font-bold text-sm"
                    style={{ backgroundColor: skill.color + '20', color: skill.color }}
                  >
                    FF
                  </div>
                ) : (
                  <div 
                    className="tech-icon w-10 h-10 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                    dangerouslySetInnerHTML={{ __html: skill.icon.svg }}
                    style={{ color: skill.color }}
                  />
                )}
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors text-center">
                  {skill.name}
                </span>
              </m.div>
            ))}
        </div>
      </m.div>
    </section>
  );
};

export default TechStack;
