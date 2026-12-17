/** List of form fields with the "required" legend. */
export function FieldList({ requiredNote, children }) {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-ink-muted">{requiredNote}</p>
      {children}
    </div>
  );
}
