/**
 * Design System Showcase
 * 
 * This component demonstrates all the vanilla/cinnamon design system components.
 * Use this as a reference when building new features.
 * 
 * To view: Import this component in a page and render it.
 */

import { Play, Award, Clock, TrendingUp, Check, X, AlertCircle } from 'lucide-react';

export const DesignSystemShowcase = () => {
  return (
    <div className="container-page bg-vanilla-100 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="heading-hero text-gradient mb-4">
            Vanilla & Cinnamon Design System
          </h1>
          <p className="text-body-lg text-text-secondary">
            Your beautiful, warm design system is ready to use
          </p>
        </div>

        {/* Colors */}
        <section>
          <h2 className="heading-2 mb-6">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card card-padding text-center">
              <div className="w-full h-20 bg-vanilla-100 rounded mb-2 border-2 border-border-light" />
              <p className="text-sm font-medium">Vanilla</p>
              <p className="text-caption text-text-tertiary">#FAF8F3</p>
            </div>
            <div className="card card-padding text-center">
              <div className="w-full h-20 bg-cream rounded mb-2 border-2 border-border-light" />
              <p className="text-sm font-medium">Cream</p>
              <p className="text-caption text-text-tertiary">#FFF9F0</p>
            </div>
            <div className="card card-padding text-center">
              <div className="w-full h-20 bg-cinnamon-500 rounded mb-2" />
              <p className="text-sm font-medium">Cinnamon</p>
              <p className="text-caption text-text-tertiary">#B4846C</p>
            </div>
            <div className="card card-padding text-center">
              <div className="w-full h-20 bg-sage rounded mb-2" />
              <p className="text-sm font-medium">Sage</p>
              <p className="text-caption text-text-tertiary">#7FA881</p>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="heading-2 mb-6">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary btn-lg">
              <Play size={20} />
              Primary Large
            </button>
            <button className="btn-primary btn-md">
              Primary Medium
            </button>
            <button className="btn-primary btn-sm">
              Primary Small
            </button>
            <button className="btn-secondary btn-md">
              Secondary
            </button>
            <button className="btn-tertiary btn-md">
              Tertiary
            </button>
            <button className="btn-destructive btn-md">
              <X size={20} />
              Destructive
            </button>
            <button className="btn-primary btn-md" disabled>
              Disabled
            </button>
          </div>
        </section>

        {/* Game Cards */}
        <section>
          <h2 className="heading-2 mb-6">Game Cards</h2>
          <div className="grid-game-cards">
            {/* Available Game */}
            <div className="game-card">
              <div className="w-16 h-16 rounded-full bg-cinnamon-100 flex items-center justify-center">
                <Award size={32} className="text-cinnamon-600" />
              </div>
              <h3 className="heading-3">Pattern Master</h3>
              <p className="text-text-secondary text-sm">
                Tests your competence through pattern recognition
              </p>
              <div className="flex items-center gap-2 text-text-tertiary text-caption">
                <Clock size={16} />
                <span>5 minutes</span>
              </div>
              <button className="btn-primary btn-md w-full mt-auto">
                <Play size={20} />
                Start Game
              </button>
            </div>

            {/* Completed Game */}
            <div className="game-card game-card-completed">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-cinnamon-100 flex items-center justify-center">
                  <TrendingUp size={32} className="text-cinnamon-600" />
                </div>
                <span className="absolute -top-2 -right-2 bg-sage text-white rounded-full w-8 h-8 flex items-center justify-center">
                  <Check size={16} />
                </span>
              </div>
              <h3 className="heading-3">Patience Tower Defense</h3>
              <p className="text-text-secondary text-sm">
                Tests impulse control and delayed gratification
              </p>
              <span className="badge-success">Completed</span>
              <button className="btn-secondary btn-md w-full mt-auto">
                Play Again
              </button>
            </div>

            {/* Locked Game (Future) */}
            <div className="game-card opacity-50 cursor-not-allowed">
              <div className="w-16 h-16 rounded-full bg-vanilla-300 flex items-center justify-center">
                <AlertCircle size={32} className="text-vanilla-600" />
              </div>
              <h3 className="heading-3 text-text-tertiary">Emotional Explorer</h3>
              <p className="text-text-tertiary text-sm">
                Coming soon...
              </p>
              <span className="badge-neutral">Locked</span>
              <button className="btn-primary btn-md w-full mt-auto" disabled>
                Coming Soon
              </button>
            </div>
          </div>
        </section>

        {/* Score Displays */}
        <section>
          <h2 className="heading-2 mb-6">Score Displays</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Score Bar 1 */}
            <div className="card card-padding">
              <div className="score-bar">
                <div className="score-bar-container">
                  <span className="font-medium">Competence</span>
                  <span className="text-2xl font-bold text-cinnamon-600">87</span>
                </div>
                <div className="score-bar-bg">
                  <div className="score-bar-fill" style={{ width: '87%' }} />
                </div>
                <p className="text-text-secondary text-sm mt-3">
                  You show strong ability to learn and adapt
                </p>
              </div>
            </div>

            {/* Score Bar 2 */}
            <div className="card card-padding">
              <div className="score-bar">
                <div className="score-bar-container">
                  <span className="font-medium">Low Impulsivity</span>
                  <span className="text-2xl font-bold text-cinnamon-600">92</span>
                </div>
                <div className="score-bar-bg">
                  <div className="score-bar-fill" style={{ width: '92%' }} />
                </div>
                <p className="text-text-secondary text-sm mt-3">
                  Excellent self-control and patience
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Badges */}
        <section>
          <h2 className="heading-2 mb-6">Badges</h2>
          <div className="flex flex-wrap gap-3">
            <span className="badge-success">
              <Check size={14} />
              Completed
            </span>
            <span className="badge-warning">
              <Clock size={14} />
              2 min left
            </span>
            <span className="badge-error">
              <X size={14} />
              Failed
            </span>
            <span className="badge-neutral">5 min</span>
            <span className="badge-neutral">Pattern Game</span>
          </div>
        </section>

        {/* Progress Bars */}
        <section>
          <h2 className="heading-2 mb-6">Progress Bars</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Game Progress</span>
                <span>60%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: '60%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Loading Assets</span>
                <span>80%</span>
              </div>
              <div className="progress-bar progress-bar-chunky">
                <div className="progress-bar-fill bg-honey" style={{ width: '80%' }} />
              </div>
            </div>
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="heading-2 mb-6">Typography</h2>
          <div className="card card-padding space-y-4">
            <h1 className="heading-hero">Hero Heading</h1>
            <h1 className="heading-1">Heading 1</h1>
            <h2 className="heading-2">Heading 2</h2>
            <h3 className="heading-3">Heading 3</h3>
            <p className="text-body-lg">
              Large body text for introductions and important content.
            </p>
            <p className="text-body">
              Regular body text for main content. This is the default size for paragraphs.
            </p>
            <p className="text-body-sm">
              Small body text for supporting information and less important details.
            </p>
            <p className="text-caption text-text-tertiary">
              Caption text for metadata, timestamps, and fine print
            </p>
          </div>
        </section>

        {/* Forms */}
        <section>
          <h2 className="heading-2 mb-6">Form Elements</h2>
          <div className="card card-padding max-w-md">
            <form className="space-y-4">
              <div>
                <label className="label label-required">
                  Email Address
                </label>
                <input 
                  type="email" 
                  className="input" 
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="label">
                  Password
                </label>
                <input 
                  type="password" 
                  className="input" 
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="label">
                  Email (with error)
                </label>
                <input 
                  type="email" 
                  className="input input-error" 
                  value="invalid-email"
                  aria-invalid="true"
                />
                <p className="text-sm text-terracotta mt-1">
                  Please enter a valid email address
                </p>
              </div>

              <button type="submit" className="btn-primary btn-md w-full">
                Create Account
              </button>
            </form>
          </div>
        </section>

        {/* Loading States */}
        <section>
          <h2 className="heading-2 mb-6">Loading States</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card card-padding">
              <div className="skeleton h-6 w-32 mb-4" />
              <div className="skeleton h-20 w-full mb-3" />
              <div className="skeleton h-4 w-full mb-2" />
              <div className="skeleton h-4 w-3/4" />
            </div>

            <div className="card card-padding text-center">
              <div className="spinner mx-auto mb-4" style={{ width: '48px', height: '48px' }} />
              <p className="text-text-secondary">Loading game...</p>
            </div>
          </div>
        </section>

        {/* Links */}
        <section>
          <h2 className="heading-2 mb-6">Links</h2>
          <div className="card card-padding space-y-3">
            <p>
              This is a paragraph with a <a href="#" className="link">primary link</a> in the middle.
            </p>
            <p>
              This paragraph has a <a href="#" className="link-subtle">subtle link</a> that's less emphasized.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default DesignSystemShowcase;

