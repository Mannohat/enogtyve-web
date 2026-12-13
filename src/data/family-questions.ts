// Short answers for parents in the "Når dit barn spørger om bitcoin" / "When
// your child asks about bitcoin" section of the "Bitcoin for families" page.
// Both pages render this list. This is ENOGTYVE's own text, not part of the
// CC BY-SA adaptation in family-activities.ts, so it sits outside that credit.
//
// Keep it to a few questions, never give buying advice, and say nothing about
// price beyond that it can swing a lot.

type Text = { da: string; en: string };

export interface FamilyQuestion {
  q: Text;
  a: Text;
  /** Optional link under the answer */
  link?: { text: Text; href: Text };
}

export const familyQuestions: FamilyQuestion[] = [
  {
    q: { da: "Hvad er bitcoin?", en: "What is bitcoin?" },
    a: {
      da: "Bitcoin findes kun digitalt, og mange mennesker rundt om i verden bruger det som penge. Ingen bank eller stat styrer det. I stedet holder tusindvis af computere regnskab med alle betalinger, og de følger alle sammen de samme regler.",
      en: "Bitcoin exists only digitally, and many people around the world use it as money. No bank or government runs it. Instead, thousands of computers keep track of every payment, and they all follow the same rules.",
    },
  },
  {
    q: { da: "Hvem har opfundet bitcoin?", en: "Who invented bitcoin?" },
    a: {
      da: "En person eller en gruppe, der kaldte sig Satoshi Nakamoto. Idéen blev delt med hele verden i 2008, og den første blok kom i januar 2009. Ingen ved, hvem Satoshi er, og Bitcoin kører videre uden sin opfinder.",
      en: "A person or group who called themselves Satoshi Nakamoto. The idea was shared with the whole world in 2008, and the first block came in January 2009. Nobody knows who Satoshi is, and Bitcoin keeps running without its inventor.",
    },
    // The same files the header's "White Paper" item opens. FamilyPage.astro
    // adds the arrow (hidden from screen readers) and, on paper, the address.
    link: {
      text: { da: "Læs whitepaperet på dansk (PDF)", en: "Read the whitepaper (PDF)" },
      href: { da: "/pdf/bitcoin_dk.pdf", en: "/pdf/bitcoin.pdf" },
    },
  },
  {
    q: { da: "Hvor er bitcoin henne?", en: "Where is bitcoin kept?" },
    a: {
      da: "Ikke i en pung eller en bankboks. Der findes ét fælles regnskab over alle betalinger, og det kan alle se. Det, man passer på, er en hemmelig nøgle. Den bestemmer, hvem der kan bruge pengene, lidt som en pinkode, man aldrig viser nogen.",
      en: "Not in a purse or a safe. There's one shared ledger of every payment, and anyone can look at it. What you look after is a secret key. It decides who can spend the money, a bit like a PIN code you never show anyone.",
    },
  },
  {
    q: { da: "Kan jeg få nogle bitcoin?", en: "Can I have some bitcoin?" },
    a: {
      da: "Det må de voksne i familien beslutte, og prisen kan svinge meget. I behøver ikke tage stilling til det for at lære om bitcoin: Legene ovenfor virker helt uden rigtige penge.",
      en: "That's a decision for the grown-ups in the family, and the price can go up and down a lot. You don't need to make that decision to learn about bitcoin: the activities above work without any real money.",
    },
  },
];
