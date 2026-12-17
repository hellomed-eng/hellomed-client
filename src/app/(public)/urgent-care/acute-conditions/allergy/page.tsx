import AcuteConditionsText from "@/ui/urgent-care/acute-conditions-text";
import { allergyInfo } from "@/lib/content/acute-conditions-items";
import { Metadata } from "next";

export default function AllergyPage() {
  return (
    <AcuteConditionsText
      diseaseName={allergyInfo.diseaseName}
      description={allergyInfo.description}
      questionsAndAnswers={allergyInfo.questionsAndAnswers}
    />
  );
}

export const metadata: Metadata = {
  title: "Allergy Treatment in Ann Arbor | HELLOMED",
  description: "Allergy treatment at HELLOMED in Ann Arbor, Michigan.",
  metadataBase: new URL("https://www.hello-med.com"),
  alternates: {
    canonical: "https://www.hello-med.com/urgent-care/acute-conditions/allergy",
  },
};
