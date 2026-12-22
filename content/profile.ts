export const languages = ["en", "fr"] as const;
export type Lang = (typeof languages)[number];
export type Copy = Record<Lang, string>;
export const t = (en: string, fr: string): Copy => ({ en, fr });
export const person = {
  name: "Elyas",
  city: "Paris",
  education: t(
    "I study in a bilingual environment in Paris. I’m interested in how a program moves from making decisions in a simulation to acting in the physical world.",
    "Je suis un cursus bilingue à Paris. Je m’intéresse au passage entre les décisions prises en simulation et les actions d’un robot dans le monde physique.",
  ),
  bio: t(
    "I founded Conditra to test software ideas and Conditra Hacks to build alongside other students. At a hackathon, I like having to choose the one part of an idea that we can actually put in front of someone by the end of the day.",
    "J’ai fondé Conditra pour tester des idées de logiciels et Conditra Hacks pour créer avec d’autres élèves. En hackathon, j’aime devoir choisir la partie d’une idée que l’on peut vraiment montrer à quelqu’un à la fin de la journée.",
  ),
  goal: t(
    "I want to build a company around a useful product. For now, I’m exploring AI, robotics and the software that connects perception to action.",
    "J’aimerais créer une entreprise autour d’un produit utile. Pour l’instant, j’explore l’IA, la robotique et les logiciels qui relient perception et action.",
  ),
};
export const links = {
  email: "",
  linkedin: "",
  github: "",
  cv: "",
  studio: "https://conditrawebsite.vercel.app",
  hacks: "https://conditrawebsite.vercel.app/hacks",
  contact: "https://conditrawebsite.vercel.app/contact",
};
export const availability = {
  open: true,
  label: t("Open to internships", "Disponible pour un stage"),
  when: t("Summer 2027", "Été 2027"),
  duration: t("Three weeks, flexible dates", "Trois semaines, dates flexibles"),
  focus: t(
    "I’m looking for a team working on robotics, AI or software engineering. I’m especially interested in early-stage technology startups.",
    "Je cherche une équipe qui travaille en robotique, en IA ou en génie logiciel. Les jeunes startups technologiques m’intéressent particulièrement.",
  ),
};
export const origin = (process.env.SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);
export const seo = {
  title: t(
    "Founder & technology builder",
    "Fondateur et créateur de logiciels",
  ),
  intro: t(
    "Founder of Conditra and Conditra Hacks. Based in Paris, building software and exploring AI, robotics and autonomous systems.",
    "Fondateur de Conditra et Conditra Hacks. À Paris, je développe des logiciels et j’explore l’IA, la robotique et les systèmes autonomes.",
  ),
};
export const initiatives = [
  {
    name: "Conditra",
    image: "conditra",
    url: links.studio,
    copy: t(
      "I founded this independent technology studio to investigate problems, test ideas with potential users and build software prototypes.",
      "J’ai fondé ce studio technologique indépendant pour étudier des problèmes, tester des idées auprès d’utilisateurs potentiels et créer des prototypes.",
    ),
  },
  {
    name: "Conditra Hacks",
    image: "conditra-hacks",
    url: links.hacks,
    copy: t(
      "I bring students in Paris together to form teams, build projects and compete in hackathons through this selective, student-led collective.",
      "Je rassemble des élèves à Paris au sein de ce collectif sélectif géré par des jeunes pour former des équipes, développer des projets et participer à des hackathons.",
    ),
  },
];
export type Entry = { date: Copy; title: string; copy: Copy };
export const experiences: Entry[] = [
  {
    date: t("Dec 12, 2026", "12 déc. 2026"),
    title: "Longevity Hackathon",
    copy: t(
      "Our team developed and pitched SIGNAL Health, a prototype for preparing for a medical appointment.",
      "Notre équipe a développé et présenté SIGNAL Health, un prototype pour préparer une consultation médicale.",
    ),
  },
  {
    date: t("Nov 21–22, 2026", "21–22 nov. 2026"),
    title: "European AI Championship Paris",
    copy: t(
      "Our team participated in the 24-hour Paris regional round.",
      "Notre équipe a participé à l’étape régionale de Paris, une épreuve de 24 heures.",
    ),
  },
  {
    date: t("Nov 7, 2026", "7 nov. 2026"),
    title: "Hack the Feed",
    copy: t(
      "A teammate and I built and pitched Hidden Ads at Oriane and Albert School’s AI video hackathon.",
      "Avec un coéquipier, j’ai développé et présenté Hidden Ads au hackathon vidéo et IA d’Oriane et Albert School.",
    ),
  },
];
export const achievements: Entry[] = [];
export const writing: Entry[] = [];
