import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ExternalLink } from 'lucide-react';

const projectTech: Record<number, string[]> = {
  0: ['Figma', 'HTML', 'CSS', 'JavaScript'],
  1: ['Figma', 'HTML', 'CSS'],
  2: ['HTML', 'CSS', 'JavaScript'],
  3: ['HTML', 'CSS', 'PHP 8', 'MySQL', 'Google Maps API'],
  4: ['Figma', 'HTML', 'CSS', 'PHP 8', 'Bootstrap 5'],
};

const projectColors = [
  'from-primary/20 to-secondary/20',
  'from-secondary/20 to-accent/20',
  'from-accent/20 to-pixel-blue/20',
  'from-pixel-blue/20 to-pixel-purple/20',
  'from-pixel-purple/20 to-primary/20',
];

export const Projects = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20 md:py-32" ref={ref}>
      <div className="section-container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {t.projects.title}
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.projects.items.map((project, index) => (
            <motion.div
              key={index}
              className="project-card group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Project Header with Gradient */}
              <div className={`h-32 bg-gradient-to-br ${projectColors[index]} relative overflow-hidden`}>
                {/* Pixel Grid Pattern */}
                <div className="absolute inset-0 opacity-30">
                  <div className="grid grid-cols-8 grid-rows-4 h-full">
                    {Array.from({ length: 32 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="border border-foreground/5"
                        animate={hoveredIndex === index ? { 
                          backgroundColor: i % 3 === 0 ? 'hsl(var(--primary) / 0.1)' : 'transparent' 
                        } : {}}
                        transition={{ delay: i * 0.01 }}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Project Number */}
                <div className="absolute top-3 left-3 font-pixel text-[10px] text-foreground/40">
                  #{String(index + 1).padStart(2, '0')}
                </div>

                {/* View Icon */}
                <motion.div
                  className="absolute top-3 right-3 w-8 h-8 bg-background/90 rounded-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.1 }}
                >
                  <ExternalLink className="w-4 h-4 text-foreground" />
                </motion.div>
              </div>

              {/* Project Content */}
              <div className="p-5">
                <div className="mb-3">
                  <span className="text-[10px] font-medium text-primary uppercase tracking-wider">
                    {project.subtitle}
                  </span>
                  <h3 className="font-pixel text-xs text-foreground mt-1">
                    {project.title}
                  </h3>
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="space-y-3">
                  {/* Role */}
                  <div className="flex items-start gap-2">
                    <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider min-w-[50px]">
                      {t.projects.role}:
                    </span>
                    <span className="text-xs text-foreground">
                      {project.role}
                    </span>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {projectTech[index]?.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-[10px] bg-muted text-muted-foreground rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
