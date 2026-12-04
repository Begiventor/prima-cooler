import { homeContent, processSteps } from "@/modules/home/content";

export function Process() {
  return (
    <section className="bg-surface-strong py-10 sm:py-12 md:py-16 lg:py-32">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-brand">
          Langkah Kami
        </p>
        <h2 className="mt-2 text-center text-[26px] font-black tracking-tight text-ink md:text-3xl">
          {homeContent.process.title}
        </h2>
        <ol className="relative mt-8 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-5 md:gap-0">
          <div
            className="absolute left-[10%] right-[10%] top-4 hidden border-t border-line md:block"
            aria-hidden="true"
          />
          {processSteps.map((step, index) => (
            <li key={step} className="relative z-10 text-center">
              <span className="mx-auto grid size-10 place-items-center rounded-full bg-brand text-base font-black text-on-brand md:size-12">
                {index + 1}
              </span>
              <p className="mt-4 text-sm font-bold text-ink md:text-base">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
