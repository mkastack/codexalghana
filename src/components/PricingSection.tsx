import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X, Sparkles, Zap, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PaymentModal } from "@/components/PaymentModal";
import { useNavigate } from "react-router-dom";
const pricingTiers = [
  {
    name: "Startup",
    icon: Zap,
    price: "2,500",
    currency: "GHS",
    period: "per project",
    description: "Perfect for MVPs and early-stage startups looking to validate ideas.",
    popular: false,
    features: [
      { name: "Up to 5 pages/screens", included: true },
      { name: "Responsive design", included: true },
      { name: "Basic SEO setup", included: true },
      { name: "1 revision round", included: true },
      { name: "3-week delivery", included: true },
      { name: "Source code access", included: true },
      { name: "Custom integrations", included: false },
      { name: "Priority support", included: false },
      { name: "Maintenance package", included: false },
    ],
    gradient: "from-primary/20 to-primary/5",
    borderColor: "border-primary/30",
    buttonVariant: "heroOutline" as const,
  },
  {
    name: "Business",
    icon: Sparkles,
    price: "8,500",
    currency: "GHS",
    period: "per project",
    description: "Ideal for growing businesses needing comprehensive digital solutions.",
    popular: true,
    features: [
      { name: "Up to 15 pages/screens", included: true },
      { name: "Responsive design", included: true },
      { name: "Advanced SEO optimization", included: true },
      { name: "3 revision rounds", included: true },
      { name: "6-week delivery", included: true },
      { name: "Source code access", included: true },
      { name: "Custom integrations", included: true },
      { name: "Priority support", included: true },
      { name: "Maintenance package", included: false },
    ],
    gradient: "from-secondary/30 to-accent/10",
    borderColor: "border-secondary",
    buttonVariant: "hero" as const,
  },
  {
    name: "Enterprise",
    icon: Crown,
    price: "Custom",
    currency: "",
    period: "tailored pricing",
    description: "Full-scale solutions for enterprises requiring maximum customization.",
    popular: false,
    features: [
      { name: "Unlimited pages/screens", included: true },
      { name: "Responsive design", included: true },
      { name: "Enterprise SEO strategy", included: true },
      { name: "Unlimited revisions", included: true },
      { name: "Flexible timeline", included: true },
      { name: "Source code access", included: true },
      { name: "Custom integrations", included: true },
      { name: "24/7 priority support", included: true },
      { name: "1-year maintenance", included: true },
    ],
    gradient: "from-accent/20 to-accent/5",
    borderColor: "border-accent/30",
    buttonVariant: "heroOutline" as const,
  },
];

const comparisonFeatures = [
  { feature: "Pages/Screens", startup: "Up to 5", business: "Up to 15", enterprise: "Unlimited" },
  { feature: "Design Revisions", startup: "1 round", business: "3 rounds", enterprise: "Unlimited" },
  { feature: "Delivery Time", startup: "3 weeks", business: "6 weeks", enterprise: "Custom" },
  { feature: "SEO Optimization", startup: "Basic", business: "Advanced", enterprise: "Enterprise" },
  { feature: "Custom Integrations", startup: "—", business: "✓", enterprise: "✓" },
  { feature: "Priority Support", startup: "—", business: "✓", enterprise: "24/7" },
  { feature: "Maintenance", startup: "—", business: "—", enterprise: "1 Year" },
  { feature: "Dedicated Team", startup: "—", business: "—", enterprise: "✓" },
];

export const PricingSection = () => {
  const [selectedPlan, setSelectedPlan] = useState<{
    name: string;
    price: string;
    currency: string;
  } | null>(null);
  const navigate = useNavigate();

  const handleGetStarted = (tier: typeof pricingTiers[0]) => {
    if (tier.name === "Enterprise") {
      navigate("/contact");
      return;
    }
    setSelectedPlan({
      name: tier.name,
      price: tier.price,
      currency: tier.currency,
    });
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-muted/20" />
      <motion.div
        className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-primary/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-32 w-64 h-64 rounded-full bg-secondary/10 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Pricing Plans
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Choose Your <span className="gradient-text">Growth Path</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transparent pricing tailored for every stage of your business journey.
            No hidden fees, just exceptional value.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative group ${tier.popular ? "md:-mt-4 md:mb-4" : ""}`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
                >
                  <div className="bg-gradient-to-r from-primary via-secondary to-accent px-4 py-1 rounded-full text-xs font-semibold text-foreground shadow-lg">
                    Most Popular
                  </div>
                </motion.div>
              )}

              {/* Card */}
              <div
                className={`glass-card p-8 h-full relative overflow-hidden transition-all duration-500 ${
                  tier.popular
                    ? "border-2 border-secondary shadow-xl shadow-secondary/10"
                    : `border ${tier.borderColor} hover:border-primary/50`
                }`}
              >
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${tier.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon & Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${tier.gradient} border ${tier.borderColor}`}>
                      <tier.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <h3 className="text-xl font-bold">{tier.name}</h3>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-1">
                      {tier.currency && (
                        <span className="text-lg text-muted-foreground">{tier.currency}</span>
                      )}
                      <span className="text-4xl font-bold gradient-text">{tier.price}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{tier.period}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-6">{tier.description}</p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature) => (
                      <li key={feature.name} className="flex items-center gap-3">
                        {feature.included ? (
                          <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                            <Check className="w-3 h-3 text-primary" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                            <X className="w-3 h-3 text-muted-foreground" />
                          </div>
                        )}
                        <span
                          className={`text-sm ${
                            feature.included ? "text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button 
                    variant={tier.buttonVariant} 
                    size="lg" 
                    className="w-full"
                    onClick={() => handleGetStarted(tier)}
                  >
                    {tier.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 overflow-hidden"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Plan <span className="gradient-text">Comparison</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold text-muted-foreground">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold text-primary">Startup</th>
                  <th className="text-center py-4 px-4 font-semibold text-secondary">Business</th>
                  <th className="text-center py-4 px-4 font-semibold text-accent">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, index) => (
                  <motion.tr
                    key={row.feature}
                    className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td className="py-4 px-4 text-foreground font-medium">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-muted-foreground">{row.startup}</td>
                    <td className="py-4 px-4 text-center text-foreground font-medium">{row.business}</td>
                    <td className="py-4 px-4 text-center text-foreground">{row.enterprise}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Not sure which plan is right for you?
          </p>
          <Button variant="glass" size="lg">
            Schedule a Free Consultation
          </Button>
        </motion.div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={!!selectedPlan}
        onClose={() => setSelectedPlan(null)}
        plan={selectedPlan || { name: "", price: "", currency: "" }}
      />
    </section>
  );
};
