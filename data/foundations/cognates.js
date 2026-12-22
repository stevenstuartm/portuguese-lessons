PT.register({
  id: "cognates",
  title: "Cognate Patterns",
  intro: "Many English words become Portuguese by swapping the ending. Each swap below works for hundreds of words.",
  sections: [
    {
      type: "patterns",
      title: "Nouns",
      items: [
        { from: "-tion", to: "-ção", rule: "Feminine. The plural is *-ções*.", words: [
          { pt: "a informação", say: "uh ĩ-for-mah-SÃW", en: "information" },
          { pt: "a estação", say: "uh ees-tah-SÃW", en: "station" },
          { pt: "a educação", say: "uh eh-doo-kah-SÃW", en: "education" },
        ] },
        { from: "-sion", to: "-são", rule: "Feminine. The plural is *-sões*.", words: [
          { pt: "a televisão", say: "uh teh-leh-vee-ZÃW", en: "television" },
          { pt: "a decisão", say: "uh deh-see-ZÃW", en: "decision" },
          { pt: "a versão", say: "uh vehr-SÃW", en: "version" },
        ] },
        { from: "-ty", to: "-dade", rule: "Feminine.", words: [
          { pt: "a cidade", say: "uh see-DAH-jee", en: "city" },
          { pt: "a universidade", say: "uh oo-nee-vehr-see-DAH-jee", en: "university" },
          { pt: "a qualidade", say: "uh kwah-lee-DAH-jee", en: "quality" },
        ] },
        { from: "-ence · -ance", to: "-ência · -ância", rule: "Feminine.", words: [
          { pt: "a experiência", say: "uh ees-peh-ree-Ẽ-syuh", en: "experience" },
          { pt: "a distância", say: "uh jees-TÃ-syuh", en: "distance" },
          { pt: "a importância", say: "uh ĩ-por-TÃ-syuh", en: "importance" },
        ] },
        { from: "-y", to: "-ia", rule: "Feminine. Works for many, not all.", words: [
          { pt: "a família", say: "uh fah-MEE-lyuh", en: "family" },
          { pt: "a farmácia", say: "uh far-MAH-syuh", en: "pharmacy" },
          { pt: "a energia", say: "uh eh-nehr-ZHEE-uh", en: "energy" },
        ] },
        { from: "-ism", to: "-ismo", rule: "Masculine.", words: [
          { pt: "o turismo", say: "oo too-REEZ-moo", en: "tourism" },
          { pt: "o otimismo", say: "oo oh-chee-MEEZ-moo", en: "optimism" },
        ] },
        { from: "-ist", to: "-ista", rule: "Same word for men and women. Only “the” changes: *o / a*.", words: [
          { pt: "o / a turista", say: "oo / uh too-REES-tuh", en: "tourist" },
          { pt: "o / a artista", say: "oo / uh ar-CHEES-tuh", en: "artist" },
          { pt: "o / a dentista", say: "oo / uh dẽ-CHEES-tuh", en: "dentist" },
        ] },
        { from: "-ent · -ant", to: "-ente · -ante", words: [
          { pt: "o presidente", say: "oo preh-zee-DẼ-chee", en: "president" },
          { pt: "o restaurante", say: "oo hes-tow-RÃ-chee", en: "restaurant" },
          { pt: "importante", say: "ĩ-por-TÃ-chee", en: "important" },
        ] },
      ],
    },
    {
      type: "patterns",
      title: "Describing words",
      items: [
        { from: "-ous", to: "-oso · -osa", rule: "*-oso* for masculine, *-osa* for feminine.", words: [
          { pt: "famoso", say: "fah-MOH-zoo", en: "famous" },
          { pt: "delicioso", say: "deh-lee-see-OH-zoo", en: "delicious" },
          { pt: "nervoso", say: "nehr-VOH-zoo", en: "nervous" },
        ] },
        { from: "-ic · -ical", to: "-ico · -ica", rule: "The stress moves back, shown by an accent mark.", words: [
          { pt: "público", say: "POO-blee-koo", en: "public" },
          { pt: "elétrico", say: "eh-LEH-tree-koo", en: "electric" },
          { pt: "político", say: "poh-LEE-chee-koo", en: "political" },
        ] },
        { from: "-ive", to: "-ivo · -iva", words: [
          { pt: "positivo", say: "poh-zee-CHEE-voo", en: "positive" },
          { pt: "ativo", say: "ah-CHEE-voo", en: "active" },
          { pt: "criativo", say: "kree-ah-CHEE-voo", en: "creative" },
        ] },
        { from: "-ble", to: "-vel", rule: "Same for both genders. The plural is *-veis*.", words: [
          { pt: "possível", say: "poh-SEE-vehw", en: "possible" },
          { pt: "terrível", say: "teh-HEE-vehw", en: "terrible" },
          { pt: "confortável", say: "kõ-for-TAH-vehw", en: "comfortable" },
        ] },
        { from: "-ary", to: "-ário", words: [
          { pt: "necessário", say: "neh-seh-SAH-ryoo", en: "necessary" },
          { pt: "o dicionário", say: "oo jee-syoh-NAH-ryoo", en: "dictionary" },
          { pt: "o salário", say: "oo sah-LAH-ryoo", en: "salary" },
        ] },
        { from: "-ly", to: "-mente", rule: "Add *-mente* to the feminine form: *rápida* → *rapidamente*.", words: [
          { pt: "rapidamente", say: "hah-pee-dah-MẼ-chee", en: "quickly" },
          { pt: "exatamente", say: "eh-zah-tah-MẼ-chee", en: "exactly" },
          { pt: "realmente", say: "heh-ow-MẼ-chee", en: "really" },
        ] },
      ],
    },
    {
      type: "patterns",
      title: "Verbs",
      intro: "These all become regular *-ar* verbs (see [[verb-system]]).",
      items: [
        { from: "-ize", to: "-izar", words: [
          { pt: "organizar", say: "or-gah-nee-ZAR", en: "to organize" },
          { pt: "finalizar", say: "fee-nah-lee-ZAR", en: "to finalize" },
          { pt: "utilizar", say: "oo-chee-lee-ZAR", en: "to use" },
        ] },
        { from: "-ate", to: "-ar", words: [
          { pt: "celebrar", say: "seh-leh-BRAR", en: "to celebrate" },
          { pt: "separar", say: "seh-pah-RAR", en: "to separate" },
          { pt: "eliminar", say: "eh-lee-mee-NAR", en: "to eliminate" },
        ] },
      ],
    },
    {
      type: "tip",
      text: "These patterns work for most words, not all. When a guess is wrong, people almost always understand you anyway.",
    },
    {
      type: "cards",
      title: "False friends",
      intro: "Words that look like English but mean something else. More are in [[false-friends]].",
      items: [
        { pt: "puxar", say: "poo-SHAR", en: "to pull", note: "Not “push.” Push is *empurrar*. You'll see both on doors." },
        { pt: "os parentes", say: "oos pah-RẼ-chees", en: "relatives", note: "Not “parents.” Parents are *os pais*." },
        { pt: "esquisito", say: "ees-kee-ZEE-too", en: "weird", note: "Not “exquisite.”" },
        { pt: "pretender", say: "preh-tẽ-DAYR", en: "to intend", note: "Not “pretend.”" },
        { pt: "assistir", say: "ah-sees-CHEER", en: "to watch (TV, a game)", note: "Not “assist.” Assist is *ajudar*." },
        { pt: "atualmente", say: "ah-too-ow-MẼ-chee", en: "currently", note: "Not “actually.” Actually is *na verdade*." },
        { pt: "eventualmente", say: "eh-vẽ-too-ow-MẼ-chee", en: "occasionally", note: "Not “eventually.” Eventually is *no fim*." },
        { pt: "a livraria", say: "uh lee-vrah-REE-uh", en: "bookstore", note: "Not “library.” Library is *a biblioteca*." },
        { pt: "a novela", say: "uh noh-VEH-luh", en: "TV soap opera", note: "Not “novel.” A novel is *um romance*." },
        { pt: "a data", say: "uh DAH-tuh", en: "date (on a calendar)", note: "Not “data.” Data is *os dados*." },
        { pt: "a fábrica", say: "uh FAH-bree-kuh", en: "factory", note: "Not “fabric.” Fabric is *o tecido*." },
        { pt: "sensível", say: "sẽ-SEE-vehw", en: "sensitive", note: "Not “sensible.”" },
      ],
    },
  ],
});
