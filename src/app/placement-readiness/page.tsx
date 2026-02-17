"use client";

import Link from "next/link";
import { 
  GraduationCap, 
  ArrowLeft, 
  BookOpen, 
  Code2, 
  Brain,
  MessageSquare,
  LineChart,
  Users
} from "lucide-react";

const features = [
  { id: "aptitude", title: "Aptitude Tests", icon: Brain, description: "Quantitative, logical, and verbal reasoning" },
  { id: "coding", title: "Coding Practice", icon: Code2, description: "DSA problems and coding challenges" },
  { id: "technical", title: "Technical MCQs", icon: BookOpen, description: "Core CS subjects and technologies" },
  { id: "communication", title: "Communication", icon: MessageSquare, description: "Written and verbal skills" },
  { id: "mock-interviews", title: "Mock Interviews", icon: Users, description: "Practice with AI or peers" },
  { id: "progress", title: "Progress Tracking", icon: LineChart, description: "Analytics and improvement insights" },
];

export default function PlacementReadinessPage() {
  return (
    <div className="theme-dark app-container">
      {/* Header */}
      <header className="top-bar">
        <div className="top-bar__left">
          <Link href="/" className="top-bar__logo">KN</Link>
          <span className="top-bar__project-name">Placement Readiness</span>
        </div>
        <div className="top-bar__center">
          <span className="top-bar__progress">Preparation Platform</span>
        </div>
        <div className="top-bar__right">
          <span className="status-badge status-badge--in-progress">
            <span className="status-badge__dot"></span>
            <span className="status-badge__text">Active</span>
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-12">
          {/* Hero */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-medium mb-6">
              <GraduationCap className="w-4 h-4" />
              Placement Ready
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Placement Readiness Platform
            </h1>
            <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
              Comprehensive preparation tools for technical interviews, assessments, and campus placements
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className="project-card group cursor-pointer"
                >
                  <div className="project-card__icon bg-gradient-to-br from-emerald-500 to-teal-500 text-white">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="project-card__title group-hover:text-emerald-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="project-card__description">{feature.description}</p>
                  <button className="btn btn--primary btn--sm mt-4 w-full">
                    Start Practice
                  </button>
                </div>
              );
            })}
          </div>

          {/* Stats Section */}
          <div className="card mb-12">
            <div className="card__header">
              <h3 className="card__title">Your Progress</h3>
            </div>
            <div className="card__content">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-3xl font-bold text-emerald-400 mb-1">0</div>
                  <div className="text-sm text-slate-400">Tests Taken</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-3xl font-bold text-emerald-400 mb-1">0</div>
                  <div className="text-sm text-slate-400">Problems Solved</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-3xl font-bold text-emerald-400 mb-1">0%</div>
                  <div className="text-sm text-slate-400">Average Score</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-3xl font-bold text-emerald-400 mb-1">0h</div>
                  <div className="text-sm text-slate-400">Study Time</div>
                </div>
              </div>
            </div>
          </div>

          {/* Back Link */}
          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="proof-footer">
        <div className="proof-footer__content">
          <h3 className="proof-footer__title">Preparation Checklist</h3>
          <div className="proof-checklist">
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Aptitude Tests</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Coding Practice</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Technical MCQs</span>
            </div>
            <div className="proof-item">
              <div className="proof-item__checkbox" role="checkbox" aria-checked="false"></div>
              <span className="proof-item__label">Mock Interviews</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
