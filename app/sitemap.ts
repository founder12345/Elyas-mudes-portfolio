import { origin } from "../content/profile";
import { generateStaticParams } from "./[lang]/[[...path]]/page";
export default function sitemap() {
  return generateStaticParams().map(({ lang, path }) => ({
    url: [origin, lang, ...path].join("/"),
  }));
}
