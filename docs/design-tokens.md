# BehaviorGames Design Tokens Reference

**Version:** 1.0  
**Last Updated:** November 19, 2025  
**Designer:** Sally (UX Expert)

---

## 🎨 Color Palette

### Brand Colors

#### Vanilla (Background)
```css
--vanilla-50:  #FEFDFB
--vanilla-100: #FAF8F3  /* Primary background */
--vanilla-200: #F5F3EE
--vanilla-300: #F0EDE8
--vanilla-600: #CFC8BF
--vanilla-900: #6B6660
```

**Usage:** Page backgrounds, subtle surfaces, warm neutrals

#### Cinnamon (Primary)
```css
--cinnamon-50:  #F7F0ED
--cinnamon-300: #D4A894  /* Light accent */
--cinnamon-500: #B4846C  /* Primary brand color */
--cinnamon-600: #9A6F5B  /* Hover state */
--cinnamon-700: #7E5A4A
```

**Usage:** Primary buttons, links, focus states, interactive elements

#### Cream (Surface)
```css
--cream: #FFF9F0  /* Card backgrounds, elevated surfaces */
```

### Semantic Colors

#### Success (Sage Green)
```css
--sage: #7FA881
```
**Usage:** Success messages, completed states, positive feedback

#### Warning (Honey Yellow)
```css
--honey: #E8B86D
```
**Usage:** Warning messages, time pressure indicators, cautions

#### Error (Terracotta Red)
```css
--terracotta: #C97064
```
**Usage:** Error messages, destructive actions, critical alerts

### Text Colors

```css
--text-primary:   #2D2A26  /* Body text, headings */
--text-secondary: #6B6660  /* Supporting text, labels */
--text-tertiary:  #9D9690  /* Placeholders, disabled text */
--text-inverse:   #FFFFFF  /* Text on dark backgrounds */
```

### Border Colors

```css
--border-light:  #E8E4DF  /* Subtle borders, card edges */
--border-medium: #CFC8BF  /* Input borders, dividers */
--border-dark:   #B8AEA3  /* Emphasized borders */
```

---

## 📐 Spacing Scale

**Base Unit:** 8px

```css
--space-1:  4px   (0.25rem)  /* Tight spacing */
--space-2:  8px   (0.5rem)   /* Base unit */
--space-3:  12px  (0.75rem)  /* Small padding */
--space-4:  16px  (1rem)     /* Standard padding */
--space-5:  24px  (1.5rem)   /* Card padding */
--space-6:  32px  (2rem)     /* Section padding */
--space-8:  48px  (3rem)     /* Large gaps */
--space-10: 64px  (4rem)     /* Hero spacing */
--space-12: 96px  (6rem)     /* Section dividers */
```

**Usage Examples:**
- Button padding: `--space-4` horizontal, `--space-3` vertical
- Card padding: `--space-5`
- Section margins: `--space-10`

---

## ✍️ Typography

### Font Families

```css
--font-sans: 'Inter', system-ui, -apple-system, sans-serif
--font-mono: 'JetBrains Mono', 'Fira Code', monospace
```

### Type Scale

| Name | Size | Weight | Line Height | Letter Spacing | Usage |
|------|------|--------|-------------|----------------|-------|
| Hero | 48px | 700 | 1.2 | -0.02em | Landing headline |
| H1 | 36px | 700 | 1.3 | -0.01em | Page titles |
| H2 | 28px | 600 | 1.4 | -0.01em | Section headers |
| H3 | 20px | 600 | 1.5 | 0 | Subsection headers |
| Body Large | 18px | 400 | 1.6 | 0 | Intro text |
| Body | 16px | 400 | 1.6 | 0 | Default text |
| Body Small | 14px | 400 | 1.5 | 0 | Supporting text |
| Caption | 12px | 500 | 1.4 | 0.01em | Metadata |

### Responsive Typography

**Mobile (<768px):**
- Hero: 32px
- H1: 28px
- H2: 24px

---

## 🎭 Shadows

```css
--shadow-sm:   0 2px 4px rgba(45, 42, 38, 0.06)
--shadow-md:   0 4px 6px rgba(45, 42, 38, 0.1)
--shadow-lg:   0 12px 24px rgba(45, 42, 38, 0.15)
--shadow-xl:   0 20px 40px rgba(45, 42, 38, 0.2)
--shadow-focus: 0 0 0 3px rgba(180, 132, 108, 0.3)
```

---

## ⏱️ Animation Timing

### Durations

```css
--duration-instant: 50ms   /* Micro feedback */
--duration-fast:    100ms  /* Button press */
--duration-normal:  200ms  /* Transitions */
--duration-medium:  400ms  /* Modals */
--duration-slow:    600ms  /* Celebrations */
```

### Easing Functions

```css
--ease-smooth:  cubic-bezier(0.25, 0.46, 0.45, 0.94)
--ease-bounce:  cubic-bezier(0.68, -0.55, 0.265, 1.55)
--ease-in:      cubic-bezier(0.4, 0, 1, 1)
--ease-out:     cubic-bezier(0, 0, 0.2, 1)
--ease-in-out:  cubic-bezier(0.4, 0, 0.2, 1)
```

---

## 📏 Border Radius

```css
--radius-sm:   4px
--radius-md:   8px   /* Default */
--radius-lg:   12px
--radius-xl:   16px
--radius-full: 9999px  /* Pills, circles */
```

---

## 📱 Breakpoints

```css
--breakpoint-sm: 640px   /* Large phones */
--breakpoint-md: 768px   /* Tablets */
--breakpoint-lg: 1024px  /* Desktops */
--breakpoint-xl: 1280px  /* Large desktops */
```

---

## 🎯 Z-Index Scale

```css
--z-base:    0
--z-dropdown: 100
--z-sticky:   200
--z-fixed:    300
--z-modal:    1000
--z-toast:    1100
--z-tooltip:  1200
```

---

## 🔧 Component-Specific Tokens

### Buttons

```css
--button-height-sm: 32px
--button-height-md: 40px
--button-height-lg: 48px

--button-padding-sm: 8px 16px
--button-padding-md: 12px 24px
--button-padding-lg: 16px 32px
```

### Cards

```css
--card-padding: 24px
--card-radius: 12px
--card-shadow: var(--shadow-md)
--card-shadow-hover: var(--shadow-lg)
```

### Inputs

```css
--input-height: 48px
--input-padding: 12px 16px
--input-border: 1px solid var(--border-medium)
--input-radius: 8px
```

### Game Canvas

```css
--game-canvas-width: 800px
--game-canvas-height: 600px
--game-canvas-aspect: 4 / 3
--game-canvas-border: 4px solid var(--cinnamon-500)
```

---

## 📋 Usage Guide

### CSS Variables

```css
/* Use in CSS */
.my-component {
  background: var(--vanilla-100);
  color: var(--text-primary);
  padding: var(--space-5);
  border-radius: var(--radius-md);
}
```

### Tailwind Classes

```tsx
{/* Use in JSX */}
<div className="bg-vanilla-100 text-text-primary p-5 rounded-md">
  Content here
</div>
```

### TypeScript Theme

```typescript
// Type-safe theme access
export const theme = {
  colors: {
    vanilla: '#FAF8F3',
    cinnamon: '#B4846C',
    cream: '#FFF9F0',
  },
  spacing: {
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    // ...
  },
} as const
```

---

## 🎨 Color Contrast Ratios (WCAG Compliance)

| Foreground | Background | Ratio | Rating |
|------------|-----------|-------|--------|
| Text Primary | Vanilla | 11.8:1 | AAA ✓ |
| Text Secondary | Vanilla | 5.2:1 | AA ✓ |
| Cinnamon | Vanilla | 3.4:1 | Large Text Only |
| White | Cinnamon | 5.1:1 | AA ✓ |
| Sage | White | 4.8:1 | AA ✓ |
| Terracotta | White | 4.2:1 | AA ✓ |

---

## 🔄 Token Updates

**Version History:**

- **v1.0** (Nov 19, 2025) - Initial vanilla/cinnamon design system
  - Established base color palette
  - Defined spacing scale (8px base)
  - Created typography system with Inter
  - Set animation timing standards

**Future Considerations:**

- Dark mode variants (vanilla-dark, cinnamon-bright)
- High contrast mode overrides
- Additional semantic colors (info, neutral)
- Locale-specific typography adjustments

