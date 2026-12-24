import { PageHero } from "@/components/page-hero";
import { CartContents } from "@/components/cart-ui";
import { Button } from "@/components/ui";
import { images, type SiteImage } from "@/data/images";

export type PolicyId = "privacy-policy" | "terms" | "refund-policy";

export const policies: Record<PolicyId, { title: string; intro: string; known?: { heading: string; text: string }[]; needed: string[] }> = {
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "How Elevora Global handles personal information.",
    known: [
      { heading: "What this website collects", text: "The contact form asks for your name, email address, subject and message. We use them to answer your enquiry." },
      { heading: "What stays on your device", text: "If you add an e-book to the cart, your browser remembers it on your device. This website sets no advertising or analytics cookies." },
    ],
    needed: ["The legal name and address of the organisation", "How long enquiries are kept and who can see them", "The services that process enquiries and payments", "How to ask for a copy of your information or have it deleted"],
  },
  terms: {
    title: "Terms and Conditions",
    intro: "The terms for using this website, joining courses and buying e-books.",
    needed: ["The legal name of the organisation and the governing law", "Terms for course enrolment and access", "Terms for buying and using e-books", "Ownership and permitted use of course materials"],
  },
  "refund-policy": {
    title: "Refund Policy",
    intro: "How refunds will work for paid courses and e-books. Nothing is on sale on this website yet.",
    needed: ["Whether and when a paid course can be refunded", "Refund terms for digital downloads", "How to ask for a refund and how long it takes"],
  },
};

export function PolicyView({ id }: { id: PolicyId }) {
  const p = policies[id];
  return (
    <>
      <PageHero title={p.title}><p>{p.intro}</p></PageHero>
      <div className="wrap section max-w-[56rem] space-y-12 !mx-0 lg:!mx-auto">
        {p.known?.map((k) => (
          <section key={k.heading}><h2 className="t-sub">{k.heading}</h2><p className="t-lead mt-3 text-navy/85">{k.text}</p></section>
        ))}
        <section className="border border-dashed border-navy/45 p-7" data-placeholder>
          <h2 className="t-sub">Awaiting final text</h2>
          <p className="mt-3 text-navy/80">This policy has not been finalised. Elevora Global still needs to supply or approve:</p>
          <ul className="prose-list mt-4 space-y-2 text-navy/85">{p.needed.map((n) => <li key={n}>{n}</li>)}</ul>
        </section>
      </div>
    </>
  );
}

export function CartView() {
  return (
    <>
      <PageHero title="Your cart" />
      <section className="wrap section"><CartContents /></section>
    </>
  );
}

export function CreditsView() {
  const all: SiteImage[] = Object.values(images);
  return (
    <>
      <PageHero title="Image credits">
        <p>The photographs on this site are used under the Creative Commons Attribution 2.0 licence. We have cropped them and changed their colours. The people who took them do not endorse Elevora Global.</p>
      </PageHero>
      <section className="wrap section">
        <p>Licence: <a className="underline underline-offset-4" href="https://creativecommons.org/licenses/by/2.0/">Creative Commons Attribution 2.0 Generic (CC BY 2.0)</a></p>
        <ul className="mt-10 border-b border-navy/20 md:columns-2 md:gap-x-12">
          {all.filter((i) => i.credit).map((i) => (
            <li key={i.src} className="t-small break-inside-avoid border-t border-navy/20 py-4">
              <a href={i.credit!.source} className="font-semibold underline underline-offset-4 [overflow-wrap:anywhere]">{i.credit!.title}</a> by {i.credit!.author}
              <span className="block text-navy/80">{i.alt}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function NotFoundView() {
  return (
    <section className="on-dark bg-navy text-ivory">
      <div className="wrap section">
        <h1 className="t-page max-w-[14ch]">This page has moved, or never existed.</h1>
        <p className="t-lead mt-6 max-w-[44ch] text-ivory/85">Let us get you back to something useful.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/courses">Explore Our Courses</Button>
          <Button href="/" tone="line" arrow={false}>Go to the Homepage</Button>
        </div>
      </div>
    </section>
  );
}
