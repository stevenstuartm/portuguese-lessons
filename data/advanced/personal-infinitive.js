PT.register({
  id: "personal-infinitive",
  title: "Personal Infinitive",
  intro: "Portuguese can add person endings to a verb's basic form, to show who is doing it. English has nothing like it.",
  sections: [
    {
      type: "concept",
      title: "The idea",
      points: [
        "After words like *para*, *antes de*, *depois de*, *sem*, *até* and *por*, Portuguese uses the basic verb form (*falar*).",
        "When it needs to be clear **who** is doing it, the basic form takes an ending for *nós* (**-mos**) or *vocês / eles* (**-em**).",
        "It's **always regular**: built straight from the basic form, even for irregular verbs.",
        "*eu*, *você* and *a gente* use the plain basic form, with no ending.",
      ],
    },
    {
      type: "conjugation",
      title: "Forms",
      verbs: [
        { inf: "falar", say: "fah-LAR", en: "to speak", forms: [["falar", "fah-LAR"], ["falar", "fah-LAR"], ["falarmos", "fah-LAR-moos"], ["falarem", "fah-LAH-rẽy"]] },
        { inf: "ir", say: "eer", en: "to go", forms: [["ir", "eer"], ["ir", "eer"], ["irmos", "EER-moos"], ["irem", "EE-rẽy"]] },
        { inf: "fazer", say: "fah-ZAYR", en: "to do", forms: [["fazer", "fah-ZAYR"], ["fazer", "fah-ZAYR"], ["fazermos", "fah-ZAYR-moos"], ["fazerem", "fah-ZAY-rẽy"]] },
      ],
    },
    {
      type: "cards",
      title: "In use",
      items: [
        { pt: "Obrigado por virem!", say: "oh-bree-GAH-doo poor VEE-rẽy", en: "Thanks for coming! (to a group)" },
        { pt: "É pra vocês saberem.", say: "eh prah voh-SAYS sah-BAY-rẽy", en: "It's so you all know." },
        { pt: "Antes de sairmos, vamos comer.", say: "Ã-chees jee sah-EER-moos VÃ-moos koh-MAYR", en: "Before we leave, let's eat." },
        { pt: "Depois de eles chegarem, a gente janta.", say: "deh-POYS jee AY-lees sheh-GAH-rẽy uh ZHẼ-chee ZHÃ-tuh", en: "After they arrive, we'll have dinner." },
        { pt: "É melhor vocês irem agora.", say: "eh meh-LYAWR voh-SAYS EE-rẽy ah-GAW-ruh", en: "You'd better go now." },
        { pt: "Saímos sem eles verem.", say: "sah-EE-moos sẽy AY-lees VAY-rẽy", en: "We left without them noticing." },
        { pt: "Pra gente ir junto.", say: "prah ZHẼ-chee eer ZHŨ-too", en: "So we can go together.", note: "*a gente* takes no ending." },
      ],
    },
    {
      type: "tip",
      text: "For regular verbs, these forms look the same as the future subjunctive (*quando falarmos*). For irregular verbs they differ: *para fazermos* (personal infinitive) vs. *quando fizermos* (future subjunctive).",
    },
  ],
});
