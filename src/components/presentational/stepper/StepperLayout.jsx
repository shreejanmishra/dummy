/** Arranges the stepper's regions inside a single native <form>, so Enter submits the step. */
export function StepperLayout({ onSubmit, labelledBy, progress, children, navigation }) {
  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={labelledBy} className="flex flex-col gap-8">
      {progress}
      <div className="flex flex-col gap-6">{children}</div>
      {navigation}
    </form>
  );
}
