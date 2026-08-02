"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { blogPosts } from "@/lib/data/portfolio";

const categoryColors: Record<string, string> = {
  Android: "bg-teal-500/10 text-teal-500 border-teal-500/20",
  Kotlin: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  "System Design": "bg-amber-500/10 text-amber-500 border-amber-500/20",
  Architecture: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
};

export function Blog() {
  return (
    <Section id="blog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            eyebrow="Blog"
            title="Writing on engineering"
            description="Thoughts on Android development, backend systems, architecture, and software engineering craft."
          />
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((post) => (
            <StaggerItem key={post.id}>
              <motion.a
                href={post.url}
                className="group block p-6 rounded-2xl card-surface hover:border-border hover:shadow-lg hover:shadow-black/5 transition-all"
                whileHover={{ y: -3 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`px-2.5 py-1 text-xs font-medium rounded-full border ${
                      categoryColors[post.category] || "bg-muted text-muted-foreground border-border"
                    }`}
                  >
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={11} />
                    {post.readTime}
                  </span>
                  <span className="text-xs text-muted-foreground ml-auto">{post.date}</span>
                </div>

                <h3 className="font-semibold text-foreground text-lg mb-2 group-hover:text-accent transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>

                <div className="flex items-center gap-1 text-xs text-accent font-medium group-hover:gap-2 transition-all">
                  Read article
                  <ArrowRight size={12} />
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </Section>
  );
}
