import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Plus, Save, Trash2 } from "lucide-react";
import { BrandingPanel } from "@/components/admin/BrandingPanel";

interface SiteContentRow {
  id: string;
  section: string;
  content: Record<string, unknown> | unknown[] | null;
  updated_at: string;
}

const AdminSiteContent = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [newSection, setNewSection] = useState("");

  const { data: rows, isLoading } = useQuery({
    queryKey: ["admin-site-content"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content")
        .select("*")
        .order("section", { ascending: true });
      if (error) throw error;
      return data as SiteContentRow[];
    },
  });

  useEffect(() => {
    if (rows) {
      const initial: Record<string, string> = {};
      rows.forEach((r) => {
        initial[r.id] = JSON.stringify(r.content ?? {}, null, 2);
      });
      setDrafts(initial);
    }
  }, [rows]);

  const saveMutation = useMutation({
    mutationFn: async ({ id, content }: { id: string; content: unknown }) => {
      const { error } = await supabase.from("site_content").update({ content: content as never }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-site-content"] });
      toast({ title: "Section saved" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const createMutation = useMutation({
    mutationFn: async (section: string) => {
      const { error } = await supabase.from("site_content").insert([{ section, content: {} }]);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-site-content"] });
      setNewSection("");
      toast({ title: "Section created" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("site_content").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-site-content"] });
      toast({ title: "Section deleted" });
    },
  });

  const handleSave = (id: string) => {
    try {
      const parsed = JSON.parse(drafts[id] || "{}");
      saveMutation.mutate({ id, content: parsed });
    } catch {
      toast({ title: "Invalid JSON", description: "Please fix the JSON before saving.", variant: "destructive" });
    }
  };

  return (
    <AdminLayout title="Site Content">
      <div className="space-y-6">
        <p className="text-muted-foreground">
          Edit dynamic content sections used across the website. Each section stores JSON values.
        </p>

        <BrandingPanel />

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-lg">Add New Section</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row gap-3">
            <Input
              placeholder="section key (e.g., hero, about, footer_cta)"
              value={newSection}
              onChange={(e) => setNewSection(e.target.value)}
            />
            <Button
              variant="hero"
              onClick={() => newSection.trim() && createMutation.mutate(newSection.trim())}
              disabled={!newSection.trim() || createMutation.isPending}
            >
              <Plus className="w-4 h-4 mr-2" /> Add
            </Button>
          </CardContent>
        </Card>

        {isLoading ? (
          <Card className="glass-card animate-pulse">
            <CardContent className="py-12" />
          </Card>
        ) : rows && rows.length > 0 ? (
          <div className="space-y-4">
            {rows.map((row) => (
              <Card key={row.id} className="glass-card">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg capitalize">{row.section}</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant="hero"
                      size="sm"
                      onClick={() => handleSave(row.id)}
                      disabled={saveMutation.isPending}
                    >
                      <Save className="w-4 h-4 mr-2" /> Save
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                      onClick={() => deleteMutation.mutate(row.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={drafts[row.id] ?? ""}
                    onChange={(e) => setDrafts({ ...drafts, [row.id]: e.target.value })}
                    rows={10}
                    className="font-mono text-xs"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="glass-card">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No site content sections yet.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminSiteContent;
