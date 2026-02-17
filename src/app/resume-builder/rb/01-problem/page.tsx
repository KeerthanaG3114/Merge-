"use client";

import Link from "next/link";
import { FileText, ArrowLeft, ArrowRight } from "lucide-react";

export default function ProblemPage() {
  return (
    <div className="theme-dark app-container">
      {/* Header */}
      <header className="top-bar">
        <div className="top-bar__left">
          <Link href="/resume-builder" className="top-bar__logo">KN</Link>
          <span className="top-bar__project-name">AI Resume Builder</span>
        </div>
        <div className="top-bar__center">
          <span className="top-bar__progress">Step 1 / 8</span>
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
              <FileText className="w-5 h-5 text-violet-400" />
            </div>
            <span className="text-sm text-slate-400">Step 1</span>
          </div>
          <h1 className="context-header__title">Problem Definition</h1>
          <p className="context-header__subtitle">
            Define the core problem that the AI Resume Builder will solve. This step establishes
            the foundation for the entire project.
          </p>
        </div>
      </section>

      {/* Main Workspace */}
      <main className="workspace">
        {/* Primary Workspace */}
        <div className="workspace__primary">
          <div className="card">
            <div className="card__header">
              <h3 className="card__title">Key Questions to Answer</h3>
              <p className="card__description">Understanding the problem space is crucial before building.</p>
            </div>
            <div className="card__content space-y-4">
              <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="text-violet-400 font-medium">1.</span>
                    What pain point does this solve for job seekers?
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-violet-400 font-medium">2.</span>
                    Who is the primary target user persona?
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-violet-400 font-medium">3.</span>
                    What are the key user stories and use cases?
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-violet-400 font-medium">4.</span>
                    What makes this different from existing resume builders?
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
                <h4 className="text-sm font-medium text-slate-200 mb-2">Expected Output:</h4>
                <p className="text-sm text-slate-400">
                  A comprehensive problem statement document including user personas,
                  pain points analysis, and unique value proposition.
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card__header">
              <h3 className="card__title">Problem Statement Template</h3>
            </div>
            <div className="card__content">
              <div className="prompt-box bg-slate-950">
{`[User Type] needs a way to [User Need] because [Insight]. 

Current solutions fail because [Gap in Market]. 

Our solution will [Unique Value Proposition].`}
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
                Define the problem clearly before moving to market research. 
                A well-defined problem statement guides all subsequent decisions.
              </p>
            </div>

            <div className="side-panel__section">
              <h4 className="side-panel__title">Prompt</h4>
              <div className="prompt-box">
                Create a problem statement for an AI-powered resume builder that helps fresh graduates stand out in competitive job markets.
              </div>
            </div>

            <div className="side-panel__section">
              <h4 className="side-panel__title">Actions</h4>
              <div className="action-group">
                <button className="btn btn--primary btn--sm">Build in Lovable</button>
                <button className="btn btn--success btn--sm">It Worked</button>
                <button className="btn btn--secondary btn--sm">Add Screenshot</button>
              </div>
            </div>

            <div className="side-panel__section">
              <h4 className="side-panel__title">Navigation</h4>
              <div className="flex gap-2">
                <Link href="/resume-builder" className="btn btn--secondary btn--sm flex-1">
                  <ArrowLeft className="w-4 h-4" /> Back
                </Link>
                <Link href="/resume-builder/rb/02-market" className="btn btn--primary btn--sm flex-1">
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
              <span className="proof-item__label">Problem Statement Written</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">User Personas Defined</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Pain Points Documented</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
