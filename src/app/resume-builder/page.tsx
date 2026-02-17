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
  ArrowRight,
  Sparkles
} from "lucide-react";

const steps = [
  { id: "01-problem", number: 1, title: "Problem Definition", icon: FileText, description: "Define the core problem your product solves" },
  { id: "02-market", number: 2, title: "Market Research", icon: Layers, description: "Research competitors and market opportunities" },
  { id: "03-architecture", number: 3, title: "Architecture Design", icon: Cpu, description: "Design system architecture and tech stack" },
  { id: "04-hld", number: 4, title: "High Level Design", icon: Box, description: "Create high-level system diagrams" },
  { id: "05-lld", number: 5, title: "Low Level Design", icon: Code, description: "Design detailed component structures" },
  { id: "06-build", number: 6, title: "Build Implementation", icon: Code, description: "Implement the actual code" },
  { id: "07-test", number: 7, title: "Testing & QA", icon: TestTube, description: "Test functionality and fix bugs" },
  { id: "08-ship", number: 8, title: "Ship & Deploy", icon: Rocket, description: "Deploy to production" },
];

export default function ResumeBuilderPage() {
  return (
    <div className="theme-dark app-container">
      {/* Header */}
      <header className="top-bar">
        <div className="top-bar__left">
          <Link href="/" className="top-bar__logo">KN</Link>
          <span className="top-bar__project-name">AI Resume Builder</span>
        </div>
        <div className="top-bar__center">
          <span className="top-bar__progress">Build Track</span>
        </div>
        <div className="top-bar__right">
          <span className="status-badge status-badge--in-progress">
            <span className="status-badge__dot"></span>
            <span className="status-badge__text">In Progress</span>
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-12">
          {/* Hero */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/20 text-violet-400 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Project 3
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              AI Resume Builder
            </h1>
            <p className="text-xl text-slate-400 mb-8">Build Track — 8 Step Premium System</p>
            <Link
              href="/resume-builder/rb/01-problem"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-violet-600 text-white font-medium hover:bg-violet-500 transition-colors"
            >
              Start Building
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step) => {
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
                  <p className="text-sm text-slate-400 mt-2">{step.description}</p>
                </Link>
              );
            })}
          </div>

          {/* Proof Link */}
          <div className="mt-12 text-center">
            <Link
              href="/resume-builder/rb/proof"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              View Project Proof
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="proof-footer">
        <div className="proof-footer__content">
          <h3 className="proof-footer__title">Completion Checklist</h3>
          <div className="proof-checklist">
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">UI Built</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Logic Working</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Test Passed</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Deployed</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
