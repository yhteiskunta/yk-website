import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center px-gutter pt-10 pb-20 text-center">
      <Reveal>
        <Image
          src="/logo.png"
          alt="Akateemisen yhteiskunnan tunnus: narrinhattu, miekka ja kirjaimet Y ja K"
          width={828}
          height={1216}
          priority
          className="h-[clamp(220px,44vh,420px)] w-auto"
        />
      </Reveal>
      <Reveal as="h1" delay={0.15} className="mt-12 max-w-[22ch] text-[clamp(1.7rem,4vw,2.6rem)]">
        Akateeminen yhteiskunta ry
      </Reveal>
      <Reveal
        delay={0.3}
        className="mx-auto mt-8 max-w-152 space-y-[1em] border-t border-line pt-7 text-[1.05rem]"
      >
        <p>Akateeminen yhteiskunta ry on Turun yliopiston ylioppilaskunnan (TYY) alainen järjestö.</p>
        <p className="text-muted">
          Yhdistyksen tarkoituksena on edistää opiskelijoiden yhteisöllisyyttä ja vaalia ja kehittää
          opiskelijakulttuuria ja akateemisia perinteitä Turussa.
        </p>
      </Reveal>
    </section>
  );
}
