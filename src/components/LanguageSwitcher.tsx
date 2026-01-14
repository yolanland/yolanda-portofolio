import { useLanguage, Language } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';

const languages: { code: Language; flag: string; label: string }[] = [
  { code: 'id', flag: '🇮🇩', label: 'ID' },
  { code: 'en', flag: '🇬🇧', label: 'EN' },
  { code: 'ko', flag: '🇰🇷', label: 'KO' },
];

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-sm">
      {languages.map((lang) => (
        <motion.button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`lang-btn flex items-center gap-1.5 ${
            language === lang.code
              ? 'active'
              : 'bg-transparent text-muted-foreground hover:text-foreground'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>{lang.flag}</span>
          <span className="hidden sm:inline text-[10px]">{lang.label}</span>
        </motion.button>
      ))}
    </div>
  );
};
