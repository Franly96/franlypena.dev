import { education, languages } from "@/lib/data";

export default function Education() {
  return (
    <section
      id="education"
      className="animate-rise py-8 [animation-delay:0.28s]"
    >
      <h2 className="m-0 mb-6 font-heading text-[28px] font-bold tracking-tight">
        Education &amp; languages
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
        <div className="rounded-2xl border border-line bg-surface p-5.5">
          <div className="text-[16px] font-semibold">{education.school}</div>
          <div className="mt-1 font-mono text-[13px] text-muted">
            {education.period}
          </div>
        </div>
        <div className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-5.5">
          {languages.map((lang) => (
            <div key={lang.name} className="flex justify-between gap-3">
              <span className="font-semibold">{lang.name}</span>
              <span className="text-muted">{lang.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
