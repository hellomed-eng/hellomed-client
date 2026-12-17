import { homeFaq } from "@/lib/content/home-faq";

export default function HomeFaqSection() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 text-left">
      {homeFaq.map(({ question, answer }) => (
        <details key={question} className="group border-t border-black/10 py-5 text-left last:border-b md:py-6">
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
  );
}
