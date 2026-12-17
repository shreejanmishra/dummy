/** Vertical stack with consistent spacing. */
export function Stack({ children }) {
  return <div className="flex flex-col gap-6">{children}</div>;
}
