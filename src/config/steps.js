/**
 * Declarative step & field configuration.
 * To add a new form step, insert a `{ id, title, description, type: 'form', fields: [...] }`
 * entry before the `review` step — progress, validation, navigation, and review summary
 * adapt automatically without changing any component or store code.
 */
export const STEPS = [
  {
    id: 'personal',
    title: 'Personal details',
    description: 'Tell us a little about yourself.',
    type: 'form',
    fields: [
      {
        name: 'fullName',
        label: 'Full name',
        type: 'text',
        required: true,
        autoComplete: 'name',
        rules: [
          { type: 'minLength', value: 2 },
          { type: 'maxLength', value: 80 },
        ],
      },
      {
        name: 'email',
        label: 'Email address',
        type: 'email',
        required: true,
        autoComplete: 'email',
        inputMode: 'email',
        hint: 'We will only use this to send your confirmation.',
        rules: [{ type: 'email' }],
      },
      {
        name: 'phone',
        label: 'Phone number',
        type: 'tel',
        required: false,
        autoComplete: 'tel',
        inputMode: 'tel',
        hint: 'Optional. Include your country code, e.g. +44 20 7946 0958.',
        rules: [{ type: 'phone' }],
      },
      {
        name: 'dateOfBirth',
        label: 'Date of birth',
        type: 'date',
        required: true,
        autoComplete: 'bday',
        rules: [{ type: 'pastDate' }],
      },
    ],
  },
  {
    id: 'preferences',
    title: 'Preferences',
    description: 'Choose how you would like to use the service.',
    type: 'form',
    fields: [
      {
        name: 'country',
        label: 'Country of residence',
        type: 'select',
        required: true,
        autoComplete: 'country-name',
        placeholder: 'Select a country',
        options: [
          { value: 'in', label: 'India' },
          { value: 'us', label: 'United States' },
          { value: 'gb', label: 'United Kingdom' },
          { value: 'de', label: 'Germany' },
          { value: 'jp', label: 'Japan' },
          { value: 'other', label: 'Other' },
        ],
      },
      {
        name: 'plan',
        label: 'Subscription plan',
        type: 'radio',
        required: true,
        requiredMessage: 'Please choose a subscription plan.',
        options: [
          { value: 'basic', label: 'Basic — free' },
          { value: 'pro', label: 'Pro — ₹499 / month' },
          { value: 'team', label: 'Team — ₹1,499 / month' },
        ],
      },
      {
        name: 'bio',
        label: 'Short bio',
        type: 'textarea',
        required: false,
        hint: 'Optional. Up to 200 characters.',
        rules: [{ type: 'maxLength', value: 200 }],
      },
      {
        name: 'acceptTerms',
        label: 'I agree to the terms and conditions',
        type: 'checkbox',
        required: true,
        requiredMessage: 'You must agree to the terms and conditions to continue.',
      },
    ],
  },
  {
    id: 'review',
    title: 'Review & submit',
    description: 'Check your answers before submitting.',
    type: 'review',
  },
];
