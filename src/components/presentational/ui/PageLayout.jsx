import { CARD_CLASS } from '../styles.js';

/** Page chrome: skip link, landmark regions, heading and a responsive card. */
export function PageLayout({ title, subtitle, skipLinkLabel, mainId, children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href={`#${mainId}`}
        className="sr-only rounded-md bg-primary px-4 py-2 font-semibold text-on-primary focus-ring focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
      >
        {skipLinkLabel}
      </a>
      <header className="px-4 pt-8 pb-4 sm:pt-12">
        <div className="mx-auto w-full max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h1>
          <p className="mt-1 text-ink-muted">{subtitle}</p>
        </div>
      </header>
      <main id={mainId} tabIndex={-1} className="flex-1 px-4 pb-12">
        <div className={`mx-auto w-full max-w-2xl p-5 sm:p-8 ${CARD_CLASS}`}>{children}</div>
      </main>
    </div>
  );
}
