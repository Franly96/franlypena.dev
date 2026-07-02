import Image from "next/image";

export default function Hero() {
  return (
    <section className="animate-rise flex flex-wrap items-center gap-11 py-16 pb-16 [animation-delay:0.08s]">
      <div className="relative flex-none">
        <Image
          src="/franly.jpeg"
          alt="Franly Peña Cosme"
          width={172}
          height={172}
          className="block rounded-full border-[3px] border-ring bg-black object-cover"
          priority
        />
        <div
          title="Open to work"
          className="absolute right-1.5 bottom-1.5 h-[22px] w-[22px] rounded-full border-[3px] border-bg bg-[#2BB673]"
        />
      </div>
      <div className="min-w-[300px] flex-1 basis-[380px]">
        <div className="mb-2.5 font-mono text-sm text-accent-fg">Hola, I&apos;m</div>
        <h1 className="m-0 mb-4 font-heading text-[clamp(40px,6vw,58px)] leading-[1.04] font-extrabold tracking-tight">
          Franly Peña Cosme
        </h1>
        <p className="m-0 mb-4.5 max-w-[52ch] text-[19px] text-muted text-pretty">
          Full-stack developer from the Dominican Republic 🇩🇴 — I build end-to-end
          products with{" "}
          <strong className="font-semibold text-ink">
            React, TypeScript, .NET Core and Node.js
          </strong>
          , and I ship faster with AI tools like Claude Code baked into my daily
          workflow.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:franlya.96@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[15px] font-semibold text-white no-underline transition-transform hover:-translate-y-0.5"
          >
            Say hola →
          </a>
          <a
            href="https://linkedin.com/in/franly96"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-[15px] font-semibold text-ink no-underline transition-colors hover:border-accent-fg"
          >
            LinkedIn
          </a>
          <a
            href="/Resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-[15px] font-semibold text-ink no-underline transition-colors hover:border-accent-fg"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
