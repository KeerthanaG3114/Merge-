"use client";

import Link from "next/link";
import { Palette, ArrowLeft, Type, Layout, Box, MousePointer } from "lucide-react";

export default function DesignSystemPage() {
  return (
    <div className="theme-light app-container">
      {/* Header */}
      <header className="top-bar">
        <div className="top-bar__left">
          <Link href="/" className="top-bar__logo">KN</Link>
          <span className="top-bar__project-name">Design System Foundation</span>
        </div>
        <div className="top-bar__center">
          <span className="top-bar__progress">Component Library</span>
        </div>
        <div className="top-bar__right">
          <span className="status-badge status-badge--shipped">
            <span className="status-badge__dot"></span>
            <span className="status-badge__text">Ready</span>
          </span>
        </div>
      </header>

      {/* Context Header */}
      <section className="context-header">
        <div className="context-header__content">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <Palette className="w-5 h-5 text-amber-600" />
            </div>
            <span className="text-sm text-gray-500">Design System</span>
          </div>
          <h1 className="context-header__title">Design System Foundation</h1>
          <p className="context-header__subtitle">
            A calm, intentional interface system for building premium SaaS products with confidence and coherence.
          </p>
        </div>
      </section>

      {/* Main Workspace */}
      <main className="workspace">
        {/* Primary Workspace */}
        <div className="workspace__primary">
          {/* Buttons Demo */}
          <div className="card">
            <div className="card__header">
              <h3 className="card__title">Buttons</h3>
              <p className="card__description">All button variants with consistent styling.</p>
            </div>
            <div className="card__content">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="demo-item__label text-xs text-gray-500 uppercase tracking-wide mb-2">Primary</div>
                  <button className="btn btn--primary">Primary Action</button>
                </div>
                <div className="text-center">
                  <div className="demo-item__label text-xs text-gray-500 uppercase tracking-wide mb-2">Secondary</div>
                  <button className="btn btn--secondary">Secondary</button>
                </div>
                <div className="text-center">
                  <div className="demo-item__label text-xs text-gray-500 uppercase tracking-wide mb-2">Success</div>
                  <button className="btn btn--success">Success</button>
                </div>
                <div className="text-center">
                  <div className="demo-item__label text-xs text-gray-500 uppercase tracking-wide mb-2">Disabled</div>
                  <button className="btn btn--primary" disabled>Disabled</button>
                </div>
              </div>
            </div>
          </div>

          {/* Form Inputs Demo */}
          <div className="card">
            <div className="card__header">
              <h3 className="card__title">Form Inputs</h3>
              <p className="card__description">Text inputs, textareas, and form groups.</p>
            </div>
            <div className="card__content space-y-4">
              <div className="form-group">
                <label className="form-group__label" htmlFor="demo-input">Text Input</label>
                <input type="text" className="input" id="demo-input" placeholder="Enter your text here" />
                <span className="form-group__hint">This is a hint text to guide the user.</span>
              </div>
              <div className="form-group">
                <label className="form-group__label" htmlFor="demo-textarea">Textarea</label>
                <textarea className="input textarea" id="demo-textarea" rows={3} placeholder="Enter longer text here..."></textarea>
              </div>
            </div>
          </div>

          {/* Error State Demo */}
          <div className="card">
            <div className="card__header">
              <h3 className="card__title">Error States</h3>
              <p className="card__description">Errors explain what went wrong and how to fix it.</p>
            </div>
            <div className="card__content">
              <div className="error-state">
                <h4 className="error-state__title">Unable to Save Changes</h4>
                <p className="error-state__message">The connection to the server was interrupted. Your changes have not been lost.</p>
                <div className="error-state__action">
                  <button className="btn btn--secondary btn--sm">Try Again</button>
                </div>
              </div>
            </div>
          </div>

          {/* Empty State Demo */}
          <div className="card">
            <div className="card__header">
              <h3 className="card__title">Empty States</h3>
              <p className="card__description">Empty states provide next actions. They never feel dead.</p>
            </div>
            <div className="card__content">
              <div className="empty-state">
                <h4 className="empty-state__title">No Projects Yet</h4>
                <p className="empty-state__message">Create your first project to start building with the KodNest system.</p>
                <button className="btn btn--primary">Create Project</button>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Panel */}
        <aside className="workspace__secondary">
          <div className="side-panel">
            <div className="side-panel__section">
              <h4 className="side-panel__title">Design Tokens</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Type className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">Typography</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layout className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">Spacing</span>
                </div>
                <div className="flex items-center gap-2">
                  <Box className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">Colors</span>
                </div>
                <div className="flex items-center gap-2">
                  <MousePointer className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">Interactions</span>
                </div>
              </div>
            </div>

            <div className="side-panel__section">
              <h4 className="side-panel__title">Color Palette</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-[#F7F6F3] border"></div>
                  <span className="text-sm text-gray-600">Background</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-white border"></div>
                  <span className="text-sm text-gray-600">Surface</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-[#111111]"></div>
                  <span className="text-sm text-gray-600">Text Primary</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-[#8B0000]"></div>
                  <span className="text-sm text-gray-600">Accent</span>
                </div>
              </div>
            </div>

            <div className="side-panel__section">
              <h4 className="side-panel__title">Navigation</h4>
              <Link href="/" className="btn btn--secondary btn--sm w-full">
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Link>
            </div>
          </div>
        </aside>
      </main>

      {/* Proof Footer */}
      <footer className="proof-footer">
        <div className="proof-footer__content">
          <h3 className="proof-footer__title">Design System Checklist</h3>
          <div className="proof-checklist">
            <div className="proof-item">
              <div className="proof-item__checkbox proof-item__checkbox--checked" role="checkbox" aria-checked="true"></div>
              <span className="proof-item__label">Colors Defined</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox proof-item__checkbox--checked" role="checkbox" aria-checked="true"></div>
              <span className="proof-item__label">Typography Set</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox proof-item__checkbox--checked" role="checkbox" aria-checked="true"></div>
              <span className="proof-item__label">Components Built</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox proof-item__checkbox--checked" role="checkbox" aria-checked="true"></div>
              <span className="proof-item__label">Documentation</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
