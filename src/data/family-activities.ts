// Home activities for the "Bitcoin for families" page (/da/faellesskab/familie
// and /en/community/family). Both pages show them as cards, and each activity
// has its own page in both languages, e.g. /da/faellesskab/familie/terningeraes/
// and /en/community/family/dice-race/ (FamilyGame.astro). src/i18n/routes.ts
// pairs those pages from the slugs below.
//
// The text is ENOGTYVE's own adaptation of activities from Bitcoin for Juniors,
// © My First Bitcoin, CC BY-SA 4.0:
// https://curriculum.myfirstbitcoin.org/programs/bitcoin-for-juniors/en/educator-guide/
// Our adaptation is therefore also CC BY-SA 4.0:
// https://creativecommons.org/licenses/by-sa/4.0/
// Keep the credit line under the section in FamilyPage.astro.
//
// Sorted by age, youngest first, like family-resources.ts. The pages' "Forrige
// leg" / "Næste leg" links follow this order. The illustrations
// live in public/images/family/ and have no words in them, so both languages
// share them; only the alt text is translated.

type Text = { da: string; en: string };

export interface FamilyActivity {
  title: Text;
  /** Last part of the activity's address: lowercase ASCII letters, digits and
   *  hyphens (æ → ae, ø → oe, å → aa). Never "kodehjul" / "code-wheel", the
   *  code wheel page next to them. */
  slug: Text;
  age: Text;
  time: Text;
  theme: Text;
  /** Card accent, from colours already used on the page */
  accent: string;
  /** Sketch at the top of the card and the page (viewBox about 320x140).
   *  animated: it plays once, so the cards and the page start it again when
   *  it comes into view. */
  image: { src: string; alt: Text; animated?: boolean };
  hook: Text;
  materials: Text;
  /** Something ready to print for the activity, linked on its page right
   *  under the materials. Text without the arrow: FamilyGame.astro adds it
   *  and, on paper, the address. */
  printable?: { text: Text; href: Text };
  steps: { da: string[]; en: string[] };
  talk: Text;
  idea: Text;
  tip: Text;
  /** Activity number in the Bitcoin for Juniors guide, e.g. "2.6" */
  lesson: string;
}

export const familyActivities: FamilyActivity[] = [
  {
    title: {
      da: "De tre små grise: nu eller senere?",
      en: "The three little pigs: now or later?",
    },
    slug: { da: "de-tre-smaa-grise", en: "three-little-pigs" },
    age: { da: "5–10 år", en: "Ages 5–10" },
    time: { da: "15–30 min", en: "15–30 min" },
    theme: { da: "Tid og tålmodighed", en: "Time and patience" },
    accent: "#ff78ba",
    image: {
      src: "/images/family/pigs.svg",
      alt: {
        da: "Tegning af tre små huse side om side, af strå, pinde og mursten, med et lille vindpust fra venstre.",
        en: "Sketch of three little houses side by side, made of straw, sticks and bricks, with a small puff of wind from the left.",
      },
    },
    hook: {
      da: "Et eventyr, alle kender, bliver til en snak om at vælge det hurtige nu eller det holdbare senere.",
      en: "A fairy tale everyone knows becomes a chat about choosing something quick now or something that lasts.",
    },
    materials: {
      da: "Eventyret, læst op eller fortalt. Vil I bygge bagefter, skal I også bruge papir, spaghetti og legoklodser.",
      en: "The fairy tale, read aloud or told from memory. If you want to build afterward, you'll also need paper, spaghetti and Lego bricks.",
    },
    steps: {
      da: [
        "Læs eller fortæl De tre små grise, og hold en lille pause ved hvert hus.",
        "Spørg: Hvilket hus er hurtigst at bygge? Hvilket er stærkest? Hvilket ville du selv have bygget?",
        "Byg tre små huse af papir, spaghetti og legoklodser, hvis I har lyst, og prøv at puste dem omkuld.",
        "Tegn en lille tabel med to kolonner, ”Hurtigt at bygge” og ”Holder længst”, og sæt kryds ved hvert hus.",
      ],
      en: [
        "Read or tell The Three Little Pigs, and pause briefly at each house.",
        "Ask: Which house is quickest to build? Which is strongest? Which one would you have built?",
        "If you like, build three tiny houses from paper, spaghetti and Lego, and try to blow them down.",
        "Draw a small table with two columns, “Quick to build” and “Lasts longest”, and check off each house.",
      ],
    },
    talk: {
      da: "Hvornår har det været godt for dig at vente på noget? Og hvornår var det hurtige valg det bedste?",
      en: "When has it been good for you to wait for something? And when was the quick choice the best one?",
    },
    idea: {
      da: "At vælge mellem noget let nu og noget bedre senere kaldes tidspræference. Tålmodighed og arbejde kan give noget, der holder længere.",
      en: "Choosing between something easy now and something better later is called time preference. Patience and effort can give you something that lasts longer.",
    },
    tip: {
      da: "Sig gerne, at det hurtige valg ikke altid er forkert: Kommer ulven om fem minutter, er et stråhus bedre end intet hus. Så bliver det ikke en prædiken om at spare op.",
      en: "Feel free to say that the quick choice isn't always wrong: if the wolf is coming in five minutes, a straw house beats no house. That keeps it from turning into a lecture about saving.",
    },
    lesson: "2.6",
  },
  {
    title: {
      da: "Dyrt, billigt eller bare vigtigt?",
      en: "Expensive, cheap or just important?",
    },
    slug: { da: "dyrt-billigt-eller-vigtigt", en: "expensive-cheap-or-important" },
    age: { da: "6–12 år", en: "Ages 6–12" },
    time: { da: "15–20 min", en: "15–20 min" },
    theme: { da: "Pris og værdi", en: "Price and value" },
    accent: "#ffc83d",
    image: {
      src: "/images/family/price-value.svg",
      alt: {
        da: "Tegning af et stort kryds med pile og små sedler på, blandt andet med en bamse, en cykel, en tandbørste og et hjerte.",
        en: "Sketch of a big cross with arrows and small sticky notes on it, including a teddy bear, a bike, a toothbrush and a heart.",
      },
    },
    hook: {
      da: "Er det dyreste også det, der betyder mest? Sæt jeres ting ind på et stort kryds, og se, hvad I finder ud af.",
      en: "Is the most expensive thing also the one that matters most? Place your things on a big cross and find out.",
    },
    materials: {
      da: "Et stort stykke papir, blyanter og små sedler eller post-its.",
      en: "A big sheet of paper, pencils and small slips of paper or sticky notes.",
    },
    steps: {
      da: [
        "Tegn et stort kryds. Den vandrette streg går fra ”billig” til ”dyr”, og den lodrette fra ”betyder lidt” til ”betyder meget”.",
        "Vælg sammen 6–8 ting hjemmefra, fx en bamse, en cykel, en telefon, en tegning fra mormor og en tandbørste. Skriv eller tegn hver ting på en seddel, så I har et sæt hver.",
        "Sæt jeres sedler på krydset hver for sig, og sammenlign bagefter: Har I sat de samme ting forskellige steder?",
        "Flyt gerne en seddel, hvis nogen skifter mening.",
      ],
      en: [
        "Draw a big cross. The line across goes from “cheap” to “expensive”, and the line up and down from “matters a little” to “matters a lot”.",
        "Together, pick 6–8 things from home, like a teddy, a bike, a phone, a drawing from Grandma and a toothbrush. Write or draw each thing on a slip, so you each have a set.",
        "Place your slips on the cross separately, then compare: did you put the same things in different places?",
        "Move a slip whenever someone changes their mind.",
      ],
    },
    talk: {
      da: "Kan noget være billigt og alligevel betyde rigtig meget for dig? Tror du, jeg ville sætte den samme ting samme sted som dig?",
      en: "Can something be cheap and still mean a lot to you? Do you think I'd put the same thing in the same place as you?",
    },
    idea: {
      da: "Pris og værdi er ikke det samme. En pris er et tal, mens værdi er noget, vi hver især vurderer. Derfor er det helt naturligt at være uenige, og alligevel kan priser hjælpe os med at handle med hinanden.",
      en: "Price and value aren't the same. A price is a number, while value is something each of us judges for ourselves. So it's completely natural to disagree, and yet prices can help us trade with each other.",
    },
    tip: {
      da: "Der er ingen forkerte placeringer, så lad dit barns svar stå, og hold snakken væk fra, hvad familien har råd til. De mindste kan tegne i stedet for at skrive.",
      en: "There are no wrong places, so let your child's answers stand, and keep the chat away from what the family can afford. Younger kids can draw instead of writing.",
    },
    lesson: "1.3",
  },
  {
    title: {
      da: "Offentligt eller privat?",
      en: "Public or private?",
    },
    slug: { da: "offentligt-eller-privat", en: "public-or-private" },
    age: { da: "6–12 år", en: "Ages 6–12" },
    time: { da: "15–20 min", en: "15–20 min" },
    theme: { da: "Privatliv", en: "Privacy" },
    accent: "#b893ff",
    image: {
      src: "/images/family/public-private.svg",
      alt: {
        da: "Tegning af tre små bunker sedler: én under et åbent øje, én under en hængelås og én under et spørgsmålstegn.",
        en: "Sketch of three small piles of paper slips: one under an open eye, one under a padlock and one under a question mark.",
      },
    },
    hook: {
      da: "Hvad må alle se, og hvad bestemmer du selv over? Sorter hverdagsting i tre bunker.",
      en: "What can everyone see, and what do you get to decide about? Sort everyday things into three piles.",
    },
    materials: {
      da: "Små sedler eller post-its og en blyant.",
      en: "Small slips of paper or sticky notes and a pencil.",
    },
    steps: {
      da: [
        "Skriv hverdagsting på sedler, fx en park, bussen, et toilet, jeres hoveddør, dit navn, din øjenfarve, din yndlingsfarve, en dagbog og en pinkode.",
        "Sorter sedlerne i tre bunker: ”Offentligt”, ”Privat” og ”Det kommer an på”.",
        "Spørg ved hver seddel: Hvorfor? Kunne det ændre sig?",
        "Lad dit barn bestemme, hvad det selv ville dele med andre.",
      ],
      en: [
        "Write everyday things on slips, like a park, the bus, a bathroom, your front door, your name, your eye color, your favorite color, a diary and a PIN code.",
        "Sort the slips into three piles: “Public”, “Private” and “It depends”.",
        "For each slip, ask: Why? Could that change?",
        "Let your child decide what they would share with others.",
      ],
    },
    talk: {
      da: "Kan noget være privat, selvom andre godt kan se det? Er der noget, hvor du selv vil bestemme, hvem der må vide det?",
      en: "Can something be private even if other people can see it? Is there anything where you want to decide for yourself who gets to know?",
    },
    idea: {
      da: "Privatliv handler om at vælge: Noget er offentligt, noget er privat, og noget afhænger af situationen. Og bitcoin? Bitcoins fælles regnskab er åbent. Der står ingen navne i det, men alle kan se betalingerne. Nøglen, der bruges til at flytte bitcoin, skal til gengæld holdes hemmelig, lidt ligesom en pinkode.",
      en: "Privacy is about choosing: some things are public, some are private and some depend on the situation. And bitcoin? Bitcoin's shared ledger is open. There are no names in it, but anyone can see the payments. The key used to move bitcoin, on the other hand, has to be kept secret, a bit like a PIN code.",
    },
    tip: {
      da: "Spørg aldrig efter dit barns rigtige adgangskoder eller familiens pinkode. Brug opdigtede eksempler, og hold tonen nysgerrig frem for skræmmende. Med de mindste kan I nøjes med steder.",
      en: "Never ask for your child's real passwords or the family's PIN. Use made-up examples, and keep it curious rather than scary. With younger kids, you can stick to places.",
    },
    lesson: "4.2",
  },
  {
    title: {
      da: "Terningeræs: svært at finde, let at tjekke",
      en: "Dice race: hard to find, easy to check",
    },
    slug: { da: "terningeraes", en: "dice-race" },
    age: { da: "7–12 år", en: "Ages 7–12" },
    time: { da: "10–15 min", en: "10–15 min" },
    theme: { da: "Proof of Work", en: "Proof of Work" },
    accent: "#4fd1a5",
    image: {
      src: "/images/family/dice-race.svg",
      animated: true,
      alt: {
        da: "Animation af fem terninger, der bliver slået, indtil tre af dem viser det samme tal. De tre bliver fremhævet, og der kommer et flueben og en perle frem.",
        en: "Animation of five dice being rolled until three of them show the same number. Those three are highlighted, and a check mark and a bead appear.",
      },
    },
    hook: {
      da: "Et hurtigt terningspil om et svar, der kræver mange forsøg at finde, men kun et øjeblik at tjekke.",
      en: "A quick dice game about an answer that takes many tries to find but only a moment to check.",
    },
    materials: {
      da: "Fem terninger, fx fra Yatzy, og nogle perler, knapper eller legoklodser.",
      en: "Five dice, for example from Yahtzee, and some beads, buttons or Lego bricks.",
    },
    steps: {
      da: [
        "Aftal et mål, fx tre ens.",
        "Skiftes til at slå med alle fem terninger. Den første, der rammer målet, råber ”Blok!”",
        "De andre tjekker terningerne, og det tager kun et sekund. Passer det, får vinderen en perle, og en ny runde begynder.",
        "Skift så en regel: Lad den ene slå to gange, hver gang den anden slår én gang, eller gør målet sværere, fx fire ens.",
      ],
      en: [
        "Agree on a target, like three of a kind.",
        "Take turns rolling all five dice. The first to hit the target shouts “Block!”",
        "The others check the dice, which takes only a second. If it's right, the winner gets a bead and a new round begins.",
        "Then change a rule: let one player roll twice for every roll the other gets, or make the target harder, like four of a kind.",
      ],
    },
    talk: {
      da: "Var det held eller indsats, der afgjorde det? Var det fair, at én fik flere slag? Hvorfor gik det så meget hurtigere at tjekke end at finde?",
      en: "Was it luck or effort that decided it? Was it fair that one player got more rolls? Why was checking so much faster than finding?",
    },
    idea: {
      da: "Groft sagt er det sådan, Proof of Work virker. I Bitcoin gætter computere på tal igen og igen, indtil én finder et svar, der passer. Svaret kræver mange forsøg at finde, men alle kan hurtigt tjekke det. Den, der finder det først, får lov at tilføje næste blok og får en belønning. Reglerne er de samme for alle, men den, der bruger flere computere og mere strøm, får flere gæt og dermed bedre chancer.",
      en: "Roughly speaking, this is how Proof of Work works. In Bitcoin, computers guess numbers again and again until one finds an answer that fits. The answer takes many tries to find, but anyone can check it quickly. Whoever finds it first gets to add the next block and receives a reward. The rules are the same for everyone, but whoever uses more computers and more electricity gets more guesses and so better odds.",
    },
    tip: {
      da: "Sammenligningen holder kun et stykke ad vejen: Rigtig mining er computere, der gætter på tal, ikke terninger. Brug kun perler, knapper eller klodser som præmie, aldrig rigtige penge eller sats.",
      en: "The comparison only goes so far: real mining is computers guessing numbers, not dice. Only use beads, buttons or Lego bricks as prizes, never real money or sats.",
    },
    lesson: "2.4",
  },
  {
    title: {
      da: "Hemmelige beskeder",
      en: "Secret messages",
    },
    // The code wheel pages link back to this page
    slug: { da: "hemmelige-beskeder", en: "secret-messages" },
    age: { da: "8–12 år", en: "Ages 8–12" },
    time: { da: "20–30 min", en: "20–30 min" },
    theme: { da: "Koder og nøgler", en: "Codes and keys" },
    accent: "#5ab8ff",
    image: {
      src: "/images/family/code-strip.svg",
      animated: true,
      alt: {
        da: "Animation af to strimler med alfabetet. Den nederste glider tre tern til venstre, så D står under A. Derefter lyser A over D, B over E og C over F op, ét par ad gangen.",
        en: "Animation of two alphabet strips. The bottom strip slides three squares to the left so D sits under A. Then A over D, B over E and C over F light up, one pair at a time.",
      },
    },
    hook: {
      da: "Lav en kodestrimmel, og send beskeder, som kun den, der kender nøglen, kan læse.",
      en: "Make a code strip and send messages that only someone who knows the key can read.",
    },
    materials: {
      da: "Ternet papir, en saks og en blyant. Til et kodehjul skal I også bruge en splitter.",
      en: "Graph paper, scissors and a pencil, plus a paper fastener for a code wheel.",
    },
    // The print-ready code wheel pages: 29 letters on the Danish one, 26 on
    // the English one. On paper the link and its address take a line of
    // their own.
    printable: {
      text: { da: "Udskriv et færdigt kodehjul", en: "Print a ready-made code wheel" },
      href: { da: "/da/faellesskab/familie/kodehjul/", en: "/en/community/family/code-wheel/" },
    },
    steps: {
      da: [
        "Klip to lange strimler af ternet papir. Skriv alfabetet på den ene med ét bogstav i hvert tern, og skriv det to gange i træk på den anden. Husk Æ, Ø og Å.",
        "Vælg en nøgle, fx 3, og læg strimlen med det dobbelte alfabet nederst, så der står D under A.",
        "Skriv en kort besked: Find hvert bogstav på den øverste strimmel, og skriv det bogstav ned, der står lige under. HEJ bliver til KHM.",
        "Giv beskeden til den anden, som kender nøglen. Modtageren finder hvert bogstav på den nederste strimmel og læser bogstavet lige ovenover.",
      ],
      en: [
        "Cut two long strips of graph paper. Write the alphabet on one, one letter per square, and write it twice in a row on the other.",
        "Pick a key, say 3, and line up the strips with the double alphabet at the bottom, so D sits under A.",
        "Write a short message: find each letter on the top strip and write down the letter right under it. HI becomes KL.",
        "Give the message to the other player, who knows the key. They find each letter on the bottom strip and read the letter right above it.",
      ],
    },
    talk: {
      da: "Ser ordet anderledes ud, hvis I rykker strimlen ét tern mere? Kan I knække en besked uden at kende nøglen?",
      en: "Does the word look different if you slide the strip one more square? Can you crack a message without knowing the key?",
    },
    idea: {
      da: "Nøglen ændrer, hvordan beskeden ser ud, men ikke hvad den betyder. Det er en lille smagsprøve på kryptografi. Bitcoin bruger også kryptografi, men ikke til at skjule betalinger. Den bruges til nøgler og digitale underskrifter, så kun den, der har nøglen, kan flytte sine bitcoin.",
      en: "The key changes how the message looks, but not what it means. It's a little taste of cryptography. Bitcoin uses cryptography too, but not to hide payments. It's used for keys and digital signatures, so only the person with the key can move their bitcoin.",
    },
    tip: {
      da: "Koden kan knækkes ved at prøve alle nøgler, så den er god til leg, men det er ikke sådan, bitcoin holdes sikker. Vil I lave et kodehjul, så udskriv et færdigt, eller tegn rundt om en tallerken og et glas på pap. Klip cirklerne ud, og sæt dem sammen med en splitter.",
      en: "The code can be cracked by trying every key, so it's great for play, but it's not how bitcoin is kept safe. Want to make a code wheel? Print a ready-made one, or trace around a plate and a glass on cardboard. Then cut out the circles and join them with a paper fastener.",
    },
    lesson: "4.4",
  },
  {
    title: {
      da: "Opfind penge til øen",
      en: "Invent money for the island",
    },
    slug: { da: "opfind-penge-til-oeen", en: "invent-island-money" },
    age: { da: "9–12 år", en: "Ages 9–12" },
    time: { da: "15–20 min", en: "15–20 min" },
    theme: { da: "Penge og tillid", en: "Money and trust" },
    accent: "#f7941f",
    image: {
      src: "/images/family/island-money.svg",
      alt: {
        da: "Tegning af en lille ø med et palmetræ og en stor mønt med en muslingeskal på.",
        en: "Sketch of a small island with a palm tree and a large coin with a shell on it.",
      },
    },
    hook: {
      da: "I er strandet på en lille ø langt ude i havet sammen med mange andre, og øen skal have sine egne penge. Hvordan skal de se ud, og hvordan sørger I for, at ingen snyder?",
      en: "You're stranded on a remote island with lots of other people, and the island needs its own money. What should it look like, and how do you make sure nobody cheats?",
    },
    materials: {
      da: "Papir og farveblyanter.",
      en: "Paper and colored pencils.",
    },
    steps: {
      da: [
        "Lad dit barn tegne en mønt eller en seddel til øen.",
        "Skriv øens pengeregler sammen: Hvad er pengene lavet af? Hvor mange kan der højst blive? Hvem må lave flere? Hvordan undgår I falske penge?",
        "Lad dit barn fortælle om sine penge, og stil nysgerrige spørgsmål.",
        "Sammenlign med muslingeskaller, kroner og bitcoin. Hvad er godt ved hver af dem, og hvad er besværligt?",
      ],
      en: [
        "Let your child draw a coin or a note for the island.",
        "Write the island's money rules together: What is the money made of? How much can there ever be? Who's allowed to make more? How do you stop fakes?",
        "Let your child present their money, and ask curious questions.",
        "Compare it with shells, ordinary money and bitcoin. What's good about each of them, and what's a hassle?",
      ],
    },
    talk: {
      da: "Hvad sker der, hvis én person må lave lige så mange penge, som han eller hun har lyst til? Hvad tror du er forskellen på at betale med muslingeskaller og med bitcoin?",
      en: "What happens if one person is allowed to make as much money as they like? What do you think is the difference between paying with shells and paying with bitcoin?",
    },
    idea: {
      da: "Penge virker bedst, når de er svære at forfalske, og når alle kan stole på reglerne for, hvem der må lave flere. Bitcoin er ét bud på det: Reglerne siger, at der aldrig kan blive flere end 21 millioner bitcoin, og mange computere tjekker, at reglerne bliver fulgt. Til gengæld kan man ikke holde bitcoin i hånden, og mister man sin nøgle, kan ingen hente dem tilbage.",
      en: "Money works best when it's hard to fake and everyone can trust the rules for who gets to make more. Bitcoin is one answer to that: the rules say there can never be more than 21 million bitcoin, and lots of computers check that the rules are followed. On the other hand, you can't hold bitcoin in your hand, and if you lose your key, nobody can get them back for you.",
    },
    tip: {
      da: "Lad dit barns design stå, og styr ikke snakken hen mod, at bitcoin er svaret. Pointen er at tænke over, hvad der får penge til at virke, ikke at vise, at nogen slags penge er forkerte.",
      en: "Let your child's design stand, and don't steer toward bitcoin as the answer. The point is to think about what makes money work, not to show that any kind of money is wrong.",
    },
    lesson: "1.4",
  },
];

/** The activity's page without the language prefix, as in src/i18n/routes.ts:
 *  "/faellesskab/familie/terningeraes" */
export function activityTail(activity: FamilyActivity, lang: "da" | "en"): string {
  return `${lang === "da" ? "/faellesskab/familie" : "/community/family"}/${activity.slug[lang]}`;
}

/** Link to the activity's page: "/da/faellesskab/familie/terningeraes/" */
export function activityPath(activity: FamilyActivity, lang: "da" | "en"): string {
  return `/${lang}${activityTail(activity, lang)}/`;
}

// Each slug is a page in the same folder as the code wheel page, so the build
// stops if one is malformed, taken twice or the code wheel's own
for (const lang of ["da", "en"] as const) {
  const taken = new Set(["kodehjul", "code-wheel"]);
  for (const { slug } of familyActivities) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug[lang]) || taken.has(slug[lang])) {
      throw new Error(`family-activities.ts: the ${lang} slug "${slug[lang]}" is malformed or already taken`);
    }
    taken.add(slug[lang]);
  }
}
