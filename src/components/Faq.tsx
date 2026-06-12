import { useState } from "react";
import type { FaqItem } from "../config/types";

interface SideCard {
  title: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
}

interface Props {
  title: string;
  accent?: string;
  items: FaqItem[];
  sideCard: SideCard;
}

export default function Faq({ title, accent, items, sideCard }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
      {/* Tarjeta lateral con CTA */}
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-brandDark sm:text-4xl">
          {title}
          {accent ? <> {accent}</> : null}
        </h2>

        <div className="mt-8 rounded-4xl bg-brand/10 p-7">
          <h3 className="text-xl font-bold text-ink">{sideCard.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{sideCard.text}</p>
          <a
            href={sideCard.ctaHref}
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-brandDark px-6 py-3 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-0.5"
          >
            {sideCard.ctaLabel}
          </a>
        </div>
      </div>

      {/* Acordeón */}
      <div className="overflow-hidden rounded-4xl bg-surface shadow-card ring-1 ring-ink/5">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={i}
              className={i !== 0 ? "border-t border-ink/8" : ""}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-[0.98rem] font-bold text-ink">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/12 text-brand transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      className="h-4 w-4"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div
                className="grid transition-all duration-300 ease-out"
                style={{
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                }}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-sm leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
