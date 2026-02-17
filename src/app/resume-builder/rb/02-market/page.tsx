"use client";

import Link from "next/link";
import { Layers, ArrowLeft, ArrowRight } from "lucide-react";

export default function MarketPage() {
  return (
    <div className="theme-dark app-container">
      {/* Header */}
      <header className="top-bar">
        <div className="top-bar__left">
          <Link href="/resume-builder" className="top-bar__logo">KN</Link>
          <span className="top-bar__project-name">AI Resume Builder</span>
        </div>
        <div className="top-bar__center">
          <span className="top-bar__progress">Step 2 / 8</span>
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
              <Layers className="w-5 h-5 text-violet-400" />
            </div>
            <span className="text-sm text-slate-400">Step 2</span>
          </div>
          <h1 className="context-header__title">Market Research</h1>
          <p className="context-header__subtitle">
            Analyze competitors, identify market gaps, and validate your solution approach.
          </p>
        </div>
      </section>

      {/* Main Workspace */}
      <main className="workspace">
        {/* Primary Workspace */}
        <div className="workspace__primary">
          <div className="card">
            <div className="card__header">
              <h3 className="card__title">Competitor Analysis</h3>
              <p className="card__description">Research existing solutions in the resume builder space.</p>
            </div>
            <div className="card__content space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <h4 className="text-sm font-medium text-slate-200 mb-2">Direct Competitors</h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li>• Resume.io</li>
                    <li>• Zety</li>
                    <li>• Canva Resume Builder</li>
                    <li>• Novoresume</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <h4 className="text-sm font-medium text-slate-200 mb-2">Indirect Competitors</h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li>• LinkedIn</li>
                    <li>• Google Docs Templates</li>
                    <li>• Microsoft Word</li>
                    <li>• Professional Resume Writers</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card__header">
              <h3 className="card__title">Market Gap Analysis</h3>
            </div>
            <div className="card__content">
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <h4 className="text-sm font-medium text-violet-400 mb-2">Gap 1: AI Personalization</h4>
                  <p className="text-sm text-slate-400">
                    Most builders offer templates but lack true AI-powered content optimization 
                    based on job descriptions and industry trends.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <h4 className="text-sm font-medium text-violet-400 mb-2">Gap 2: ATS Optimization</h4>
                  <p className="text-sm text-slate-400">
                    Limited real-time ATS scoring and suggestions for better keyword matching.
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
                Research competitors thoroughly to identify opportunities for differentiation.
              </p>
            </div>

            <div className="side-panel__section">
              <h4 className="side-panel__title">Prompt</h4>
              <div className="prompt-box">
                Analyze 3 top resume builders and identify 2 key features they're missing that AI could solve.
              </div>
            </div>

            <div className="side-panel__section">
              <h4 className="side-panel__title">Navigation</h4>
              <div className="flex gap-2">
                <Link href="/resume-builder/rb/01-problem" className="btn btn--secondary btn--sm flex-1">
                  <ArrowLeft className="w-4 h-4" /> Back
                </Link>
                <Link href="/resume-builder/rb/03-architecture" className="btn btn--primary btn--sm flex-1">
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
              <span className="proof-item__label">Competitors Analyzed</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Market Gaps Identified</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Differentiation Strategy</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
