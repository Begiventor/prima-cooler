import { advantages, homeContent } from "@/modules/home/content";

export function Advantages() {
  const icons = [
    <path
      key="person"
      d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0"
    />,
    <>
      <circle key="clock" cx="12" cy="12" r="8" />
      <path key="clock-hand" d="M12 7v5l3 2" />
    </>,
    <path
      key="shield"
      d="M12 3 5.5 5.5v5c0 4.4 2.7 8.1 6.5 9.5 3.8-1.4 6.5-5.1 6.5-9.5v-5L12 3Zm-3 9 2 2 4-5"
    />,
    <>
      <path key="box" d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path key="box-lines" d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </>,
    <>
      <circle key="dollar" cx="12" cy="12" r="8" />
      <path
        key="dollar-lines"
        d="M15 8.5c-.7-.7-1.7-1-3-1-1.7 0-3 .7-3 2 0 3 6 1.5 6 4.5 0 1.3-1.3 2-3 2-1.4 0-2.5-.4-3.2-1.2M12 5.5v13"
      />
    </>,
  ];

  return (
    <section
      id="keunggulan"
      className="bg-surface py-12 sm:py-14 md:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-bold uppercase tracking-[0.18em] text-brand">
          {homeContent.advantages.eyebrow}
        </p>
        <h2 className="mt-2 text-center text-[26px] font-black tracking-tight text-ink md:text-3xl">
          {homeContent.advantages.title}
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 md:mt-12 lg:grid-cols-5">
          {advantages.map((item, index) => (
            <article
              key={item.title}
              className="min-h-48 rounded-md border border-line/70 bg-surface-strong p-5 md:min-h-64 md:p-6"
            >
              <span
                className="grid size-12 place-items-center rounded-md border border-brand/10 bg-icon-surface text-brand"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-6"
                >
                  {icons[index]}
                </svg>
              </span>
              <h3 className="mt-6 text-base font-black text-ink">{item.title}</h3>
              <p className="mt-3 text-base leading-6 text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
