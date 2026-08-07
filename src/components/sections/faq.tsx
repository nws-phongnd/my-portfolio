import { Minus, Plus } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/data/home";

/**
 * HAVE SOME QUESTIONS? — intro block on the left, accordion on the right.
 * Uses native <details>/<summary> so it toggles without client JS; the +/−
 * icons swap via the `open` state. First item is open by default.
 */
export function Faq() {
  return (
    <section className="mx-auto grid w-full max-w-340 gap-12 px-10 py-16 sm:py-24 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <SectionHeading>Have Some Questions?</SectionHeading>
        <div>
          <p className="text-body-emphasized-lg font-semibold uppercase tracking-wide text-neutral-900">
            Not finding answers?
          </p>
          <p className="mt-3 max-w-sm text-headline-sm text-neutral-500">
            Reach out anytime. We&apos;re happy to answer any questions before you
            commit to working together.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {faqs.map((faq, i) => (
          <details
            key={faq.question}
            open={i === 1}
            className="group rounded-2xl bg-neutral-50 px-10 py-5 open:bg-neutral-100"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <span className="text-title-md font-bold text-neutral-900 sm:text-title-lg">
                {faq.question}
              </span>
              <Plus className="size-6 shrink-0 text-neutral-500 group-open:hidden" />
              <Minus className="hidden size-6 shrink-0 text-neutral-500 group-open:block" />
            </summary>
            <p className="mt-4 max-w-xl text-body-regular-md text-neutral-500">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
