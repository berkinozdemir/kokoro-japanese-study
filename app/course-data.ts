export type Lesson = {
  id: string;
  title: string;
  summary: string;
  keyIdea: string;
  source: string;
  minutes: number;
};

export type Chapter = {
  id: string;
  number: string;
  title: string;
  japanese: string;
  description: string;
  color: string;
  lessons: Lesson[];
};

export type QuizQuestion = {
  id: string;
  chapterId: string;
  type: 'Translation' | 'Grammar' | 'Construction';
  prompt: string;
  context?: string;
  options: string[];
  correct: number;
  explanation: string;
};

export type ReviewCard = {
  id: string;
  lessonId: string;
  tag: string;
  prompt: string;
  answer: string;
};

const base = 'https://guidetojapanese.org/learn/complete';

export const chapters: Chapter[] = [
  {
    id: 'writing',
    number: '01',
    title: 'Writing Systems & Pronunciation',
    japanese: '文字と発音',
    description: 'Understand how Japanese writing works, how its sounds are organized, and how written forms support meaning.',
    color: '#dce5d5',
    lessons: [
      { id: 'c1-overview', title: 'Chapter overview', minutes: 5, source: `${base}/writing`, summary: 'Meet the three scripts and see how sound, vocabulary, and meaning fit together in written Japanese.', keyIdea: 'Hiragana and katakana represent sounds; kanji represents meaningful word units. Each script has a distinct job.' },
      { id: 'c1-hiragana', title: 'Hiragana', minutes: 18, source: `${base}/hiragana`, summary: 'Learn the role of the core phonetic script and build an accurate mental model of Japanese sound units.', keyIdea: 'Hiragana is the default phonetic script and is essential for grammatical endings, particles, and native words.' },
      { id: 'c1-katakana', title: 'Katakana', minutes: 15, source: `${base}/katakana`, summary: 'Recognize when Japanese switches to katakana and how borrowed words adapt to Japanese sound patterns.', keyIdea: 'Katakana uses the same sound inventory as hiragana but commonly signals loanwords, emphasis, and names.' },
      { id: 'c1-sounds', title: 'Additional sounds', minutes: 14, source: `${base}/additional_sounds`, summary: 'Understand voiced consonants, contracted sounds, doubled consonants, and long vowels as sound changes.', keyIdea: 'Small marks and small kana modify timing or consonant quality; they are meaningful sound distinctions, not decoration.' },
      { id: 'c1-kanji', title: 'How kanji works', minutes: 15, source: `${base}/kanji`, summary: 'Develop a practical model for learning kanji through vocabulary and context rather than isolated symbols.', keyIdea: 'A kanji may have several readings. Learn readings as part of real words instead of treating characters as a standalone alphabet.' },
      { id: 'c1-numbers', title: 'Basic numbers & age', minutes: 12, source: `${base}/basic_numbers`, summary: 'Use the first number system as a practical introduction to readings, counters, and real-life expressions.', keyIdea: 'Number readings can shift inside compounds and counters, so learn complete number expressions as chunks.' },
      { id: 'c1-summary', title: 'Summary & practice', minutes: 10, source: `${base}/chapter1_summary`, summary: 'Connect the scripts, sound system, and basic numbers through a short self-introduction task.', keyIdea: 'Writing and pronunciation become useful when they serve a communicative goal; combine them in meaningful phrases.' },
    ],
  },
  {
    id: 'nouns',
    number: '02',
    title: 'Nouns & Adjectives',
    japanese: '名詞と形容詞',
    description: 'Build descriptions, identify topics, connect ideas, and express what something is—or is not.',
    color: '#f0c8b3',
    lessons: [
      { id: 'c2-overview', title: 'Chapter overview', minutes: 4, source: `${base}/noun_adjectives`, summary: 'Preview how nouns, adjectives, and state-of-being form the descriptive core of Japanese sentences.', keyIdea: 'Japanese descriptions often work without an explicit equivalent of English “is,” especially in casual speech.' },
      { id: 'c2-state', title: 'State-of-being', minutes: 12, source: `${base}/stateofbeing`, summary: 'Express identity and classification in casual and polite contexts.', keyIdea: 'A noun can stand as a complete casual statement; だ adds assertion, while です adds politeness rather than tense.' },
      { id: 'c2-topic', title: 'Topic particles', minutes: 14, source: `${base}/topic_particles`, summary: 'Frame what a sentence is about with は, add similarity with も, and identify new information with が.', keyIdea: 'The topic is the frame for the comment. It is not automatically the grammatical subject.' },
      { id: 'c2-people', title: 'Addressing people', minutes: 8, source: `${base}/people`, summary: 'Choose names, titles, and pronouns in ways that reflect Japanese social context.', keyIdea: 'Japanese often avoids pronouns when identity is obvious; names and roles can be more natural than “you.”' },
      { id: 'c2-ending', title: 'Sentence-ending particles', minutes: 10, source: `${base}/ending_particles`, summary: 'Use よ, ね, and related endings to shape the relationship between speaker and listener.', keyIdea: 'Sentence endings manage shared knowledge: よ presents information, while ね seeks alignment or agreement.' },
      { id: 'c2-adjectives', title: 'Adjectives', minutes: 18, source: `${base}/adjectives`, summary: 'Distinguish い-adjectives and な-adjectives and use each type before nouns or as sentence predicates.', keyIdea: 'い-adjectives conjugate themselves; な-adjectives behave more like nouns and use な before a modified noun.' },
      { id: 'c2-register', title: 'Gendered & personal speech', minutes: 8, source: `${base}/male_female`, summary: 'Notice how sentence endings and word choices create personal style without treating them as rigid gender rules.', keyIdea: 'Speech style varies by person, region, age, and context; observe patterns before imitating a label.' },
      { id: 'c2-no', title: 'Noun properties with の', minutes: 12, source: `${base}/no_particle`, summary: 'Connect nouns to express ownership, category, material, membership, and other relationships.', keyIdea: 'A の B frames A as a property or description of B; reading it loosely as “B of A” can clarify the order.' },
      { id: 'c2-negative', title: 'Negative state-of-being', minutes: 12, source: `${base}/negative_stateofbeing`, summary: 'Say what something is not in casual and polite forms.', keyIdea: 'じゃない is the common casual negative for nouns and な-adjectives; politeness can be added without changing the core idea.' },
      { id: 'c2-unknown', title: 'Identifying the unknown', minutes: 11, source: `${base}/unknown`, summary: 'Ask who or what fits a description and understand why が commonly marks the unknown answer.', keyIdea: 'Question words such as 誰 and 何 pair naturally with が when the missing identity is the focus.' },
      { id: 'c2-compound', title: 'Compound sentences', minutes: 13, source: `${base}/conjunctions`, summary: 'Connect descriptions with contrast, consequence, and simple conjunctions.', keyIdea: 'Connectors such as でも and だから express the relationship between complete thoughts, not just vocabulary items.' },
      { id: 'c2-listing', title: 'Listing multiple nouns', minutes: 9, source: `${base}/multiple_nouns`, summary: 'List examples with と or や and understand the difference between exhaustive and open lists.', keyIdea: 'と suggests a complete list in context; や gives representative examples and leaves the list open.' },
      { id: 'c2-explanation', title: 'Explanations & expectations', minutes: 15, source: `${base}/explanation`, summary: 'Use の to seek or provide an explanation and add context to statements and questions.', keyIdea: 'Explanatory の connects a statement to the situation. Nouns and な-adjectives use な before の.' },
      { id: 'c2-summary', title: 'Summary & practice', minutes: 14, source: `${base}/chapter2_summary`, summary: 'Combine particles, adjective types, negatives, and explanations in short descriptive exchanges.', keyIdea: 'Fluent description comes from coordinating topic, predicate type, politeness, and context—not translating word by word.' },
    ],
  },
  {
    id: 'verbs',
    number: '03',
    title: 'Verbs',
    japanese: '動詞',
    description: 'Describe actions, existence, desire, time, and clauses while keeping the verb-centered logic of Japanese.',
    color: '#ddd3e8',
    lessons: [
      { id: 'c3-overview', title: 'Chapter overview', minutes: 5, source: `${base}/verbs`, summary: 'Shift from descriptions to actions and see why the verb anchors the end of a Japanese clause.', keyIdea: 'Japanese verbs can form complete sentences by themselves because participants are supplied by context.' },
      { id: 'c3-particles', title: 'Particles used with verbs', minutes: 16, source: `${base}/verb_particles`, summary: 'Use を, に, で, and へ to mark objects, targets, locations, and directions around an action.', keyIdea: 'Particles label each noun’s role, which allows flexible word order while the verb closes the clause.' },
      { id: 'c3-existence', title: 'Existence verbs', minutes: 12, source: `${base}/existence`, summary: 'Choose ある or いる for existence and location based on whether something is animate.', keyIdea: 'いる is generally used for people and animals; ある is used for inanimate things and events.' },
      { id: 'c3-negative', title: 'Negative form', minutes: 18, source: `${base}/negativeverbs`, summary: 'Classify verb types and form plain negatives, including the essential irregular patterns.', keyIdea: 'Negative conjugation depends on verb class. Build from the dictionary form and treat する, 来る, and ある as exceptions.' },
      { id: 'c3-polite', title: 'Polite verbs', minutes: 15, source: `${base}/polite_verbs`, summary: 'Form polite actions with the verb stem and ます while keeping plain forms available for embedded clauses.', keyIdea: 'Polite ます changes social register. It does not make an action more formal in meaning or more complete grammatically.' },
      { id: 'c3-desire', title: 'Desire & volition', minutes: 18, source: `${base}/desire_volition`, summary: 'Express what you want to do and suggest shared action with desire and volitional forms.', keyIdea: 'The たい form describes personal desire like an adjective; the volitional form presents an intention or “let’s” idea.' },
      { id: 'c3-time', title: 'Telling time', minutes: 12, source: `${base}/time`, summary: 'Place actions at clock times and relative periods using the particles that fit the time expression.', keyIdea: 'Specific time points often take に; relative words such as 今日 and 毎日 commonly stand without it.' },
      { id: 'c3-questions', title: 'Question words & particles', minutes: 13, source: `${base}/questionwords`, summary: 'Build open questions by combining question words with the same particles used in ordinary statements.', keyIdea: 'Keep the particle that marks the missing information’s role: 何を, どこで, 誰と, and so on.' },
      { id: 'c3-adverbs', title: 'Adverbs', minutes: 11, source: `${base}/adverbs`, summary: 'Modify actions with adverbs and transform adjectives into adverbial forms.', keyIdea: 'い-adjectives change い to く; な-adjectives use に when they modify how an action happens.' },
      { id: 'c3-clauses', title: 'Verb clauses', minutes: 17, source: `${base}/verb_clauses`, summary: 'Use a complete verb clause to describe a noun and build more information-dense sentences.', keyIdea: 'A plain-form clause can sit directly before a noun. Japanese needs no relative pronoun equivalent to “that” or “who.”' },
      { id: 'c3-summary', title: 'Summary & practice', minutes: 15, source: `${base}/chapter3_summary`, summary: 'Integrate particles, negative and polite forms, desire, questions, adverbs, and noun-modifying clauses.', keyIdea: 'Track the verb at the end, then work backward through the particles to understand each participant’s role.' },
    ],
  },
  {
    id: 'tenses',
    number: '04',
    title: 'Verb Tenses & Clauses',
    japanese: '時制と節',
    description: 'Place actions in time, connect them into sequences, and use verb clauses to describe richer experiences.',
    color: '#cfe0de',
    lessons: [
      { id: 'c4-overview', title: 'Chapter overview', minutes: 5, source: `${base}/verb_tense`, summary: 'Preview how Japanese marks ongoing and completed actions and links complete verb ideas.', keyIdea: 'Japanese distinguishes non-past from past; context determines whether the non-past describes a habit, fact, or future action.' },
      { id: 'c4-progressive', title: 'Progressive tense', minutes: 16, source: `${base}/progressive_tense`, summary: 'Use the ている pattern for actions in progress, continuing states, and habitual activity.', keyIdea: 'ている is broader than English “is doing”: its natural meaning depends on the lexical result of the verb.' },
      { id: 'c4-verb-past', title: 'Past verb tense', minutes: 18, source: `${base}/verb_past`, summary: 'Form plain and polite past verbs and understand their relationship to the て-form.', keyIdea: 'Plain past uses the same sound pattern as the て-form, replacing て or で with た or だ.' },
      { id: 'c4-state-past', title: 'Past state-of-being', minutes: 14, source: `${base}/stateofbeing_past`, summary: 'Put nouns and both adjective types into past affirmative and negative forms.', keyIdea: 'Past formation follows the predicate type: nouns and な-adjectives use だった, while い-adjectives use かった.' },
      { id: 'c4-sequences', title: 'Verb sequences', minutes: 13, source: `${base}/verb_sequences`, summary: 'Link actions in chronological order with the て-form and finish the chain with a tensed verb.', keyIdea: 'Only the final verb normally carries the tense for a sequence joined by て.' },
      { id: 'c4-listing', title: 'Listing multiple verbs', minutes: 13, source: `${base}/multiple_verbs`, summary: 'Present representative activities with the たり…たりする pattern.', keyIdea: 'たり lists examples rather than a complete timeline; the final する carries tense and politeness.' },
      { id: 'c4-phrasing', title: 'Phrasing verb clauses', minutes: 15, source: `${base}/verb_phrase`, summary: 'Turn actions into quoted thoughts, reported speech, and clause-sized content.', keyIdea: 'The particle と can package a complete plain-form clause as what someone says or thinks.' },
      { id: 'c4-experiences', title: 'Experiences', minutes: 12, source: `${base}/experiences`, summary: 'Talk about whether an event has ever happened using past verbs with ことがある.', keyIdea: 'Past verb + ことがある presents the action as an experience in one’s history, not a specific dated event.' },
      { id: 'c4-transitivity', title: 'Transitive & intransitive verbs', minutes: 16, source: `${base}/transtype`, summary: 'Distinguish actions done to an object from changes that happen to a subject.', keyIdea: 'Transitive pairs focus on an actor affecting an object; intransitive pairs focus on the thing that changes state.' },
      { id: 'c4-polite-negative', title: 'Polite negative forms', minutes: 12, source: `${base}/polite_negative`, summary: 'Compare common polite negatives and choose forms appropriate to conversation or formal writing.', keyIdea: 'ません is the standard polite verb negative; plain negative + です is also common in speech.' },
      { id: 'c4-summary', title: 'Summary & practice', minutes: 15, source: `${base}/chapter4_summary`, summary: 'Combine time, sequences, experiences, quotations, and transitivity in connected accounts.', keyIdea: 'A connected narrative depends on the aspect and viewpoint of each verb, while tense is often resolved at the clause ending.' },
    ],
  },
  {
    id: 'numbers',
    number: '05',
    title: 'Numbers, Amounts & Directions',
    japanese: '数・量・方向',
    description: 'Handle the number system, counters, dates, quantities, comparisons, and movement through space.',
    color: '#f3dfa4',
    lessons: [
      { id: 'c5-overview', title: 'Chapter overview', minutes: 5, source: `${base}/numbers_amounts`, summary: 'See how numbers combine with counters and particles to express quantity, time, and direction.', keyIdea: 'Japanese quantities are built as complete units: number + counter, with pronunciation changes learned inside the expression.' },
      { id: 'c5-numeric', title: 'The numeric system', minutes: 15, source: `${base}/numeric_system`, summary: 'Build large numbers by grouping ten, hundred, thousand, and ten-thousand units.', keyIdea: 'Japanese groups large values around 万, so reading the number by four-digit groupings is more reliable than translating digit by digit.' },
      { id: 'c5-counters', title: 'Counting with counters', minutes: 18, source: `${base}/counting`, summary: 'Choose counters by object category and attach the quantity naturally to a sentence.', keyIdea: 'A counter classifies what is counted; irregular readings belong to whole number-counter combinations.' },
      { id: 'c5-datetime', title: 'Dates & time', minutes: 15, source: `${base}/date_time`, summary: 'Express clock time, weekdays, calendar dates, durations, and relative dates.', keyIdea: 'Specific points in time often take に, while relative time expressions commonly work without it.' },
      { id: 'c5-amounts', title: 'Amounts', minutes: 14, source: `${base}/amounts`, summary: 'Ask and answer how many, how much, how long, or how often.', keyIdea: 'Quantity phrases usually sit near the verb they measure rather than replacing the object marked by を.' },
      { id: 'c5-comparisons', title: 'Comparisons', minutes: 16, source: `${base}/comparisons`, summary: 'Compare two or more choices and state preferences without forcing English word order.', keyIdea: 'より marks the comparison baseline; のほう identifies the side judged to have more of a quality.' },
      { id: 'c5-directions', title: 'Directions', minutes: 15, source: `${base}/directions`, summary: 'Describe destinations, routes, positions, and movement relative to landmarks.', keyIdea: 'Use に or へ for a destination, で for the means or action location, and position nouns such as 前 or 隣 with の.' },
      { id: 'c5-summary', title: 'Summary & practice', minutes: 15, source: `${base}/chapter5_summary`, summary: 'Plan a timed route, compare options, and describe exact amounts using counters.', keyIdea: 'Accurate quantity and navigation come from matching each measure or location to its counter, particle, and reference point.' },
    ],
  },
  {
    id: 'uncertainty',
    number: '06',
    title: 'Potential & Uncertainty',
    japanese: '可能と不確実',
    description: 'Express ability, likelihood, appearance, attempts, accidents, conditions, and questions inside larger sentences.',
    color: '#c8dbea',
    lessons: [
      { id: 'c6-overview', title: 'Chapter overview', minutes: 5, source: `${base}/potential_certainty`, summary: 'Map the forms Japanese uses when an outcome is possible, uncertain, attempted, or conditional.', keyIdea: 'These patterns describe the speaker’s relationship to an event—ability, evidence, intention, regret, or dependency.' },
      { id: 'c6-potential', title: 'Potential form', minutes: 18, source: `${base}/potential`, summary: 'Form potential verbs and describe what someone can do or what circumstances allow.', keyIdea: 'Potential verbs behave like state descriptions, so the thing that is possible is commonly marked by が.' },
      { id: 'c6-certainty', title: 'Degrees of certainty', minutes: 15, source: `${base}/certainty`, summary: 'Calibrate claims with direct evidence, probability, expectation, and personal inference.', keyIdea: 'Choose an expression based on the evidence behind the claim, not by matching one English word such as “probably.”' },
      { id: 'c6-appearance', title: 'Appearance & hearsay', minutes: 15, source: `${base}/appearance`, summary: 'Distinguish what looks likely from what you heard or what seems true overall.', keyIdea: 'Form matters: a verb stem or adjective base with そう describes appearance, while a plain clause + そうだ reports hearsay.' },
      { id: 'c6-trying', title: 'Trying something', minutes: 13, source: `${base}/trying`, summary: 'Express making an attempt or trying an action to discover the result.', keyIdea: 'てみる means doing the action as an experiment; volitional + とする focuses on the moment of attempting.' },
      { id: 'c6-unintended', title: 'Unintended actions', minutes: 14, source: `${base}/unintended`, summary: 'Use てしまう for completion, regret, or an outcome that happened despite intention.', keyIdea: 'Context decides whether てしまう emphasizes finishing completely or an unfortunate/unintended result.' },
      { id: 'c6-conditional', title: 'Conditionals', minutes: 18, source: `${base}/conditional`, summary: 'Choose among と, ば, たら, and なら based on the relationship between condition and result.', keyIdea: 'Conditionals are not interchangeable: automatic results, hypothetical logic, completed prerequisites, and contextual assumptions call for different forms.' },
      { id: 'c6-questions', title: 'Embedded questions', minutes: 15, source: `${base}/embedded_questions`, summary: 'Place yes/no and open questions inside statements about knowing, deciding, or checking.', keyIdea: 'Question particles such as か package uncertainty as a noun-like clause inside a larger sentence.' },
      { id: 'c6-summary', title: 'Summary & practice', minutes: 15, source: `${base}/chapter6_summary`, summary: 'Reason through plans and uncertain outcomes using potential, evidence, attempts, and conditions.', keyIdea: 'Natural uncertainty depends on both grammar and information source: what is possible, observed, reported, assumed, or regretted.' },
    ],
  },
  {
    id: 'obligations',
    number: '07',
    title: 'Optional & Required',
    japanese: '任意と義務',
    description: 'Navigate permission, obligation, favors, requests, advice, causation, passive voice, and commands.',
    color: '#e7c7d4',
    lessons: [
      { id: 'c7-overview', title: 'Chapter overview', minutes: 5, source: `${base}/optional_required`, summary: 'Preview how Japanese frames what may, must, should, or is made to happen.', keyIdea: 'Many obligation patterns work indirectly by describing an unacceptable consequence if the action is not done.' },
      { id: 'c7-consequences', title: 'Consequences & permission', minutes: 16, source: `${base}/consequences`, summary: 'Allow or prohibit actions by judging the result of doing them.', keyIdea: 'て-form + もいい grants permission; て-form + はいけない says the action would be unacceptable.' },
      { id: 'c7-required', title: 'Required actions', minutes: 18, source: `${base}/required`, summary: 'Express obligation through negative conditions and concise conversational forms.', keyIdea: 'The core logic is “if I do not do it, it is no good,” producing patterns such as なければならない.' },
      { id: 'c7-giving', title: 'Giving & receiving', minutes: 17, source: `${base}/giving_receiving`, summary: 'Choose あげる, くれる, or もらう based on the direction of a gift and the speaker’s viewpoint.', keyIdea: 'These verbs encode viewpoint: toward the speaker’s side, away from it, or from the receiver’s perspective.' },
      { id: 'c7-favors', title: 'Actions as favors', minutes: 16, source: `${base}/favors`, summary: 'Attach giving and receiving verbs to the て-form to show who benefits from an action.', keyIdea: 'The auxiliary verb preserves the same viewpoint as physical giving while the “gift” is an action.' },
      { id: 'c7-requests', title: 'Making requests', minutes: 15, source: `${base}/requests`, summary: 'Build direct, polite, and softer requests suited to different relationships.', keyIdea: 'Request forms differ in social pressure; てください is useful but can sound direct when a softer question would fit better.' },
      { id: 'c7-suggestions', title: 'Suggestions & recommendations', minutes: 14, source: `${base}/suggestions`, summary: 'Offer advice with ほうがいい and propose shared actions with volitional forms.', keyIdea: 'Past plain + ほうがいい recommends doing; negative plain + ほうがいい recommends avoiding.' },
      { id: 'c7-causative-passive', title: 'Causative & passive', minutes: 20, source: `${base}/causative_passive`, summary: 'Express making, allowing, or being affected by another person’s action.', keyIdea: 'The causative changes who causes an action; the passive shifts viewpoint to the person or thing affected.' },
      { id: 'c7-commands', title: 'Commands', minutes: 15, source: `${base}/command`, summary: 'Recognize direct commands and choose safer request forms for ordinary conversation.', keyIdea: 'True imperative forms are socially strong and context-limited; recognition matters more than frequent production.' },
      { id: 'c7-summary', title: 'Summary & practice', minutes: 15, source: `${base}/chapter7_summary`, summary: 'Negotiate rules, responsibilities, help, and advice across realistic social situations.', keyIdea: 'Social viewpoint is central: grammar expresses not only the action but who permits, owes, benefits, causes, or is affected.' },
    ],
  },
  {
    id: 'expressions',
    number: '08',
    title: 'Other Useful Expressions',
    japanese: '便利な表現',
    description: 'Round out everyday expression with casual patterns, continuing states, difficulty, frequency, recency, and inaction.',
    color: '#d5d0b8',
    lessons: [
      { id: 'c8-overview', title: 'Chapter overview', minutes: 5, source: `${base}/other_expressions`, summary: 'Survey a final set of patterns that make descriptions of everyday actions more precise and natural.', keyIdea: 'These expressions extend familiar plain forms and て-forms, so meaning comes from the combination rather than a new sentence architecture.' },
      { id: 'c8-slang', title: 'Casual & slang patterns', minutes: 14, source: `${base}/slang_patterns`, summary: 'Recognize common contractions and casual speech without overusing them outside suitable relationships.', keyIdea: 'Spoken contractions compress familiar grammar; register and relationship determine whether they sound natural.' },
      { id: 'c8-te-states', title: 'Other uses of the て-form', minutes: 16, source: `${base}/other_teform`, summary: 'Describe ongoing conditions, preparation, and states left intentionally in place.', keyIdea: 'てある focuses on a resulting state created intentionally; ておく focuses on doing something in preparation or leaving it as is.' },
      { id: 'c8-easy-difficult', title: 'Easy & difficult actions', minutes: 12, source: `${base}/easy_difficult`, summary: 'Describe how easy or hard an action is by attaching やすい or にくい to a verb stem.', keyIdea: 'These endings describe the tendency or practical ease of an action, not simply the performer’s current ability.' },
      { id: 'c8-more-amounts', title: 'Frequency & extent', minutes: 15, source: `${base}/more_amounts`, summary: 'Express approximation, limitation, frequency, and the extent of an action or state.', keyIdea: 'Quantity expressions carry different viewpoints: approximate amount, exclusive limit, frequency, or comparative extent.' },
      { id: 'c8-recent', title: 'Recent actions', minutes: 13, source: `${base}/recent_actions`, summary: 'Distinguish an action just completed from one begun only recently.', keyIdea: 'Past + ばかり emphasizes “just did”; stem + 始める presents the beginning of an action.' },
      { id: 'c8-inaction', title: 'Actions without doing', minutes: 13, source: `${base}/inaction`, summary: 'Say that one action happens while another is not done using ないで and ずに.', keyIdea: 'Negative connective forms let the omitted action serve as the manner or circumstance of the main action.' },
    ],
  },
];

export const allLessons = chapters.flatMap((chapter) => chapter.lessons.map((lesson) => ({ ...lesson, chapterId: chapter.id, chapterTitle: chapter.title })));

export const quizQuestions: QuizQuestion[] = [
  { id: 'q1', chapterId: 'writing', type: 'Grammar', prompt: 'A café writes its foreign brand name in katakana. What is the best reason?', options: ['Katakana marks the word as polite', 'Katakana commonly represents imported words and names', 'Katakana changes the word into a verb', 'Katakana is only used in advertising'], correct: 1, explanation: 'Katakana commonly signals loanwords and foreign names. Advertising may use it stylistically, but that is not its core function.' },
  { id: 'q2', chapterId: 'writing', type: 'Translation', prompt: 'Why is learning kanji inside vocabulary more useful than memorizing isolated readings?', options: ['Every kanji has exactly one reading', 'Context connects a character to an actual word and meaning', 'Vocabulary removes the need for pronunciation', 'Isolated kanji cannot be handwritten'], correct: 1, explanation: 'A character can have several readings. Vocabulary supplies the word, reading, meaning, and context together.' },
  { id: 'q3', chapterId: 'writing', type: 'Construction', prompt: 'Which study sequence best follows the chapter’s logic?', options: ['Kanji readings → English spelling → pitch', 'Sound system → kana roles → vocabulary in context', 'Translation → romaji → isolated symbols', 'Stroke count → dictionary order → politeness'], correct: 1, explanation: 'The chapter builds from Japanese sounds and phonetic scripts toward kanji learned through useful vocabulary.' },
  { id: 'q4', chapterId: 'nouns', type: 'Grammar', prompt: 'You want to introduce “today” as the topic before commenting on the weather. Which particle fits?', context: '今日 ___ 暑い。', options: ['を', 'で', 'は', 'に'], correct: 2, explanation: 'は sets 今日 as the frame: “As for today, it is hot.”' },
  { id: 'q5', chapterId: 'nouns', type: 'Translation', prompt: 'What nuance does ね most naturally add here?', context: '静かですね。', options: ['A command to be quiet', 'A request for agreement or shared recognition', 'A strong contradiction', 'A direct question about identity'], correct: 1, explanation: 'ね invites the listener to align with or confirm the speaker’s observation: “It’s quiet, isn’t it?”' },
  { id: 'q6', chapterId: 'nouns', type: 'Construction', prompt: 'Which order means “my Japanese teacher”?', options: ['先生の日本語の私', '私の日本語の先生', '日本語の私の先生', '私の先生の日本語'], correct: 1, explanation: '私の modifies 日本語の先生: “my [Japanese-language teacher].” Japanese modifiers come before the noun they describe.' },
  { id: 'q7', chapterId: 'verbs', type: 'Grammar', prompt: 'Which particle marks the place where an action happens?', context: '図書館 ___ 勉強する。', options: ['を', 'で', 'へ', 'と'], correct: 1, explanation: 'で marks the setting where an action takes place: studying at the library.' },
  { id: 'q8', chapterId: 'verbs', type: 'Translation', prompt: 'What is the most natural interpretation when the subject is already understood?', context: '食べない。', options: ['Food does not exist', 'Someone will not eat / does not eat', 'Please eat', 'Someone wanted to eat'], correct: 1, explanation: '食べない is the plain negative of 食べる. The person is understood from context.' },
  { id: 'q9', chapterId: 'verbs', type: 'Construction', prompt: 'Which sentence correctly asks “What do you eat?”', options: ['何が食べる？', '何で食べる？', '何を食べる？', '何に食べる？'], correct: 2, explanation: 'The unknown item is the direct object of 食べる, so the question word keeps the object particle: 何を.' },
  { id: 'q10', chapterId: 'tenses', type: 'Grammar', prompt: 'Which form can describe both an action in progress and a continuing result?', options: ['Dictionary form', 'ている', 'Past + こと', 'Volitional form'], correct: 1, explanation: 'ている can describe an ongoing action or the state resulting from a change, depending on the verb.' },
  { id: 'q11', chapterId: 'tenses', type: 'Translation', prompt: 'What does this sentence most naturally say?', context: '日本に行ったことがある。', options: ['I am going to Japan now', 'I have been to Japan before', 'I always go to Japan', 'I was made to go to Japan'], correct: 1, explanation: 'A past verb followed by ことがある presents the event as an experience that has occurred before.' },
  { id: 'q12', chapterId: 'tenses', type: 'Construction', prompt: 'Which sentence gives representative weekend activities rather than a complete sequence?', options: ['本を読んで、映画を見た。', '本を読んだり、映画を見たりする。', '本を読むと、映画を見る。', '本を読んだから、映画を見た。'], correct: 1, explanation: 'たり…たりする lists representative examples. A て-form chain normally presents actions in sequence.' },
  { id: 'q13', chapterId: 'numbers', type: 'Grammar', prompt: 'Which pattern correctly compares trains and buses for speed?', options: ['電車はバスを速い', '電車よりバスが速く', 'バスより電車のほうが速い', 'バスで電車に速い'], correct: 2, explanation: 'より marks the baseline and のほう marks the side judged to have more of the quality.' },
  { id: 'q14', chapterId: 'numbers', type: 'Translation', prompt: 'What does the quantity phrase mean here?', context: 'コーヒーを二杯飲んだ。', options: ['I drank coffee twice', 'I drank two cups of coffee', 'I drank coffee at two o’clock', 'Two people drank coffee'], correct: 1, explanation: '杯 is a counter for cupfuls or glassfuls, so 二杯 gives the measured quantity of coffee.' },
  { id: 'q15', chapterId: 'numbers', type: 'Construction', prompt: 'Which sentence naturally says “I study for three hours”?', options: ['三時に勉強する。', '三時間勉強する。', '三時間に勉強する。', '三つを勉強する。'], correct: 1, explanation: '三時間 is a duration and usually appears without に. 三時 means three o’clock, a point in time.' },
  { id: 'q16', chapterId: 'uncertainty', type: 'Grammar', prompt: 'Which sentence reports information you heard rather than a visual impression?', options: ['雨が降りそうだ。', '雨が降るそうだ。', '雨を降ってみる。', '雨が降ればいい。'], correct: 1, explanation: 'A complete plain clause followed by そうだ reports hearsay. The verb stem pattern 降りそう describes appearance.' },
  { id: 'q17', chapterId: 'uncertainty', type: 'Translation', prompt: 'What nuance does てしまう add here?', context: '鍵を忘れてしまった。', options: ['I deliberately hid the key', 'I unfortunately ended up forgetting the key', 'I might forget the key', 'I tried forgetting the key'], correct: 1, explanation: 'Here てしまう presents the completed event as regrettable or unintended.' },
  { id: 'q18', chapterId: 'uncertainty', type: 'Construction', prompt: 'You want to say “I don’t know whether the shop is open.” Which sentence fits?', options: ['店が開くと知らない。', '店が開いているか分からない。', '店を開けそうではない。', '店が開けば分かるか。'], correct: 1, explanation: 'か packages the yes/no uncertainty as an embedded question governed by 分からない.' },
  { id: 'q19', chapterId: 'obligations', type: 'Grammar', prompt: 'What is the underlying logic of なければならない?', options: ['Doing it would be good', 'If one does not do it, that will not do', 'Someone else may do it', 'The action happened unintentionally'], correct: 1, explanation: 'The pattern expresses necessity indirectly: if the action is not done, the result is unacceptable.' },
  { id: 'q20', chapterId: 'obligations', type: 'Translation', prompt: 'What viewpoint is expressed here?', context: '友達が手伝ってくれた。', options: ['I helped my friend', 'My friend received help elsewhere', 'My friend helped me or my side', 'I made my friend help'], correct: 2, explanation: 'てくれる presents another person’s action as a favor directed toward the speaker or the speaker’s in-group.' },
  { id: 'q21', chapterId: 'obligations', type: 'Construction', prompt: 'Which is a natural recommendation to get more rest?', options: ['もっと休んだほうがいい。', 'もっと休まなくてもいい。', 'もっと休んではいけない。', 'もっと休ませられた。'], correct: 0, explanation: 'Past plain + ほうがいい recommends doing the action. The pattern does not mean the rest is already completed.' },
  { id: 'q22', chapterId: 'expressions', type: 'Grammar', prompt: 'Which form focuses on a state intentionally left in place?', context: '窓が開けて ___。', options: ['いる', 'ある', 'みる', 'しまう'], correct: 1, explanation: 'Transitive てある describes the resulting state of an intentional action: the window has been opened and left that way.' },
  { id: 'q23', chapterId: 'expressions', type: 'Translation', prompt: 'What does this sentence say about the action?', context: 'この本は読みやすい。', options: ['This book is allowed to be read', 'This book has just been read', 'This book is easy to read', 'This book must be read'], correct: 2, explanation: 'Verb stem + やすい describes an action as easy or naturally prone to happen.' },
  { id: 'q24', chapterId: 'expressions', type: 'Construction', prompt: 'Which sentence means “I left without eating breakfast”?', options: ['朝ご飯を食べて出た。', '朝ご飯を食べずに出た。', '朝ご飯を食べやすく出た。', '朝ご飯を食べてある。'], correct: 1, explanation: 'ずに connects a negative circumstance to the main action: leaving without eating breakfast.' },
];

export const reviewCards: ReviewCard[] = [
  { id: 'r1', lessonId: 'c1-overview', tag: 'Writing systems', prompt: 'What distinct jobs do hiragana, katakana, and kanji perform?', answer: 'Hiragana is the core phonetic and grammatical script; katakana commonly marks loanwords and foreign names; kanji represents meaningful vocabulary units.' },
  { id: 'r2', lessonId: 'c1-sounds', tag: 'Pronunciation', prompt: 'Why can vowel length and doubled consonants change meaning?', answer: 'They change sound timing. Japanese treats that timing as part of the word, so shortening or lengthening it can produce a different word.' },
  { id: 'r3', lessonId: 'c1-kanji', tag: 'Learning strategy', prompt: 'What should you learn together when meeting a new kanji?', answer: 'Learn the complete vocabulary word, its pronunciation, meaning, and context—not a detached list of possible readings.' },
  { id: 'r4', lessonId: 'c2-state', tag: 'State-of-being', prompt: 'What is the difference between だ and です in a basic noun statement?', answer: 'だ adds casual assertion; です adds politeness. です is not simply a direct translation of English “is.”' },
  { id: 'r5', lessonId: 'c2-topic', tag: 'Particles', prompt: 'Why is a は-marked topic not automatically the subject?', answer: 'は establishes the frame of discussion. The grammatical subject or focused identity can be different and may be marked by が.' },
  { id: 'r6', lessonId: 'c2-ending', tag: 'Pragmatics', prompt: 'Contrast the conversational jobs of よ and ね.', answer: 'よ presents information to the listener; ね seeks agreement, confirmation, or a sense of shared recognition.' },
  { id: 'r7', lessonId: 'c2-adjectives', tag: 'Adjectives', prompt: 'How do い-adjectives and な-adjectives differ before a noun?', answer: 'An い-adjective directly precedes the noun. A な-adjective uses な between the adjective and noun.' },
  { id: 'r8', lessonId: 'c2-no', tag: 'Noun modification', prompt: 'What broad relationship does A の B express?', answer: 'A describes a property or relationship of B, such as possession, type, membership, material, or location.' },
  { id: 'r9', lessonId: 'c3-particles', tag: 'Verb particles', prompt: 'Contrast に and で with locations.', answer: 'に commonly marks a destination or existence location; で marks the place where an action occurs.' },
  { id: 'r10', lessonId: 'c3-existence', tag: 'Existence', prompt: 'When do you normally choose いる instead of ある?', answer: 'Use いる for animate beings such as people and animals; use ある for inanimate things and events.' },
  { id: 'r11', lessonId: 'c3-polite', tag: 'Register', prompt: 'What does changing a verb to ます primarily change?', answer: 'It changes the social politeness level, not the core action or grammatical completeness.' },
  { id: 'r12', lessonId: 'c3-clauses', tag: 'Verb clauses', prompt: 'How does a Japanese verb clause describe a noun?', answer: 'Place the plain-form clause directly before the noun. No relative pronoun such as “that” or “who” is required.' },
  { id: 'r13', lessonId: 'c4-progressive', tag: 'Aspect', prompt: 'Why does ている not always translate as “is doing”?', answer: 'Depending on the verb, it can show an action in progress, a habitual activity, or the continuing state left by a completed change.' },
  { id: 'r14', lessonId: 'c4-verb-past', tag: 'Past tense', prompt: 'How is the plain past related to the て-form?', answer: 'It follows the same sound changes, replacing final て with た and で with だ.' },
  { id: 'r15', lessonId: 'c4-experiences', tag: 'Experience', prompt: 'What is the difference between a simple past event and past + ことがある?', answer: 'Simple past refers to an event; past + ことがある frames the event as something experienced at least once.' },
  { id: 'r16', lessonId: 'c4-transitivity', tag: 'Transitivity', prompt: 'How do transitive and intransitive verb pairs differ in viewpoint?', answer: 'A transitive verb focuses on an actor changing an object; an intransitive verb focuses on the thing that changes or enters a state.' },
  { id: 'r17', lessonId: 'c5-numeric', tag: 'Large numbers', prompt: 'Why is 万 important when reading large Japanese numbers?', answer: 'It groups values by ten-thousands, so large numbers are naturally parsed in four-digit groups rather than English-style three-digit groups.' },
  { id: 'r18', lessonId: 'c5-counters', tag: 'Counters', prompt: 'What information does a Japanese counter add to a number?', answer: 'It classifies the type or shape of the item being counted, and the combined form may trigger an irregular pronunciation.' },
  { id: 'r19', lessonId: 'c5-datetime', tag: 'Time', prompt: 'Contrast 三時 and 三時間.', answer: '三時 is the point “three o’clock”; 三時間 is the duration “three hours.”' },
  { id: 'r20', lessonId: 'c5-comparisons', tag: 'Comparison', prompt: 'What jobs do より and のほう perform in a comparison?', answer: 'より marks the baseline, while のほう identifies the side judged to have more of the compared quality.' },
  { id: 'r21', lessonId: 'c6-potential', tag: 'Potential', prompt: 'Why can が mark the thing someone is able to do?', answer: 'A potential verb describes a possible state, so the thing that is possible is often treated as the focused subject with が.' },
  { id: 'r22', lessonId: 'c6-appearance', tag: 'Evidence', prompt: 'How do appearance そう and hearsay そう differ in form?', answer: 'Appearance attaches to a verb stem or adjective base; hearsay follows a complete plain-form clause.' },
  { id: 'r23', lessonId: 'c6-unintended', tag: 'Completion', prompt: 'What two broad meanings can てしまう express?', answer: 'It can emphasize that an action is fully completed or that the result is unintended, regrettable, or unfortunate.' },
  { id: 'r24', lessonId: 'c6-questions', tag: 'Embedded questions', prompt: 'What does か do inside a larger sentence?', answer: 'It packages an open or yes/no question as uncertain content that can be known, checked, decided, or wondered about.' },
  { id: 'r25', lessonId: 'c7-consequences', tag: 'Permission', prompt: 'Contrast てもいい and てはいけない.', answer: 'てもいい judges doing the action as acceptable and grants permission; てはいけない judges it unacceptable and prohibits it.' },
  { id: 'r26', lessonId: 'c7-required', tag: 'Obligation', prompt: 'How does なければならない express “must”?', answer: 'It literally presents not doing the action as a condition that will not do, creating an obligation to act.' },
  { id: 'r27', lessonId: 'c7-giving', tag: 'Viewpoint', prompt: 'What determines whether あげる, くれる, or もらう is used?', answer: 'The direction of the gift or favor relative to the speaker’s side and whether the sentence takes the giver’s or receiver’s viewpoint.' },
  { id: 'r28', lessonId: 'c7-causative-passive', tag: 'Voice', prompt: 'What viewpoint change does the passive create?', answer: 'It makes the affected person or thing the grammatical focus, often highlighting how another person’s action affected them.' },
  { id: 'r29', lessonId: 'c8-slang', tag: 'Register', prompt: 'What should guide your use of casual contractions?', answer: 'The relationship, setting, and speech style. Recognizing a contraction does not mean it is suitable in every conversation.' },
  { id: 'r30', lessonId: 'c8-te-states', tag: 'Resulting states', prompt: 'Contrast てある and ておく.', answer: 'てある describes an intentional result that remains; ておく focuses on doing something in preparation or leaving it that way.' },
  { id: 'r31', lessonId: 'c8-easy-difficult', tag: 'Tendency', prompt: 'What does verb stem + やすい or にくい describe?', answer: 'It describes an action as practically easy or difficult, or naturally prone or resistant to happening.' },
  { id: 'r32', lessonId: 'c8-inaction', tag: 'Inaction', prompt: 'How do ないで and ずに connect actions?', answer: 'They present the first action as not done while the second action occurs, often translating as “without doing.”' },
];

export const chapterDrills: Record<string, { title: string; prompt: string; hint: string; answer: string }[]> = {
  writing: [
    { title: 'Script choice', prompt: 'A menu includes an imported word, a grammatical particle, and the main content word. Explain which script is likely for each.', hint: 'Think about function, not visual style.', answer: 'The imported word is likely katakana, the grammatical particle hiragana, and the main content word often kanji (possibly with a hiragana ending).' },
    { title: 'Sound diagnosis', prompt: 'A listener confuses two words that differ only in vowel length. What should the learner practice?', hint: 'Japanese sound timing carries meaning.', answer: 'Practice the duration contrast inside complete words and sentences, recording and comparing the timing rather than adding English-style stress.' },
  ],
  nouns: [
    { title: 'Reframe the topic', prompt: 'Turn “The café is quiet” into a comment framed explicitly as “as for this café…”.', hint: 'Mark the frame with は.', answer: 'このカフェは静か。 / このカフェは静かです。' },
    { title: 'Choose the list', prompt: 'You mention books and music as examples of your hobbies, but the list is not complete. Which listing particle fits?', hint: 'One particle closes the list; another leaves it open.', answer: 'Use や: 本や音楽. It presents representative examples rather than an exhaustive list.' },
  ],
  verbs: [
    { title: 'Label the roles', prompt: 'In “I study Japanese at home,” identify the particle for Japanese and the particle for home.', hint: 'One noun is the object; the other is the action setting.', answer: '日本語を家で勉強する。 を marks the object; で marks where the action happens.' },
    { title: 'Keep the question role', prompt: 'Change “I eat sushi” into “What do you eat?” while preserving the missing noun’s grammatical role.', hint: 'The question word inherits the original particle.', answer: '何を食べる？ The unknown item remains the direct object, so it keeps を.' },
  ],
  tenses: [
    { title: 'Sequence or sample?', prompt: 'You cooked, ate, and then washed the dishes. Choose between a て-form chain and たり-list, and explain why.', hint: 'Did the actions form an ordered account or just examples?', answer: 'Use a て-form sequence: 料理を作って、食べて、皿を洗った。 The actions are presented in chronological order, and the final verb carries past tense.' },
    { title: 'Shift the viewpoint', prompt: 'Express both “I opened the door” and “the door opened,” keeping the same event but changing focus.', hint: 'Choose the transitive or intransitive member of the pair.', answer: 'ドアを開けた focuses on someone acting on the door; ドアが開いた focuses on the door’s change of state.' },
  ],
  numbers: [
    { title: 'Plan the quantity', prompt: 'Say that you bought three books and studied for two hours. Decide which counter or duration form each number needs.', hint: 'Bound objects need a counter; elapsed time uses a duration.', answer: '本を三冊買って、二時間勉強した。 冊 counts bound volumes, while 時間 marks a duration and normally needs no に.' },
    { title: 'Compare a route', prompt: 'State that the train is faster than the bus, then say you will go to the station by train.', hint: 'Use より…のほう and mark transportation with で.', answer: 'バスより電車のほうが速い。電車で駅に行く。 より sets the baseline, のほう marks the preferred side, and で marks the means.' },
  ],
  uncertainty: [
    { title: 'Name your evidence', prompt: 'Give one sentence for “It looks like rain” and another for “I heard it will rain.”', hint: 'Appearance attaches differently from reported information.', answer: '雨が降りそうだ describes appearance. 雨が降るそうだ reports what was heard.' },
    { title: 'Embed the unknown', prompt: 'Say that you do not know when the meeting will finish.', hint: 'Keep the question word inside a clause ending with か.', answer: '会議がいつ終わるか分からない。 The entire いつ…か question becomes the unknown content of 分からない.' },
  ],
  obligations: [
    { title: 'Set a library rule', prompt: 'Say that talking loudly is prohibited but using a laptop is permitted.', hint: 'Judge the consequence with てはいけない or てもいい.', answer: '大きな声で話してはいけない。パソコンを使ってもいい。 The first prohibits; the second grants permission.' },
    { title: 'Choose the favor viewpoint', prompt: 'A friend carried your bag for you. Describe the favor from your side.', hint: 'The action comes toward the speaker’s benefit.', answer: '友達がかばんを持ってくれた。 てくれる frames the friend’s action as a favor toward the speaker.' },
  ],
  expressions: [
    { title: 'Prepare the room', prompt: 'Contrast “I will open the window beforehand” with “the window has been opened and left that way.”', hint: 'Preparation focuses on the action; the resulting state focuses on the object.', answer: '窓を開けておく emphasizes preparation. 窓が開けてある describes the intentional resulting state.' },
    { title: 'Leave without doing', prompt: 'Say that you went to school without eating breakfast, then describe breakfast as easy to make.', hint: 'Use a negative connective, then a verb-stem tendency form.', answer: '朝ご飯を食べずに学校へ行った。朝ご飯は作りやすい。 ずに means “without doing,” and やすい describes practical ease.' },
  ],
};
