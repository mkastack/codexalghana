import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import codexalLogo from "@/assets/codexal-logo.png";

interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen = ({ isLoading }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) { clearInterval(interval); return 100; }
        return prev + Math.random() * 15 + 5;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [isLoading]);

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.6 + i * 0.05, duration: 0.4, ease: "easeOut" as const },
    }),
  };

  const brandName = "CODEXAL GHANA";

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background overflow-hidden"
          exit={{
            clipPath: "circle(0% at 50% 50%)",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Grid lines background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

          {/* Animated orbs */}
          <motion.div
            className="absolute w-[300px] h-[300px] rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.8, 1],
              x: [-50, 50, -50],
              y: [-30, 30, -30],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute w-[200px] h-[200px] rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(var(--secondary) / 0.12) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1.5, 1, 1.5],
              x: [40, -40, 40],
              y: [20, -20, 20],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Logo container */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Outer rotating ring */}
            <div className="relative">
              <motion.div
                className="absolute -inset-6 rounded-full border border-primary/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
              </motion.div>

              <motion.div
                className="absolute -inset-10 rounded-full border border-secondary/10"
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_8px_hsl(var(--secondary))]" />
              </motion.div>

              {/* Logo */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
              >
                <motion.img
                  src={codexalLogo}
                  alt="Codexal Ghana Technology"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain relative z-10 drop-shadow-[0_0_30px_hsl(var(--primary)/0.3)]"
                  animate={{
                    filter: [
                      "drop-shadow(0 0 20px hsl(217 91% 60% / 0.3))",
                      "drop-shadow(0 0 40px hsl(270 70% 60% / 0.4))",
                      "drop-shadow(0 0 20px hsl(217 91% 60% / 0.3))",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </div>

            {/* Brand letters animate in one by one */}
            <div className="mt-10 flex gap-[2px] overflow-hidden">
              {brandName.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className={`text-lg sm:text-xl font-bold tracking-[0.2em] ${
                    letter === " " ? "w-3" : "gradient-text"
                  }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              className="text-[10px] sm:text-xs text-muted-foreground tracking-[0.4em] uppercase mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Technology Network
            </motion.p>

            {/* Progress bar */}
            <motion.div
              className="mt-8 w-48 h-[2px] bg-border/30 rounded-full overflow-hidden"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.1 }}
              />
            </motion.div>

            <motion.span
              className="text-[10px] text-muted-foreground mt-2 tabular-nums"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {Math.min(Math.round(progress), 100)}%
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
