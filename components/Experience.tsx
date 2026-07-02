import { jobs } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="animate-rise py-8 [animation-delay:0.16s]"
    >
      <h2 className="m-0 mb-1.5 font-heading text-[28px] font-bold tracking-tight">
        Where I&apos;ve worked
      </h2>
      <p className="m-0 mb-8 text-muted">
        8 years of building software, from search bars to whole platforms.
      </p>

      <div className="grid gap-0">
        {jobs.map((job, i) => (
          <div key={job.company} className="grid grid-cols-[20px_1fr] gap-5">
            <div className="flex flex-col items-center">
              <div className="mt-2 h-3 w-3 flex-none rounded-full bg-accent-fg" />
              {i < jobs.length - 1 && <div className="w-0.5 flex-1 bg-line" />}
            </div>
            <div className="pb-10">
              <div className="flex flex-wrap items-baseline gap-3">
                <h3 className="m-0 font-heading text-[21px] font-bold">
                  {job.company}
                </h3>
                <span className="font-mono text-[13px] text-muted">
                  {job.period}
                </span>
              </div>
              <div className="my-1 mb-2.5 text-[15px] font-semibold text-accent-fg">
                {job.role}
              </div>
              <ul className="m-0 grid gap-1.5 pl-4.5 text-[16px] text-muted">
                {job.points.map((pt) => (
                  <li key={pt} className="text-pretty">
                    {pt}
                  </li>
                ))}
              </ul>
              {job.stack.length > 0 && (
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-chip-bg px-2.5 py-1 font-mono text-[12.5px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
