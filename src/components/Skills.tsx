import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Code2, 
  Palette, 
  Wrench,
  FileCode,
  Database,
  Globe,
  Figma,
  Github
} from 'lucide-react';

const webDevSkills = [
  { name: 'HTML', icon: Globe },
  { name: 'CSS', icon: Palette },
  { name: 'JavaScript', icon: FileCode },
  { name: 'PHP', icon: Database },
];

const uiuxSkills = [
  { name: 'Figma', icon: Figma },
];

const tools = [
  { name: 'VS Code', icon: Code2 },
  { name: 'Git', icon: Github },
  { name: 'Bootstrap', icon: Wrench },
  { name: 'MySQL', icon: Database },
];

export const Skills = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-20 md:py-32" ref={ref}>
      <div className="section-container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {t.skills.title}
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Web Development */}
          <motion.div
            className="pixel-card"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 bg-primary" />
              <h3 className="font-pixel text-xs text-foreground">
                {t.skills.webDev}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {webDevSkills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    className="skill-badge"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -3 }}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* UI/UX */}
          <motion.div
            className="pixel-card"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 bg-secondary" />
              <h3 className="font-pixel text-xs text-foreground">
                {t.skills.uiux}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {uiuxSkills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    className="skill-badge"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -3 }}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            className="pixel-card"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 bg-accent" />
              <h3 className="font-pixel text-xs text-foreground">
                {t.skills.tools}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {tools.map((skill) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    className="skill-badge"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -3 }}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
