const BASE_CLASS =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md font-semibold focus-ring ' +
  'motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-60';

const VARIANTS = {
  primary: 'bg-primary px-5 py-2 text-on-primary hover:bg-primary-hover',
  secondary: 'border border-border bg-surface px-5 py-2 text-ink hover:bg-canvas',
  link: 'px-2 text-primary underline underline-offset-4 hover:text-primary-hover',
};

export function Button({ variant = 'primary', type = 'button', className = '', children, ...rest }) {
  return (
    <button type={type} className={`${BASE_CLASS} ${VARIANTS[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
