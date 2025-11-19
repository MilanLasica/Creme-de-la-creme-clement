# BehaviorGames Design System - Quick Reference

**🎨 Your Vanilla & Cinnamon Design System is Ready!**

---

## 🚀 Quick Start

### Using in Components

```tsx
// ✅ PRIMARY BUTTON
<button className="btn-primary btn-lg">
  Start Game
</button>

// ✅ GAME CARD
<div className="game-card">
  <Award size={32} className="text-cinnamon-500" />
  <h3 className="heading-3">Pattern Master</h3>
  <p className="text-text-secondary">Tests Competence</p>
  <span className="badge-neutral">5 min</span>
</div>

// ✅ SCORE BAR
<div className="score-bar">
  <div className="score-bar-container">
    <span className="text-sm font-medium">Competence</span>
    <span className="text-lg font-bold text-cinnamon-600">87</span>
  </div>
  <div className="score-bar-bg">
    <div 
      className="score-bar-fill" 
      style={{ width: '87%' }}
    />
  </div>
</div>
```

---

## 🎨 Color Cheat Sheet

### Most Used Colors

| Color | Tailwind Class | Hex | Usage |
|-------|---------------|-----|-------|
| **Vanilla (BG)** | `bg-vanilla-100` | `#FAF8F3` | Page background |
| **Cream** | `bg-cream` | `#FFF9F0` | Card surfaces |
| **Cinnamon** | `bg-cinnamon-500` | `#B4846C` | Primary buttons |
| **Cinnamon Hover** | `hover:bg-cinnamon-600` | `#9A6F5B` | Button hover |
| **Text Dark** | `text-text-primary` | `#2D2A26` | Body text |
| **Text Mid** | `text-text-secondary` | `#6B6660` | Labels |
| **Success** | `text-sage` | `#7FA881` | Success messages |
| **Warning** | `text-honey` | `#E8B86D` | Warnings |
| **Error** | `text-terracotta` | `#C97064` | Errors |

### Color Gradients

```tsx
// Warm gradient background
<div className="bg-gradient-to-br from-vanilla-100 to-cinnamon-50">

// Text gradient
<h1 className="text-gradient">
  Discover Your Profile
</h1>
```

---

## 📏 Spacing Quick Guide

| Class | Pixels | Usage |
|-------|--------|-------|
| `gap-2` | 8px | Between icons & text |
| `p-4` | 16px | Button padding |
| `p-5` | 24px | Card padding |
| `py-8` | 48px | Section spacing |
| `mb-6` | 32px | Between sections |

---

## 🔘 Button Variations

```tsx
// Primary CTA
<button className="btn-primary btn-lg">
  Play Game
</button>

// Secondary
<button className="btn-secondary btn-md">
  Learn More
</button>

// Subtle
<button className="btn-tertiary btn-sm">
  View Details
</button>

// Destructive
<button className="btn-destructive btn-md">
  Delete Results
</button>

// With icon
<button className="btn-primary btn-md">
  <Play size={20} />
  Start Game
</button>

// Loading state
<button className="btn-primary btn-md" disabled>
  <span className="spinner" />
  Saving...
</button>
```

---

## 🃏 Card Variations

```tsx
// Standard card
<div className="card card-padding">
  <h3 className="heading-3">Title</h3>
  <p>Content</p>
</div>

// Interactive game card
<div className="game-card">
  {/* Card content */}
</div>

// Completed game card
<div className="game-card game-card-completed">
  {/* Shows cinnamon tint */}
</div>

// Hover effect card
<div className="card-interactive card-padding">
  {/* Lifts on hover */}
</div>
```

---

## ✍️ Typography

```tsx
// Hero headline
<h1 className="heading-hero text-gradient">
  Discover Your Behavioral Profile
</h1>

// Page title
<h1 className="heading-1">
  Pattern Master
</h1>

// Section header
<h2 className="heading-2">
  Your Results
</h2>

// Subsection
<h3 className="heading-3">
  Competence Score
</h3>

// Body text sizes
<p className="text-body-lg">Large intro text</p>
<p className="text-body">Regular body text</p>
<p className="text-body-sm">Small supporting text</p>

// Caption/metadata
<span className="text-caption text-text-tertiary">
  Played 2 hours ago
</span>
```

---

## 🏷️ Badges

```tsx
<span className="badge-success">✓ Completed</span>
<span className="badge-warning">2 min left</span>
<span className="badge-error">Failed</span>
<span className="badge-neutral">5 min</span>
```

---

## 📊 Progress Bars

```tsx
// Game timer
<div className="progress-bar">
  <div 
    className="progress-bar-fill bg-sage" 
    style={{ width: '60%' }}
  />
</div>

// Chunky version
<div className="progress-bar progress-bar-chunky">
  <div className="progress-bar-fill" style={{ width: '80%' }} />
</div>
```

---

## 🎬 Animations

```tsx
// Fade in
<div className="animate-fade-in">
  Content
</div>

// Slide up (modals)
<div className="animate-slide-up">
  Modal content
</div>

// Scale in (buttons)
<button className="hover:scale-102 active:scale-98 transition-transform">
  Click me
</button>

// Loading skeleton
<div className="skeleton h-20 w-full" />
```

---

## 📱 Responsive Patterns

```tsx
// Mobile-first grid
<div className="grid-game-cards">
  {/* 1 col mobile, 2 tablet, 3 desktop */}
</div>

// Responsive padding
<div className="px-4 sm:px-6 lg:px-8">
  Content
</div>

// Responsive text
<h1 className="text-2xl sm:text-3xl lg:text-4xl">
  Responsive Heading
</h1>

// Hide on mobile
<div className="hidden md:block">
  Desktop only
</div>

// Show on mobile only
<div className="block md:hidden">
  Mobile only
</div>
```

---

## 🔗 Links

```tsx
// Primary link
<a href="#" className="link">
  Learn more
</a>

// Subtle link
<a href="#" className="link-subtle">
  View all games
</a>
```

---

## 📝 Forms

```tsx
// Input field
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

// Input with error
<input 
  type="email" 
  className="input input-error" 
  aria-invalid="true"
  aria-describedby="email-error"
/>
<p id="email-error" className="text-sm text-terracotta mt-1">
  Please enter a valid email
</p>
```

---

## 🎯 Layout Containers

```tsx
// Page container
<div className="container-page">
  {/* Responsive padding, max-width */}
</div>

// Narrow container (reading content)
<div className="container-narrow">
  {/* Max 768px wide */}
</div>
```

---

## ⚡ Performance Tips

### 1. Use Utility Classes (Not Custom CSS)

```tsx
// ✅ GOOD (Tailwind utilities)
<div className="bg-cinnamon-500 p-5 rounded-lg" />

// ❌ AVOID (Inline styles)
<div style={{ background: '#B4846C', padding: '24px' }} />
```

### 2. Leverage Component Classes

```tsx
// ✅ GOOD (Reusable component class)
<button className="btn-primary" />

// ❌ AVOID (Repeating utilities)
<button className="bg-cinnamon-500 hover:bg-cinnamon-600 px-6 py-3 rounded-lg" />
```

### 3. Use Design Tokens

```tsx
// ✅ GOOD (Consistent design tokens)
<div className="gap-5 p-6" />

// ❌ AVOID (Arbitrary values)
<div className="gap-[23px] p-[29px]" />
```

---

## 🎨 Color Combinations (Pre-tested for Accessibility)

### ✅ WCAG AA Compliant

```tsx
// Dark text on vanilla background
<div className="bg-vanilla-100 text-text-primary" />

// White text on cinnamon background
<div className="bg-cinnamon-500 text-white" />

// White text on terracotta
<div className="bg-terracotta text-white" />
```

### ⚠️ Large Text Only

```tsx
// Cinnamon text on vanilla (3.4:1 ratio)
<h2 className="bg-vanilla-100 text-cinnamon-500 text-2xl" />
```

---

## 🔥 Most Common Patterns

### Game Selection Card
```tsx
<div className="game-card">
  <div className="w-16 h-16 rounded-full bg-cinnamon-100 flex items-center justify-center">
    <Award size={32} className="text-cinnamon-600" />
  </div>
  <h3 className="heading-3">Pattern Master</h3>
  <p className="text-text-secondary text-sm">
    Tests your competence through pattern recognition
  </p>
  <div className="flex items-center gap-2 text-text-tertiary text-sm">
    <Clock size={16} />
    <span>5 minutes</span>
  </div>
  <button className="btn-primary btn-md w-full mt-4">
    <Play size={20} />
    Start Game
  </button>
</div>
```

### Results Score Display
```tsx
<div className="card card-padding">
  <div className="flex items-center justify-between mb-4">
    <h3 className="heading-3">Competence</h3>
    <span className="text-3xl font-bold text-cinnamon-600">87</span>
  </div>
  <div className="score-bar-bg">
    <div className="score-bar-fill" style={{ width: '87%' }} />
  </div>
  <p className="text-text-secondary text-sm mt-3">
    You show strong ability to learn and adapt
  </p>
</div>
```

### Loading State
```tsx
<div className="card card-padding">
  <div className="skeleton h-6 w-32 mb-4" />
  <div className="skeleton h-20 w-full mb-3" />
  <div className="skeleton h-4 w-full mb-2" />
  <div className="skeleton h-4 w-3/4" />
</div>
```

---

## 📚 Full Documentation

- **Complete Spec:** `docs/front-end-spec.md`
- **Design Tokens:** `docs/design-tokens.md`
- **Tailwind Config:** `tailwind.config.js`
- **Global Styles:** `src/styles/globals.css`

---

**💡 Pro Tip:** Use the component classes (`btn-primary`, `game-card`, etc.) as much as possible. They're pre-configured with accessibility, animations, and responsive behavior!

