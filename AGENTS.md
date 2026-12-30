
# AGENTS.md

## 1. Project Overview

This repository is a reusable website template designed for building landing pages and institutional websites.

The primary goals are:

- High visual quality and design fidelity.
- Responsive and accessible interfaces.
- Clean, maintainable and reusable code.
- Good performance and SEO.
- Efficient implementation without unnecessary complexity.

Each website must be adapted to the client's visual identity, business requirements and approved project specification.

## 2. Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS v4
- Tailwind Variants
- Phosphor Icons
- Vite Plugin SVGR
- Motion for React
- pnpm

The project uses the React Compiler.

Use the existing technology stack and configuration.

Use the `motion` package and import animation utilities from `motion/react`.

Do not introduce additional frameworks, libraries or dependencies unless they are necessary and explicitly approved.


## 3. Project Structure

```text
docs/
├── design/
└── project-spec.md

public/

src/
├── assets/
│   ├── icons/
│   └── images/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── animations/
│   └── sections/
├── config/
│   └── animations.ts
├── lib/
├── pages/
│   └── UIShowcase.tsx
├── App.tsx
├── index.css
├── main.tsx
└── vite-env.d.ts
```

The project specification and design references may not exist in the original template. They will be provided for each client project.

### Directory Responsibilities

- `docs/`: Project specifications and implementation references.
- `docs/design/`: Approved visual references.
- `public/`: Static assets served directly by the application.
- `src/assets/icons/`: Custom SVG icons.
- `src/assets/images/`: Project-specific images.
- `src/components/ui/`: Generic and reusable UI components.
- `src/components/layout/`: Reusable structural components.
- `src/components/animations/`: Reusable animation components built with Motion.
- `src/components/sections/`: Client-specific website sections.
- `src/config/`: Project configuration and centralized business information when useful.
- `src/config/animations.ts`: Shared animation defaults, animation types and variant definitions.
- `src/lib/`: Shared utilities and helper functions.
- `src/pages/`: Page-level components.
- `src/App.tsx`: Main application composition.
- `src/index.css`: Global styles and design tokens.

Keep the architecture simple and consistent.

Create additional directories only when justified by the project requirements.

## 4. Project Specification and Design References

Before implementing a client project:

1. Read this file.
2. Read `docs/project-spec.md`.
3. Inspect all available references in `docs/design/`.
4. Review the existing components and design tokens.
5. Identify missing information, conflicting requirements and technical limitations.
6. Present a concise implementation plan before making substantial changes.

The project specification defines the content, scope, functionality and acceptance criteria.

The approved visual references are the primary source for visual direction and layout fidelity.

When requirements conflict, do not silently make significant design or business decisions. Identify the conflict and request clarification when necessary.

Do not invent client information, testimonials, certifications, statistics, contact details or business claims.

Do not expand the project scope without approval.

## 5. Design System

The existing design system must be the starting point for every project.

Design tokens are defined in `src/index.css` using Tailwind CSS v4.

### Design Tokens

The template includes:

- Brand colors.
- Neutral colors.
- Feedback colors.
- Semantic text colors.
- Semantic background colors.
- Semantic border colors.
- Font families.
- Border radius.
- Shadows.

Adapt these tokens to the approved client identity before implementing the website sections.

Prefer semantic tokens over hardcoded values.

Examples:

- `bg-brand-primary`
- `text-text-primary`
- `text-text-secondary`
- `bg-bg-default`
- `bg-bg-light`
- `border-border-default`
- `rounded-card`
- `rounded-button`
- `rounded-input`
- `shadow-card`
- `font-sans`
- `font-heading`

Use arbitrary values when necessary to achieve the approved design, but avoid unnecessary duplication.

Do not force the original template appearance onto the client website.

## 6. Reusable Components

### UI Components

Available in `src/components/ui/`:

- Text
- Icon
- Button
- Input
- Select
- Textarea
- Card
- Badge
- Checkbox
- Accordion

Internal form utilities:

- FormField
- fieldVariants

### Layout Components

Available in `src/components/layout/`:

- Container
- Section
- SectionHeading


### Animation Components

Available in `src/components/animations/`:

- Reveal: Individual entrance animations triggered on mount or when entering the viewport.
- Stagger: Coordinates sequential entrance animations for groups of elements.
- StaggerItem: Defines the individual animation of each element within a Stagger container.

Shared animation configuration is available in `src/config/animations.ts`.

Available animation presets:

- fade
- fade-up
- fade-down
- fade-left
- fade-right
- scale

Animation components support configurable timing, movement and easing according to their respective APIs.

Use the existing animation components whenever appropriate before creating custom Motion implementations.

All reusable animation components respect the user's reduced-motion preference.

### Component Guidelines

- Inspect existing component implementations before using them.
- Reuse existing components whenever appropriate.
- Prefer composition over duplication.
- Use existing variants and `className` customization.
- Extend components when necessary to satisfy project requirements.
- Preserve existing behavior and accessibility when modifying shared components.
- Avoid creating duplicate components with equivalent responsibilities.
- Do not force a reusable component into a layout where it is unsuitable.
- Keep project-specific compositions inside `src/components/sections/`.

The design system is a foundation, not a restriction on visual quality.

## 7. Styling Guidelines

- Use Tailwind CSS as the primary styling solution.
- Use Tailwind Variants for reusable component variants.
- Follow the existing Tailwind CSS v4 configuration.
- Prefer mobile-first responsive styles.
- Keep styling close to the component it belongs to.
- Use global CSS only when appropriate.
- Avoid unnecessary inline styles.
- Avoid dynamically constructed Tailwind class names that cannot be detected at build time.
- Maintain consistent spacing, typography and visual hierarchy.
- Respect the approved visual reference.

Do not introduce another styling framework.

## 8. Icons and Images

### Icons

Use `@phosphor-icons/react` as the primary icon library.

Prefer named imports and the existing `Icon` component.

Use consistent icon sizes, weights and colors throughout the website.

Custom SVG icons may be placed in `src/assets/icons/` and imported through SVGR using the `?react` suffix.

Do not introduce additional icon libraries without justification.

### Images

Use approved client images whenever available.

- Optimize image dimensions and file sizes.
- Prefer appropriate modern formats such as WebP or AVIF when practical.
- Preserve image quality and aspect ratios.
- Provide meaningful alternative text for informative images.
- Use empty alternative text for decorative images.
- Avoid unnecessary layout shifts.
- Lazy-load below-the-fold images when appropriate.
- Do not lazy-load critical hero images by default.

Do not use copyrighted or unlicensed assets without permission.

If required assets are missing, identify them as pending rather than inventing client materials.

Temporary placeholders must be clearly identified and must not be treated as final production assets.

## 9. Code Conventions

- Use TypeScript.
- Use functional React components.
- Follow the existing naming and export conventions.
- Use PascalCase for React components.
- Use camelCase for variables, functions and hooks.
- Use descriptive and meaningful names.
- Prefer explicit and readable code.
- Avoid unnecessary abstractions and premature optimization.
- Avoid the `any` type unless technically justified.
- Remove unused imports, variables and dead code.
- Keep component files focused on their responsibilities.
- Use stable keys when rendering lists.
- Follow the Rules of Hooks.
- Avoid unnecessary state and effects.

Do not disable TypeScript or ESLint rules simply to suppress errors.

## 10. Website Implementation

Build client-specific sections inside `src/components/sections/`.

Examples:

- Header.tsx
- HeroSection.tsx
- AboutSection.tsx
- ServicesSection.tsx
- BenefitsSection.tsx
- TestimonialsSection.tsx
- FAQSection.tsx
- ContactSection.tsx
- Footer.tsx

These are examples, not mandatory sections.

Only implement the sections required by the approved project specification.

Compose the website in `src/App.tsx` or in page-level components when appropriate.

Do not introduce routing for single-page websites unless required.

Centralize repeated business information when it improves maintainability.

Calculate dynamic information, such as the current year and years in business, from verified source values instead of hardcoding values that become outdated.

## 11. Responsive Design

Every website must work correctly on mobile, tablet and desktop.

- Use a mobile-first approach.
- Adapt layouts, typography and spacing across screen sizes.
- Prevent unintended horizontal overflow.
- Maintain readable text and usable touch targets.
- Ensure navigation and interactive elements work on touch devices.
- Preserve the approved visual hierarchy across screen sizes.

If only a desktop reference is available, adapt the mobile layout using the same visual identity and content priorities.

Validate representative viewport widths, including:

- 375px
- 768px
- 1024px
- 1440px

Do not rely exclusively on these widths.

## 12. Accessibility

Follow WCAG 2.2 AA principles where applicable.

- Use semantic HTML.
- Maintain a logical heading hierarchy.
- Provide accessible names for interactive elements.
- Associate form labels with their controls.
- Provide accessible validation messages.
- Maintain sufficient color contrast.
- Preserve visible keyboard focus indicators.
- Ensure keyboard navigation works correctly.
- Use native HTML elements whenever appropriate.
- Use buttons for actions and links for navigation.
- Respect `prefers-reduced-motion`.

Do not remove accessibility features from existing components.

## 13. SEO

Configure `index.html` according to the client project.

Review and update:

- Document language.
- Page title.
- Meta description.
- Theme color.
- Favicon.
- Canonical URL when applicable.
- Open Graph metadata.
- Twitter Card metadata.

Use descriptive headings, semantic sections and meaningful content.

Add structured data, sitemap and robots.txt when appropriate.

Do not invent business information for SEO purposes.

Remove unused or empty metadata placeholders before production.

Do not claim guaranteed search rankings or indexing.

## 14. Performance

Prioritize fast-loading websites.

- Avoid unnecessary dependencies.
- Optimize images and fonts.
- Avoid excessive animations.
- Avoid unnecessary JavaScript.
- Use named icon imports.
- Prevent unnecessary layout shifts.
- Load non-critical resources appropriately.
- Prefer simple solutions over complex implementations.

Do not add a backend, database or external service unless required by the approved scope.


## 15. Animations and Interactions

Use animations to improve the user experience, reinforce visual hierarchy and provide meaningful feedback without compromising usability, accessibility or performance.

Animations must follow the approved project specification and visual direction.

### Animation Strategy

Use Tailwind CSS transitions and animations for simple visual effects, including:

- Button hover and active states.
- Color and background transitions.
- Border and shadow transitions.
- Simple card hover effects.
- Loading indicators.
- Simple icon animations.

Use Motion for more advanced animations, including:

- Entrance animations.
- Scroll-triggered animations.
- Sequential animations.
- Coordinated element transitions.
- Mount and unmount animations.
- Animated navigation and menus.
- Project-specific motion effects.

Import Motion utilities from `motion/react`.

Do not introduce additional animation libraries unless necessary and explicitly approved.

### Reusable Animation Components

Prefer the existing animation components when they are suitable for the required behavior:

- `Reveal`: Individual entrance animations for headings, text, images, cards and other elements.
- `Stagger`: Sequential animations for groups of related elements.
- `StaggerItem`: Individual animated elements inside a Stagger container.

Use the existing animation presets and configuration before creating custom variants.

Shared animation defaults are defined in `src/config/animations.ts`.

Inspect the component implementations and supported properties before using them.

### Default Animation Configuration

The template provides the following initial animation defaults:

- Animation type: fade-up.
- Duration: 0.5 seconds.
- Delay: 0 seconds.
- Distance: 24px.
- Stagger interval: 0.12 seconds.
- Easing: easeOut.
- Viewport amount: 20%.
- Trigger: scroll.
- Once: true.

Treat the values in `src/config/animations.ts` and the component implementations as the source of truth.

These values are starting points, not mandatory settings for every project.

Customize animation properties according to the approved design and project requirements.

### Implementation Guidelines

- Keep animations subtle, purposeful and consistent.
- Prefer opacity and transform-based animations.
- Use entrance animations to reinforce content hierarchy.
- Use staggered animations for related groups of cards or content.
- Prefer animations that run once when elements enter the viewport.
- Avoid unnecessary animation wrappers.
- Avoid animating every element on the page.
- Avoid excessive delays and long animation durations.
- Prevent unintended horizontal overflow caused by animated elements.
- Preserve responsive layouts and semantic HTML.
- Avoid hiding critical above-the-fold content during initial rendering.
- Do not delay important calls to action unnecessarily.
- Avoid animation effects that negatively impact loading performance or usability.
- Do not introduce parallax, scroll hijacking or complex motion effects unless required by the approved project specification.

Use Motion directly when the existing reusable components are not suitable for the required animation or interaction.

Use AnimatePresence when appropriate for elements that require exit animations.

Keep custom animations close to the components or sections they belong to.

Centralize animation configuration only when it is genuinely reusable.

### Animation Accessibility

Respect the user's `prefers-reduced-motion` preference.

The reusable animation components already implement reduced-motion support through Motion's `useReducedMotion` hook.

When implementing custom animations:

- Use `useReducedMotion` or an appropriate reduced-motion configuration.
- Disable unnecessary movement, scaling and animation delays when reduced motion is requested.
- Use Tailwind CSS `motion-safe` and `motion-reduce` utilities when appropriate.
- Ensure content remains visible and accessible without animations.
- Ensure animations do not interfere with keyboard navigation or focus management.
- Avoid flashing or rapidly repeating visual effects.

### Interactions

All buttons, navigation links, forms and calls to action must behave according to the project specification.

Animations must not replace functional behavior or interfere with user interactions.

Do not simulate successful form submissions or integrations that are not actually implemented.


## 16. UIShowcase

The file `src/pages/UIShowcase.tsx` provides a visual demonstration of the template's design system, reusable components, layout foundations and animation system.

Use it to inspect and validate:

- Design tokens.
- Typography and icons.
- UI component variants, sizes and states.
- Form controls and validation behavior.
- Layout components.
- Animation presets.
- Animation timing and movement.
- Animation triggers.
- Sequential animations.
- Reduced-motion behavior.

For client projects:

- Replace the showcase composition in `src/App.tsx` with the actual website.
- Keep the showcase available as an internal development reference when useful.
- Do not expose the showcase on the production website.
- Preserve compatibility with shared components if the showcase remains in the repository.
- Update relevant showcase examples when shared component APIs or behavior change.


## 17. Validation

Use pnpm for all package management and project commands.

```bash
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm preview
```

Before considering an implementation complete:

- Run `pnpm build`.
- Run `pnpm lint`.
- Resolve relevant errors and warnings.
- Verify the website in the browser when browser tools are available.
- Validate responsive layouts.
- Verify interactive elements and navigation.
- Review accessibility and SEO requirements.
- Compare the implementation with the approved visual references.
- Check for missing assets, placeholder content and incomplete integrations.

### Animation Validation

When animations are implemented:

- Verify that entrance animations execute at the intended time.
- Verify scroll-triggered and mount-triggered behavior.
- Verify sequential animations and timing.
- Ensure animations do not introduce horizontal overflow or layout shifts.
- Ensure animations work correctly across mobile, tablet and desktop.
- Verify reduced-motion behavior when suitable browser tools are available.
- Ensure all content remains accessible without animations.
- Ensure animations do not interfere with navigation, forms or calls to action.
- Review the impact of animations on loading performance and usability.

Use screenshots for visual comparison when suitable tools are available.

Never claim that a validation was completed if it was not actually performed.

## 18. Deployment

Cloudflare Pages is the preferred hosting platform for static websites.

Default production configuration:

- Build command: `pnpm build`
- Output directory: `dist`
- Project root: repository root

Adapt deployment configuration when required by the project.

Do not publish the website, modify DNS records, configure paid services or deploy externally without explicit approval.

Do not commit credentials, API keys or sensitive client information.

## 19. Implementation Workflow

Follow this sequence:

1. Review the project specification.
2. Review the approved visual references.
3. Inspect the existing template.
4. Identify requirements and pending information.
5. Present the implementation plan.
6. Adapt the design tokens.
7. Prepare approved assets.
8. Implement the website sections.
9. Implement required functionality.
10. Refine responsive layouts and interactions.
11. Validate accessibility, SEO and performance.
12. Compare the result with the approved design.
13. Run the technical validation commands.
14. Report the implementation results.

## 20. Completion Report

After completing the implementation, provide a concise summary containing:

- Implemented sections and features.
- Main files created or modified.
- Design system changes.
- Validation commands executed and their results.
- Remaining issues or limitations.
- Missing client information or assets.
- Relevant decisions and deviations from the approved specification.

Do not mark incomplete requirements as completed.

Prioritize the approved design, maintainability, accessibility and simplicity throughout the implementation.
