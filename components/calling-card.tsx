import { CopyEmailButton } from '@/components/copy-email-button'

const EMAIL = 'arjun.harish1608@gmail.com'

const STACK = ['Apex', 'LWC', 'OmniStudio', 'React', 'NestJS', 'Python', 'Java', 'LangGraph agents']

export function CallingCard() {
  return (
    <main
      aria-labelledby="name"
      className="card-halftone relative flex w-full max-w-xl flex-col gap-5 overflow-hidden rounded-lg border-3 border-border bg-card px-5 pt-6 pb-5 text-card-foreground sm:px-8 sm:pt-9 sm:pb-7"
    >
      <div className="flex items-center justify-between gap-3">
        <div
          aria-hidden="true"
          className="badge-halftone relative flex size-12 items-center justify-center overflow-hidden rounded-full border-3 border-border font-display text-2xl tracking-wide text-primary-foreground sm:size-14 sm:text-3xl"
        >
          <span className="comic-shadow-text relative z-10">AH</span>
        </div>
        <span className="rotate-2 rounded-md bg-foreground px-2.5 py-1 font-mono text-xs font-semibold tracking-widest text-card uppercase">
          Full-stack engineer
        </span>
      </div>

      <header>
        <h1
          id="name"
          className="comic-name font-display text-6xl leading-none tracking-wide text-balance text-primary sm:text-7xl"
        >
          Arjun Harish
        </h1>
        <p className="speech-bubble relative mt-4 rounded-2xl border-3 border-border bg-card px-4 py-3 font-medium leading-relaxed text-pretty">
          Full-stack software engineer who ships Salesforce solutions and LLM agents.
        </p>
      </header>

      <p className="leading-relaxed text-pretty">
        ASU Software Engineering graduate. Former PwC technology consultant.
      </p>

      <section aria-label="Builds with">
        <ul className="flex flex-wrap gap-2.5">
          {STACK.map((tech) => (
            <li
              key={tech}
              className="rounded-full border-2 border-border bg-accent px-3 py-0.5 font-mono text-sm font-semibold text-accent-foreground shadow-[3px_3px_0_var(--border)]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3.5 border-t-3 border-dashed border-border pt-4">
        <a
          href={`mailto:${EMAIL}`}
          className="marker-underline px-0.5 font-semibold break-all text-foreground hover:text-primary focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring"
        >
          {EMAIL}
        </a>
        <CopyEmailButton email={EMAIL} />
      </footer>
    </main>
  )
}
