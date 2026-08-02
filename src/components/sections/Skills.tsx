"use client";

import { motion } from "framer-motion";
import { Code2, Smartphone, Server, Database, Cloud, Layers } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { skillCategories } from "@/lib/data/portfolio";

const iconMap: Record<string, React.ElementType> = {
  Code2, Smartphone, Server, Database, Cloud, Layers,
};

function SkillCard({ skill, delay = 0 }: { skill: { name: string; level?: number }; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.03, y: -2 }}
      className="group px-3 py-2 rounded-lg border border-border bg-muted/40 hover:border-accent/50 hover:bg-accent/5 transition-all cursor-default"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors truncate">
          {skill.name}
        </span>
        {skill.level && (
          <span className="text-xs font-mono text-muted-foreground flex-shrink-0">{skill.level}%</span>
        )}
      </div>
      {skill.level && (
        <div className="mt-1.5 h-[2px] bg-border/60 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: delay + 0.2, ease: "easeOut" }}
          />
        </div>
      )}
    </motion.div>
  );
}

export function Skills() {
  return (
    <Section id="skills">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            eyebrow="Technical Skills"
            title="The tools I build with"
            description="A comprehensive toolkit built over years of professional development and continuous learning."
          />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className="group relative p-6 rounded-2xl card-surface hover:border-border hover:shadow-lg hover:shadow-black/5 transition-all overflow-hidden"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity bg-gradient-to-br ${category.color} rounded-2xl`} />

                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${category.color} text-white shadow-lg`}>
                    <Icon size={18} />
                  </div>
                  <h3 className="font-semibold text-foreground">{category.title}</h3>
                  <span className="ml-auto text-xs text-muted-foreground">{category.skills.length} skills</span>
                </div>

                {/* Skills grid */}
                <div className="grid grid-cols-1 gap-2">
                  {category.skills.map((skill, skillIdx) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      delay={catIdx * 0.05 + skillIdx * 0.03}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
