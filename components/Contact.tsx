export default function Contact() {
  return (
    <section id="contact" className="animate-rise pt-14 [animation-delay:0.32s]">
      <div className="rounded-3xl border border-line bg-surface px-9 py-12 text-center">
        <div className="mb-3 font-mono text-sm text-accent-fg">
          {"// let's build something"}
        </div>
        <h2 className="m-0 mb-3.5 font-heading text-[clamp(28px,4.5vw,40px)] font-extrabold tracking-tight">
          Got a project in mind?
        </h2>
        <p className="mx-auto mt-0 mb-6.5 max-w-[46ch] text-muted text-pretty">
          I&apos;m open to freelance work and full-time opportunities. Drop me a
          line — I usually reply within a day.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="mailto:franlya.96@gmail.com"
            className="inline-flex items-center rounded-full bg-accent px-6.5 py-3.5 text-[16px] font-semibold text-white no-underline transition-transform hover:-translate-y-0.5"
          >
            franlya.96@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/franly96"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center rounded-full border border-line px-6.5 py-3.5 text-[16px] font-semibold text-ink no-underline transition-colors hover:border-accent-fg"
          >
            linkedin.com/in/franly96
          </a>
        </div>
      </div>
      <footer className="mt-9 pt-0 text-center font-mono text-[13.5px] text-muted">
        © 2026 Franly Peña Cosme · Dominican Republic
      </footer>
    </section>
  );
}
