PT.register({
  id: "verb-system",
  title: "How Verbs Work",
  intro: "Most verbs follow one of three patterns. Learn the patterns once, and you can use thousands of verbs. Irregular verbs are listed in Common Verbs.",
  sections: [
    {
      type: "concept",
      title: "The basics",
      points: [
        "A verb's basic form ends in **-ar**, **-er** or **-ir**: *falar* (to speak), *comer* (to eat), *abrir* (to open). This is the form in a dictionary.",
        "To use a verb, swap that ending for one that shows **who** is acting and **when**.",
        "Spoken Brazilian Portuguese needs only **4 forms** per tense: *eu* · *você / ele / ela / a gente* · *nós* · *vocês / eles / elas*.",
      ],
    },
    {
      type: "table",
      title: "Present-tense endings",
      intro: "Drop *-ar*, *-er* or *-ir*, then add:",
      columns: ["Who", "-ar", "-er", "-ir"],
      rows: [
        ["eu", "-o", "-o", "-o"],
        ["você · ele · ela · a gente", "-a", "-e", "-e"],
        ["nós", "-amos", "-emos", "-imos"],
        ["vocês · eles · elas", "-am", "-em", "-em"],
      ],
    },
    {
      type: "conjugation",
      title: "Present: what happens, usually or now",
      intro: "*Eu falo* = I speak, I do speak, or I'm speaking.",
      verbs: [
        { inf: "falar", say: "fah-LAR", en: "to speak", forms: [["falo", "FAH-loo"], ["fala", "FAH-luh"], ["falamos", "fah-LÃ-moos"], ["falam", "FAH-lãw"]] },
        { inf: "comer", say: "koh-MAYR", en: "to eat", forms: [["como", "KÕ-moo"], ["come", "KAW-mee"], ["comemos", "koh-MẼ-moos"], ["comem", "KAW-mẽy"]] },
        { inf: "abrir", say: "ah-BREER", en: "to open", forms: [["abro", "AH-broo"], ["abre", "AH-bree"], ["abrimos", "ah-BREE-moos"], ["abrem", "AH-brẽy"]] },
      ],
    },
    {
      type: "conjugation",
      title: "Two verbs you need everywhere",
      intro: "Both are irregular. *ir* is also how you talk about the future (see “Future: ir + verb”).",
      verbs: [
        { inf: "ir", say: "eer", en: "to go", forms: [["vou", "voh"], ["vai", "vai"], ["vamos", "VÃ-moos"], ["vão", "vãw"]], note: "*Vamos!* also means “Let's go!”" },
        { inf: "ter", say: "tayr", en: "to have", forms: [["tenho", "TẼ-nyoo"], ["tem", "tẽy"], ["temos", "TẼ-moos"], ["têm", "tẽy"]], note: "*Tem* also means “there is / there are”: *Tem café?* = Is there coffee?" },
      ],
    },
    {
      type: "concept",
      title: "Future: ir + verb",
      text: ["Use the present of *ir* (to go) + the basic verb, like English “going to.” This is the everyday future."],
      examples: [
        { pt: "Vou comer.", say: "voh koh-MAYR", en: "I'm going to eat." },
        { pt: "Ela vai falar.", say: "EH-luh vai fah-LAR", en: "She's going to speak." },
        { pt: "A gente vai viajar amanhã.", say: "uh ZHẼ-chee vai vee-ah-ZHAR ah-mah-NYÃ", en: "We're going to travel tomorrow." },
      ],
    },
    {
      type: "concept",
      title: "Right now: estar + -ndo",
      text: ["Use *estar* + the verb with *-ndo*, like English “-ing.” Swap the ending: *-ar* → *-ando*, *-er* → *-endo*, *-ir* → *-indo*."],
      examples: [
        { pt: "Estou falando.", say: "ees-TOH fah-LÃ-doo", en: "I'm speaking." },
        { pt: "Ela está comendo.", say: "EH-luh ees-TAH koh-MẼ-doo", en: "She's eating." },
        { pt: "Estamos abrindo.", say: "ees-TÃ-moos ah-BRĨ-doo", en: "We're opening." },
      ],
    },
    {
      type: "conjugation",
      title: "Past, finished: the preterite",
      intro: "For actions that happened and are done: *I spoke, I ate, I opened.*",
      verbs: [
        { inf: "falar", say: "fah-LAR", en: "to speak", forms: [["falei", "fah-LAY"], ["falou", "fah-LOH"], ["falamos", "fah-LÃ-moos"], ["falaram", "fah-LAH-rãw"]] },
        { inf: "comer", say: "koh-MAYR", en: "to eat", forms: [["comi", "koh-MEE"], ["comeu", "koh-MEHW"], ["comemos", "koh-MẼ-moos"], ["comeram", "koh-MAY-rãw"]] },
        { inf: "abrir", say: "ah-BREER", en: "to open", forms: [["abri", "ah-BREE"], ["abriu", "ah-BREEW"], ["abrimos", "ah-BREE-moos"], ["abriram", "ah-BREE-rãw"]], note: "The *nós* form is the same as in the present. Context tells you which." },
      ],
    },
    {
      type: "conjugation",
      title: "Past, ongoing: the imperfect",
      intro: "For what used to happen, or was going on: *I used to speak, I was eating.*",
      verbs: [
        { inf: "falar", say: "fah-LAR", en: "to speak", forms: [["falava", "fah-LAH-vuh"], ["falava", "fah-LAH-vuh"], ["falávamos", "fah-LAH-vuh-moos"], ["falavam", "fah-LAH-vãw"]] },
        { inf: "comer", say: "koh-MAYR", en: "to eat", forms: [["comia", "koh-MEE-uh"], ["comia", "koh-MEE-uh"], ["comíamos", "koh-MEE-uh-moos"], ["comiam", "koh-MEE-ãw"]] },
        { inf: "abrir", say: "ah-BREER", en: "to open", forms: [["abria", "ah-BREE-uh"], ["abria", "ah-BREE-uh"], ["abríamos", "ah-BREE-uh-moos"], ["abriam", "ah-BREE-ãw"]], note: "*-er* and *-ir* verbs share the same endings here." },
      ],
    },
    {
      type: "conjugation",
      title: "Past, ongoing: the irregular verbs",
      intro: "Only four verbs break the imperfect pattern. They are very common.",
      verbs: [
        { inf: "ser", say: "sayr", en: "to be (what it is)", forms: [["era", "EH-ruh"], ["era", "EH-ruh"], ["éramos", "EH-ruh-moos"], ["eram", "EH-rãw"]], note: "*Era uma vez…* = Once upon a time…" },
        { inf: "ter", say: "tayr", en: "to have", forms: [["tinha", "CHEE-nyuh"], ["tinha", "CHEE-nyuh"], ["tínhamos", "CHEE-nyuh-moos"], ["tinham", "CHEE-nyãw"]], note: "*Tinha* also means “there was / there were”: *Tinha muita gente.* (There were a lot of people.)" },
        { inf: "vir", say: "veer", en: "to come", forms: [["vinha", "VEE-nyuh"], ["vinha", "VEE-nyuh"], ["vínhamos", "VEE-nyuh-moos"], ["vinham", "VEE-nyãw"]] },
        { inf: "pôr", say: "pohr", en: "to put", forms: [["punha", "POO-nyuh"], ["punha", "POO-nyuh"], ["púnhamos", "POO-nyuh-moos"], ["punham", "POO-nyãw"]] },
      ],
    },
    {
      type: "tip",
      text: "*ir* (to go) is regular here, but short enough to look odd: *ia, íamos, iam*. *Eu ia sair.* = I was going to go out.",
    },
    {
      type: "tip",
      text: "*Eu comi* = I ate (done). *Eu comia* = I used to eat, or I was eating.",
    },
    {
      type: "concept",
      title: "Telling someone to do something",
      points: [
        "**Everyday:** use the *você / ele* present form: *Fala!* (Speak!), *Come!* (Eat!), *Abre!* (Open!).",
        "**Polite, and on signs:** swap the vowel: *-ar* verbs end in *-e*, *-er* and *-ir* verbs end in *-a*: *Fale*, *Coma*, *Abra*.",
        "**Don't:** put *não* in front: *Não fala isso.* (Don't say that.)",
      ],
      examples: [
        { pt: "Fala mais devagar.", say: "FAH-luh mais jee-vah-GAR", en: "Speak more slowly." },
        { pt: "Abre a porta, por favor.", say: "AH-bree uh PAWR-tuh poor fah-VOHR", en: "Open the door, please." },
        { pt: "Espere aqui.", say: "ees-PEH-ree ah-KEE", en: "Wait here. (polite / on a sign)" },
      ],
    },
    {
      type: "tip",
      text: "The other tenses (the subjunctive, conditional and the rest) are in the Advanced group.",
    },
  ],
});
