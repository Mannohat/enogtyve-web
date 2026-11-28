/** Minimal shape needed to render a card in ShowcaseGrid */
export interface ShowcaseEvent {
  id: string;
  title: { da: string; en: string };
  url: string;
  dayLabel: string;
  monthLabel: { da: string; en: string };
  timeLocation: { da: string; en: string };
  discount?: { da: string; en: string };
  /** Far-future ISO date for recurring events that never expire */
  endISO: string;
}

export const meetup: ShowcaseEvent = {
  id: "meetup-copenhagen",
  title: {
    da: "Meetup på Lau's (Tidligere Café Kodan)",
    en: "Meetup at Lau's (formerly Café Kodan)",
  },
  url: "https://meetup.enogtyve.org",
  dayLabel: "21",
  monthLabel: { da: "HVER MD.", en: "MONTHLY" },
  timeLocation: {
    da: "Den 21. i hver måned · Falkoner Alle 24a, 2000 Frederiksberg",
    en: "21st every month · Falkoner Alle 24a, 2000 Frederiksberg",
  },
  endISO: "2099-12-31",
};

export interface Conference {
  id: string;
  name: string;
  /** ISO date string (YYYY-MM-DD) for the first day — used for filtering */
  startISO: string;
  /** ISO date string (YYYY-MM-DD) for the last day — past when this < today */
  endISO: string;
  url: string;
  /** Single day number shown in the ShowcaseGrid date block */
  dayLabel: string;
  monthLabel: { da: string; en: string };
  timeLocation: { da: string; en: string };
  discount?: { da: string; en: string };
  /** Konferencer page fields */
  image: string;
  location: { da: string; en: string };
  description: { da: string; en: string };
  linkLabel: { da: string; en: string };
  /** id of the conference that continues this one (its description says so),
   *  so the past card skips the generic "many conferences come back" note */
  nextEdition?: string;
}

export const conferences: Conference[] = [
  {
    id: "bitcoinkonferencen-2027",
    name: "Bitcoinkonferencen",
    startISO: "2027-04-03",
    endISO: "2027-04-03",
    url: "https://bitcoinkonferencen.dk/",
    dayLabel: "3",
    monthLabel: { da: "APRIL", en: "APR" },
    timeLocation: {
      da: "3. april 2027 · Taastrup, Danmark",
      en: "3 April 2027 · Taastrup, Denmark",
    },
    image: "/images/logos/bitcoinkonferencen.png",
    location: { da: "Taastrup, Danmark", en: "Taastrup, Denmark" },
    description: {
      da: "Bitcoinkonferencen er det nye navn for Bitcoin Copenhagen, som fra 2027 har 100% dansk fokus: en Bitcoin-only konference med danske oplæg. Det er en hel dag i Taastrup Kulturcenter, og alle er velkomne, uanset om man er ny eller erfaren inden for Bitcoin.",
      en: "Bitcoinkonferencen is the new name for Bitcoin Copenhagen, which from 2027 has a 100% Danish focus: a Bitcoin-only conference with talks in Danish. It's a full day at Taastrup Kulturcenter, and everyone is welcome, whether you're new to Bitcoin or experienced.",
    },
    linkLabel: { da: "Køb billet", en: "Buy ticket" },
  },
  {
    id: "oslofreedomforum-2027",
    name: "Oslo Freedom Forum",
    startISO: "2027-05-31",
    endISO: "2027-06-02",
    url: "https://oslofreedomforum.com/",
    dayLabel: "31",
    monthLabel: { da: "MAJ", en: "MAY" },
    timeLocation: {
      da: "31. maj–2. juni 2027 · Oslo, Norge",
      en: "31 May–2 June 2027 · Oslo, Norway",
    },
    image: "/images/logos/oslofreedomforum.png",
    location: { da: "Oslo, Norge", en: "Oslo, Norway" },
    description: {
      da: "Afholdes årligt i Oslo, hvor Bitcoin- og financial freedom-tracket fylder stadig mere i programmet. En konference med fokus på menneskerettigheder, frihed og teknologi – med Bitcoin som et centralt tema.",
      en: "Held annually in Oslo, where the Bitcoin and financial freedom track is taking up more and more of the program. A conference focused on human rights, freedom, and technology — with Bitcoin as a central theme.",
    },
    linkLabel: { da: "Køb billet", en: "Buy ticket" },
  },
  {
    id: "btcprague-2027",
    name: "BTCPrague",
    startISO: "2027-05-06",
    endISO: "2027-05-08",
    url: "https://btcprg.me/ENOGTYVE",
    dayLabel: "6",
    monthLabel: { da: "MAJ", en: "MAY" },
    timeLocation: {
      da: "6.–8. maj 2027 · Prag, Tjekkiet",
      en: "6–8 May 2027 · Prague, Czech Republic",
    },
    discount: {
      da: 'Spar 10% med rabatkoden "ENOGTYVE"',
      en: 'Save 10% with code "ENOGTYVE"',
    },
    image: "/images/logos/btcprague_w.png",
    location: { da: "Prag, Tjekkiet", en: "Prague, Czech Republic" },
    description: {
      da: "En super velorganiseret og rigtig god konference i Prag. Her kommer der 7.500–10.000 mennesker, og der er et bredt og tætpakket program, så man helt sikkert kan finde noget eller nogen, som beskæftiger sig med lige præcis det, du selv finder allermest interessant i og omkring Bitcoin. BTCPrague har også en stor palette af side-events, som kan anbefales.",
      en: "A very well-organized and really good conference in Prague. Around 7,500–10,000 people attend, and there's a broad, packed program, so you're sure to find something or someone working on exactly what you find most interesting in and around Bitcoin. BTCPrague also has a wide range of side events that are well worth checking out.",
    },
    linkLabel: { da: "Køb billet", en: "Buy ticket" },
  },
  {
    id: "adoptingbitcoin-arnhem-2027",
    name: "Adopting Bitcoin Arnhem",
    startISO: "2027-05-28",
    endISO: "2027-05-29",
    url: "https://nl27.adoptingbitcoin.org/",
    dayLabel: "28",
    monthLabel: { da: "MAJ", en: "MAY" },
    timeLocation: {
      da: "28.–29. maj 2027 · Arnhem, Holland",
      en: "28–29 May 2027 · Arnhem, Netherlands",
    },
    discount: {
      da: 'Spar 10% med rabatkoden "ENOGTYVE"',
      en: 'Save 10% with code "ENOGTYVE"',
    },
    image: "/images/logos/adoptingbitcoin-arnhem.png",
    location: { da: "Arnhem, Holland", en: "Arnhem, Netherlands" },
    description: {
      da: "Adopting Bitcoin handler om at bruge bitcoin som penge, og udgaven i Arnhem holdes kun hvert tredje år. Arnhem kalder sig verdens ældste lokale bitcoin-økonomi, og konferencen foregår i det historiske Koepelgevangenis, et tidligere fængsel. Billetterne kan kun betales i bitcoin.",
      en: "Adopting Bitcoin is about using bitcoin as money, and the Arnhem edition only happens once every three years. Arnhem calls itself the world's longest-running local bitcoin economy, and the conference takes place in the historic Koepelgevangenis, a former prison. Tickets can only be paid for in bitcoin.",
    },
    linkLabel: { da: "Køb billet", en: "Buy ticket" },
  },
  {
    id: "bitcoinfilmfest-2027",
    name: "Bitcoin FilmFest",
    startISO: "2027-06-24",
    endISO: "2027-06-27",
    url: "https://bitcoinfilmfest.com/27/",
    dayLabel: "24",
    monthLabel: { da: "JUNI", en: "JUN" },
    timeLocation: {
      da: "24.–27. juni 2027 · Warszawa, Polen",
      en: "24–27 June 2027 · Warsaw, Poland",
    },
    image: "/images/logos/bitcoinfilmfest.jpg",
    location: { da: "Warszawa, Polen", en: "Warsaw, Poland" },
    description: {
      da: "Bitcoin FilmFest er en filmfestival for alle, der ser Bitcoin som en kulturel bevægelse og ikke kun som teknologi. Festivalen holdes for femte gang og varer fire dage i biografen Kinoteka i Warszawa med film, paneler, workshops, musik og fester. Man behøver ikke at vide noget om Bitcoin for at deltage, bare være nysgerrig.",
      en: "Bitcoin FilmFest is a film festival for everyone who sees Bitcoin as a cultural movement, not just a technology. The fifth edition runs for four days at the Kinoteka cinema in Warsaw, with films, panels, workshops, music and parties. You don't need to know anything about Bitcoin to come, just be curious.",
    },
    linkLabel: { da: "Se festivalen", en: "See the festival" },
  },
  {
    id: "bitfest-2026",
    name: "Bitfest",
    startISO: "2026-11-19",
    endISO: "2026-11-22",
    url: "https://bitfest.uk/",
    dayLabel: "19",
    monthLabel: { da: "NOV.", en: "NOV" },
    timeLocation: {
      da: "19.–22. november 2026 · Manchester, Storbritannien",
      en: "19–22 November 2026 · Manchester, United Kingdom",
    },
    image: "/images/logos/bitfest.png",
    location: { da: "Manchester, Storbritannien", en: "Manchester, United Kingdom" },
    description: {
      da: "Bitfest er Storbritanniens største Bitcoin-festival — fire dage i Manchester på Pendulum Hotel med talks, workshops, expo, kunst, film, gaming, levende musik, Nostr og freedom tech. Det er mindst lige så meget et fællesskab som en konference, og festivalen er for alle: både garvede Bitcoinere, nysgerrige nybegyndere og familier med børn.",
      en: "Bitfest is the UK's largest Bitcoin festival — four days in Manchester at the Pendulum Hotel with talks, workshops, an expo, art, cinema, gaming, live music, Nostr, and freedom tech. It's as much a community gathering as a conference, and it's for everyone: seasoned Bitcoiners, curious newcomers, and families with kids.",
    },
    discount: {
      da: 'Spar 21% med rabatkoden "ENOGTYVE"',
      en: 'Save 21% with code "ENOGTYVE"',
    },
    linkLabel: { da: "Køb billet", en: "Buy ticket" },
  },
  {
    id: "noderunners-2026",
    name: "Noderunners Conference",
    startISO: "2026-09-19",
    endISO: "2026-09-19",
    url: "https://noderunners.network/en/conference",
    dayLabel: "19",
    monthLabel: { da: "SEP.", en: "SEP" },
    timeLocation: {
      da: "19. september 2026 · Arnhem, Holland",
      en: "19 September 2026 · Arnhem, Netherlands",
    },
    image: "/images/logos/noderunners-conf.png",
    location: { da: "Arnhem, Holland", en: "Arnhem, Netherlands" },
    description: {
      da: "Bitcoin-only endagskonference med det orangepillede Noderunners-fællesskab i det historiske Koepelgevangenis i Arnhem — et tidligere fængsel, der i dag er kulturvenue (meget passende for en dag om at bryde fri af fiat). Programmet byder på talks, workshops, mining, noder, Nostr, kunst og arkadespil.",
      en: "A Bitcoin-only one-day conference with the orange-pilled Noderunners community in the historic Koepelgevangenis in Arnhem — a former prison turned cultural venue (fitting for a day about breaking free from fiat). Expect talks, workshops, mining, nodes, Nostr, art, and arcade games.",
    },
    linkLabel: { da: "Køb billet", en: "Buy ticket" },
  },
  {
    id: "btchel-2026",
    name: "BTCHEL",
    startISO: "2026-09-25",
    endISO: "2026-09-26",
    url: "https://btchel.com/",
    dayLabel: "25",
    monthLabel: { da: "SEP.", en: "SEP" },
    timeLocation: {
      da: "25.–26. september 2026 · Helsinki, Finland",
      en: "25–26 September 2026 · Helsinki, Finland",
    },
    discount: {
      da: 'Spar 10% med rabatkoden "ENOGTYVE"',
      en: 'Save 10% with code "ENOGTYVE"',
    },
    image: "/images/logos/btchel.png",
    location: { da: "Helsinki, Finland", en: "Helsinki, Finland" },
    description: {
      da: "BTCHEL 2025 var den første større Bitcoin-konference i Norden, og det var en stor succes. To dage med fokus på Bitcoin, fyldt med keynotes, paneler og workshops. Talere ved BTCHEL kommer fra hele verden, og der vil være et fokus på Bitcoin i de nordiske lande. Sørg for også at tjekke side-events ud og tilmeld dig i tide, da der ofte er stor interesse og begrænsede pladser.",
      en: "BTCHEL 2025 was the first major Bitcoin conference in the Nordics, and it was a big success. Two days focused on Bitcoin, packed with keynotes, panels, and workshops. Speakers at BTCHEL come from all over the world, and there's a focus on Bitcoin in the Nordic countries. Be sure to also check out the side events and sign up in time, as there's often a lot of interest and limited spots.",
    },
    linkLabel: { da: "Køb billet", en: "Buy ticket" },
  },
  {
    id: "bitcoincopenhagen-2026",
    name: "Bitcoin Copenhagen",
    startISO: "2026-03-21",
    endISO: "2026-03-21",
    url: "https://www.bitcoincopenhagen.dk",
    dayLabel: "21",
    monthLabel: { da: "MARTS", en: "MAR" },
    timeLocation: {
      da: "21. marts 2026 · København, Danmark",
      en: "21 March 2026 · Copenhagen, Denmark",
    },
    image: "/images/logos/btccph.png",
    location: { da: "København, Danmark", en: "Copenhagen, Denmark" },
    description: {
      da: "En dansk Bitcoin-konference – en endagsbegivenhed, som giver nysgerrige mulighed for at få et indblik i, hvad Bitcoin er, og hvilke udfordringer det kan være løsningen på. Konferencen vender tilbage i 2027 under det nye navn Bitcoinkonferencen.",
      en: "A Danish Bitcoin conference — a one-day event that gives curious minds a chance to get an insight into what Bitcoin is and which challenges it can be the solution to. The conference returns in 2027 under the new name Bitcoinkonferencen.",
    },
    linkLabel: { da: "Se event", en: "See event" },
    nextEdition: "bitcoinkonferencen-2027",
  },
];

/** Conferences whose last day is today or later (drops past events). */
export function upcomingConferences(now: Date = new Date()): Conference[] {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return conferences.filter((c) => new Date(c.endISO) >= today);
}

/**
 * schema.org Event JSON-LD for upcoming conferences only — past events are
 * excluded (Google flags expired events). Each Event includes image + address
 * so it is eligible for event rich results.
 */
export function conferenceEventSchema(
  lang: "da" | "en",
  origin = "https://enogtyve.org",
) {
  return {
    "@context": "https://schema.org",
    "@graph": upcomingConferences().map((conf) => ({
      "@type": "Event",
      "name": conf.name,
      "startDate": conf.startISO,
      "endDate": conf.endISO,
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "image": [origin + conf.image],
      "location": {
        "@type": "Place",
        "name": conf.location[lang],
        "address": conf.location[lang],
      },
      "url": conf.url,
      "description": conf.description[lang],
    })),
  };
}
