import { FIELD_TYPES, STEP_TYPES } from './constants.js';

/**
 * ---------------------------------------------------------------------------
 *  STEP CONFIGURATION — the only file you normally touch to add a step.
 * ---------------------------------------------------------------------------
 *
 * Each step is a plain object:
 *   id          unique string
 *   title       shown in the progress indicator and as the step heading
 *   description optional helper text under the heading
 *   type        one of STEP_TYPES (decides which component renders the step)
 *   fields      (form steps only) array of field definitions
 *
 * Each field is a plain object:
 *   name            unique key in the store's `values`
 *   label           visible label (also used in default error messages)
 *   type            one of FIELD_TYPES (decides which component renders it)
 *   required        mandatory field?
 *   requiredMessage optional custom "required" error
 *   rules           optional [{ type: 'minLength', value: 2, message? }]
 *                   or        [{ validate: (value, rule, field, values) => msg|null }]
 *   options         (select / radio) [{ value, label }]
 *   hint, placeholder, autoComplete, inputMode, defaultValue — optional
 *
 * The review step automatically summarises every form step that precedes it,
 * so adding a new form step requires no other code changes.
 */

export const STEPS = [
  {
    id: 'personal',
    title: 'Personal details',
    description: 'Tell us a little about yourself.',
    type: STEP_TYPES.FORM,
    fields: [
      {
        name: 'fullName',
        label: 'Full name',
        type: FIELD_TYPES.TEXT,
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
        type: FIELD_TYPES.EMAIL,
        required: true,
        autoComplete: 'email',
        inputMode: 'email',
        hint: 'We will only use this to send your confirmation.',
        rules: [{ type: 'email' }],
      },
      {
        name: 'phone',
        label: 'Phone number',
        type: FIELD_TYPES.TEL,
        required: false,
        autoComplete: 'tel',
        inputMode: 'tel',
        hint: 'Optional. Include your country code, e.g. +44 20 7946 0958.',
        rules: [{ type: 'phone' }],
      },
      {
        name: 'dateOfBirth',
        label: 'Date of birth',
        type: FIELD_TYPES.DATE,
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
    type: STEP_TYPES.FORM,
    fields: [
      {
        name: 'country',
        label: 'Country of residence',
        type: FIELD_TYPES.SELECT,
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
        type: FIELD_TYPES.RADIO,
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
        type: FIELD_TYPES.TEXTAREA,
        required: false,
        hint: 'Optional. Up to 200 characters.',
        rules: [{ type: 'maxLength', value: 200 }],
      },
      {
        name: 'acceptTerms',
        label: 'I agree to the terms and conditions',
        type: FIELD_TYPES.CHECKBOX,
        required: true,
        requiredMessage: 'You must agree to the terms and conditions to continue.',
      },
    ],
  },
  {
    id: 'review',
    title: 'Review & submit',
    description: 'Check your answers before submitting.',
    type: STEP_TYPES.REVIEW,
  },
];
