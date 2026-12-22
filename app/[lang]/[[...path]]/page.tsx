import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Mail,
  Layers,
  Activity,
  ScanLine,
  Orbit,
  MapPin,
} from "lucide-react";
import {
  type Lang,
  languages,
  availability as a,
  person,
  links,
  initiatives,
  experiences,
  achievements,
  writing,
  seo,
  origin,
} from "../../../content/profile";
import { projects, states, type Project } from "../../../content/projects";
import { Controls, Field } from "../../controls";
type Params = { lang: Lang; path?: string[] };
type Props = { params: Promise<Params> };
const pages = (l: Lang) => ({
  work: l === "en" ? "Work" : "Projets",
  about: l === "en" ? "About" : "À propos",
  experience: l === "en" ? "Experience" : "Parcours",
  contact: "Contact",
  ...(writing.length ? { writing: l === "en" ? "Writing" : "Articles" } : {}),
});
export const dynamicParams = false;
export function generateStaticParams() {
  return languages.flatMap((lang) =>
    [
      [],
      ...Object.keys(pages(lang)).map((x) => [x]),
      ...projects.map((p) => ["work", p.slug]),
    ].map((path) => ({ lang, path })),
  );
}
function info({ lang, path = [] }: Params) {
  const fr = lang === "fr",
    tr = (en: string, f: string) => (fr ? f : en),
    route = path.length ? "/" + path.join("/") : "",
    p = projects.find((x) => route === "/work/" + x.slug),
    nav = pages(lang),
    key = path[0],
    title = p?.name || nav[key as keyof typeof nav] || seo.title[lang];
  const desc =
    p?.summary[lang] ||
    (
      {
        about: person.education[lang],
        work: tr(
          "Selected projects in simulation, local software, health and video.",
          "Projets de simulation, logiciels locaux, santé et vidéo.",
        ),
        experience: tr(
          "Conditra, Conditra Hacks and hackathons in Paris.",
          "Conditra, Conditra Hacks et hackathons à Paris.",
        ),
        contact: a.open
          ? a.when[lang] + " · " + a.duration[lang]
          : tr("Contact Elyas", "Contacter Elyas"),
      } as Record<string, string>
    )[key] ||
    seo.intro[lang];
  return { fr, tr, route, p, nav, key, title, desc };
}
export async function generateMetadata({ params }: Props) {
  const q = await params,
    { title, desc, route } = info(q),
    url = "/" + q.lang + route,
    full = title + " — " + person.name;
  return {
    title: full,
    description: desc,
    alternates: {
      canonical: url,
      languages: { en: "/en" + route, fr: "/fr" + route },
    },
    openGraph: {
      title: full,
      description: desc,
      url,
      locale: q.lang === "en" ? "en_GB" : "fr_FR",
      images: ["/share.jpg"],
    },
    twitter: { card: "summary_large_image", images: ["/share.jpg"] },
  };
}
function Card({ p, l }: { p: Project; l: Lang }) {
  const Icon =
    (
      {
        nexus: Orbit,
        sync: Layers,
        signal: Activity,
        "hidden-ads": ScanLine,
      } as Record<string, typeof Orbit>
    )[p.slug] || Layers;
  return (
    <Link
      prefetch={false}
      className={"card " + p.slug}
      href={"/" + l + "/work/" + p.slug}
    >
      <div className="copy">
        <div className="eyebrow flex items-center gap-3">
          <Icon size={20} />
          {p.category[l]}
        </div>
        <h3>{p.name}</h3>
        <p>{p.summary[l]}</p>
        <span className="case">
          {l === "en" ? "View case study" : "Voir le projet"}{" "}
          <ArrowUpRight size={17} />
        </span>
      </div>
      <div className="art" aria-hidden>
        {p.slug !== "nexus" && <Icon strokeWidth={0.65} />}
      </div>
    </Link>
  );
}
export default async function Page({ params }: Props) {
  const q = await params,
    l = q.lang,
    { fr, tr, route, p, nav, key, title, desc } = info(q),
    home = "/" + l;
  if (key && !p && !Object.hasOwn(nav, key)) notFound();
  const navigation = (
    <nav>
      {Object.entries(nav).map(([k, v]) => (
        <Link
          prefetch={false}
          aria-current={k === key ? "page" : undefined}
          href={home + "/" + k}
          key={k}
        >
          {v}
        </Link>
      ))}
    </nav>
  );
  const brand = (
    <Link
      prefetch={false}
      className="brand inline-flex items-center gap-2.5"
      href={home}
    >
      <svg viewBox="0 0 32 30" width="31" aria-hidden>
        <path
          fill="currentColor"
          d="M7 3h25l-4 6H3zm-2 9h21l-4 6H1zm-1 9h24l-4 6H0z"
        />
      </svg>
      {person.name}
    </Link>
  );
  const contact = (
    <Link prefetch={false} className="button" href={home + "/contact"}>
      <Mail size={17} />
      {tr("Get in touch", "Me contacter")}
    </Link>
  );
  const orgs = (
    <div className="orgs grid md:grid-cols-2 gap-10">
      {initiatives.map((i) => (
        <article key={i.name}>
          <a className="flex items-center gap-3" href={i.url}>
            <Image
              width={40}
              height={40}
              src={"/" + i.image + "-logo.svg"}
              alt=""
            />
            {i.name}
            <ArrowUpRight size={17} />
          </a>
          <p>{i.copy[l]}</p>
        </article>
      ))}
    </div>
  );
  const cards = (
    <div className="cards">
      {projects.map((x) => (
        <Card p={x} key={x.slug} l={l} />
      ))}
    </div>
  );
  const json = {
    "@context": "https://schema.org",
    "@type": p ? "CreativeWork" : "Person",
    name: p?.name || person.name,
    url: origin + home + route,
    description: p ? desc : seo.intro[l],
    ...(!p ? {} : { inLanguage: l }),
  };
  return (
    <>
      <a href="#main" className="skip">
        {tr("Skip to content", "Aller au contenu")}
      </a>
      <header>
        <div className="wrap flex items-center justify-between">
          {brand}
          {navigation}
          <Controls fr={fr} route={route} nav={navigation} />
        </div>
      </header>
      <main id="main">
        {(!key || p || key === "about") && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(json).replace(/</g, "\\u003c"),
            }}
          />
        )}
        {!key ? (
          <>
            <section className="hero">
              <Field />
              <div className="wrap relative">
                <div className="heroText">
                  {a.open && (
                    <Link
                      prefetch={false}
                      href={home + "/contact"}
                      className="available"
                    >
                      <i />
                      {a.label[l]}
                    </Link>
                  )}
                  <h1>
                    {person.name}
                    <span>.</span>
                  </h1>
                  <h2>
                    {tr(
                      "Founder & technology builder",
                      "Fondateur et développeur",
                    )}
                  </h2>
                  <p>
                    {tr("Founder of ", "Fondateur de ")}
                    <Link prefetch={false} href={home + "/experience"}>
                      Conditra
                    </Link>
                    {tr(" and ", " et ")}
                    <Link prefetch={false} href={home + "/experience"}>
                      Conditra Hacks
                    </Link>
                    {tr(
                      ". Based in Paris, I build software and explore AI, robotics and autonomous systems.",
                      ". À Paris, je développe des logiciels et j’explore l’IA, la robotique et les systèmes autonomes.",
                    )}
                  </p>
                  <div className="actions flex flex-wrap gap-3">
                    <a className="button primary" href="#work">
                      {tr("Explore my work", "Mes projets")}
                      <ArrowDown size={17} />
                    </a>
                    {contact}
                  </div>
                  {(links.github || links.linkedin) && (
                    <div className="mt-5 flex gap-5">
                      {[links.github, links.linkedin].map(
                        (url, i) =>
                          url && (
                            <a className="back" key={url} href={url}>
                              {i ? "LinkedIn" : "GitHub"}
                              <ArrowUpRight size={14} />
                            </a>
                          ),
                      )}
                    </div>
                  )}
                </div>
              </div>
            </section>
            <div className="wrap">
              <section className="blockSection" id="work">
                <div className="sectionHead">
                  <h2>{tr("Selected work", "Projets choisis")}</h2>
                  <Link prefetch={false} href={home + "/work"}>
                    {tr("View all work", "Tous les projets")}
                    <ArrowRight size={16} />
                  </Link>
                </div>
                {cards}
              </section>
              <section className="blockSection">
                <div className="sectionHead">
                  <h2>{tr("Initiatives", "Initiatives")}</h2>
                  <Link prefetch={false} href={home + "/experience"}>
                    {nav.experience}
                    <ArrowRight size={16} />
                  </Link>
                </div>
                {orgs}
              </section>
            </div>
          </>
        ) : (
          <div className="wrap inner">
            {p ? (
              <>
                <Link prefetch={false} className="back" href={home + "/work"}>
                  <ArrowLeft size={16} />
                  {nav.work}
                </Link>
                <article className="study">
                  <div className="eyebrow">
                    {states[p.status][l]} / {p.category[l]}
                  </div>
                  <h1>{p.name}</h1>
                  <p className="lead">{desc}</p>
                  <div className="flex gap-2 flex-wrap">
                    {p.tech.map((x) => (
                      <span className="tag" key={x}>
                        {x}
                      </span>
                    ))}
                  </div>
                  <h2>{p.question[l]}</h2>
                  <p>{p.details[0][l]}</p>
                  <figure>
                    <figcaption className="eyebrow">
                      {p.slug === "nexus"
                        ? tr(
                            "Simulation tick · v2.5 · simplified",
                            "Tour de simulation · v2.5 · simplifié",
                          )
                        : tr("Product flow", "Parcours utilisateur")}
                    </figcaption>
                    <ol>
                      {p.steps.map((s) => (
                        <li key={s.en}>{s[l]}</li>
                      ))}
                    </ol>
                  </figure>
                  {p.details.slice(1).map((d) => (
                    <p key={d.en}>{d[l]}</p>
                  ))}
                  {p.slug === "nexus" && (
                    <figure>
                      <Image
                        src="/nexus-preview.webp"
                        alt={tr(
                          "NEXUS demo with agent map and experiment controls",
                          "Démo NEXUS avec carte et paramètres",
                        )}
                        width={1100}
                        height={660}
                        unoptimized
                      />
                      <figcaption>
                        {tr(
                          "Conditra’s interactive demo. The displayed metrics are illustrative.",
                          "Démo interactive de Conditra. Les chiffres affichés sont illustratifs.",
                        )}
                      </figcaption>
                    </figure>
                  )}
                  <h2>{tr("My role", "Mon rôle")}</h2>
                  <p>
                    {p.role?.[l] ||
                      tr(
                        "[To confirm] Individual responsibilities on this project.",
                        "[À préciser] Mes responsabilités dans ce projet.",
                      )}
                  </p>
                  {!p.tech.length && (
                    <p>
                      {tr(
                        "[To confirm] Technical stack.",
                        "[À préciser] Technologies utilisées.",
                      )}
                    </p>
                  )}
                  <h2>{tr("Design takeaway", "Enseignement")}</h2>
                  <p>{p.lesson[l]}</p>
                  {[p.demo, p.repo].map(
                    (url, i) =>
                      url && (
                        <a className="button" href={url} key={url}>
                          {i ? "GitHub" : tr("Demo", "Démo")}
                          <ArrowUpRight size={17} />
                        </a>
                      ),
                  )}
                  <Link
                    prefetch={false}
                    className="next"
                    href={
                      home +
                      "/work/" +
                      projects[(projects.indexOf(p) + 1) % projects.length].slug
                    }
                  >
                    {tr("Next project", "Projet suivant")} <ArrowRight />
                  </Link>
                </article>
              </>
            ) : (
              <>
                <h1>
                  {title}
                  <span>.</span>
                </h1>
                {key === "work" && cards}
                {key === "about" && (
                  <>
                    <article className="study bio">
                      <div className="back">
                        <MapPin size={16} />
                        {person.city}, France
                      </div>
                      {[person.education, person.bio, person.goal].map((x) => (
                        <p key={x.en}>{x[l]}</p>
                      ))}
                      {contact}
                    </article>
                  </>
                )}
                {key === "experience" && (
                  <>
                    <h2>{tr("Founder", "Fondateur")}</h2>
                    {orgs}
                    <h2>{tr("Projects & events", "Projets et événements")}</h2>
                  </>
                )}
                {(key === "writing" || key === "experience") &&
                  (key === "writing"
                    ? writing
                    : [...experiences, ...achievements]
                  ).map((e) => (
                    <article className="row" key={e.title}>
                      <div className="eyebrow">{e.date[l]}</div>
                      <div>
                        <h3>{e.title}</h3>
                        <p>{e.copy[l]}</p>
                      </div>
                    </article>
                  ))}
                {key === "contact" && (
                  <div className="contact grid md:grid-cols-2 gap-12">
                    <div>
                      <h2>{person.name} · Paris</h2>
                      <p>{seo.intro[l]}</p>
                      {projects.map((x) => (
                        <Link
                          prefetch={false}
                          key={x.slug}
                          href={home + "/work/" + x.slug}
                        >
                          {x.name}
                          <ArrowUpRight size={16} />
                        </Link>
                      ))}
                    </div>
                    <div>
                      {a.open && (
                        <>
                          <div className="available">
                            <i />
                            {a.label[l]}
                          </div>
                          <h2>{a.when[l]}</h2>
                          <strong>{a.duration[l]}</strong>
                          <p>{a.focus[l]}</p>
                        </>
                      )}
                      <a
                        className="button primary"
                        href={
                          links.email ? "mailto:" + links.email : links.contact
                        }
                      >
                        {links.email ||
                          tr("Contact via Conditra", "Contacter via Conditra")}
                        <ArrowUpRight size={16} />
                      </a>
                      {Object.entries({
                        GitHub: links.github,
                        LinkedIn: links.linkedin,
                        CV: links.cv,
                      }).map(
                        ([k, url]) =>
                          url && (
                            <a key={k} href={url}>
                              {k}
                              <ArrowUpRight size={15} />
                            </a>
                          ),
                      )}
                      {(!links.github || !links.linkedin || !links.email) && (
                        <small>
                          {[
                            !links.email && "Email",
                            !links.github && "GitHub",
                            !links.linkedin && "LinkedIn",
                          ]
                            .filter(Boolean)
                            .join(" · ")}{" "}
                          {tr("[pending approval]", "[à valider]")}
                        </small>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-5">
        {brand}
        {key !== "contact" && contact}
        <a href="#main">
          {tr("Back to top", "Retour en haut")}
          <ArrowUp size={15} />
        </a>
      </footer>
    </>
  );
}
