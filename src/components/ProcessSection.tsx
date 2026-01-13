import { motion } from "framer-motion";
import { Search, Palette, Code, TestTube, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover",
    description: "Deep dive into your requirements, goals, and target audience.",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Create intuitive wireframes and stunning visual designs.",
  },
  {
    icon: Code,
    title: "Build",
    description: "Develop robust, scalable code using modern technologies.",
  },
  {
    icon: TestTube,
    title: "Test",
    description: "Rigorous QA testing to ensure flawless performance.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description: "Deploy to production with zero-downtime strategies.",
  },
  {
    icon: TrendingUp,
    title: "Scale",
    description: "Continuous optimization and feature enhancement.",
  },
];

export const ProcessSection = () => {
  return (
    <section id="process" className="py-24 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Our Approach
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            How We <span className="gradient-text">Deliver</span> Excellence
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A proven methodology that transforms your vision into reality through
            structured phases and transparent communication.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-20 -translate-y-1/2" />

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative text-center group"
              >
                {/* Step Number */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold text-primary opacity-50">
                  0{index + 1}
                </div>

                {/* Icon Circle */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="relative mx-auto w-16 h-16 rounded-full bg-card border-2 border-border flex items-center justify-center mb-4 group-hover:border-primary transition-colors"
                >
                  <step.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>

                {/* Content */}
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
