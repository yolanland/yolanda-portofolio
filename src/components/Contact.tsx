import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Mail, Github, Linkedin, Gamepad2 } from 'lucide-react';
import { CVGameModal } from './CVGameModal';

export const Contact = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isGameOpen, setIsGameOpen] = useState(false);

  const socialLinks = [
    {
      name: 'Email',
      icon: Mail,
      href: 'mailto:sitiyolandahareniza@gmail.com',
      label: 'sitiyolandahareniza@gmail.com',
    },
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/yolanland',
      label: 'yolanland',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/siti-yolanda-hareniza-8325b5352/',
      label: 'Siti Yolanda Hareniza',
    },
  ];

  return (
    <>
      <section id="contact" className="py-20 md:py-32 bg-muted/30" ref={ref}>
        <div className="section-container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            {t.contact.title}
          </motion.h2>

          <motion.p
            className="text-muted-foreground text-center max-w-lg mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {t.contact.subtitle}
          </motion.p>

          <div className="max-w-2xl mx-auto">
            {/* Contact Links */}
            <motion.div
              className="grid gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-card flex items-center gap-4 hover:border-primary transition-colors group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-12 h-12 bg-muted rounded-sm flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-pixel text-[10px] text-primary block mb-1">
                        {link.name}
                      </span>
                      <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                        {link.label}
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </motion.div>

            {/* Download CV Button */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <motion.button
                onClick={() => setIsGameOpen(true)}
                className="pixel-btn bg-primary text-primary-foreground gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Gamepad2 className="w-4 h-4" />
                {t.contact.downloadCV}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      <CVGameModal isOpen={isGameOpen} onClose={() => setIsGameOpen(false)} />
    </>
  );
};
