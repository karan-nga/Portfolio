"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Code2, Lightbulb, MapPin, Calendar } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { personalInfo } from "@/lib/data/portfolio";

const timeline = [
  {
    year: "2023 – Now",
    title: "Senior Software Engineer",
    company: "Zolve",
    description: "Leading Android + backend engineering for a cross-border neobank. Building systems that serve 200k+ users.",
    icon: Briefcase,
  },
  {
    year: "2021 – 2023",
    title: "Software Engineer",
    company: "TechCorp India",
    description: "Full-stack Android and Spring Boot development. Shipped 5+ major features impacting millions of users.",
    icon: Code2,
  },
  {
    year: "2020 – 2021",
    title: "Android Developer",
    company: "StartupXYZ",
    description: "Built the MVP Android app from scratch. Launched to 10k+ users in the first week.",
    icon: Code2,
  },
  {
    year: "2016 – 2020",
    title: "B.Tech Computer Science",
    company: "IIT / NIT",
    description: "Computer Science and Engineering degree. Dean's list, multiple hackathon wins.",
    icon: GraduationCap,
  },
];

const expertise = [
  { title: "Android Engineering", desc: "Jetpack Compose, MVVM, Clean Architecture, Coroutines, Flow" },
  { title: "Backend Systems", desc: "Spring Boot, Microservices, REST APIs, Kafka, Redis" },
  { title: "System Design", desc: "Distributed systems, High availability, Scalability, Performance" },
  { title: "Cloud & DevOps", desc: "Docker, Kubernetes, AWS, CI/CD, GitHub Actions" },
];

export function About() {
  return (
    <Section id="about" className="bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            eyebrow="About Me"
            title="Building with purpose, scaling with precision"
            description="I'm a Senior Software Engineer with a deep focus on Android development and backend engineering — crafting software that's reliable, performant, and built to last."
          />
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: summary + expertise */}
          <div>
            <FadeIn direction="left">
              <div className="prose prose-invert max-w-none mb-8">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Over 5+ years, I've built Android applications used by hundreds of thousands
                  of users, designed microservices handling millions of daily transactions, and
                  architected distributed systems for FinTech at scale.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  My engineering philosophy: <span className="text-foreground font-medium">write code that future teammates will thank you for</span>.
                  That means clean architecture, comprehensive testing, clear documentation, and
                  obsessing over performance from day one — not as an afterthought.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Currently at <span className="text-accent font-medium">Zolve</span>, where I lead Android
                  development and backend microservices for a cross-border neobank, solving complex
                  problems at the intersection of FinTech, mobile, and distributed systems.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mb-8">
                {[
                  { icon: MapPin, label: personalInfo.location },
                  { icon: Calendar, label: "5+ Years Experience" },
                  { icon: Briefcase, label: "Available for Opportunities" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon size={14} className="text-accent" />
                    {label}
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <Lightbulb size={14} className="text-accent" />
                Areas of Expertise
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {expertise.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl card-surface hover:border-accent/40 hover:bg-accent/5 transition-all group"
                  >
                    <h4 className="text-sm font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right: timeline */}
          <FadeIn direction="right" delay={0.2}>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8 flex items-center gap-2">
              <Briefcase size={14} className="text-accent" />
              Career Journey
            </h3>
            <div className="relative">
              <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-border/50 to-transparent" />

              <StaggerContainer className="space-y-8">
                {timeline.map((item) => (
                  <StaggerItem key={item.title}>
                    <div className="flex gap-6">
                      <div className="relative flex-shrink-0">
                        <div className="w-10 h-10 rounded-full border-2 border-accent/50 bg-accent/10 flex items-center justify-center z-10 relative">
                          <item.icon size={16} className="text-accent" />
                        </div>
                      </div>
                      <div className="pb-8">
                        <span className="text-xs font-mono text-accent mb-1 block">{item.year}</span>
                        <h4 className="font-semibold text-foreground">{item.title}</h4>
                        <p className="text-sm text-accent/80 mb-2">{item.company}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
