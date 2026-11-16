import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { EMAIL } from "@/lib/site";
import perustajat from "../../../public/perustajat.webp";

export const metadata: Metadata = {
  title: "Toimijat",
  description: "Akateemisen yhteiskunnan toimijat ja hallituksen yhteystiedot.",
};

export default function Toimijat() {
  return (
    <article className="mx-auto w-full max-w-page px-gutter pt-[clamp(48px,8vw,96px)] pb-[clamp(64px,10vw,120px)]">
      <Reveal as="h1" className="mb-8 text-[clamp(2rem,4.5vw,2.8rem)]">
        Toimijat
      </Reveal>

      <Reveal as="figure" delay={0.1} className="mb-[clamp(56px,8vw,88px)]">
        <Image
          src={perustajat}
          alt="Akateemisen yhteiskunnan perustajajäsenet koolla pubissa"
          sizes="(max-width: 1040px) 100vw, 1040px"
          placeholder="blur"
          priority
          className="block h-auto w-full border border-line grayscale"
        />
        <figcaption className="mt-3 text-[0.9rem] text-muted italic">
          Akateemisen yhteiskunnan perustajajäsenet.
        </figcaption>
      </Reveal>

      <Reveal as="section" delay={0.2} className="border-t border-line pt-8">
        <h2 className="mb-3 text-2xl">Yhteystiedot</h2>
        <p className="text-muted">Yhteydenotot hallitukselle:</p>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-1 inline-block border-b border-muted text-[clamp(1.2rem,3vw,1.6rem)] font-bold wrap-anywhere no-underline hover:border-fg"
        >
          {EMAIL}
        </a>
      </Reveal>
    </article>
  );
}
