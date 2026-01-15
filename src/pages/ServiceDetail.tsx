import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, ArrowRight, Globe, Smartphone, Palette, Cloud, Brain, Code2, CheckCircle2, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Palette,
  Cloud,
  Brain,
  Code2,
};

// Extended service details with additional content
const serviceDetails: Record<string, {
  benefits: string[];
  process: { step: string; description: string }[];
  technologies?: string[];
}> = {
  "web-development": {
    benefits: [
      "Blazing fast load times with optimized performance",
      "SEO-friendly architecture for better visibility",
      "Scalable solutions that grow with your business",
      "Cross-browser compatibility and responsive design",
      "Secure and maintainable codebase",
    ],
    process: [
      { step: "Discovery", description: "Understanding your business goals and requirements" },
      { step: "Design", description: "Creating wireframes and visual designs for approval" },
      { step: "Development", description: "Building your application with modern technologies" },
      { step: "Testing", description: "Rigorous testing across devices and browsers" },
      { step: "Launch", description: "Deploying your application and providing support" },
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
  },
  "mobile-apps": {
    benefits: [
      "Native performance on iOS and Android",
      "Seamless user experience across devices",
      "Offline functionality and push notifications",
      "Integration with device features (camera, GPS, etc.)",
      "App store optimization and deployment support",
    ],
    process: [
      { step: "Strategy", description: "Defining app goals and target audience" },
      { step: "UX Design", description: "Creating intuitive user flows and interfaces" },
      { step: "Development", description: "Building cross-platform or native applications" },
      { step: "QA Testing", description: "Comprehensive testing on real devices" },
      { step: "Deployment", description: "Publishing to App Store and Google Play" },
    ],
    technologies: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase"],
  },
  "ai-automation": {
    benefits: [
      "Automate repetitive tasks to save time and costs",
      "Make data-driven decisions with predictive analytics",
      "Enhance customer experience with intelligent chatbots",
      "Streamline workflows with smart process automation",
      "Gain competitive advantage with AI-powered insights",
    ],
    process: [
      { step: "Assessment", description: "Identifying automation opportunities in your business" },
      { step: "Data Analysis", description: "Understanding your data and requirements" },
      { step: "Model Development", description: "Building and training custom AI models" },
      { step: "Integration", description: "Seamlessly integrating AI into your systems" },
      { step: "Optimization", description: "Continuous improvement and monitoring" },
    ],
    technologies: ["Python", "TensorFlow", "OpenAI", "LangChain", "Hugging Face"],
  },
  "ui-ux-design": {
    benefits: [
      "Increase user engagement and satisfaction",
      "Reduce bounce rates with intuitive navigation",
      "Build brand consistency across all touchpoints",
      "Improve conversion rates with optimized user flows",
      "Create accessible designs for all users",
    ],
    process: [
      { step: "Research", description: "User research and competitive analysis" },
      { step: "Wireframing", description: "Creating low-fidelity mockups and user flows" },
      { step: "Visual Design", description: "High-fidelity designs with your brand identity" },
      { step: "Prototyping", description: "Interactive prototypes for user testing" },
      { step: "Handoff", description: "Developer-ready assets and documentation" },
    ],
    technologies: ["Figma", "Adobe XD", "Sketch", "Principle", "Framer"],
  },
  "cloud-devops": {
    benefits: [
      "Reduce infrastructure costs with cloud optimization",
      "Achieve 99.9% uptime with robust architecture",
      "Scale automatically based on demand",
      "Faster deployments with CI/CD pipelines",
      "Enhanced security and compliance",
    ],
    process: [
      { step: "Audit", description: "Assessing current infrastructure and needs" },
      { step: "Architecture", description: "Designing scalable cloud solutions" },
      { step: "Migration", description: "Seamlessly moving to cloud infrastructure" },
      { step: "Automation", description: "Setting up CI/CD and monitoring" },
      { step: "Management", description: "Ongoing optimization and support" },
    ],
    technologies: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Terraform"],
  },
  "saas-development": {
    benefits: [
      "Recurring revenue with subscription models",
      "Multi-tenant architecture for cost efficiency",
      "Built-in analytics and user management",
      "Scalable infrastructure for growth",
      "Secure payment and billing integration",
    ],
    process: [
      { step: "Validation", description: "Market research and product validation" },
      { step: "MVP Design", description: "Designing core features for launch" },
      { step: "Development", description: "Building scalable SaaS platform" },
      { step: "Beta Testing", description: "User testing and feedback collection" },
      { step: "Launch & Scale", description: "Go-to-market and growth optimization" },
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Redis", "GraphQL"],
  },
};

// Map service titles to slug keys
const titleToSlug: Record<string, string> = {
  "Web Development": "web-development",
  "Mobile Apps": "mobile-apps",
  "AI & Automation": "ai-automation",
  "UI/UX Design": "ui-ux-design",
  "Cloud & DevOps": "cloud-devops",
  "SaaS Development": "saas-development",
};

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { data: services, isLoading } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_visible", true)
        .order("sort_order", { ascending: true });

      if (error) throw error;
      return data;
    },
  });

  // Find the service matching the slug
  const service = services?.find((s) => {
    const serviceSlug = titleToSlug[s.title];
    return serviceSlug === slug;
  });

  const details = slug ? serviceDetails[slug] : null;

  const getIcon = (iconName: string | null): LucideIcon => {
    if (!iconName) return Code2;
    return iconMap[iconName] || Code2;
  };

  const Icon = service ? getIcon(service.icon) : Code2;

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="pt-32 pb-20 px-6">
          <div className="container mx-auto">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-1/3 mb-6" />
              <div className="h-12 bg-muted rounded w-2/3 mb-4" />
              <div className="h-24 bg-muted rounded" />
            </div>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  if (!service || !details) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="pt-32 pb-20 px-6 text-center">
          <div className="container mx-auto">
            <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
            <p className="text-muted-foreground mb-8">The service you're looking for doesn't exist.</p>
            <Button asChild>
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Breadcrumb Navigation */}
      <div className="pt-24 px-6">
        <div className="container mx-auto">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/services">Services</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{service.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-8 pb-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(-1)}
              className="mb-6 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold">{service.title}</h1>
            </div>

            <p className="text-xl text-muted-foreground leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features from Database */}
      {service.features && service.features.length > 0 && (
        <section className="py-16 px-6 bg-card/30">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-8">What We Offer</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {service.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 glass-card p-4 rounded-xl"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Benefits Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              Why Choose Us for <span className="gradient-text">{service.title}</span>
            </h2>
            <div className="space-y-4">
              {details.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 glass-card p-5 rounded-xl"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-lg">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-6 bg-card/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Our Process</h2>
            <div className="space-y-6">
              {details.process.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1 glass-card p-5 rounded-xl">
                    <h3 className="text-xl font-semibold mb-2">{item.step}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technologies Section */}
      {details.technologies && (
        <section className="py-16 px-6">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-8">Technologies We Use</h2>
              <div className="flex flex-wrap gap-3">
                {details.technologies.map((tech, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="px-4 py-2 glass-card rounded-full text-sm font-medium"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-6 bg-card/30">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started with <span className="gradient-text">{service.title}</span>?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Let's discuss your project and how we can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="hero" size="xl">
                <Link to="/contact">
                  Contact Us <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/">
                  Back to Home
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ServiceDetail;
