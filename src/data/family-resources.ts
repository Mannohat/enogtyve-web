// Resources for the "Bitcoin for families" page (/da/faellesskab/familie and
// /en/community/family). Both pages render this list, so a resource added here
// shows up in both languages. Logos live in public/images/logos/ and are shown
// on a light tile, so dark logos read fine on the dark site.

type Text = { da: string; en: string };

export interface FamilyResource {
  name: string;
  url: string;
  logo: string;
  /** Card accent colour, taken from the project's own branding */
  accent: string;
  age: Text;
  kind: Text;
  cost: Text;
  /** Languages the resource itself is available in */
  languages: Text;
  description: Text;
}

// Sorted by age, youngest first. Ties go to the narrower age range; resources
// without a clear age range ("Kids & teens") come last.
export const familyResources: FamilyResource[] = [
  {
    name: "Hope With Bitcoin",
    url: "https://hopewithbitcoin.org/en?ref=enogtyve",
    logo: "/images/logos/hopewithbitcoin.svg",
    accent: "#ffc83d",
    age: { da: "4–10 år", en: "Ages 4–10" },
    kind: { da: "Printbare bøger", en: "Printable books" },
    cost: { da: "Betales med Lightning", en: "Paid with Lightning" },
    languages: { da: "engelsk, fransk, spansk, russisk", en: "English, French, Spanish, Russian" },
    description: {
      da: "En ABC-skrivebog og en malebog om bitcoin som PDF, du printer derhjemme. Salget støtter Hope With Bitcoins arbejde for børn i Benin.",
      en: "An A to Z writing book and a coloring book about bitcoin, as PDFs you print at home. Sales support Hope With Bitcoin's work for children in Benin.",
    },
  },
  {
    name: "Lightning Piggy",
    url: "https://lightningpiggy.com?ref=enogtyve",
    logo: "/images/logos/lightningpiggy.svg",
    accent: "#ff78ba",
    age: { da: "4–100 år", en: "Ages 4–100" },
    kind: { da: "Sparegris", en: "Piggy bank" },
    cost: { da: "Byg selv eller køb", en: "Build or buy" },
    languages: { da: "engelsk (skærmteksterne også på dansk)", en: "English (display texts also in Danish)" },
    description: {
      da: "En open source-sparegris til familien. Byg den selv eller køb en færdig, forbind den til din egen Lightning-wallet, og se børnenes sats vokse på skærmen.",
      en: "An open source piggy bank for families. Build it yourself or buy one ready-made, connect it to your own Lightning wallet and watch your kids' sats grow on the display.",
    },
  },
  {
    name: "Ubel Owl Studios",
    url: "https://ubelowlstudios.com?ref=enogtyve",
    logo: "/images/logos/ubelowlstudios.svg",
    accent: "#4fd1a5",
    age: { da: "Fra 6 år", en: "Ages 6+" },
    kind: { da: "Billedbøger", en: "Picture books" },
    cost: { da: "Første bog gratis", en: "First book free" },
    languages: { da: "engelsk, nederlandsk, spansk", en: "English, Dutch, Spanish" },
    description: {
      da: "Illustrerede bøger til højtlæsning. I serien om Kiki & Rufus følger dine børn pengenes historie fra kakaobønner og salt over papirpenge og guld til digitale penge, som ingen kan lave flere af.",
      en: "Illustrated books made to be read aloud. In the Kiki & Rufus series, your kids follow the story of money from cacao beans and salt to paper money, gold and digital money that no one can make more of.",
    },
  },
  {
    name: "EconoKidz",
    url: "https://econokidz.com?ref=enogtyve",
    logo: "/images/logos/econokidz.png",
    accent: "#5ab8ff",
    age: { da: "Fra 8 år", en: "Ages 8+" },
    kind: { da: "Videokurser og quizzer", en: "Video courses & quizzes" },
    cost: { da: "Gratis med konto", en: "Free with an account" },
    languages: { da: "engelsk", en: "English" },
    description: {
      da: "Korte videokurser, der forklarer børn, hvad penge er: byttehandel, værdi og hvad der gør noget til gode penge. Hvert kursus slutter med en quiz.",
      en: "Short video courses that explain to kids what money is: barter, value and what makes something good money. Each course ends with a quiz.",
    },
  },
  {
    name: "Bitcoin Junior Club",
    url: "https://www.bitcoin4youth.com?ref=enogtyve",
    logo: "/images/logos/bitcoin4youth.png",
    accent: "#b893ff",
    age: { da: "Børn og unge", en: "Kids & teens" },
    kind: { da: "Samleside", en: "Resource hub" },
    cost: { da: "Gratis at læse", en: "Free to read" },
    languages: { da: "engelsk", en: "English" },
    description: {
      da: "En samleside, der anmelder bitcoin-bøger, spil, tegnefilm og sange til børn og unge. Her er også gratis malesider, printbare opgaver og artikler om hjemmeundervisning.",
      en: "A hub that reviews bitcoin books, games, cartoons and songs for kids and teens, plus free coloring pages, printables and articles on homeschooling.",
    },
  },
];
