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

The project stays flat and readable while strictly separating **declarative step config**, **pure domain helpers**, **Zustand state**, **functional containers**, and **dumb presentational components**:

```text
src/
├── config/
│   └── steps.js                       # Declarative step & field definitions
├── lib/
│   ├── stepper.js                     # Pure navigation, progress, ID, focus & summary helpers
│   └── validation.js                  # Pure field & rule validation engine
├── store/
│   └── useFormStore.js                # Single source of truth (Zustand) + useSummary selector
├── hooks/
│   ├── useField.js                    # Shared field-to-store & ARIA wiring
│   └── useFocusOnChange.js            # Shared programmatic focus shifts
└── components/
    ├── containers/                    # Functional components connected to Zustand
    │   ├── FormStepperContainer.jsx   # Main wizard orchestrator (progress, step body, nav)
    │   ├── FormStepContainer.jsx      # Renders a form step's list of fields
    │   ├── FieldContainer.jsx         # Maps field.type -> presentational control
    │   ├── ReviewStepContainer.jsx    # Review screen with "Change" jump actions
    │   └── SuccessContainer.jsx       # Post-submit confirmation & reset
    └── presentational/                # Dumb UI components (props-only, zero hooks/store/logic)
        ├── PageLayout.jsx             # App shell, skip link & landmarks
        ├── StepperShell.jsx           # Native <form>, step header, error summary & nav bar
        ├── StepProgress.jsx           # ARIA progressbar + clickable step indicator
        ├── FormField.jsx              # Shared label, required mark, hint & error wrapper
        ├── FormControls.jsx           # TextField, TextAreaField, SelectField, RadioGroupField, CheckboxField
        ├── SummarySection.jsx         # Summary card reused across Review & Success screens
        ├── SuccessPanel.jsx           # Submission confirmation banner
        ├── Button.jsx                 # Shared primary / secondary / link button
        └── Icons.jsx                  # Decorative SVG icons (aria-hidden)
```

## Adding a Future Step

1. **Form step using existing field types:** Add a step object before the `review` step in `src/config/steps.js`, and add sample valid values in `tests/fixtures/validValues.js`. Progress percentages, navigation guards, review summary cards, and integration/a11y tests scale automatically.
2. **Custom step component:** Register a new container in `STEP_COMPONENTS` inside `src/components/containers/FormStepperContainer.jsx` and reference its `type` in `src/config/steps.js`.
