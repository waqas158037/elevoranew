import type { Course } from "@/data/courses";
import type { Faq } from "@/components/ui";
import { formatPrice } from "./format";

/** Answers use confirmed facts only, so they update when the course data does. */
export function courseFaqs(c: Course): Faq[] {
  const faqs: Faq[] = [
    {
      q: "How do I join this course?",
      a: "Online enrolment is not open yet. Use the “Ask about this course” button to send us an enquiry about it.",
    },
    {
      q: "How much does it cost?",
      a: c.free
        ? "This is one of our free courses. There is no fee."
        : c.price
          ? `The course fee is ${formatPrice(c.price)}.`
          : "The fee has not been confirmed. It will be published on this page before enrolment opens.",
    },
    {
      q: "Will I receive a certificate?",
      a: c.certificate ?? "Certificate details for this course have not been confirmed. Please do not rely on receiving one until it is stated here.",
    },
  ];
  if (c.department === "mind-sciences") {
    faqs.push(
      {
        q: "Is this a form of therapy or treatment?",
        a: "No. This is an educational programme. It does not diagnose or treat any condition, and it does not replace care from a doctor or a qualified mental health professional.",
      },
      {
        q: "Will this course qualify me to practise?",
        a: "Please do not assume so. The status of any certificate has not been confirmed, and the rules for practising differ from country to country. Check with the relevant professional body where you live.",
      },
    );
  }
  if (c.slug === "ielts-preparation") {
    faqs.push({
      q: "Do you guarantee a band score?",
      a: "No. Your result depends on your starting level, your practice and the day itself. The course helps you prepare for the test and its question types.",
    });
  }
  return faqs;
}
