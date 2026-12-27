/* Jeden zdroj údajov pre príležitosti, projekty a miestne aktivity.
   Texty sú vždy v oboch jazykoch: {sk: "...", en: "..."}. Vypĺňajte len overené údaje,
   prázdne položky sa na webe nezobrazia. */
window.UL_DATA = {

  /* Prihlasovanie je otvorené, len keď je vyplnené applyUrl aj deadline a termín ešte neuplynul.
     opens a deadline sú v čase Europe/Bratislava vo formáte "2027-03-15T23:59". */
  opportunities: [
    {
      id: "white-rainbow",
      title: { sk: "Tréningový kurz „WHITE RAINBOW“", en: "Training course “WHITE RAINBOW”" },
      type: { sk: "Tréningový kurz Erasmus+", en: "Erasmus+ training course" },
      dates: { sk: "4. – 13. decembra 2026", en: "4–13 December 2026" },
      place: { sk: "Sărata-Monteoru a Buzău, Rumunsko", en: "Sărata-Monteoru and Buzău, Romania" },
      role: { sk: "vysielajúca organizácia", en: "sending organisation" },
      organiser: "Fundația pentru Tineret Buzău",
      uplinkPlaces: 2,
      totalPeople: null,
      opens: "",
      deadline: "2026-10-12T23:59",
      applyUrl: "",
      detailUrl: "/opportunities/white-rainbow/"
    }
  ],

  /* scope: "international" alebo "local". published: true až po schválení reportu. */
  projects: [
    {
      id: "white-rainbow",
      published: true,
      scope: "international",
      title: "White Rainbow",
      type: { sk: "Medzinárodný vzdelávací kurz Erasmus+", en: "International Erasmus+ training course" },
      dates: { sk: "4. – 13. decembra 2026", en: "4–13 December 2026" },
      place: { sk: "Sărata-Monteoru a Buzău, Rumunsko", en: "Sărata-Monteoru and Buzău, Romania" },
      organiser: "Fundația pentru Tineret Buzău",
      role: { sk: "vysielajúca organizácia", en: "sending organisation" },
      uplinkPeople: 2,
      totalPeople: 31,
      summary: {
        sk: "Kurz organizovala Fundația pentru Tineret Buzău. UpLink Slovakia sprostredkoval účasť dvom účastníčkam zo Slovenska. Na celom kurze sa stretlo 31 ľudí z 15 krajín. Venovali sa duševnej pohode a prevencii závislostí. V malých tímoch pripravovali a viedli vlastné workshopy.",
        en: "Fundația pentru Tineret Buzău organised the course. UpLink Slovakia helped two participants from Slovakia take part. The course brought together 31 people from 15 countries to explore mental wellbeing and addiction prevention. Participants designed and led their own workshops in small teams."
      },
      image: {
        src: "/images/wr-slovak-evening.webp", w: 900, h: 1200,
        alt: {
          sk: "Dve účastníčky za stolom so slovenskými vlajkami a sladkosťami na interkultúrnom večeri",
          en: "Two participants behind a table with Slovak flags and sweets at an intercultural evening"
        }
      },
      euFunding: true,
      outputUrl: "",
      reportUrl: "/completed-projects/white-rainbow/"
    }
  ],

  /* Sekcia „Čo sme vyskúšali“ sa ukáže až po pridaní prvého záznamu s published: true.
     Príklad (hodnoty sú len ukážka štruktúry, nekopírujte ich na web):
     {
       published: false,
       date: {sk: "", en: ""}, place: {sk: "", en: ""}, role: {sk: "", en: ""},
       impulse: {sk: "", en: ""},   podnet od mladých
       output:  {sk: "", en: ""},   ukážka výstupu
       change:  {sk: "", en: ""},   čo sa zmenilo po pripomienke
       status:  {sk: "", en: ""},   stav po niekoľkých týždňoch
       reportUrl: ""
     } */
  activities: []
};
