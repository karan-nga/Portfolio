"use client";

import { motion } from "framer-motion";
import { Award, Cloud, Code2, Star, Trophy, Mic } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { achievements } from "@/lib/data/portfolio";

const iconMap: Record<string, React.ElementType> = {
  Award, Cloud, Code2, Star, Trophy, Mic,
};

const categoryColors: Record<string, { gradient: string; border: string; text: string }> = {
  Certification: { gradient: "from-slate-500/10 to-slate-500/5", border: "border-slate-500/20", text: "text-slate-500" },
  Coding: { gradient: "from-teal-500/10 to-teal-500/5", border: "border-teal-500/20", text: "text-teal-500" },
  "Open Source": { gradient: "from-amber-500/10 to-amber-500/5", border: "border-amber-500/20", text: "text-amber-500" },
  Award: { gradient: "from-yellow-500/10 to-yellow-500/5", border: "border-yellow-500/20", text: "text-yellow-500" },
  Talk: { gradient: "from-emerald-500/10 to-emerald-500/5", border: "border-emerald-500/20", text: "text-emerald-500" },
};

export function Achievements() {
  return (
    <Section id="achievements">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            eyebrow="Achievements"
            title="Recognition & milestones"
            description="Certifications, awards, and contributions that mark my professional journey."
          />
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((achievement) => {
            const Icon = iconMap[achievement.icon] || Award;
            const colors = categoryColors[achievement.category] || { gradient: "from-accent/20 to-accent/5", border: "border-accent/30", text: "text-accent" };

            return (
              <StaggerItem key={achievement.id}>
                <motion.div
                  whileHover={{ y: -3, scale: 1.01 }}
                  className={`group p-5 rounded-xl border bg-gradient-to-br ${colors.gradient} ${colors.border} transition-all cursor-default`}
                >
                  {achievement.url ? (
                    <a
                      href={achievement.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <AchievementContent achievement={achievement} Icon={Icon} textClass={colors.text} />
                    </a>
                  ) : (
                    <AchievementContent achievement={achievement} Icon={Icon} textClass={colors.text} />
                  )}
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </Section>
  );
}

function AchievementContent({
  achievement,
  Icon,
  textClass,
}: {
  achievement: typeof achievements[0];
  Icon: React.ElementType;
  textClass: string;
}) {
  return (
    <>
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-lg bg-background/30 ${textClass}`}>
          <Icon size={18} />
        </div>
        <span className="text-xs text-muted-foreground px-2 py-1 rounded-full bg-background/30">
          {achievement.category}
        </span>
      </div>
      <h3 className="font-semibold text-foreground mb-1">{achievement.title}</h3>
      <p className="text-sm text-muted-foreground">{achievement.description}</p>
      {achievement.date && (
        <p className="text-xs text-muted-foreground mt-2 opacity-70">{achievement.date}</p>
      )}
    </>
  );
}
