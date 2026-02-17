"use client";

import Link from "next/link";
import { 
  FileText, 
  Layers, 
  Cpu, 
  Box, 
  Code, 
  TestTube, 
  Rocket, 
  CheckCircle,
  Palette,
  GraduationCap,
  ArrowRight,
  Sparkles
} from "lucide-react";

const projects = [
  {
    id: "resume-builder",
    title: "AI Resume Builder",
    description: "Build Track — 8 Step Premium System for creating intelligent resume applications",
    icon: Sparkles,
    color: "from-violet-500 to-fuchsia-500",
    steps: 8,
    href: "/resume-builder"
  },
  {
    id: "design-system",
    title: "Design System Foundation",
    description: "A calm, intentional interface system for building premium SaaS products",
    icon: Palette,
    color: "from-amber-500 to-orange-500",
    components: "15+",
    href: "/design-system"
  },
  {
    id: "placement-readiness",
    title: "Placement Readiness Platform",
    description: "Comprehensive preparation tools for technical interviews and assessments",
    icon: GraduationCap,
    color: "from-emerald-500 to-teal-500",
    features: "10+",
    href: "/placement-readiness"
  }
];

const buildSteps = [
  { id: "01-problem", number: 1, title: "Problem Definition", icon: FileText },
  { id: "02-market", number: 2, title: "Market Research", icon: Layers },
  { id: "03-architecture", number: 3, title: "Architecture Design", icon: Cpu },
  { id: "04-hld", number: 4, title: "High Level Design", icon: Box },
  { id: "05-lld", number: 5, title: "Low Level Design", icon: Code },
  { id: "06-build", number: 6, title: "Build Implementation", icon: Code },
  { id: "07-test", number: 7, title: "Testing & QA", icon: TestTube },
  { id: "08-ship", number: 8, title: "Ship & Deploy", icon: Rocket },
];

export default function Home() {
  return (
    <div className="theme-dark app-container">
      {/* Header */}
      <header className="top-bar">
        <div className="top-bar__left">
          <div className="top-bar__logo">KN</div>
          <span className="top-bar__project-name">KodNest Premium</span>
        </div>
        <div className="top-bar__center">
          <span className="top-bar__progress">Unified Build System</span>
        </div>
        <div className="top-bar__right">
          <span className="status-badge status-badge--in-progress">
            <span className="status-badge__dot"></span>
            <span className="status-badge__text">Active</span>
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-16">
          {/* Hero Content */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/20 text-violet-400 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Merged Interface
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-400 bg-clip-text text-transparent">
              KodNest Premium
            </h1>
            <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
              Unified Build System — Combining AI Resume Builder, Design System Foundation, 
              and Placement Readiness Platform
            </p>
          </div>

          {/* Projects Grid */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-slate-100 mb-6 text-center">Choose Your Project</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <Link
                    key={project.id}
                    href={project.href}
                    className="project-card group"
                  >
                    <div className={`project-card__icon bg-gradient-to-br ${project.color} text-white`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="project-card__title group-hover:text-violet-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="project-card__description">{project.description}</p>
                    <div className="project-card__meta">
                      {project.steps && <span>{project.steps} Steps</span>}
                      {project.components && <span>{project.components} Components</span>}
                      {project.features && <span>{project.features} Features</span>}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Build Steps Preview */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-slate-100">8-Step Build Track</h2>
              <Link 
                href="/resume-builder"
                className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors"
              >
                Start Building <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {buildSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <Link
                    key={step.id}
                    href={`/resume-builder/rb/${step.id}`}
                    className="step-card group"
                  >
                    <div className="step-card__header">
                      <div className="step-card__icon">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="step-card__number">Step {step.number}</span>
                    </div>
                    <h3 className="step-card__title">{step.title}</h3>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/resume-builder/rb/proof"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              View Project Proof
            </Link>
            <Link
              href="/design-system"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 text-white hover:bg-violet-500 transition-colors"
            >
              <Palette className="w-4 h-4" />
              Explore Design System
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="proof-footer">
        <div className="proof-footer__content">
          <h3 className="proof-footer__title">System Status</h3>
          <div className="proof-checklist">
            <div className="proof-item">
              <div className="proof-item__checkbox proof-item__checkbox--checked" role="checkbox" aria-checked="true"></div>
              <span className="proof-item__label">AI Resume Builder</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox proof-item__checkbox--checked" role="checkbox" aria-checked="true"></div>
              <span className="proof-item__label">Design System</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox proof-item__checkbox--checked" role="checkbox" aria-checked="true"></div>
              <span className="proof-item__label">Placement Platform</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">All Systems Ready</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
