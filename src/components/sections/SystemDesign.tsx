"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";

const architectureNodes = [
  {
    title: "API Gateway",
    description: "Single entry point for all client requests. Handles rate limiting, auth, and routing.",
    color: "from-slate-500/10 to-slate-500/5",
    accent: "text-slate-500",
    border: "border-slate-500/20",
  },
  {
    title: "Microservices",
    description: "Independent services with clear boundaries, each owning its own data and business logic.",
    color: "from-emerald-500/10 to-emerald-500/5",
    accent: "text-emerald-500",
    border: "border-emerald-500/20",
  },
  {
    title: "Kafka Event Bus",
    description: "Async event-driven communication. Decouples services and ensures message durability.",
    color: "from-amber-500/10 to-amber-500/5",
    accent: "text-amber-500",
    border: "border-amber-500/20",
  },
  {
    title: "Redis Cache",
    description: "In-memory caching layer. Reduces database load and achieves sub-millisecond reads.",
    color: "from-rose-500/10 to-rose-500/5",
    accent: "text-rose-500",
    border: "border-rose-500/20",
  },
  {
    title: "PostgreSQL",
    description: "Primary relational database with read replicas and connection pooling via PgBouncer.",
    color: "from-blue-500/10 to-blue-500/5",
    accent: "text-blue-500",
    border: "border-blue-500/20",
  },
  {
    title: "Kubernetes",
    description: "Container orchestration ensuring high availability, auto-scaling, and zero-downtime deploys.",
    color: "from-teal-500/10 to-teal-500/5",
    accent: "text-teal-500",
    border: "border-teal-500/20",
  },
];

const principles = [
  { title: "High Availability", value: "99.99%", desc: "Uptime SLA achieved through redundancy and failover" },
  { title: "Horizontal Scaling", value: "10x", desc: "Traffic spikes handled without service degradation" },
  { title: "P99 Latency", value: "<100ms", desc: "API response time under load with caching" },
  { title: "Throughput", value: "100k+", desc: "Events processed per day through Kafka pipeline" },
];

export function SystemDesign() {
  return (
    <Section id="system-design" className="bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            eyebrow="System Design"
            title="Architecting at scale"
            description="Designing distributed systems that are reliable, scalable, and maintainable under production load."
          />
        </FadeIn>

        {/* Architecture diagram */}
        <FadeIn delay={0.1}>
          <div className="relative p-8 rounded-2xl card-surface mb-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />

            {/* Visual architecture flow */}
            <div className="relative">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8 text-center">
                Event-Driven Microservices Architecture
              </h3>

              <div className="flex flex-col items-center gap-3">
                {/* Client layer */}
                <div className="flex gap-4 justify-center">
                  {["Web Client", "Mobile App", "Third-party API"].map((c) => (
                    <div key={c} className="px-4 py-2 rounded-lg bg-muted border border-border text-xs text-muted-foreground">
                      {c}
                    </div>
                  ))}
                </div>

                <div className="w-px h-6 bg-accent/30" />

                <div className="px-8 py-3 rounded-xl bg-slate-500/10 border border-slate-500/30 text-sm font-medium text-slate-500">
                  API Gateway + Load Balancer
                </div>

                <div className="w-px h-6 bg-accent/30" />

                <div className="flex flex-wrap gap-3 justify-center">
                  {["Auth Service", "User Service", "Payment Service", "Notification Service"].map((s) => (
                    <div key={s} className="px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-500">
                      {s}
                    </div>
                  ))}
                </div>

                <div className="w-px h-6 bg-accent/30" />

                <div className="px-8 py-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-sm font-medium text-amber-500">
                  Apache Kafka (Event Bus)
                </div>

                <div className="w-px h-6 bg-accent/30" />

                <div className="flex gap-4 justify-center">
                  {["Redis Cache", "PostgreSQL", "MongoDB"].map((d) => (
                    <div key={d} className="px-4 py-2 rounded-lg bg-teal-500/10 border border-teal-500/25 text-xs text-teal-500">
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Architecture components */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {architectureNodes.map((node) => (
            <StaggerItem key={node.title}>
              <motion.div
                whileHover={{ y: -3 }}
                className={`p-5 rounded-xl border ${node.border} bg-gradient-to-br ${node.color} backdrop-blur-sm transition-all`}
              >
                <h3 className={`font-semibold ${node.accent} mb-2`}>{node.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{node.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Metrics */}
        <FadeIn delay={0.3}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {principles.map((p) => (
              <div
                key={p.title}
                className="p-5 rounded-xl card-surface text-center"
              >
                <p className="text-2xl md:text-3xl font-bold text-accent mb-1">{p.value}</p>
                <p className="text-sm font-medium text-foreground mb-1">{p.title}</p>
                <p className="text-xs text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
