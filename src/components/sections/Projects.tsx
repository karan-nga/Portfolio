"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Tag, ChevronRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/social-icons";
import { Section, SectionHeader } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { projects, personalInfo } from "@/lib/data/portfolio";
import { cn } from "@/lib/utils";

const categories = ["All", "Mobile", "Backend", "System Design", "Open Source"];

const categoryGradients: Record<string, string> = {
  Mobile: "from-teal-500/10 to-teal-500/5",
  Backend: "from-emerald-500/10 to-emerald-500/5",
  "System Design": "from-slate-500/10 to-slate-500/5",
  "Open Source": "from-amber-500/10 to-amber-500/5",
  "Full Stack": "from-rose-500/10 to-rose-500/5",
};

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const gradient = categoryGradients[project.category] || "from-accent/20 to-accent/5";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl card-surface overflow-hidden hover:border-border hover:shadow-xl hover:shadow-black/10 transition-all duration-300"
    >
      {/* Cover gradient */}
      <div className={`h-48 bg-gradient-to-br ${gradient} relative overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl font-bold text-foreground/5">
            {project.title.charAt(0)}
          </div>
        </div>
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-background/80 backdrop-blur-sm text-foreground border border-border/60">
            {project.category}
          </span>
        </div>
        {project.featured && (
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-accent/90 text-accent-foreground">
              Featured
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-semibold text-foreground text-lg mb-2 group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

        {/* Achievements */}
        <div className="space-y-1 mb-4">
          {project.achievements.slice(0, 2).map((achievement) => (
            <div key={achievement} className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
              {achievement}
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-xs rounded-md bg-muted text-muted-foreground"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2 py-0.5 text-xs rounded-md bg-muted text-muted-foreground">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <GithubIcon className="w-[13px] h-[13px]" />
              Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-accent hover:text-accent/80 transition-colors"
            >
              <ExternalLink size={13} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = projects.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <Section id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            eyebrow="Projects"
            title="Things I've built"
            description="A selection of projects showcasing my work across mobile, backend, and distributed systems."
          />
        </FadeIn>

        {/* Category filter */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                  activeCategory === cat
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                    : "border border-border/60 text-muted-foreground hover:text-foreground hover:border-border bg-background/50"
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="text-center mt-12">
            <motion.a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border/60 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:border-border transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View all on GitHub
              <ChevronRight size={14} />
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}

