import React from "react";
import MedicalReviewer from "@/ui/medical-reviewer";

interface ConditionInfoProps {
  diseaseName: string;
  description: string;
  questionsAndAnswers: {
    question: string;
    answer: string;
  }[];
}

export default function AcuteConditionsText({
  diseaseName,
  description,
  questionsAndAnswers,
}: ConditionInfoProps) {
  return (
    <div className="mx-auto my-8 max-w-4xl rounded-[28px] bg-white p-7 text-left shadow-[0_4px_24px_rgba(21,60,85,0.08)] md:p-12">
      <span className="inline-flex items-center rounded-full bg-[#f5f5f7] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-hmblue">
        Acute Conditions
      </span>
      <h1 className="mb-4 mt-5 text-3xl font-semibold tracking-tight text-hmblue lg:text-5xl">
        {diseaseName}
      </h1>
      <p className="mb-2 max-w-3xl leading-relaxed text-[#3a3a3c] lg:text-xl">{description}</p>
      <MedicalReviewer pageName={diseaseName} />

      <div className="mt-8">
        {questionsAndAnswers.map((qa, index) => (
          <div key={index} className="border-t border-black/10 py-6 text-left last:pb-0 md:py-7">
            <h2 className="mb-2 text-xl font-semibold tracking-tight text-hmblue lg:text-2xl">
              {qa.question}
            </h2>
            <p className="max-w-3xl whitespace-pre-line leading-relaxed text-[#6e6e73] lg:text-lg">
              {qa.answer}
            </p>
          </div>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: questionsAndAnswers.map((qa) => ({
              "@type": "Question",
              name: qa.question,
              acceptedAnswer: { "@type": "Answer", text: qa.answer },
            })),
          }),
        }}
      />
    </div>
  );
}