import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlobeAnimation } from "@/components/GlobeAnimation";
import { ParticleBackground } from "@/components/ParticleBackground";
import { TypingEffect } from "@/components/TypingEffect";
import codexalLogo from "@/assets/codexal-logo.png";
import { useBranding } from "@/hooks/useBranding";

export const HeroSection = () => {
  const branding = useBranding();
  const hero = branding.hero ?? {};
  const logoSrc = branding.logoUrl || codexalLogo;
  const typingWords =
    hero.typingWords && hero.typingWords.length > 0
      ? hero.typingWords
      : ["Scalable SaaS", "Cloud Systems", "AI Platforms", "Mobile Apps"];
  const headlinePrefix = hero.headlinePrefix ?? "Architecting ";
  const headlineSuffix = hero.headlineSuffix ?? "For Digital Excellence";
  const badgeText = hero.badge ?? "Precision Engineering. Digital Excellence.";
  const subtitle =
    hero.subtitle ??
    "We engineer high-performance software solutions that empower global enterprises and visionary startups to lead their industries.";
  const primaryCta = hero.primaryCta ?? "Launch Your Vision";
  const secondaryCta = hero.secondaryCta ?? "Explore Engineering";
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient-bg">
      <ParticleBackground />

      {/* Animated Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="orb w-64 sm:w-96 h-64 sm:h-96 -top-32 sm:-top-48 -left-32 sm:-left-48"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ background: "radial-gradient(circle, hsl(217 91% 60%) 0%, transparent 70%)" }}
        />
        <motion.div
          className="orb w-72 sm:w-[500px] h-72 sm:h-[500px] -bottom-32 sm:-bottom-48 -right-32 sm:-right-48"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
          style={{ background: "radial-gradient(circle, hsl(270 70% 60%) 0%, transparent 70%)" }}
        />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-20 pb-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="mb-6 sm:mb-8"
            >
              <img
                src={logoSrc}
                alt="Codexal Ghana Technology"
                className="w-20 h-20 sm:w-24 sm:h-24 mx-auto lg:mx-0 object-contain"
              />
            </motion.div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 glass-card px-3 sm:px-4 py-2 mb-6 sm:mb-8"
            >
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-xs sm:text-sm text-muted-foreground">
                {badgeText}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1] mb-4 sm:mb-6 tracking-tighter"
              style={{ fontFamily: "'Unbounded', sans-serif" }}
            >
              {headlinePrefix}
              <TypingEffect
                words={typingWords}
                className="gradient-text"
              />
              <br />
              <span className="text-foreground">{headlineSuffix}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-8 sm:mb-10 font-medium"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {subtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start items-center"
            >
              <Button 
                variant="glass-hero" 
                size="xl" 
                className="group w-full sm:w-auto px-10 relative overflow-hidden"
                onClick={() => window.location.href = "/contact"}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {primaryCta}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
              <Button 
                variant="heroOutline" 
                size="xl" 
                className="w-full sm:w-auto px-10 hover:bg-white/5"
                onClick={() => window.location.href = "/projects"}
              >
                {secondaryCta}
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 sm:mt-12 flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-8 text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-4 sm:w-5 h-4 sm:h-5 text-primary" />
                <span className="text-xs sm:text-sm">Enterprise Security</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 sm:w-5 h-4 sm:h-5 text-secondary" />
                <span className="text-xs sm:text-sm">Global Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 sm:w-5 h-4 sm:h-5 text-accent" />
                <span className="text-xs sm:text-sm">Fast Turnaround</span>
              </div>
            </motion.div>
          </div>

          {/* Right: 3D Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="hidden lg:block"
          >
            <GlobeAnimation />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
