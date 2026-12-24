/**
 * Interim photography, all CC BY 2.0, toned with the brand colours. Credits appear on /image-credits.
 * To replace a picture, put the new file in /public/images and update its entry here.
 */
export interface SiteImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Which part to keep when the picture is cropped (CSS object-position). */
  position?: string;
  credit?: { title: string; author: string; source: string };
}

const image = <T extends Record<string, SiteImage>>(all: T) => all;

export const images = image({
  "hero-learn": {
    src: "/images/hero-learn.jpg", width: 1024, height: 683,
    alt: "A reader standing between library shelves with an open book",
    credit: { title: "_MG_0889", author: "rogintakesphotos", source: "https://www.flickr.com/photos/111990164@N05/11899153385" },
  },
  "hero-grow": {
    src: "/images/hero-grow.jpg", width: 1024, height: 683,
    alt: "A person leaning over a desk, writing by hand",
    credit: { title: "Studio", author: "Dmitry Barsky", source: "https://www.flickr.com/photos/dbarsky/4444298851" },
  },
  "hero-become": {
    src: "/images/hero-become.jpg", width: 1024, height: 1024,
    alt: "A person sitting by a lake, stretching both arms towards the sky",
    credit: { title: "Untitled", author: "Khánh Hmoong", source: "https://www.flickr.com/photos/hmoong/20561095320" },
  },
  "intro": {
    src: "/images/intro.jpg", width: 1024, height: 683,
    alt: "Two students seen from behind, reading together in a library",
    credit: { title: "RS3J2625", author: "Miller Center", source: "https://www.flickr.com/photos/miller_center/14411524439" },
  },
  "terraces": {
    src: "/images/terraces.jpg", width: 1024, height: 768,
    alt: "Stone terraces rising up a mountainside in morning light",
    credit: { title: "Machu Picchu", author: "Cyril Bèle", source: "https://www.flickr.com/photos/kanjiroushi/511082696" },
  },
  "stairwell": {
    src: "/images/stairwell.jpg", width: 1024, height: 683,
    alt: "A spiral staircase seen from above",
    credit: { title: "The Monument, London 18-08-10", author: "Dave Catchpole", source: "https://www.flickr.com/photos/yaketyyakyak/4938613627" },
  },
  "free-courses": {
    src: "/images/free-courses.jpg", width: 683, height: 1024,
    alt: "A person reaching for a book on a tall bookshelf",
    credit: { title: "Alma at the Bookstore", author: "Adan Garcia", source: "https://www.flickr.com/photos/adangarcia/2445916133" },
  },
  "mind-sciences": {
    src: "/images/mind-sciences.jpg", width: 1024, height: 683,
    alt: "A single young tree in front of a misty valley",
    credit: { title: "100/90: Lone tree", author: "Loren Kerns", source: "https://www.flickr.com/photos/lorenkerns/15971569329" },
  },
  "professional-growth": {
    src: "/images/professional-growth.jpg", width: 1024, height: 680,
    alt: "Colleagues in discussion around a meeting table",
    credit: { title: "Irish Delegation at Austrian Parliament", author: "Jessi Lintl", source: "https://www.flickr.com/photos/131627891@N03/18039824268" },
  },
  "life-courses": {
    src: "/images/life-courses.jpg", width: 1024, height: 682,
    alt: "A walker standing on a ridge with mountains behind",
    credit: { title: "brian with mt. olympus, olympic national park", author: "((brian))", source: "https://www.flickr.com/photos/brian-m/168663801/" },
  },
  "e-books": {
    src: "/images/e-books.jpg", width: 1024, height: 610,
    alt: "Open books resting against a row of old volumes",
    credit: { title: "Livres Ouverts", author: "martingreffe", source: "https://www.flickr.com/photos/splinter66/3999757899" },
  },
  "library": {
    src: "/images/library.jpg", width: 1024, height: 681,
    alt: "A long aisle between library shelves",
    credit: { title: "14", author: "Cofrin Library", source: "https://www.flickr.com/photos/cofrin_library/4093454459" },
  },
  "quran-surah-tafseer": {
    src: "/images/quran-surah-tafseer.jpg", width: 1024, height: 681,
    alt: "A tiled mosque courtyard with a tall arched entrance",
    credit: { title: "Center of the Mosque", author: "Jim Kelly", source: "https://www.flickr.com/photos/pthread/4072193227" },
  },
  "communication-skills": {
    src: "/images/communication-skills.jpg", width: 1024, height: 683,
    alt: "Two people talking on a park bench",
    credit: { title: "coto_adultos_web_27", author: "Diverbo Idiomas", source: "https://www.flickr.com/photos/puebloinglesfotos/14940011119" },
  },
  "self-care": {
    src: "/images/self-care.jpg", position: "50% 72%", width: 681, height: 1024,
    alt: "Seedlings growing in small tins on a windowsill",
    credit: { title: "A Moment in Time - 11am EST 5/2/2010", author: "Dov Harrington", source: "https://www.flickr.com/photos/idovermani/4570852929" },
  },
  "spoken-english-practice": {
    src: "/images/spoken-english-practice.jpg", width: 1024, height: 680,
    alt: "Two people in conversation across a desk",
    credit: { title: "Planaltina ganha núcleo jurídico da Defensoria Pública", author: "Agência Brasília", source: "https://www.flickr.com/photos/agenciabrasilia/20769002938" },
  },
  "nlp-practitioner": {
    src: "/images/nlp-practitioner.jpg", width: 1024, height: 768,
    alt: "A labyrinth path painted in concentric curves",
    credit: { title: "Near Division", author: "thekirbster", source: "https://www.flickr.com/photos/kirbyurner/16311187092" },
  },
  "hypnotherapy": {
    src: "/images/hypnotherapy.jpg", position: "50% 92%", width: 682, height: 1024,
    alt: "The Milky Way above a dark lake",
    credit: { title: "Starry night #nightphotography #longexposure #milkyway #galaxy #vancouver #nightsky #porteaucove", author: "Haroon Bux", source: "https://www.flickr.com/photos/haroonbux/15257360521" },
  },
  "emotional-well-being": {
    src: "/images/emotional-well-being.jpg", width: 1024, height: 656,
    alt: "A line of trees in soft fog",
    credit: { title: "Mothers Day Trip", author: "pulaw", source: "https://www.flickr.com/photos/pulaw/7191259764" },
  },
  "stress-anxiety-depression": {
    src: "/images/stress-anxiety-depression.jpg", width: 1024, height: 768,
    alt: "A path curving through a misty park",
    credit: { title: "Rooksdown in the mist", author: "Charles D P Miller", source: "https://www.flickr.com/photos/cdpm/6368383163" },
  },
  "english-communication": {
    src: "/images/english-communication.jpg", width: 1024, height: 768,
    alt: "A group in discussion around a long table",
    credit: { title: "Moodlemoot Cáceres - 09", author: "Fundación CENATIC Centro Nacional de Referencia de Aplicación de las TIC basadas en fuentes abiertas", source: "https://www.flickr.com/photos/cenatic/3438774088" },
  },
  "spoken-english": {
    src: "/images/spoken-english.jpg", width: 1024, height: 683,
    alt: "Headphones resting on a table",
    credit: { title: "Sony MDR-Z900", author: "Sig.", source: "https://www.flickr.com/photos/sigwyg20/1403422538" },
  },
  "english-writing": {
    src: "/images/english-writing.jpg", width: 1024, height: 768,
    alt: "A pen lying on a lined notebook",
    credit: { title: "Special Pen!", author: "Matt Seppings", source: "https://www.flickr.com/photos/chumpolo/5326919558" },
  },
  "ielts-preparation": {
    src: "/images/ielts-preparation.jpg", width: 1024, height: 683,
    alt: "People writing at a shared table",
    credit: { title: "Participants Working", author: "Robert Higgins", source: "https://www.flickr.com/photos/roberthiggins/3913736037" },
  },
  "english-for-business": {
    src: "/images/english-for-business.jpg", width: 1024, height: 765,
    alt: "Three colleagues planning at a whiteboard",
    credit: { title: "UX Design Jam 2: team brainstorm", author: "Rob Enslin", source: "https://www.flickr.com/photos/doos/5482745499" },
  },
  "creative-writing": {
    src: "/images/creative-writing.jpg", width: 1024, height: 681,
    alt: "A vintage typewriter",
    credit: { title: "arabic typewriter", author: "matýsek", source: "https://www.flickr.com/photos/mdclxvi/1223880092" },
  },
  "public-speaking": {
    src: "/images/public-speaking.jpg", width: 1024, height: 768,
    alt: "An audience listening to a speaker at a lectern",
    credit: { title: "MLK STOP and Poster Session 2010 060", author: "Siena College", source: "https://www.flickr.com/photos/35409676@N08/4296323024" },
  },
  "disciplined-person": {
    src: "/images/disciplined-person.jpg", width: 1024, height: 768,
    alt: "Long shadows of people walking in low sun",
    credit: { title: "Long Shadows In Helsinki", author: "Niels Heidenreich", source: "https://www.flickr.com/photos/schoschie/8821808" },
  },
  "goal-setting": {
    src: "/images/goal-setting.jpg", width: 1024, height: 765,
    alt: "A planner open at a blank page with a wooden pen",
    credit: { title: "My New Scribble Stick", author: "notnef", source: "https://www.flickr.com/photos/fentonetal/10918184674" },
  },
  "managing-relationships": {
    src: "/images/managing-relationships.jpg", width: 1024, height: 683,
    alt: "Two people holding hands",
    credit: { title: "AJ & Dana", author: "Shaun Anyi", source: "https://www.flickr.com/photos/shaunanyi/10896120936" },
  },
  "work-life-balance": {
    src: "/images/work-life-balance.jpg", width: 1024, height: 768,
    alt: "A desk beside bright corner windows",
    credit: { title: "casa cosper", author: "kevin slavin", source: "https://www.flickr.com/photos/slavin_fpo/194464243" },
  },
  "time-management": {
    src: "/images/time-management.jpg", width: 1024, height: 1024,
    alt: "Three clocks on a wooden table",
    credit: { title: "What time is it? #arbitrageatparis", author: "Paris on Ponce & Le Maison Rouge", source: "https://www.flickr.com/photos/parisonponce/13896891877" },
  },
  "five-am-club": {
    src: "/images/five-am-club.jpg", width: 1024, height: 680,
    alt: "An alarm clock and its shadow",
    credit: { title: "The time I kill is killing me.", author: "Maryam Abdulghaffar مريم عبدالغفار", source: "https://www.flickr.com/photos/mel7ares/6315764782" },
  },
});

export type ImageId = keyof typeof images;
