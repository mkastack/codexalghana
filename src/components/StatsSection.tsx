import { motion } from "framer-motion";
import { AnimatedCounter } from "./AnimatedCounter";
import { Users, Code, Trophy, Rocket } from "lucide-react";

export const StatsSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Impact in <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Delivering excellence across every project we undertake
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <AnimatedCounter
            end={150}
            suffix="+"
            label="Projects Completed"
            icon={<Code className="w-6 h-6" />}
          />
          <AnimatedCounter
            end={50}
            suffix="+"
            label="Happy Clients"
            icon={<Users className="w-6 h-6" />}
          />
          <AnimatedCounter
            end={10}
            suffix="+"
            label="Awards Won"
            icon={<Trophy className="w-6 h-6" />}
          />
          <AnimatedCounter
            end={99}
            suffix="%"
            label="Client Satisfaction"
            icon={<Rocket className="w-6 h-6" />}
          />
        </div>
      </div>
    </section>
  );
};
