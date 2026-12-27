"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  Mail,
  MapPin,
  Rocket,
  Send,
  User,
  X,
} from "lucide-react";
import {
  ABOUT_DATA,
  CONTACT_DATA,
  DESK_OBJECTS,
  EXPERIENCE_DATA,
  PROJECTS_DATA,
  SKILLS_DATA,
  type ProjectItem,
} from "@/data/content";
import { useWorldStore, type DeskObjectId } from "@/store/useWorldStore";

const PANEL_ICONS: Record<DeskObjectId, typeof BookOpen> = {
  book: BookOpen,
  macbook: User,
  imac: FolderKanban,
  ipad: Cpu,
  iphone: Mail,
  cv: FileText,
};

function JourneyPanel() {
  return (
    <div className="space-y-3">
      {/* Clean horizontal timeline track above the cards (no line crossing text or pills) */}
      <div className="hidden md:grid grid-cols-3 gap-3.5 relative px-1">
        <div className="absolute top-1/2 left-6 right-6 h-px -translate-y-1/2 bg-gradient-to-r from-[#64D2FF]/60 via-[#64D2FF]/35 to-[#64D2FF]/60" />
        {EXPERIENCE_DATA.map((exp, idx) => (
          <div key={idx} className="relative z-10 flex items-center gap-2">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#64D2FF] shadow-[0_0_10px_#64D2FF] ring-4 ring-[#06182c]" />
            <span className="rounded-full border border-[#64D2FF]/45 bg-[#08223d] px-2.5 py-0.5 text-[10px] font-semibold text-[#cfefff]">
              {exp.period}
            </span>
          </div>
        ))}
      </div>

      {/* 3 Equal-Height Cards with tight, consistent vertical rhythm */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch">
        {EXPERIENCE_DATA.map((exp, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[#64D2FF]/30 bg-[#64D2FF]/[0.06] p-3.5 flex flex-col gap-2.5"
          >
            <div>
              <span className="md:hidden inline-block mb-1.5 rounded-full border border-[#64D2FF]/35 bg-[#64D2FF]/15 px-2.5 py-0.5 text-[10px] font-medium text-[#cfefff]">
                {exp.period}
              </span>
              <h3
                className="text-sm font-semibold text-white leading-snug"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {exp.role}
              </h3>
              <p className="text-[11.5px] font-medium text-[#64D2FF] mt-0.5 truncate">
                {exp.company}
              </p>
              <p className="text-[10.5px] text-white/55">{exp.location}</p>
            </div>

            <p className="text-[11.5px] text-white/80 leading-relaxed">
              {exp.summary}
            </p>

            <ul className="space-y-1.5 pt-2 border-t border-[#64D2FF]/15">
              {exp.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-1.5 text-[11px] text-white/85 leading-snug"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#64D2FF] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutPanel() {
  const statIcons = [Code2, Briefcase, MapPin, Rocket];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_235px] gap-4 items-stretch">
      {/* Left / Main Profile Column */}
      <div className="flex flex-col justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
          {/* Holographic Portrait Card */}
          <div className="relative flex h-40 w-36 shrink-0 items-center justify-center rounded-xl border border-[#64D2FF]/50 bg-[#071a30]/70 shadow-[inset_0_0_24px_rgba(100,210,255,0.22),0_0_20px_rgba(100,210,255,0.16)] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/image/shabeel-photo.png"
              alt="Mohamed Shabeel Ashraf"
              className="h-full w-full object-cover object-top scale-[1.14] origin-top"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#06182c]/80 to-transparent" />
          </div>

          {/* Name, Title & Bio */}
          <div className="flex-1 text-center sm:text-left">
            <h3
              className="text-xl font-bold text-white tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              {ABOUT_DATA.name}
            </h3>
            <p className="text-xs font-medium text-[#F5B94A] mt-0.5">
              {ABOUT_DATA.title}
            </p>
            <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed mt-2.5">
              {ABOUT_DATA.bio}
            </p>
          </div>
        </div>

        {/* 4 Holographic Stat Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {ABOUT_DATA.stats.map((stat, idx) => {
            const StatIcon = statIcons[idx % statIcons.length];
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center rounded-xl border border-[#64D2FF]/35 bg-[#64D2FF]/[0.07] px-2.5 py-2.5 text-center"
              >
                <StatIcon className="h-4 w-4 text-[#64D2FF] mb-1" />
                <div className="text-sm font-bold text-white">{stat.value}</div>
                <div className="text-[10px] text-white/75 leading-tight mt-0.5">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <a
            href="/cv/Shabeel-Ashraf-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#F5B94A]/75 bg-[#F5B94A]/15 px-4 py-2 text-xs font-semibold text-[#FCE3A6] hover:bg-[#F5B94A]/25 transition-all gold-cta-glow"
          >
            <Download className="h-3.5 w-3.5 text-[#F5B94A]" />
            <span>Download CV</span>
          </a>
          <a
            href="https://www.linkedin.com/in/mohamed-shabeel-ashraf/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#64D2FF]/60 bg-[#64D2FF]/15 px-4 py-2 text-xs font-semibold text-white hover:bg-[#64D2FF]/25 transition-all holo-glow"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#64D2FF]" />
            <span>Connect on LinkedIn</span>
          </a>
        </div>
      </div>

      {/* Right Column: Key Skills */}
      <div className="rounded-xl border border-[#64D2FF]/30 bg-[#64D2FF]/[0.06] p-3.5 flex flex-col justify-between gap-2.5">
        <div className="space-y-2">
          <h4
            className="text-xs font-semibold uppercase tracking-wider text-white pb-1.5 border-b border-[#64D2FF]/20"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Key Skills
          </h4>
          <div className="space-y-1.5">
            {ABOUT_DATA.keySkills.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-2.5 rounded-lg border border-[#64D2FF]/20 bg-[#071a30]/50 px-2.5 py-1.5 text-xs text-white/90"
              >
                <span className="h-2 w-2 rounded-full bg-[#64D2FF] shadow-[0_0_8px_#64D2FF]" />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#F5B94A]/35 bg-[#F5B94A]/10 px-2.5 py-2 text-[11px] text-[#FCE3A6] leading-snug">
          Target Role:{" "}
          <span className="font-semibold text-white">
            Forward Deployed Engineer
          </span>
        </div>
      </div>
    </div>
  );
}

function ProjectsPanel({
  selectedProject,
  onSelectProject,
}: {
  selectedProject: ProjectItem | undefined;
  onSelectProject: (id: string | null) => void;
}) {
  if (selectedProject) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectProject(null)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#64D2FF]/45 bg-[#64D2FF]/10 px-3 py-1.5 text-xs font-medium text-[#cfefff] hover:bg-[#64D2FF]/20 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </button>

          {selectedProject.demoUrl && (
            <a
              href={selectedProject.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#64D2FF]/65 bg-[#64D2FF]/20 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#64D2FF]/30 transition-colors"
            >
              <span>Visit Live</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#64D2FF]" />
            </a>
          )}
        </div>

        <div className="rounded-xl border border-[#64D2FF]/35 bg-[#64D2FF]/[0.06] p-4 space-y-3">
          <div className="flex items-start gap-3.5">
            {selectedProject.logoUrl && (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#64D2FF]/35 bg-[#071a30]/75 p-2 shadow-[0_0_16px_rgba(100,210,255,0.18)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedProject.logoUrl}
                  alt={`${selectedProject.name} logo`}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
            <div className="flex-1">
              <span className="rounded-full bg-[#64D2FF]/15 border border-[#64D2FF]/35 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8fe2ff]">
                {selectedProject.category}
              </span>
              <h3
                className="mt-2 text-lg font-bold text-white"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {selectedProject.name}
              </h3>
            </div>
          </div>
          <p className="text-xs text-white/85 leading-relaxed">
            {selectedProject.description}
          </p>

          <div className="space-y-1.5 pt-2 border-t border-[#64D2FF]/15">
            {selectedProject.impact.map((line) => (
              <div
                key={line}
                className="flex items-start gap-2 text-xs text-white/85"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#64D2FF] shrink-0 mt-0.5" />
                <span>{line}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {selectedProject.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#64D2FF]/30 bg-[#071a30]/60 px-2.5 py-1 text-[11px] text-[#cfefff]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
      {PROJECTS_DATA.map((project) => (
        <button
          key={project.id}
          type="button"
          onClick={() => onSelectProject(project.id)}
          className="group rounded-xl border border-[#64D2FF]/35 bg-[#64D2FF]/[0.07] p-4 text-left transition-all hover:border-[#64D2FF]/80 hover:bg-[#64D2FF]/15 cursor-pointer flex flex-col justify-between gap-3"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#64D2FF]/15 border border-[#64D2FF]/35 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8fe2ff]">
                {project.category}
              </span>
              <motion.span
                animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#64D2FF]/35 bg-[#64D2FF]/10 px-2 py-1 text-[10px] font-medium text-[#8fe2ff] group-hover:border-[#64D2FF] group-hover:bg-[#64D2FF]/20 transition-colors"
              >
                <span>Explore</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#64D2FF]" />
              </motion.span>
            </div>
            <div className="mt-3 flex items-center gap-2.5">
              {project.logoUrl && (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#64D2FF]/35 bg-[#071a30]/75 p-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.logoUrl}
                    alt={`${project.name} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <h3
                className="text-base font-semibold text-white"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {project.name}
              </h3>
            </div>
            <p className="mt-1.5 text-xs text-white/80 leading-relaxed">
              {project.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#64D2FF]/15">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#64D2FF]/25 bg-[#071a30]/55 px-2 py-0.5 text-[10px] text-[#cfefff]"
              >
                {tech}
              </span>
            ))}
          </div>
        </button>
      ))}
    </div>
  );
}

const SKILL_CARD_SPANS: Record<string, string> = {
  Languages: "md:col-span-3",
  Frontend: "md:col-span-5",
  Backend: "md:col-span-4",
  "Databases & ORM": "md:col-span-5",
  "Real-Time": "md:col-span-7",
  AI: "md:col-span-9",
  "Currently Learning": "md:col-span-3",
  "Infrastructure & Testing": "md:col-span-12",
};

const SKILL_ORDER = [
  "Languages",
  "Frontend",
  "Backend",
  "Databases & ORM",
  "Real-Time",
  "AI",
  "Currently Learning",
  "Infrastructure & Testing",
];

function SkillsPanel() {
  const orderedGroups = SKILL_ORDER.map((cat) =>
    SKILLS_DATA.find((g) => g.category === cat)
  ).filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-stretch">
      {orderedGroups.map((group) => {
        const isLearning = group.category === "Currently Learning";
        const spanClass = SKILL_CARD_SPANS[group.category] ?? "md:col-span-6";
        return (
          <div
            key={group.category}
            className={`${spanClass} rounded-xl border px-3.5 py-2.5 flex flex-col justify-center gap-2 ${
              isLearning
                ? "border-[#F5B94A]/45 bg-[#F5B94A]/[0.07]"
                : "border-[#64D2FF]/30 bg-[#64D2FF]/[0.06]"
            }`}
          >
            <h4
              className={`text-[10.5px] font-semibold uppercase tracking-wider ${
                isLearning ? "text-[#F5B94A]" : "text-[#64D2FF]"
              }`}
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              {group.category}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <span
                  key={skill.name}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                    isLearning
                      ? "border-[#F5B94A]/55 bg-[#F5B94A]/15 text-[#FCE3A6]"
                      : "border-[#64D2FF]/25 bg-[#071a30]/60 text-white/90"
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ContactPanel() {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT_DATA.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1.05fr] gap-4 items-stretch">
      {/* Left: Clean Direct Contact & Social Buttons */}
      <div className="rounded-xl border border-[#64D2FF]/30 bg-[#64D2FF]/[0.06] p-4 flex flex-col justify-between gap-4">
        <div>
          <h3
            className="text-base font-bold text-white"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Let&apos;s build something together
          </h3>
          <p className="text-xs text-white/75 mt-1 leading-relaxed">
            Reach out directly for Forward Deployed Engineer or Full-Stack AI
            opportunities.
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#64D2FF]/25 bg-[#071a30]/55 px-3 py-2">
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="flex items-center gap-2.5 text-xs text-white/90 hover:text-[#64D2FF] transition-colors truncate"
            >
              <Mail className="h-3.5 w-3.5 text-[#64D2FF] shrink-0" />
              <span className="truncate">{CONTACT_DATA.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              title="Copy email"
              aria-label="Copy email address"
              className="rounded-md p-1 text-white/60 hover:bg-white/10 hover:text-[#64D2FF] transition-colors cursor-pointer shrink-0"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-[#64D2FF]/25 bg-[#071a30]/55 px-3 py-2 text-xs text-white/80">
            <MapPin className="h-3.5 w-3.5 text-[#64D2FF] shrink-0" />
            <span>United Arab Emirates</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="https://www.linkedin.com/in/mohamed-shabeel-ashraf/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-[#64D2FF]/45 bg-[#64D2FF]/15 py-2 text-xs font-semibold text-white hover:bg-[#64D2FF]/25 transition-all"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#64D2FF]" />
          </a>
          <a
            href="https://github.com/shabeelashraf5"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-[#64D2FF]/45 bg-[#64D2FF]/15 py-2 text-xs font-semibold text-white hover:bg-[#64D2FF]/25 transition-all"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#64D2FF]" />
          </a>
        </div>
      </div>

      {/* Right: Clean Message Form */}
      {sent ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-[#64D2FF]/45 bg-[#64D2FF]/12 p-5 text-center">
          <CheckCircle2 className="h-7 w-7 text-[#64D2FF]" />
          <div className="text-sm font-semibold text-white">Message Ready</div>
          <p className="text-xs text-white/80">
            Thank you! You can also reach me anytime at{" "}
            <span className="text-[#64D2FF] font-medium">
              {CONTACT_DATA.email}
            </span>
            .
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-2 rounded-full border border-[#64D2FF]/40 px-3.5 py-1 text-[11px] text-white/85 hover:bg-[#64D2FF]/20 cursor-pointer"
          >
            Send another
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-xl border border-[#64D2FF]/30 bg-[#64D2FF]/[0.06] p-4 flex flex-col justify-between gap-2.5"
        >
          <div className="space-y-2.5">
            <input
              type="text"
              required
              placeholder="Your name"
              className="w-full rounded-xl border border-[#64D2FF]/30 bg-[#071a30]/60 px-3.5 py-2 text-xs text-white placeholder:text-white/45 focus:border-[#64D2FF] focus:outline-none"
            />
            <input
              type="email"
              required
              placeholder="Your email"
              className="w-full rounded-xl border border-[#64D2FF]/30 bg-[#071a30]/60 px-3.5 py-2 text-xs text-white placeholder:text-white/45 focus:border-[#64D2FF] focus:outline-none"
            />
            <textarea
              required
              rows={3}
              placeholder="Tell me about the role or project..."
              className="w-full rounded-xl border border-[#64D2FF]/30 bg-[#071a30]/60 px-3.5 py-2 text-xs text-white placeholder:text-white/45 focus:border-[#64D2FF] focus:outline-none resize-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#64D2FF]/20 border border-[#64D2FF]/65 px-4 py-2 text-xs font-semibold text-white hover:bg-[#64D2FF]/30 transition-colors cursor-pointer"
          >
            <Send className="h-3.5 w-3.5 text-[#64D2FF]" />
            <span>Send Message</span>
          </button>
        </form>
      )}
    </div>
  );
}

function CvPanel() {
  const technicalSkills = [
    { label: "Languages", value: "TypeScript, JavaScript" },
    { label: "Frontend", value: "Next.js, React, Tailwind CSS, shadcn/ui" },
    { label: "Backend", value: "Node.js, NestJS, REST APIs" },
    { label: "Databases & ORM", value: "PostgreSQL, Supabase, Drizzle ORM" },
    { label: "AI", value: "Google Gemini, OpenAI, LLM integration, RAG, AI agents" },
    { label: "Real-Time", value: "WebSockets, Socket.IO, WebRTC, LiveKit" },
    { label: "Infrastructure & testing", value: "AWS EC2, Docker, GitHub Actions, PM2, Vercel, Jest" },
    { label: "Currently learning", value: "Python" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-stretch">
      {/* PAGE 1 */}
      <div className="relative rounded-xl border border-[#64D2FF]/40 bg-[#071b31]/60 p-3 space-y-1.5 text-[9.5px] leading-tight text-white/85">
        <div className="border-b border-[#64D2FF]/25 pb-1.5 text-center">
          <h3
            className="text-xs font-bold tracking-wide text-white"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            MOHAMED SHABEEL ASHRAF
          </h3>
          <p className="text-[10px] font-semibold text-[#F5B94A]">
            Full Stack AI Developer | Aspiring Forward Deployed Engineer
          </p>
          <p className="text-[9px] text-white/70">
            United Arab Emirates · shabeel.ashraf88@gmail.com
          </p>
          <span className="absolute top-2 right-2.5 text-[8.5px] text-[#64D2FF]/80 font-mono">
            1 / 2
          </span>
        </div>

        <div>
          <h4 className="text-[9px] font-bold uppercase tracking-wider text-[#64D2FF] border-b border-[#64D2FF]/20 pb-0.5 mb-0.5">
            Summary
          </h4>
          <p className="text-[9px] text-white/85 leading-snug">
            Full Stack AI Developer with around 2 years of software development
            experience, covering an AI-powered recruitment SaaS and INBI Cloud,
            an independently built multi-tenant ERP platform. Works with
            Next.js, TypeScript, NestJS and PostgreSQL, from database design and
            REST APIs to deployment, and has built LLM, RAG and real-time voice
            features. Seeking a Forward Deployed Engineer role, bringing the
            ability to understand business challenges and turn requirements into
            practical software, supported by earlier procurement, ERP training
            and user support experience.
          </p>
        </div>

        <div>
          <h4 className="text-[9px] font-bold uppercase tracking-wider text-[#64D2FF] border-b border-[#64D2FF]/20 pb-0.5 mb-0.5">
            Technical Skills
          </h4>
          <ul className="grid grid-cols-1 gap-0.5 text-[9px]">
            {technicalSkills.map((s) => (
              <li key={s.label}>
                <span className="font-semibold text-white">{s.label}:</span>{" "}
                <span className="text-white/80">{s.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-[9px] font-bold uppercase tracking-wider text-[#64D2FF] border-b border-[#64D2FF]/20 pb-0.5">
            Work Experience
          </h4>

          <div>
            <div className="flex items-center justify-between gap-2 font-semibold text-white text-[9.5px]">
              <span>Product Builder | INBI Cloud (Independent Project)</span>
              <span className="text-[#9ce5ff] shrink-0">June 2026 - Present</span>
            </div>
            <p className="text-[9px] text-[#64D2FF]">
              Kerala, India | Live at INBI.cloud{" "}
              <span className="text-white/60 italic">
                · Next.js, TypeScript, NestJS, PostgreSQL/Supabase, Drizzle ORM, Socket.IO, Gemini
              </span>
            </p>
            <ul className="list-disc pl-3.5 mt-0.5 space-y-0.5 text-[8.8px] text-white/80">
              <li>Designed, built and deployed a multi-tenant ERP SaaS platform, covering architecture, frontend, APIs, database and authentication.</li>
              <li>Developed procurement workflows from RFQ and quote comparison through purchase orders, quality control, GRN and invoicing.</li>
              <li>Built role-based portals for Supply Chain, Logistics, Finance, HR & Workforce and Partner Network, plus executive BI.</li>
              <li>Implemented AI extraction that turns PDF and Excel RFQs and supplier quotations into structured data.</li>
              <li>Developed a natural-language assistant for querying live ERP data.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* PAGE 2 */}
      <div className="relative rounded-xl border border-[#64D2FF]/40 bg-[#071b31]/60 p-3 space-y-2 text-[9.5px] leading-snug text-white/85">
        <span className="absolute top-2 right-2.5 text-[8.5px] text-[#64D2FF]/80 font-mono">
          2 / 2
        </span>

        <div>
          <div className="flex items-center justify-between gap-2 font-semibold text-white text-[9.5px] pr-8">
            <span>Full Stack Developer | CyberSapient Technologies Pvt Ltd</span>
            <span className="text-[#9ce5ff] shrink-0">Feb 2025 - May 2026</span>
          </div>
          <p className="text-[9px] text-[#64D2FF]">
            Kerala, India{" "}
            <span className="text-white/60 italic">
              · Next.js, TypeScript, Supabase/PostgreSQL, Tailwind, LiveKit, TTS, STT, Gemini
            </span>
          </p>
          <ul className="list-disc pl-3.5 mt-0.5 space-y-0.5 text-[9px] text-white/80">
            <li>Developed core modules and multi-role dashboards for an AI recruitment SaaS using Next.js, TypeScript and Supabase.</li>
            <li>Built real-time AI voice interviews using LiveKit, Deepgram, ElevenLabs and LLMs for HR and technical screening.</li>
            <li>Implemented Gemini-based test generation, automated evaluation and learning roadmaps.</li>
            <li>Built resume parsing and candidate-to-job matching.</li>
            <li>Added webcam-based assessment monitoring with MediaPipe.</li>
          </ul>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 font-semibold text-white text-[9.5px]">
            <span>ERP & IT Support Executive | Special Equipment Supplies LLC</span>
            <span className="text-[#9ce5ff] shrink-0">April 2014 - April 2022</span>
          </div>
          <p className="text-[9px] text-[#64D2FF]">
            Abu Dhabi, United Arab Emirates{" "}
            <span className="text-white/60 italic">
              · Orchid ERP, ADNOC Ariba, Microsoft Outlook
            </span>
          </p>
          <ul className="list-disc pl-3.5 mt-1 space-y-0.5 text-[9.5px] text-white/80">
            <li>Managed procurement for Oil & Gas and EPC projects, including quotation comparison, purchase orders and vendor communication.</li>
            <li>Trained and supported staff on Orchid ERP procurement and sales workflows.</li>
            <li>Prepared ADNOC tender quotations through the Ariba portal and handled basic IT support.</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[9.5px] font-bold uppercase tracking-wider text-[#64D2FF] border-b border-[#64D2FF]/20 pb-0.5 mb-1">
            Project
          </h4>
          <div className="font-semibold text-white text-[10px]">
            Fleet & Operations Management Prototype
          </div>
          <p className="text-[9.5px] text-white/80 mt-0.5 leading-relaxed">
            Turned an engineering company&apos;s operational challenges and requirements
            into an interactive prototype covering driver allocation, vehicle
            inspections, fuel tracking and equipment management.
          </p>
        </div>

        <div>
          <h4 className="text-[9.5px] font-bold uppercase tracking-wider text-[#64D2FF] border-b border-[#64D2FF]/20 pb-0.5 mb-1">
            Education
          </h4>
          <div className="flex items-center justify-between gap-2 font-semibold text-white text-[10px]">
            <span>B.Tech, Electronics and Communication Engineering</span>
            <span className="text-[#9ce5ff] shrink-0">2008 - 2012</span>
          </div>
          <p className="text-[9.5px] text-white/75 mt-0.5">
            College of Engineering Thalassery - Cochin University of Science and Technology
          </p>
        </div>

        <div>
          <h4 className="text-[9.5px] font-bold uppercase tracking-wider text-[#64D2FF] border-b border-[#64D2FF]/20 pb-0.5 mb-1">
            Additional Details
          </h4>
          <ul className="space-y-1 text-[9.5px]">
            <li><span className="font-semibold text-white">Nationality:</span> Indian</li>
            <li><span className="font-semibold text-white">Location:</span> United Arab Emirates (open to all Emirates)</li>
            <li><span className="font-semibold text-white">Availability:</span> Immediately Available</li>
            <li><span className="font-semibold text-white">UAE Visa Status:</span> UAE Visit Visa</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const MOBILE_TOUR_ORDER: DeskObjectId[] = [
  "book",
  "macbook",
  "imac",
  "ipad",
  "cv",
  "iphone",
];

const SHORT_LABELS: Record<DeskObjectId, string> = {
  book: "Journey",
  macbook: "About",
  imac: "Projects",
  ipad: "Skills",
  cv: "CV",
  iphone: "Contact",
};

export function DetailPanel() {
  const focusedObject = useWorldStore((s) => s.focusedObject);
  const focusObject = useWorldStore((s) => s.focusObject);
  const resetToHome = useWorldStore((s) => s.resetToHome);
  const selectedProjectId = useWorldStore((s) => s.selectedProjectId);
  const setSelectedProjectId = useWorldStore((s) => s.setSelectedProjectId);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const meta = DESK_OBJECTS.find((o) => o.id === focusedObject);
  const selectedProject = PROJECTS_DATA.find((p) => p.id === selectedProjectId);
  const HeaderIcon = meta ? PANEL_ICONS[meta.id] : User;

  const currentIdx = focusedObject
    ? MOBILE_TOUR_ORDER.indexOf(focusedObject)
    : -1;
  const prevId = currentIdx > 0 ? MOBILE_TOUR_ORDER[currentIdx - 1] : null;
  const nextId =
    currentIdx >= 0 && currentIdx < MOBILE_TOUR_ORDER.length - 1
      ? MOBILE_TOUR_ORDER[currentIdx + 1]
      : null;

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    const t = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !t) return;

    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    // Trigger horizontal swipe only when clearly horizontal (so vertical scroll stays smooth)
    if (Math.abs(dx) > 55 && Math.abs(dy) < 45) {
      if (dx < 0 && nextId) {
        focusObject(nextId);
      } else if (dx > 0 && prevId) {
        focusObject(prevId);
      }
    }
  };

  return (
    <AnimatePresence>
      {meta && (
        <div
          className={`fixed inset-0 z-30 flex items-center justify-center px-5 sm:px-6 pt-24 landscape:pt-14 pointer-events-none ${
            meta.id === "cv"
              ? "pb-8 landscape:pb-32"
              : "pb-8 landscape:pb-44"
          }`}
        >
          <motion.section
            key={meta.id}
            initial={{ opacity: 0, scale: 0.92, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            aria-label={meta.title}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(100,210,255,0.035) 0px, rgba(100,210,255,0.035) 1px, transparent 1px, transparent 4px)",
            }}
            className={`pointer-events-auto relative w-full rounded-2xl border border-[#64D2FF]/60 bg-[#06182c]/45 backdrop-blur-[10px] p-4 sm:p-5 shadow-[0_0_50px_rgba(100,210,255,0.22),inset_0_0_24px_rgba(100,210,255,0.08)] ${
              meta.id === "cv"
                ? "max-w-[94vw] xl:max-w-6xl"
                : meta.id === "book" || meta.id === "ipad"
                  ? "max-w-5xl"
                  : meta.id === "macbook" || meta.id === "imac"
                    ? "max-w-4xl"
                    : "max-w-3xl"
            }`}
          >
            {/* Jarvis Corner HUD Brackets */}
            <span className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#64D2FF] rounded-tl-2xl" />
            <span className="pointer-events-none absolute -top-px -right-px h-4 w-4 border-t-2 border-r-2 border-[#64D2FF] rounded-tr-2xl" />
            <span className="pointer-events-none absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-[#64D2FF] rounded-bl-2xl" />
            <span className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#64D2FF] rounded-br-2xl" />

            {/* Floating Top Header Badge straddling top border */}
            <div className="absolute -top-6 left-6 flex items-center gap-2.5 rounded-xl border border-[#64D2FF]/65 bg-[#08203a]/85 px-3.5 py-1.5 backdrop-blur-md shadow-[0_0_20px_rgba(100,210,255,0.3)]">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#64D2FF]/20 text-[#9ce5ff] border border-[#64D2FF]/40">
                <HeaderIcon className="h-3.5 w-3.5" />
              </span>
              <div className="leading-tight">
                <div
                  className="text-xs font-semibold text-white"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {meta.title}
                </div>
                <div className="text-[10px] text-[#9ce5ff]">
                  {meta.subtitle}
                </div>
              </div>
            </div>

            {/* Top-right Download PDF icon (CV only) & Close Button */}
            <div className="absolute top-3 right-3 sm:-top-4 sm:-right-3 flex items-center gap-2 z-20">
              {meta.id === "cv" && (
                <a
                  href="/cv/Shabeel-Ashraf-CV.pdf"
                  download="Mohamed-Shabeel-Ashraf-CV.pdf"
                  title="Download PDF"
                  aria-label="Download CV PDF"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#F5B94A]/75 bg-[#1a1408]/90 text-[#FCE3A6] hover:bg-[#F5B94A]/30 shadow-[0_0_16px_rgba(245,185,74,0.3)] transition-all"
                >
                  <Download className="h-4 w-4 text-[#F5B94A]" />
                </a>
              )}
              <button
                type="button"
                onClick={resetToHome}
                aria-label="Close holographic panel"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#64D2FF]/65 bg-[#08203a]/90 text-white/90 hover:bg-[#64D2FF]/30 hover:text-white shadow-[0_0_16px_rgba(100,210,255,0.3)] transition-all cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile/Portrait Left & Right Border Arrows (zero vertical space used) */}
            {prevId && (
              <button
                type="button"
                onClick={() => focusObject(prevId)}
                aria-label={`Previous: ${SHORT_LABELS[prevId]}`}
                className="flex landscape:hidden absolute -left-3.5 top-1/2 -translate-y-1/2 z-20 h-8 w-8 items-center justify-center rounded-full border border-[#64D2FF]/70 bg-[#08203a]/95 text-[#9ce5ff] shadow-[0_0_16px_rgba(100,210,255,0.35)] active:scale-90 transition-transform cursor-pointer"
              >
                <motion.span
                  animate={{ x: [0, -2.5, 0] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex items-center justify-center"
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.span>
              </button>
            )}
            {nextId && (
              <button
                type="button"
                onClick={() => focusObject(nextId)}
                aria-label={`Next: ${SHORT_LABELS[nextId]}`}
                className="flex landscape:hidden absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 h-8 w-8 items-center justify-center rounded-full border border-[#64D2FF]/70 bg-[#08203a]/95 text-[#9ce5ff] shadow-[0_0_16px_rgba(100,210,255,0.35)] active:scale-90 transition-transform cursor-pointer"
              >
                <motion.span
                  animate={{ x: [0, 2.5, 0] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex items-center justify-center"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.span>
              </button>
            )}

            {/* Scrollable Content */}
            <div
              className={`mt-5 sm:mt-2.5 overflow-y-auto pr-1 panel-scroll ${
                meta.id === "cv"
                  ? "max-h-[66dvh] landscape:max-h-[68vh]"
                  : "max-h-[64dvh] landscape:max-h-[52vh]"
              }`}
            >
              {meta.id === "book" && <JourneyPanel />}
              {meta.id === "macbook" && <AboutPanel />}
              {meta.id === "imac" && (
                <ProjectsPanel
                  selectedProject={selectedProject}
                  onSelectProject={setSelectedProjectId}
                />
              )}
              {meta.id === "ipad" && <SkillsPanel />}
              {meta.id === "iphone" && <ContactPanel />}
              {meta.id === "cv" && <CvPanel />}
            </div>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  );
}
