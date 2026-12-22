PT.register({
  id: "ser-estar-ficar",
  title: "To Be: ser, estar, ficar",
  intro: "English has one verb “to be.” Portuguese splits it into three, and choosing the right one changes the meaning.",
  sections: [
    {
      type: "concept",
      title: "Which one to use",
      points: [
        "**ser**: what something *is*: who someone is, where they're from, their job, lasting traits, time and dates.",
        "**estar**: how or where something is *at the moment*: feelings, conditions, weather, where a person or movable thing is now.",
        "**ficar**: where a place is located; also “to become” and “to stay.”",
      ],
      examples: [
        { pt: "Ele é chato.", say: "AY-lee eh SHAH-too", en: "He's an annoying person. (ser: who he is)" },
        { pt: "Ele está chato.", say: "AY-lee ees-TAH SHAH-too", en: "He's being annoying. (estar: right now)" },
      ],
    },
    {
      type: "conjugation",
      title: "The forms",
      intro: "Present tense. Each verb changes its whole shape, so learn these by heart.",
      verbs: [
        { inf: "ser", say: "sayr", en: "to be (what it is)", forms: [["sou", "soh"], ["é", "eh"], ["somos", "SÕ-moos"], ["são", "sãw"]] },
        { inf: "estar", say: "ees-TAR", en: "to be (how / where now)", forms: [["estou", "ees-TOH"], ["está", "ees-TAH"], ["estamos", "ees-TÃ-moos"], ["estão", "ees-TÃW"]], note: "In speech the *es-* is usually dropped: *tô*, *tá*, *tamos*, *tão*." },
        { inf: "ficar", say: "fee-KAR", en: "to be located; to become; to stay", forms: [["fico", "FEE-koo"], ["fica", "FEE-kuh"], ["ficamos", "fee-KÃ-moos"], ["ficam", "FEE-kãw"]] },
      ],
    },
    {
      type: "cards",
      title: "ser in use",
      items: [
        { pt: "Ela é médica.", say: "EH-luh eh MEH-jee-kuh", en: "She's a doctor.", tag: "job", note: "No “a” before a job." },
        { pt: "Ele é do Brasil.", say: "AY-lee eh doo brah-ZEEW", en: "He's from Brazil.", tag: "origin" },
        { pt: "Ela é minha irmã.", say: "EH-luh eh MEE-nyuh eer-MÃ", en: "She's my sister.", tag: "who" },
        { pt: "A casa é grande.", say: "uh KAH-zuh eh GRÃ-jee", en: "The house is big.", tag: "trait" },
        { pt: "É caro.", say: "eh KAH-roo", en: "It's expensive.", tag: "trait", note: "No word for “it” is needed." },
        { pt: "São três horas.", say: "sãw trays AW-ruhs", en: "It's three o'clock.", tag: "time" },
        { pt: "Hoje é segunda.", say: "OH-zhee eh seh-GŨ-duh", en: "Today is Monday.", tag: "date" },
      ],
    },
    {
      type: "cards",
      title: "estar in use",
      items: [
        { pt: "Estou cansado. / Estou cansada.", say: "ees-TOH kã-SAH-doo / ees-TOH kã-SAH-duh", en: "I'm tired.", tag: "feeling", note: "Men say *cansado*. Women say *cansada*." },
        { pt: "Como você está?", say: "KÕ-moo voh-SAY ees-TAH", en: "How are you?", tag: "feeling" },
        { pt: "Ela está em casa.", say: "EH-luh ees-TAH ẽy KAH-zuh", en: "She's at home.", tag: "where now" },
        { pt: "O café está frio.", say: "oo kah-FEH ees-TAH FREE-oo", en: "The coffee is cold.", tag: "condition" },
        { pt: "Está quente hoje.", say: "ees-TAH KẼ-chee OH-zhee", en: "It's hot today.", tag: "weather" },
        { pt: "Estou trabalhando.", say: "ees-TOH trah-bah-LYÃ-doo", en: "I'm working.", tag: "right now", note: "*estar* + a verb ending in *-ndo* = doing it right now (see [[verb-system]])." },
        { pt: "Estou com fome.", say: "ees-TOH kõ FÕ-mee", en: "I'm hungry.", tag: "estar com", note: "Literally “I'm with hunger.” Same pattern: *com sede* (thirsty), *com frio* (cold), *com pressa* (in a hurry)." },
      ],
    },
    {
      type: "cards",
      title: "ficar in use",
      items: [
        { pt: "Onde fica o banheiro?", say: "Õ-jee FEE-kuh oo bah-NYAY-roo", en: "Where's the bathroom?", tag: "location", note: "For places and buildings. For people and things that move, use *estar*." },
        { pt: "O hotel fica perto.", say: "oo oh-TEHW FEE-kuh PEHR-too", en: "The hotel is close by.", tag: "location" },
        { pt: "Ele ficou bravo.", say: "AY-lee fee-KOH BRAH-voo", en: "He got angry.", tag: "become", note: "*ficar* + a feeling = to become that way." },
        { pt: "Hoje eu fico em casa.", say: "OH-zhee ehw FEE-koo ẽy KAH-zuh", en: "Today I'm staying home.", tag: "stay" },
        { pt: "Ficou bom!", say: "fee-KOH bõ", en: "That turned out well!", tag: "result" },
        { pt: "Fica à vontade.", say: "FEE-kuh ah võ-TAH-jee", en: "Make yourself at home.", tag: "set phrase" },
      ],
    },
  ],
});
