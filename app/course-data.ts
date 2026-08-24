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
};
