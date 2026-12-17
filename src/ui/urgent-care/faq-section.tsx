import { urgentCareFaq } from "@/lib/content/urgent-care-faq";
import PlusSign from "@/ui/urgent-care/plus-sign";

export default function FaqSection() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-16 text-left md:pt-24">
      <PlusSign />
      <span className="mt-6 inline-flex items-center rounded-full bg-[#f5f5f7] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-hmblue">
        FAQ
      </span>
      <strong className="mt-4 block text-left text-4xl font-semibold uppercase leading-tight tracking-tight text-hmblue md:text-6xl">
        Frequently Asked Questions
      </strong>
      <div className="mt-8 w-full text-left md:mt-10">
        {urgentCareFaq.map(({ question, answer }) => (
          <details
            key={question}
            className="group border-t border-black/10 py-5 text-left last:border-b md:py-6"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[17px] font-semibold text-hmblue md:text-lg [&::-webkit-details-marker]:hidden">
              {question}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] text-hmblue transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 max-w-2xl pr-10 leading-relaxed text-[#6e6e73]">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
