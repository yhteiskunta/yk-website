import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Tietosuojaseloste",
  description: "Akateeminen yhteiskunta ry:n jäsenrekisterin tietosuojaseloste.",
};

const sections: { title: string; body: ReactNode }[] = [
  {
    title: "Rekisterinpitäjä",
    body: <p>Akateeminen Yhteiskunta ry (”Yhdistys”)</p>,
  },
  {
    title: "Rekisteristä vastaava henkilö",
    body: (
      <>
        <p>Rekisteristä vastaa Yhdistyksen hallituksen puheenjohtaja sekä varapuheenjohtaja.</p>
        <p>
          {/* Plain text with [ät] instead of @ (and no mailto:) to keep spam bots away */}
          Hallituksen puheenjohtajan tavoitat osoitteesta kane.sova[ät]gmail.com.
          <br />
          Hallituksen varapuheenjohtajan tavoitat osoitteesta aaron.e.aaltonen[ät]utu.fi.
        </p>
      </>
    ),
  },
  {
    title: "Henkilötietojen käsittelyn tarkoitus",
    body: (
      <>
        <p>
          Rekisterin käyttötarkoituksena on Yhdistyksen jäsenten (”Rekisteröity”) henkilötietojen
          ajantasainen hallinta jäsenyyden aikana, jäsenmaksulaskutus sekä tiedottaminen.
        </p>
        <p>Jäsenrekisteri toimii yhdistyslain 11 §:n mukaisena jäsenluettelona Yhdistyksen jäsenistä.</p>
        <p>
          Henkilötietojen käsittely perustuu Yhdistyksen lainsäädännölliseen velvoitteeseen ylläpitää
          jäsenrekisteriä.
        </p>
      </>
    ),
  },
  {
    title: "Käsiteltävät henkilötiedot",
    body: (
      <>
        <p>
          Rekisterissä käsitellään Rekisteröityjen henkilö- ja yhteystietoja sekä muita jäsenyyteen
          liittyviä tarpeellisia tietoja. Näitä tietoja ovat:
        </p>
        <ul className="marker-square list-disc pl-[1.2em] [&>li]:pl-1.5">
          <li>Rekisteröidyn täydellinen nimi;</li>
          <li>Rekisteröidyn kotipaikka;</li>
          <li>Rekisteröidyn sähköpostiosoite;</li>
          <li>TYY:n jäsenyys (kyllä tai ei);</li>
          <li>Jäsenyyden alkamisajankohta;</li>
          <li>Jäsenyyden kesto;</li>
          <li>Sähköisen viestinnän tunnistetiedot.</li>
        </ul>
        <p>
          Tapahtumien järjestämisen yhteydessä kerättävät tiedot kerätään tapahtumailmoittautumisen
          yhteydessä ja poistetaan heti, kun niiden säilyttäminen ei ole tapahtuman järjestämiseksi
          tarpeen. Maksullisten tapahtumien yhteydessä tiedot poistetaan, kun tapahtumien maksut on
          osallistujien toimesta suoritettu.
        </p>
      </>
    ),
  },
  {
    title: "Henkilötietojen suojaaminen ja tietoturva",
    body: (
      <>
        <p>
          Digitaalisesti käsiteltävät henkilötiedot on suojattu ja tallennettu Yhdistyksen
          järjestelmään, johon on rajattu pääsy vain Yhdistyksen hallituksen jäsenillä. Kyseisillä
          henkilöillä on käytössään henkilökohtaiset käyttäjätunnukset ja salasanat.
        </p>
        <p>Henkilötiedot on suojattu ulkopuoliselta käytöltä ja jäsentietojen käyttöä valvotaan.</p>
      </>
    ),
  },
  {
    title: "Tietojen siirtäminen ja luovuttaminen",
    body: (
      <>
        <p>Henkilötietoja ei luovuteta kolmansille osapuolille ilman henkilön suostumusta.</p>
        <p>Henkilötietoja voidaan siirtää jäsenrekisterin toteutuksesta vastaaville palveluntarjoajille.</p>
      </>
    ),
  },
  {
    title: "Henkilötietojen säilytysaika",
    body: (
      <p>
        Henkilötiedot säilytetään rekisterissä niin kauan kuin Rekisteröity on Yhdistyksen jäsen.
        Jäsenyyden päättymisen jälkeen tiedot poistetaan viipymättä.
      </p>
    ),
  },
  {
    title: "Rekisteröidyn oikeudet",
    body: (
      <>
        <p>
          Rekisteröidyllä on lähtökohtaisesti oikeus soveltuvan tietosuojalainsäädännön mukaisesti
          milloin tahansa:
        </p>
        <ul className="marker-square list-disc pl-[1.2em] [&>li]:pl-1.5">
          <li>saada tieto henkilötietojensa käsittelystä;</li>
          <li>
            saada pääsy omiin tietoihinsa ja tarkastaa itseään koskevat Yhdistyksen käsittelemät
            henkilötiedot;
          </li>
          <li>vaatia epätarkan ja virheellisen henkilötiedon oikaisua ja tietojen täydentämistä;</li>
          <li>vaatia henkilötietojensa poistamista;</li>
          <li>
            peruuttaa suostumuksensa ja vastustaa henkilötietojensa käsittelyä siltä osin kuin
            henkilötietojen käsittely perustuu rekisteröidyn suostumukseen;
          </li>
          <li>vaatia henkilötietojensa käsittelyn rajoittamista.</li>
        </ul>
        <p>
          Rekisteröidyn tulee esittää edellä mainitun oikeuden toteuttamista koskeva pyyntö
          Yhdistyksen hallitukselle tai sen puheenjohtajalle. Yhdistys voi pyytää rekisteröityä
          tarkentamaan pyyntöään kirjallisesti ennen pyynnön käsittelemistä. Yhdistys voi kieltäytyä
          pyynnön toteuttamisesta sovellettavassa laissa säädetyllä perusteella.
        </p>
      </>
    ),
  },
];

export default function Tietosuojaseloste() {
  return (
    <article className="mx-auto w-full max-w-narrow px-gutter pt-[clamp(48px,8vw,96px)] pb-[clamp(64px,10vw,120px)] text-[1.05rem]">
      <h1 className="mb-4 inline-block border-b border-fg pb-3.5 text-[clamp(1.6rem,4vw,2.2rem)] tracking-[0.3em] uppercase">
        Tietosuojaseloste
      </h1>
      <p className="mb-12 text-muted">Akateeminen Yhteiskunta ry · Voimassa 5.12.2026 alkaen</p>

      <ol className="space-y-10">
        {sections.map(({ title, body }, i) => (
          <li key={title}>
            <h2 className="mb-3 text-[0.95rem] tracking-[0.2em] uppercase">
              {i + 1}. {title}
            </h2>
            <div className="space-y-[1em]">{body}</div>
          </li>
        ))}
      </ol>
    </article>
  );
}
