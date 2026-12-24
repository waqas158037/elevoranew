import Link from "next/link";
import { site } from "@/data/site";
import { departments } from "@/data/departments";
import { Logo } from "./logo";
import { Pending } from "./ui";

const columns = [
  {
    title: "Learn",
    links: [
      ...departments.map((d) => ({ label: d.name, href: `/${d.id}` })),
      { label: "E-books", href: "/e-books" },
      { label: "All courses", href: "/courses" },
    ],
  },
  {
    title: "Elevora",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Departments", href: "/departments" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Image credits", href: "/image-credits" },
    ],
  },
];

export function Footer() {
  const { email, phone } = site.contact;
  return (
    <footer className="on-dark bg-navy text-ivory">
      <div className="wrap pb-10 pt-16 md:pt-20">
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[1.5fr_2fr]">
          <div className="max-w-md">
            <Logo />
            <p className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-gold">{site.tagline}</p>
            <p className="t-small mt-4 text-ivory/80">{site.intro}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h2 className="font-display text-base font-semibold">{c.title}</h2>
                <ul className="t-small mt-3">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-block py-1.5 text-ivory/80 underline-offset-4 hover:text-ivory hover:underline">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div>
              <h2 className="font-display text-base font-semibold">Contact</h2>
              <ul className="t-small mt-3 text-ivory/80">
                <li className="py-1.5">{email ? <a href={`mailto:${email}`} className="hover:underline">{email}</a> : <>Email: <Pending>to be added</Pending></>}</li>
                <li className="py-1.5">{phone ? <a href={`tel:${phone}`} className="hover:underline">{phone}</a> : <>Phone: <Pending>to be added</Pending></>}</li>
                {site.social.map((s) => (
                  <li key={s.href} className="py-1.5"><a href={s.href} rel="noopener" className="hover:underline">{s.label}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p className="t-small mt-16 border-t border-ivory/20 pt-6 text-ivory/80">
          © {new Date().getFullYear()} {site.name}. Courses are educational and do not replace medical, psychological or legal advice.
        </p>
      </div>
    </footer>
  );
}
