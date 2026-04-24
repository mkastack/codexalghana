import { motion } from "framer-motion";
import { Linkedin, Github, Mail } from "lucide-react";
import codexalLogo from "@/assets/codexal-logo.png";
import { SOCIAL_LINKS, COMPANY } from "@/lib/constants";
import { useBranding } from "@/hooks/useBranding";

const defaultFooterLinks = {
  company: [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Web Development", href: "/services" },
    { name: "Mobile Apps", href: "/services" },
    { name: "AI Solutions", href: "/services" },
    { name: "Cloud Services", href: "/services" },
  ],
  resources: [
    { name: "GitHub", href: SOCIAL_LINKS.github },
    { name: "LinkedIn", href: SOCIAL_LINKS.linkedin },
    { name: "X (Twitter)", href: SOCIAL_LINKS.twitter },
    { name: "Email Us", href: SOCIAL_LINKS.email },
  ],
};

const XIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const socialLinks = [
  { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
  { icon: Github, href: SOCIAL_LINKS.github, label: "GitHub" },
  { icon: XIcon, href: SOCIAL_LINKS.twitter, label: "X" },
  { icon: Mail, href: SOCIAL_LINKS.email, label: "Email" },
];

export const Footer = () => {
  const branding = useBranding();
  const logoSrc = branding.logoUrl || codexalLogo;
  const brandName = branding.brandName || "Codexal Ghana";
  const brandSubtitle = branding.brandSubtitle || "Technology";
  const tagline =
    branding.footer?.tagline ||
    "Building the future of software, one line of code at a time. We are the dux of positive technology, transforming ambitious ideas into powerful digital solutions.";
  const copyright =
    branding.footer?.copyright ||
    `© ${new Date().getFullYear()} Codexal Ghana Technology. All rights reserved.`;
  const mapLinks = (l?: { label: string; href: string }[]) =>
    l && l.length > 0 ? l.map((x) => ({ name: x.label, href: x.href })) : undefined;
  const company = mapLinks(branding.footer?.company) || defaultFooterLinks.company;
  const services = mapLinks(branding.footer?.services) || defaultFooterLinks.services;
  const resources = mapLinks(branding.footer?.resources) || defaultFooterLinks.resources;
  const legal = branding.footer?.legal && branding.footer.legal.length > 0
    ? branding.footer.legal
    : [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Cookie Policy", href: "#" },
      ];
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.a
              href="#"
              className="flex items-center gap-3 mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={logoSrc}
                alt="Codexal Ghana Technology"
                className="w-14 h-14 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold gradient-text">{brandName}</span>
                <span className="text-sm text-muted-foreground">{brandSubtitle}</span>
              </div>
            </motion.a>
            <p className="text-muted-foreground mb-6 max-w-sm">{tagline}</p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const IconComp = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                    aria-label={social.label}
                  >
                    <IconComp />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">{copyright}</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            {legal.map((l) => (
              <a key={l.label} href={l.href} className="hover:text-foreground transition-colors">
                {l.label}
              </a>
            ))}
            <a
              href="/admin/login"
              className="hover:text-primary transition-colors opacity-60 hover:opacity-100"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
