# Multi-Step Form Stepper

An accessible, configuration-driven multi-step form stepper built with **Vite**, **React 19** (with **React Compiler** enabled), **Tailwind CSS v4**, **Zustand**, and **Vanilla JavaScript**.

## Getting Started

```bash
npm install
npm run dev      # Start development server
npm test         # Run unit, integration, keyboard, axe & contrast tests
npm run build    # Production bundle
```

## Architecture & Folder Structure

The codebase strictly separates **pure domain logic**, **Zustand state**, **functional containers**, and **dumb presentational components**:

```text
src/
├── config/
│   ├── constants.js          # Step types, field types, statuses
│   ├── domIds.js             # Deterministic shared DOM IDs for ARIA wiring
│   ├── labels.js             # User-facing copy in one place
│   └── steps.js              # Declarative step & field configuration
├── lib/                      # Pure, framework-agnostic functions (DRY)
│   ├── configValidation.js   # Fail-fast schema verification for step configs
│   ├── dom.js                # Reduced-motion-aware focus helper
│   ├── ids.js                # Field/option ID & aria-describedby builders
│   ├── stepper.js            # Progress, reachability & step validation rules
│   ├── summary.js            # Value formatting & review summary builder
│   └── validation.js         # Field & rule validation engine
├── store/
│   ├── createFormStore.js    # Reusable Zustand store factory
│   └── useFormStore.js       # Single source of truth instance
├── registry/
│   ├── fieldRegistry.js      # Maps FIELD_TYPES -> presentational components
│   └── stepRegistry.js       # Maps STEP_TYPES  -> step containers
├── hooks/                    # Shared container logic (zero duplication)
│   ├── useCurrentStep.js
│   ├── useField.js
│   ├── useFocusOnChange.js
│   ├── useStepNavigation.js
│   └── useSummary.js
├── services/
│   └── submitForm.js         # Submission adapter
└── components/
    ├── containers/           # Functional components connected to Zustand
    └── presentational/       # Dumb UI components (props-only, zero logic/state)
        ├── feedback/         # ErrorSummary, SuccessPanel
        ├── form/             # FormField, TextField, SelectField, RadioGroupField, CheckboxField, TextAreaField
        ├── icons/            # Decorative SVG icons (aria-hidden)
        ├── review/           # SummarySection
        ├── stepper/          # StepperLayout, ProgressBar, StepIndicator, StepHeader, StepNavigation
        └── ui/               # PageLayout, Button, Alert, Stack
```

## Key Design Decisions

- **Single Source of Truth (Zustand):** All form values, touched states, validation errors, current/furthest step indices, and submission state live in `useFormStore`.
- **Presentational vs. Functional Split:** Presentational components under `src/components/presentational/` accept pre-computed props and callbacks only—no hooks, store imports, or business logic.
- **DRY Abstractions:** Shared concerns live in one place (`useField` for input wiring, `useFocusOnChange` for accessible focus shifts, `lib/validation.js` for rules, `lib/stepper.js` for navigation guards, `lib/summary.js` for review & confirmation formatting).
- **WCAG 2.2 AA & Keyboard Accessibility:**
  - Skip-to-content link, semantic landmarks, `progressbar` ARIA attributes, `aria-current="step"`, `fieldset`/`legend` for radio groups, `aria-invalid` + `aria-describedby` linking hints and errors.
  - Programmatic focus management moves focus to the GOV.UK-style `ErrorSummary` when progression is blocked, to the step heading when advancing/returning, and to the confirmation heading on submit.
  - Audited sRGB token palette (`src/index.css`) verified automatically against WCAG AA contrast thresholds (`4.5:1` text, `3:1` UI/focus) in `tests/a11y/contrast.test.js`, plus `forced-colors` and `prefers-reduced-motion` support.
- **Cross-Platform Ready (Windows, macOS, Android, iOS):**
  - Native OS system font stack (`San Francisco`, `Segoe UI`, `Roboto`, `Noto Sans`), `16px` minimum control font size (prevents iOS Safari auto-zoom), `44px` (`min-h-11`) touch targets, `100dvh` + `safe-area-inset-*` support, normalized date inputs, and explicit sRGB hex colors.

## Adding a Future Step

1. **Form step using existing field types:** Add a step object before the `review` step in `src/config/steps.js`, and add sample valid values for its fields in `tests/fixtures/validValues.js`. Progress calculation, navigation guards, review summary sections, keyboard/axe audits, and integration tests automatically cover the new step.
2. **Custom step component:** Add a new constant to `STEP_TYPES` (`src/config/constants.js`), register its container in `src/registry/stepRegistry.js`, and reference that `type` in `src/config/steps.js`.
