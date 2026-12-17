/** Visual "*" marker. Hidden from assistive tech, which reads the native `required` attribute instead. */
export function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-1 text-danger">
      *
    </span>
  );
}
