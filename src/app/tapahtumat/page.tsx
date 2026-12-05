import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { EMAIL, INSTAGRAM_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tapahtumat",
  description:
    "Akateemisen yhteiskunnan tapahtumat: UV-bileet, Ferrasitsit, Naulapeliturnaus, Kaliasturnaus, YK Wappu Open Air ja muuta.",
};

const events = [
  "Ferrasitsit",
  "Naulapeliturnaus",
  "Kaliasturnaus",
  "YK Wappu Open Air",
  "Halvan Kaljan -approt",
  "UV-bileet Q-talolla",
  "…sekä muuta!",
];

const link = "no-underline border-b border-muted hover:border-fg";

export default function Tapahtumat() {
  return (
    <article className="mx-auto w-full max-w-narrow px-gutter pt-[clamp(48px,8vw,96px)] pb-[clamp(64px,10vw,120px)] text-[1.05rem]">
      <Reveal
        as="h1"
        className="mb-12 inline-block border-b border-fg pb-3.5 text-[clamp(1.6rem,4vw,2.2rem)] tracking-[0.3em] uppercase"
      >
        Tapahtumat
      </Reveal>

      <Reveal as="p" delay={0.1} className="mb-[1.6em]">
        Järjestämme vuosittain useita tapahtumia niin omin voimin kuin yhdessä muiden turkulaisten
        opiskelijajärjestöjen kanssa.
      </Reveal>

      <Reveal
        as="blockquote"
        delay={0.15}
        className="mb-[3em] border-l-3 border-fg py-1 pl-7 text-muted italic"
      >
        Jos olet kiinnostunut yhteistyöstä, ota meihin huoletta yhteyttä sähköpostitse{" "}
        <a href={`mailto:${EMAIL}`} className={`${link} text-fg`}>
          {EMAIL}
        </a>
        .
      </Reveal>

      <Reveal as="h2" delay={0.2} className="mb-4 text-[0.95rem] tracking-[0.3em] uppercase">
        Tapahtumamme
      </Reveal>
      <Reveal as="ul" delay={0.25} className="marker-square mb-[2.4em] list-disc pl-[1.2em]">
        {events.map((e) => (
          <li key={e} className="py-0.75 pl-1.5">
            {e}
          </li>
        ))}
      </Reveal>

      <Reveal as="p" delay={0.3}>
        Lisää tapahtumistamme ja toiminnastamme löydät{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className={link}>
          Instagramistamme
        </a>
        .
      </Reveal>
    </article>
  );
}
