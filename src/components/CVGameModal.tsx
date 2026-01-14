import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { X, Download, Sparkles } from 'lucide-react';

interface CVGameModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CORRECT_PIN = '0000';

export const CVGameModal = ({ isOpen, onClose }: CVGameModalProps) => {
  const { t } = useLanguage();
  const [pin, setPin] = useState(['', '', '', '']);
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (isOpen) {
      setPin(['', '', '', '']);
      setIsError(false);
      setIsSuccess(false);
      setShowConfetti(false);
      // Focus first input when modal opens
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }
  }, [isOpen]);

  const handleInputChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newPin = [...pin];
    newPin[index] = value.slice(-1); // Only take last digit
    setPin(newPin);
    setIsError(false);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check PIN when all digits are entered
    if (index === 3 && value) {
      const fullPin = [...newPin.slice(0, 3), value.slice(-1)].join('');
      checkPin(fullPin);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const checkPin = (enteredPin: string) => {
    if (enteredPin === CORRECT_PIN) {
      setIsSuccess(true);
      setShowConfetti(true);
    } else {
      setIsError(true);
      setPin(['', '', '', '']);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 300);
    }
  };

  const handleDownload = () => {
  const link = document.createElement('a');
  link.href = '/cv/SitiYolandaHareniza_ CurriculumVitae.pdf';
  link.download = 'SitiYolandaHareniza_ CurriculumVitae.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  onClose();
};


  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-foreground/50"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-card pixel-border-lg p-6 md:p-8 max-w-md w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Confetti Effect */}
            {showConfetti && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: '50%',
                      backgroundColor: ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))', 'hsl(var(--pixel-blue))'][i % 4],
                    }}
                    initial={{ y: 0, opacity: 1, rotate: 0 }}
                    animate={{
                      y: -200 - Math.random() * 100,
                      x: (Math.random() - 0.5) * 200,
                      opacity: 0,
                      rotate: Math.random() * 720,
                    }}
                    transition={{
                      duration: 1 + Math.random() * 0.5,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </div>
            )}

            {/* Content */}
            <div className="text-center">
              <h3 className="font-pixel text-sm text-foreground mb-6">
                {t.cvGame.title}
              </h3>

              {!isSuccess ? (
                <>
                  <p className="text-sm text-muted-foreground mb-6">
                    {t.cvGame.instruction}
                  </p>

                  {/* PIN Input */}
                  <div className="flex justify-center gap-3 mb-4">
                    {pin.map((digit, index) => (
                      <motion.input
                        key={index}
                        ref={(el) => (inputRefs.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleInputChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        className={`pin-input ${isError ? 'border-destructive animate-shake' : ''}`}
                        animate={isError ? { x: [-5, 5, -5, 5, 0] } : {}}
                        transition={{ duration: 0.3 }}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-xs text-muted-foreground mb-4">
                    💡 {t.cvGame.hint}
                  </p>

                  {/* Error Message */}
                  <AnimatePresence>
                    {isError && (
                      <motion.p
                        className="text-sm text-destructive mb-4"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        {t.cvGame.wrongPin}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <>
                  {/* Success State */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                  >
                    <div className="w-16 h-16 bg-secondary rounded-sm flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8 text-secondary-foreground" />
                    </div>
                  </motion.div>

                  <p className="text-sm text-foreground mb-6 font-medium">
                    {t.cvGame.success}
                  </p>

                  <motion.button
                    onClick={handleDownload}
                    className="pixel-btn bg-primary text-primary-foreground gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Download className="w-4 h-4" />
                    {t.cvGame.download}
                  </motion.button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
