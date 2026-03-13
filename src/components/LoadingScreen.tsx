import { motion, AnimatePresence } from "framer-motion";
import codexalLogo from "@/assets/codexal-logo.png";

interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen = ({ isLoading }: LoadingScreenProps) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Radial glow behind logo */}
          <motion.div
            className="absolute w-64 h-64 rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(var(--primary) / 0.2) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Logo with pulse + spin */}
          <motion.img
            src={codexalLogo}
            alt="Codexal Ghana Technology"
            className="w-28 h-28 object-contain relative z-10"
            initial={{ scale: 0.5, opacity: 0, rotate: -30 }}
            animate={{
              scale: [0.5, 1.1, 1],
              opacity: 1,
              rotate: [-30, 10, 0],
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />

          {/* Spinning ring */}
          <motion.div
            className="absolute w-36 h-36 rounded-full border-2 border-transparent border-t-primary border-r-secondary"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />

          {/* Brand text */}
          <motion.div
            className="mt-8 text-center relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-xl font-bold gradient-text">Codexal Ghana</h2>
            <p className="text-xs text-muted-foreground tracking-[0.3em] uppercase mt-1">
              Technology
            </p>
          </motion.div>

          {/* Loading dots */}
          <div className="flex gap-1.5 mt-6">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-primary"
                animate={{ y: [0, -8, 0], opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
