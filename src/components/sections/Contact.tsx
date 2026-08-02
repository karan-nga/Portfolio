"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Mail, MapPin, Download } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { FadeIn } from "@/components/ui/motion";
import { personalInfo } from "@/lib/data/portfolio";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/social-icons";

type FormState = "idle" | "submitting" | "success";

export function Contact() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = "Valid email required";
    if (form.message.trim().length < 10) errs.message = "Message must be at least 10 characters";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setFormState("submitting");
    await new Promise((r) => setTimeout(r, 1500));
    setFormState("success");
  };

  const handleChange = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: "" }));
  };

  return (
    <Section id="contact" className="bg-muted/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            eyebrow="Get In Touch"
            title="Let's work together"
            description="Have a project in mind or want to discuss engineering challenges? I'd love to hear from you."
          />
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <FadeIn direction="left" className="lg:col-span-2">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-4">Contact Information</h3>
                <div className="space-y-3">
                  {[
                    { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                    { icon: MapPin, label: "Location", value: personalInfo.location, href: null },
                  ].map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-accent/10 text-accent">
                        <Icon size={15} />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{label}</p>
                        {href ? (
                          <a href={href} className="text-sm text-foreground hover:text-accent transition-colors">
                            {value}
                          </a>
                        ) : (
                          <p className="text-sm text-foreground">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-4">Social</h3>
                <div className="flex gap-3">
                  {[
                    { icon: GithubIcon, href: personalInfo.social.github, label: "GitHub" },
                    { icon: LinkedinIcon, href: personalInfo.social.linkedin, label: "LinkedIn" },
                    { icon: TwitterIcon, href: personalInfo.social.twitter, label: "Twitter" },
                  ].map(({ icon: Icon, href, label }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="p-3 rounded-xl border border-border/60 text-muted-foreground hover:text-accent hover:border-accent/50 hover:bg-accent/10 transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </motion.a>
                  ))}
                </div>
              </div>

              <motion.a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-accent/10 border border-accent/30 text-accent text-sm font-medium hover:bg-accent/20 transition-all w-fit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download size={15} />
                Download Resume
              </motion.a>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn direction="right" className="lg:col-span-3">
            <div className="p-8 rounded-2xl card-surface">
              <AnimatePresence mode="wait">
                {formState === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                    >
                      <CheckCircle2 size={56} className="text-emerald-400 mb-4" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Message sent!</h3>
                    <p className="text-muted-foreground mb-6">
                      Thanks for reaching out. I'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setFormState("idle"); setForm({ name: "", email: "", message: "" }); }}
                      className="text-sm text-accent hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    {[
                      { id: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
                      { id: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
                    ].map(({ id, label, type, placeholder }) => (
                      <div key={id}>
                        <label htmlFor={id} className="block text-sm font-medium text-foreground mb-2">
                          {label}
                        </label>
                        <input
                          id={id}
                          type={type}
                          placeholder={placeholder}
                          value={form[id as keyof typeof form]}
                          onChange={(e) => handleChange(id, e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border bg-background/50 text-foreground placeholder:text-muted-foreground/50 text-sm outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                            errors[id] ? "border-red-500/60" : "border-border/60 focus:border-accent/60"
                          }`}
                        />
                        {errors[id] && (
                          <p className="text-xs text-red-400 mt-1">{errors[id]}</p>
                        )}
                      </div>
                    ))}

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        placeholder="Tell me about your project or what you'd like to discuss..."
                        value={form.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl border bg-background/50 text-foreground placeholder:text-muted-foreground/50 text-sm outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none ${
                          errors.message ? "border-red-500/60" : "border-border/60 focus:border-accent/60"
                        }`}
                      />
                      {errors.message && (
                        <p className="text-xs text-red-400 mt-1">{errors.message}</p>
                      )}
                    </div>

                    <motion.button
                      type="submit"
                      disabled={formState === "submitting"}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-xl font-medium text-sm hover:bg-accent/90 disabled:opacity-60 transition-all"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      {formState === "submitting" ? (
                        <motion.div
                          className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        />
                      ) : (
                        <>
                          <Send size={15} />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
