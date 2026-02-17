"use client";

import Link from "next/link";
import { Cpu, ArrowLeft, ArrowRight, Server, Database, Cloud } from "lucide-react";

export default function ArchitecturePage() {
  return (
    <div className="theme-dark app-container">
      {/* Header */}
      <header className="top-bar">
        <div className="top-bar__left">
          <Link href="/resume-builder" className="top-bar__logo">KN</Link>
          <span className="top-bar__project-name">AI Resume Builder</span>
        </div>
        <div className="top-bar__center">
          <span className="top-bar__progress">Step 3 / 8</span>
        </div>
        <div className="top-bar__right">
          <span className="status-badge status-badge--in-progress">
            <span className="status-badge__dot"></span>
            <span className="status-badge__text">In Progress</span>
          </span>
        </div>
      </header>

      {/* Context Header */}
      <section className="context-header">
        <div className="context-header__content">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-violet-400" />
            </div>
            <span className="text-sm text-slate-400">Step 3</span>
          </div>
          <h1 className="context-header__title">Architecture Design</h1>
          <p className="context-header__subtitle">
            Design the system architecture, choose tech stack, and plan infrastructure.
          </p>
        </div>
      </section>

      {/* Main Workspace */}
      <main className="workspace">
        {/* Primary Workspace */}
        <div className="workspace__primary">
          <div className="card">
            <div className="card__header">
              <h3 className="card__title">Tech Stack Selection</h3>
              <p className="card__description">Choose the right technologies for your application.</p>
            </div>
            <div className="card__content space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-center">
                  <Server className="w-8 h-8 text-violet-400 mx-auto mb-2" />
                  <h4 className="text-sm font-medium text-slate-200 mb-1">Frontend</h4>
                  <p className="text-xs text-slate-400">Next.js 15, React 19, Tailwind CSS</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-center">
                  <Database className="w-8 h-8 text-violet-400 mx-auto mb-2" />
                  <h4 className="text-sm font-medium text-slate-200 mb-1">Backend</h4>
                  <p className="text-xs text-slate-400">Node.js, PostgreSQL, Prisma ORM</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-center">
                  <Cloud className="w-8 h-8 text-violet-400 mx-auto mb-2" />
                  <h4 className="text-sm font-medium text-slate-200 mb-1">AI/ML</h4>
                  <p className="text-xs text-slate-400">OpenAI API, LangChain</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card__header">
              <h3 className="card__title">System Components</h3>
            </div>
            <div className="card__content">
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <h4 className="text-sm font-medium text-violet-400 mb-2">Resume Parser</h4>
                  <p className="text-sm text-slate-400">
                    Extracts structured data from uploaded resumes using NLP techniques.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <h4 className="text-sm font-medium text-violet-400 mb-2">AI Content Generator</h4>
                  <p className="text-sm text-slate-400">
                    Generates tailored resume content based on job descriptions and user experience.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <h4 className="text-sm font-medium text-violet-400 mb-2">ATS Scorer</h4>
                  <p className="text-sm text-slate-400">
                    Analyzes resume compatibility with Applicant Tracking Systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Panel */}
        <aside className="workspace__secondary">
          <div className="side-panel">
            <div className="side-panel__section">
              <h4 className="side-panel__title">Current Step</h4>
              <p className="side-panel__text">
                Define your architecture before implementation. Good architecture scales with your product.
              </p>
            </div>

            <div className="side-panel__section">
              <h4 className="side-panel__title">Prompt</h4>
              <div className="prompt-box">
                Design a microservices architecture for the AI Resume Builder with clear service boundaries.
              </div>
            </div>

            <div className="side-panel__section">
              <h4 className="side-panel__title">Navigation</h4>
              <div className="flex gap-2">
                <Link href="/resume-builder/rb/02-market" className="btn btn--secondary btn--sm flex-1">
                  <ArrowLeft className="w-4 h-4" /> Back
                </Link>
                <Link href="/resume-builder/rb/04-hld" className="btn btn--primary btn--sm flex-1">
                  Next <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Proof Footer */}
      <footer className="proof-footer">
        <div className="proof-footer__content">
          <h3 className="proof-footer__title">Completion Checklist</h3>
          <div className="proof-checklist">
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Tech Stack Selected</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Architecture Diagram</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Infrastructure Plan</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
