import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface BrandingFooterLink {
  label: string;
  href: string;
}

export interface BrandingContent {
  hero?: {
    badge?: string;
    headlinePrefix?: string;
    headlineSuffix?: string;
    typingWords?: string[];
    subtitle?: string;
    primaryCta?: string;
    secondaryCta?: string;
  };
  logoUrl?: string;
  brandName?: string;
  brandSubtitle?: string;
  colors?: {
    primary?: string;   // HSL triplet "217 91% 60%"
    secondary?: string;
    accent?: string;
    background?: string;
  };
  footer?: {
    tagline?: string;
    copyright?: string;
    company?: BrandingFooterLink[];
    services?: BrandingFooterLink[];
    resources?: BrandingFooterLink[];
    legal?: BrandingFooterLink[];
  };
}

export const useBranding = () => {
  const query = useQuery({
    queryKey: ["site-content-branding"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("content")
        .eq("section", "branding")
        .maybeSingle();
      if (error) throw error;
      return (data?.content ?? {}) as BrandingContent;
    },
    staleTime: 60_000,
  });

  // Apply color overrides as CSS variables on :root
  useEffect(() => {
    const colors = query.data?.colors;
    if (!colors) return;
    const root = document.documentElement;
    const original: Record<string, string> = {};
    const set = (name: string, val?: string) => {
      if (!val) return;
      original[name] = root.style.getPropertyValue(name);
      root.style.setProperty(name, val);
    };
    set("--primary", colors.primary);
    set("--secondary", colors.secondary);
    set("--accent", colors.accent);
    set("--background", colors.background);
    return () => {
      Object.entries(original).forEach(([k, v]) => {
        if (v) root.style.setProperty(k, v);
        else root.style.removeProperty(k);
      });
    };
  }, [query.data?.colors]);

  return query.data ?? {};
};
