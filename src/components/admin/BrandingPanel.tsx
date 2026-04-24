import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Plus, Save, Trash2, Palette } from "lucide-react";
import type { BrandingContent, BrandingFooterLink } from "@/hooks/useBranding";

const emptyBranding: BrandingContent = {
  hero: {
    badge: "",
    headlinePrefix: "",
    headlineSuffix: "",
    typingWords: [],
    subtitle: "",
    primaryCta: "",
    secondaryCta: "",
  },
  logoUrl: "",
  brandName: "",
  brandSubtitle: "",
  colors: { primary: "", secondary: "", accent: "", background: "" },
  footer: {
    tagline: "",
    copyright: "",
    company: [],
    services: [],
    resources: [],
    legal: [],
  },
};

type FooterKey = "company" | "services" | "resources" | "legal";

export const BrandingPanel = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [state, setState] = useState<BrandingContent>(emptyBranding);
  const [rowId, setRowId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-branding"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("id, content")
        .eq("section", "branding")
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  useEffect(() => {
    if (data) {
      setRowId(data.id);
      const c = (data.content as BrandingContent) ?? {};
      setState({
        ...emptyBranding,
        ...c,
        hero: { ...emptyBranding.hero, ...(c.hero ?? {}) },
        colors: { ...emptyBranding.colors, ...(c.colors ?? {}) },
        footer: { ...emptyBranding.footer, ...(c.footer ?? {}) },
      });
    }
  }, [data]);

  const saveMutation = useMutation({
    mutationFn: async (payload: BrandingContent) => {
      if (rowId) {
        const { error } = await supabase
          .from("site_content")
          .update({ content: payload as never })
          .eq("id", rowId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("site_content")
          .insert([{ section: "branding", content: payload as never }])
          .select("id")
          .single();
        if (error) throw error;
        if (data) setRowId(data.id);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-branding"] });
      queryClient.invalidateQueries({ queryKey: ["admin-site-content"] });
      queryClient.invalidateQueries({ queryKey: ["site-content-branding"] });
      toast({ title: "Branding saved", description: "Public site has been updated." });
    },
    onError: (e: Error) =>
      toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const updateHero = (field: keyof NonNullable<BrandingContent["hero"]>, value: string | string[]) =>
    setState((s) => ({ ...s, hero: { ...(s.hero ?? {}), [field]: value } }));
  const updateColors = (field: keyof NonNullable<BrandingContent["colors"]>, value: string) =>
    setState((s) => ({ ...s, colors: { ...(s.colors ?? {}), [field]: value } }));
  const updateFooter = (field: keyof NonNullable<BrandingContent["footer"]>, value: unknown) =>
    setState((s) => ({ ...s, footer: { ...(s.footer ?? {}), [field]: value } as never }));

  const updateFooterLink = (key: FooterKey, idx: number, field: keyof BrandingFooterLink, value: string) => {
    const list = [...((state.footer?.[key] as BrandingFooterLink[]) ?? [])];
    list[idx] = { ...list[idx], [field]: value };
    updateFooter(key, list);
  };
  const addFooterLink = (key: FooterKey) => {
    const list = [...((state.footer?.[key] as BrandingFooterLink[]) ?? [])];
    list.push({ label: "", href: "" });
    updateFooter(key, list);
  };
  const removeFooterLink = (key: FooterKey, idx: number) => {
    const list = [...((state.footer?.[key] as BrandingFooterLink[]) ?? [])];
    list.splice(idx, 1);
    updateFooter(key, list);
  };

  if (isLoading) {
    return (
      <Card className="glass-card animate-pulse">
        <CardContent className="py-16" />
      </Card>
    );
  }

  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary" />
          Branding
        </CardTitle>
        <Button variant="hero" size="sm" onClick={() => saveMutation.mutate(state)} disabled={saveMutation.isPending}>
          <Save className="w-4 h-4 mr-2" /> Save Branding
        </Button>
      </CardHeader>
      <CardContent className="space-y-8">
        <p className="text-sm text-muted-foreground">
          Edit your hero text, logo, brand colors, and footer links. Changes apply to the live site immediately after saving.
        </p>

        {/* Brand identity */}
        <section className="space-y-4">
          <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Brand Identity</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Brand Name</label>
              <Input
                value={state.brandName ?? ""}
                onChange={(e) => setState({ ...state, brandName: e.target.value })}
                placeholder="Codexal Ghana"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Brand Subtitle</label>
              <Input
                value={state.brandSubtitle ?? ""}
                onChange={(e) => setState({ ...state, brandSubtitle: e.target.value })}
                placeholder="Technology"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-1">Logo URL</label>
              <Input
                value={state.logoUrl ?? ""}
                onChange={(e) => setState({ ...state, logoUrl: e.target.value })}
                placeholder="https://... (leave blank to use the bundled logo)"
              />
              {state.logoUrl && (
                <img src={state.logoUrl} alt="Logo preview" className="mt-2 h-16 w-16 object-contain rounded" />
              )}
            </div>
          </div>
        </section>

        {/* Hero */}
        <section className="space-y-4">
          <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Hero Section</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm mb-1">Badge text</label>
              <Input
                value={state.hero?.badge ?? ""}
                onChange={(e) => updateHero("badge", e.target.value)}
                placeholder="We Are The Dux of Positive Technology"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Headline prefix</label>
              <Input
                value={state.hero?.headlinePrefix ?? ""}
                onChange={(e) => updateHero("headlinePrefix", e.target.value)}
                placeholder="We Build "
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Headline suffix</label>
              <Input
                value={state.hero?.headlineSuffix ?? ""}
                onChange={(e) => updateHero("headlineSuffix", e.target.value)}
                placeholder="That Drives Growth"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-1">Typing words (comma separated)</label>
              <Input
                value={(state.hero?.typingWords ?? []).join(", ")}
                onChange={(e) =>
                  updateHero(
                    "typingWords",
                    e.target.value.split(",").map((w) => w.trim()).filter(Boolean)
                  )
                }
                placeholder="Software, Solutions, Platforms, Experiences"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-1">Subtitle</label>
              <Textarea
                rows={3}
                value={state.hero?.subtitle ?? ""}
                onChange={(e) => updateHero("subtitle", e.target.value)}
                placeholder="From startups to enterprises..."
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Primary CTA</label>
              <Input
                value={state.hero?.primaryCta ?? ""}
                onChange={(e) => updateHero("primaryCta", e.target.value)}
                placeholder="Build With Us"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Secondary CTA</label>
              <Input
                value={state.hero?.secondaryCta ?? ""}
                onChange={(e) => updateHero("secondaryCta", e.target.value)}
                placeholder="View Our Work"
              />
            </div>
          </div>
        </section>

        {/* Colors */}
        <section className="space-y-4">
          <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Colors (HSL triplets)</h3>
          <p className="text-xs text-muted-foreground">
            Use HSL values without commas, e.g. <code className="px-1 bg-muted rounded">217 91% 60%</code>. Leave blank to keep the default theme.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {(["primary", "secondary", "accent", "background"] as const).map((key) => (
              <div key={key}>
                <label className="block text-sm mb-1 capitalize">{key}</label>
                <div className="flex items-center gap-2">
                  <Input
                    value={state.colors?.[key] ?? ""}
                    onChange={(e) => updateColors(key, e.target.value)}
                    placeholder="217 91% 60%"
                  />
                  {state.colors?.[key] && (
                    <span
                      className="w-10 h-10 rounded border border-border shrink-0"
                      style={{ background: `hsl(${state.colors?.[key]})` }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <section className="space-y-4">
          <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Footer</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm mb-1">Tagline</label>
              <Textarea
                rows={2}
                value={state.footer?.tagline ?? ""}
                onChange={(e) => updateFooter("tagline", e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-1">Copyright text</label>
              <Input
                value={state.footer?.copyright ?? ""}
                onChange={(e) => updateFooter("copyright", e.target.value)}
                placeholder="© 2025 Codexal Ghana Technology. All rights reserved."
              />
            </div>
          </div>

          {(["company", "services", "resources", "legal"] as FooterKey[]).map((key) => {
            const list = (state.footer?.[key] as BrandingFooterLink[]) ?? [];
            return (
              <div key={key} className="space-y-2 border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium capitalize">{key} links</h4>
                  <Button type="button" variant="outline" size="sm" onClick={() => addFooterLink(key)}>
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
                {list.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No links — site defaults will be shown.</p>
                ) : (
                  <div className="space-y-2">
                    {list.map((link, idx) => (
                      <div key={idx} className="flex gap-2">
                        <Input
                          value={link.label}
                          onChange={(e) => updateFooterLink(key, idx, "label", e.target.value)}
                          placeholder="Label"
                        />
                        <Input
                          value={link.href}
                          onChange={(e) => updateFooterLink(key, idx, "href", e.target.value)}
                          placeholder="https://... or /path"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFooterLink(key, idx)}
                          className="text-destructive hover:text-destructive shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </section>

        <div className="flex justify-end pt-4 border-t border-border">
          <Button variant="hero" onClick={() => saveMutation.mutate(state)} disabled={saveMutation.isPending}>
            <Save className="w-4 h-4 mr-2" /> Save Branding
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
