/** DOM ids shared between containers (e.g. aria-labelledby targets). */
export const DOM_IDS = {
  main: 'main-content',
  stepHeading: 'step-heading',
  progressLabel: 'progress-label',
  errorSummaryTitle: 'error-summary-title',
  summaryHeading: (stepId) => `summary-${stepId}`,
};
