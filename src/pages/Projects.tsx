import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink, Github, Code2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [selectedTech, setSelectedTech] = useState<string>("all");

  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("is_visible", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const industries = useMemo(() => {
    const set = new Set<string>();
    projects?.forEach((p) => p.industry && set.add(p.industry));
    return Array.from(set).sort();
  }, [projects]);

  const techStack = useMemo(() => {
    const set = new Set<string>();
    projects?.forEach((p) => p.technologies?.forEach((t: string) => set.add(t)));
    return Array.from(set).sort();
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects?.filter((p) => {
      const industryMatch = selectedIndustry === "all" || p.industry === selectedIndustry;
      const techMatch =
        selectedTech === "all" || (p.technologies && p.technologies.includes(selectedTech));
      return industryMatch && techMatch;
    });
  }, [projects, selectedIndustry, selectedTech]);

  const hasActiveFilters = selectedIndustry !== "all" || selectedTech !== "all";

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-6">
              Our Projects
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: "'Syne', sans-serif" }}>
              <span className="gradient-text">Case Studies</span> &
              <br />
              Success Stories
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore our portfolio of innovative solutions that have helped 
              businesses achieve their digital transformation goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          {/* Filters */}
          {(industries.length > 0 || techStack.length > 0) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12 space-y-6"
            >
              {industries.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                    Filter by Category
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedIndustry("all")}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedIndustry === "all"
                          ? "bg-primary text-primary-foreground"
                          : "glass-card hover:bg-primary/10"
                      }`}
                    >
                      All
                    </button>
                    {industries.map((industry) => (
                      <button
                        key={industry}
                        onClick={() => setSelectedIndustry(industry)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          selectedIndustry === industry
                            ? "bg-primary text-primary-foreground"
                            : "glass-card hover:bg-primary/10"
                        }`}
                      >
                        {industry}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {techStack.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                    Filter by Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedTech("all")}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedTech === "all"
                          ? "bg-secondary text-secondary-foreground"
                          : "glass-card hover:bg-secondary/10"
                      }`}
                    >
                      All
                    </button>
                    {techStack.map((tech) => (
                      <button
                        key={tech}
                        onClick={() => setSelectedTech(tech)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          selectedTech === tech
                            ? "bg-secondary text-secondary-foreground"
                            : "glass-card hover:bg-secondary/10"
                        }`}
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {hasActiveFilters && (
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>
                    Showing {filteredProjects?.length || 0} of {projects?.length || 0} projects
                  </span>
                  <button
                    onClick={() => {
                      setSelectedIndustry("all");
                      setSelectedTech("all");
                    }}
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    <X className="w-3 h-3" /> Clear filters
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="glass-card rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-48 bg-muted" />
                  <div className="p-6">
                    <div className="h-6 bg-muted rounded w-3/4 mb-4" />
                    <div className="h-20 bg-muted rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProjects && filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="glass-card rounded-2xl overflow-hidden group"
                >
                  <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden">
                    {project.image_url ? (
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Code2 className="w-16 h-16 text-primary/50" />
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      {project.industry && (
                        <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">
                          {project.industry}
                        </span>
                      )}
                      {project.status && (
                        <span className="text-xs px-2 py-1 rounded-full bg-secondary/20 text-secondary">
                          {project.status}
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 4).map((tech, i) => (
                          <span
                            key={i}
                            className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-3">
                      {project.github_url && (
                        <Button asChild variant="outline" size="sm">
                          <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4 mr-1" /> GitHub
                          </a>
                        </Button>
                      )}
                      {project.live_url && (
                        <Button asChild variant="default" size="sm">
                          <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-1" /> Live Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Code2 className="w-20 h-20 text-muted-foreground/30 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">
                {hasActiveFilters ? "No matching projects" : "Projects Coming Soon"}
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                {hasActiveFilters
                  ? "Try adjusting your filters to see more projects."
                  : "We're currently working on exciting new projects. Check back soon to see our latest work!"}
              </p>
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedIndustry("all");
                    setSelectedTech("all");
                  }}
                >
                  Clear filters
                </Button>
              )}
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Projects;
