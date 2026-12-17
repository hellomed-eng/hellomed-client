import React from "react";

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
    <div className="bg-white shadow-[0_4px_24px_rgba(21,60,85,0.08)] rounded-[24px] p-6 md:p-10 my-6 max-w-3xl lg:max-w-screen-lg mx-auto">
      <h1 className="text-3xl lg:text-5xl font-semibold mb-4">
        {diseaseName}
      </h1>
      <p className="text-gray-700 mb-6 lg:text-2xl">{description}</p>

      <div className="space-y-6">
        {questionsAndAnswers.map((qa, index) => (
          <div key={index}>
            <h2 className="text-xl lg:text-2xl font-semibold mb-2">
              {qa.question}
            </h2>
            <p className="text-gray-600 whitespace-pre-line lg:text-xl">
              {qa.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
