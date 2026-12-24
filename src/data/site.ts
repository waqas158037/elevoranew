/**
 * Everything brand-wide that Elevora Global still has to confirm lives here.
 * `null` means "not supplied yet": the site shows a marked placeholder, or leaves the item out.
 */
export const site = {
  name: "Elevora Global",
  tagline: "The Art of Becoming Better.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  description:
    "Elevora Global offers online learning in communication, professional skills, well-being education, everyday life skills and Islamic studies.",
  intro:
    "Elevora Global is an online learning and human development platform for people who want to know more, communicate better and live with greater intention.",
  mission:
    "To make high-quality learning and personal development accessible, helping individuals strengthen their knowledge, communication, emotional awareness, spiritual understanding, professional abilities, and everyday life skills.",
  /** Set to "/brand/logo.svg" (a light version for navy backgrounds) once the official file is supplied. */
  logo: null as string | null,
  contact: {
    email: null as string | null,
    phone: null as string | null,
    whatsapp: null as string | null,
    address: null as string | null,
    hours: null as string | null,
  },
  social: [] as { label: string; href: string }[],
};

export const pillars = [
  { id: "learning", title: "Learning", text: "Practical and accessible education that carries on through life." },
  { id: "growth", title: "Growth", text: "Skills, confidence and discipline, built steadily." },
  { id: "well-being", title: "Well-being", text: "Emotional awareness, encouraged and taken seriously." },
  { id: "meaning", title: "Meaning", text: "Room for values and for living with purpose." },
  { id: "empowerment", title: "Empowerment", text: "Knowledge applied where it counts, in everyday life." },
] as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Departments", href: "/departments", menu: true },
  { label: "Free Courses", href: "/free-courses" },
  { label: "E-books", href: "/e-books" },
  { label: "Contact", href: "/contact" },
];
