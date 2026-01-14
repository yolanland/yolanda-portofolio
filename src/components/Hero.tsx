import { motion } from 'framer-motion';
import { ChevronDown, Gamepad2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import avatarImage from '@/assets/fotoyola.png';
import heroPattern from '@/assets/hero-pattern.png';

export const Hero = () => {
  const { t } = useLanguage();

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroPattern})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/80" />

      {/* Floating Pixel Decorations */}
      <motion.div
        className="absolute top-20 left-10 w-4 h-4 bg-primary rounded-sm"
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-40 right-20 w-3 h-3 bg-secondary rounded-sm"
        animate={{ y: [0, -10, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-40 left-20 w-5 h-5 bg-accent rounded-sm"
        animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute bottom-60 right-10 w-3 h-3 bg-pixel-blue rounded-sm"
        animate={{ y: [0, -12, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Avatar */}
        <motion.div
          className="mb-8"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          <div className="relative inline-block">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-sm overflow-hidden pixel-border mx-auto">
              <img
                src={avatarImage}
                alt="Yolan Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Status Badge */}
            <motion.div
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground px-3 py-1 text-[10px] font-medium rounded-sm shadow-pixel whitespace-nowrap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Gamepad2 className="inline w-3 h-3 mr-1" />
              {t.hero.status}
            </motion.div>
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p
          className="text-muted-foreground text-sm md:text-base mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {t.hero.greeting}
        </motion.p>

        {/* Name */}
        <motion.h1
          className="font-pixel text-3xl md:text-5xl lg:text-6xl text-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {t.hero.name}
          <span className="text-primary">_</span>
        </motion.h1>

        {/* Role */}
        <motion.p
          className="text-lg md:text-xl text-primary font-medium mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {t.hero.role}
        </motion.p>

        {/* Headline */}
        <motion.p
          className="font-pixel text-xs md:text-sm text-muted-foreground mb-10 max-w-lg mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          "{t.hero.headline}"
        </motion.p>

        {/* CTA Button */}
        <motion.button
          onClick={scrollToProjects}
          className="pixel-btn bg-primary text-primary-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {t.hero.cta}
        </motion.button>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1, duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </div>
    </section>
  );
};
