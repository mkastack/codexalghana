import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Globe,
  Smartphone, 
  Brain, 
  Palette, 
  Cloud, 
  Code2 
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Scalable web applications built with React, Next.js, and modern frameworks for optimal performance.",
    gradient: "from-primary to-blue-400",
    slug: "web-development",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile solutions using Flutter and React Native for iOS and Android.",
    gradient: "from-secondary to-purple-400",
    slug: "mobile-apps",
  },
  {
    icon: Brain,
    title: "AI & Automation",
    description: "Intelligent systems powered by machine learning, NLP, and custom AI models for business automation.",
    gradient: "from-accent to-cyan-400",
    slug: "ai-automation",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design that combines aesthetics with functionality for exceptional experiences.",
    gradient: "from-pink-500 to-rose-400",
    slug: "ui-ux-design",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Cloud infrastructure on AWS, GCP, and Azure with CI/CD pipelines for seamless deployment.",
    gradient: "from-orange-500 to-amber-400",
    slug: "cloud-devops",
  },
  {
    icon: Code2,
    title: "SaaS Development",
    description: "End-to-end SaaS platform development with subscription management and scalable architecture.",
    gradient: "from-green-500 to-emerald-400",
    slug: "saas-development",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Services That <span className="gradient-text">Accelerate</span> Your Business
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From concept to deployment, we provide comprehensive software solutions
            tailored to your unique business needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Link to={`/services/${service.slug}`} key={service.title}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group cursor-pointer"
              >
                <div className="glass-card p-8 h-full relative overflow-hidden">
                  {/* Gradient Glow on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.gradient} mb-6`}>
                    <service.icon className="w-6 h-6 text-foreground" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  {/* Hover Arrow */}
                  <div className="mt-6 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">Learn more</span>
                    <motion.span
                      className="ml-2"
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                    >
                      →
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
