import { ContactForm } from "@/components/contact-form";
import { FaqList, Pending } from "@/components/ui";
import { site } from "@/data/site";

export function ContactView({ connected, course, book }: { connected: boolean; course?: string; book?: string }) {
  const { email, phone, whatsapp, address, hours } = site.contact;
  const details: [string, React.ReactNode][] = [
    ["Email", email ? <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a> : <Pending />],
    ["Phone", phone ? <a href={`tel:${phone}`} className="underline underline-offset-4">{phone}</a> : <Pending />],
    ["WhatsApp", whatsapp ?? <Pending />],
    ["Address", address ?? <Pending />],
    ["Hours", hours ?? <Pending />],
  ];
  return (
    <>
      <div className="grid lg:grid-cols-[1fr_1.25fr]">
        <section className="on-dark bg-navy text-ivory">
          <div className="flex h-full flex-col gap-14 pb-14 pt-14 pl-[max(clamp(1.25rem,4.5vw,4rem),calc((100vw-84rem)/2+4rem))] pr-[clamp(1.25rem,4.5vw,4rem)] lg:pb-20 lg:pt-20">
            <div>
              <h1 className="t-page max-w-[10ch]">Tell us what you are looking for.</h1>
              <p className="t-lead mt-6 max-w-[38ch] text-ivory/85">Ask about a course, a department or an e-book, or let us know what you hope to learn.</p>
            </div>
            <dl className="mt-auto">
              {details.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-t border-ivory/20 py-3.5"><dt className="text-ivory/80">{k}</dt><dd className="text-right">{v}</dd></div>
              ))}
            </dl>
          </div>
        </section>
        <section className="px-[clamp(1.25rem,4.5vw,5rem)] py-14 lg:py-20">
          <div className="max-w-[40rem]">
            <h2 className="t-title">Send an enquiry</h2>
            <ContactForm connected={connected} course={course} book={book} />
          </div>
        </section>
      </div>
      <section className="bg-ivory-shade">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="t-title max-w-[10ch]">Common questions</h2>
          <FaqList
            items={[
              { q: "Can I enrol online?", a: "Not yet. Each course page has an “Ask about this course” button that brings you to this form with the course already selected." },
              { q: "Which courses are free?", a: "Qur’an Surah Tafseer Courses, the Communication Skills Course, the Self-Care Course and the Spoken English Practice Course." },
              { q: "When will prices and dates be published?", a: "They are still being confirmed. Each course page will show them as soon as they are final." },
              { q: "I need help with my mental health. Can you support me?", a: "Our courses are educational and we are not a clinical service. Please contact a doctor or a qualified mental health professional. In an emergency, contact your local emergency service straight away." },
            ]}
          />
        </div>
      </section>
    </>
  );
}
