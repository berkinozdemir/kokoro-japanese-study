export type LessonExample = {
  japanese: string;
  reading?: string;
  english: string;
  note?: string;
};

export type LessonContent = {
  objectives: string[];
  sections: { title: string; paragraphs: string[] }[];
  rules?: { label: string; value: string }[];
  examples: LessonExample[];
  pitfalls: string[];
  check: { prompt: string; answer: string };
};

export const lessonContent: Record<string, LessonContent> = {
  'c1-overview': {
    objectives: ['Name the three scripts and describe their usual roles', 'Understand why Japanese mixes scripts in one sentence', 'Treat pronunciation as timing and pitch rather than English-style stress'],
    sections: [
      { title: 'One language, three writing tools', paragraphs: ['Japanese does not choose one alphabet for an entire sentence. Hiragana, katakana, and kanji cooperate. Hiragana carries many grammatical pieces and can spell native words phonetically. Katakana represents the same sounds in a visibly distinct form and often marks loanwords or foreign names. Kanji supplies compact units of vocabulary and meaning.', 'Mixed writing makes a sentence easier to parse. Because ordinary Japanese does not place spaces between every word, the shift between scripts helps the eye see where vocabulary and grammar begin and end.'] },
      { title: 'Pronunciation starts with rhythm', paragraphs: ['Most kana represent one mora: a regular beat of Japanese timing. Long vowels, a small っ, and ん each affect that rhythm. Accurate timing matters because changing a beat can change the word.', 'Pitch also rises and falls across words. You do not need to master pitch accent immediately, but you should listen for melody instead of forcing the heavy stressed syllables of English onto Japanese.'] },
    ],
    rules: [
      { label: 'Hiragana', value: 'Core phonetic script; grammar, endings, and many native words' },
      { label: 'Katakana', value: 'Same sounds in a different script; loanwords, foreign names, emphasis' },
      { label: 'Kanji', value: 'Meaning-bearing characters used inside vocabulary' },
    ],
    examples: [
      { japanese: '私はコーヒーを飲む。', reading: 'わたし は コーヒー を のむ。', english: 'I drink coffee.', note: 'Kanji carries core vocabulary, katakana marks the loanword, and hiragana handles particles and the verb ending.' },
      { japanese: 'これはペンです。', reading: 'これ は ペン です。', english: 'This is a pen.', note: 'A short sentence can still mix hiragana and katakana naturally.' },
    ],
    pitfalls: ['Romaji is a temporary pronunciation aid, not a fourth Japanese script.', 'Do not read every syllable with equal English stress; listen for Japanese timing and pitch.'],
    check: { prompt: 'Why might 日本語 be easier to recognize in a sentence than writing the same word entirely in hiragana?', answer: 'Kanji visually packages the vocabulary item and distinguishes it from surrounding hiragana grammar, making word boundaries and meaning easier to see.' },
  },

  'c1-hiragana': {
    objectives: ['Understand the consonant-plus-vowel organization of hiragana', 'Recognize ん as a separate timing unit', 'Know where hiragana appears in real sentences'],
    sections: [
      { title: 'The sound grid', paragraphs: ['Hiragana is organized around five vowels—あ, い, う, え, お—and consonant rows such as か・き・く・け・こ. This grid is a map of the Japanese sound inventory, not a set of English letters. A kana normally represents a complete beat such as ka or mi.', 'A few sounds need special attention: し is usually heard as shi, ち as chi, つ as tsu, and ふ as a light fu. The Japanese r sound is a brief tongue tap rather than a strong English r or l.'] },
      { title: 'Hiragana in grammar', paragraphs: ['Hiragana is used for particles, verb and adjective endings, and many words that are normally written without kanji. It also shows the pronunciation attached to a kanji; this grammatical tail is called okurigana.', 'The character ん is unusual because it has no following vowel. It occupies its own beat and changes slightly depending on the following sound, but learners should first preserve its timing rather than forcing an English n.'] },
    ],
    rules: [
      { label: 'Vowel row', value: 'あ a · い i · う u · え e · お o' },
      { label: 'Example consonant row', value: 'か ka · き ki · く ku · け ke · こ ko' },
      { label: 'Independent nasal', value: 'ん occupies one mora and attaches to the surrounding word' },
    ],
    examples: [
      { japanese: 'たべる', reading: 'ta-be-ru', english: 'to eat', note: 'Three kana, three regular timing units.' },
      { japanese: 'おんな', reading: 'o-n-na', english: 'woman', note: 'The ん receives its own beat; it is not swallowed into the following な.' },
      { japanese: '食べる', reading: 'たべる', english: 'to eat', note: '食 carries the lexical core; べる is the hiragana ending that participates in conjugation.' },
    ],
    pitfalls: ['Do not pronounce ら・り・る・れ・ろ as a heavy English r.', 'Do not collapse ん into the previous vowel; preserve its timing.'],
    check: { prompt: 'In 食べない, what job is the hiragana after 食 doing?', answer: 'It carries the verb’s pronunciation and conjugating ending. The change from べる to べない expresses the negative form.' },
  },

  'c1-katakana': {
    objectives: ['Explain the communicative role of katakana', 'Recognize that loanwords are adapted to Japanese sounds', 'Avoid reading katakana as if it preserved the source-language pronunciation'],
    sections: [
      { title: 'A different look, the same sound system', paragraphs: ['Katakana represents essentially the same sound inventory as hiragana. Learning it does not mean learning a second pronunciation system; it means learning a second visual set for the same Japanese beats.', 'Its most visible job is marking words borrowed from other languages, foreign names, and many international place names. It can also signal sound effects, scientific categories, or visual emphasis—similar to the way italics can attract attention.'] },
      { title: 'Borrowed does not mean unchanged', paragraphs: ['A borrowed word must fit Japanese phonology. Consonant clusters are usually broken up with vowels, final consonants often gain a vowel, and sounds absent from older Japanese are approximated. The result is a Japanese word with Japanese timing.', 'Train yourself to hear and say the katakana form as it exists in Japanese. Reconstructing the English source can help with meaning, but it should not control your pronunciation.'] },
    ],
    rules: [
      { label: 'コーヒー', value: 'kōhī · coffee; two long vowels matter' },
      { label: 'ホテル', value: 'hoteru · hotel; the consonant cluster is opened with vowels' },
      { label: 'アメリカ', value: 'amerika · America; pronounced with Japanese rhythm' },
    ],
    examples: [
      { japanese: 'ホテルでコーヒーを飲む。', reading: 'ホテル で コーヒー を のむ。', english: 'I drink coffee at the hotel.', note: 'Both imported nouns use katakana; the surrounding grammar remains hiragana.' },
      { japanese: 'スマートフォン', reading: 'su-mā-to-fo-n', english: 'smartphone', note: 'The source phrase is reshaped into Japanese mora timing.' },
    ],
    pitfalls: ['Do not pronounce a loanword exactly as its English source.', 'シ/ツ and ソ/ン are distinguished by stroke direction and proportion, not by one isolated line.'],
    check: { prompt: 'Why is “computer” represented as コンピューター rather than a close copy of the English consonants?', answer: 'Japanese adapts the word to its own available sounds and timing units. The result must be pronounceable inside Japanese phonology.' },
  },

  'c1-sounds': {
    objectives: ['Explain dakuten and handakuten', 'Distinguish contracted sounds, doubled consonants, and long vowels', 'Notice how timing contrasts can change meaning'],
    sections: [
      { title: 'Changing consonant quality', paragraphs: ['Two small marks called dakuten voice certain consonants: か becomes が, さ becomes ざ, た becomes だ, and は becomes ば. A small circle called handakuten changes the h-row to the p-row: は becomes ぱ.', 'Small や, ゆ, or よ can combine with an i-column kana to form one blended beat, such as きゃ kya or しゅ shu. The small kana is not pronounced as a full separate や, ゆ, or よ.'] },
      { title: 'Timing changes meaning', paragraphs: ['A small っ creates a pause or held consonant before the following kana. Compare きて kite, “come,” with きって kitte, “stamp.” The second word contains an extra timing unit.', 'A long vowel also occupies extra time. おばさん means “aunt” or “middle-aged woman,” while おばあさん means “grandmother.” The difference is not merely emphasis; vowel duration belongs to the word.'] },
    ],
    rules: [
      { label: 'Dakuten', value: 'か→が · さ→ざ · た→だ · は→ば' },
      { label: 'Handakuten', value: 'は→ぱ' },
      { label: 'Contracted sound', value: 'き + small ゃ = きゃ, one blended mora' },
      { label: 'Small っ', value: 'Adds a timing unit by holding the following consonant' },
    ],
    examples: [
      { japanese: 'きて / きって', reading: 'ki-te / ki-t-te', english: 'come / postage stamp', note: 'The small っ creates a meaningful timing contrast.' },
      { japanese: 'おばさん / おばあさん', reading: 'o-ba-sa-n / o-ba-a-sa-n', english: 'aunt / grandmother', note: 'The long vowel changes the word.' },
      { japanese: 'きゃく', reading: 'kya-ku', english: 'guest', note: 'きゃ is blended; it is not ki-ya.' },
    ],
    pitfalls: ['Do not treat small ゃ・ゅ・ょ as full-size syllables.', 'Do not represent a small っ by adding an English vowel; preserve the silent hold.'],
    check: { prompt: 'What is the structural difference between きや and きゃ?', answer: 'きや has two full kana beats, ki-ya. きゃ combines き with a small ゃ into the blended sound kya.' },
  },

  'c1-kanji': {
    objectives: ['Understand the relationship between kanji and vocabulary', 'Distinguish on-readings and kun-readings without memorizing them in isolation', 'Use okurigana and context to identify a word'],
    sections: [
      { title: 'Kanji is vocabulary infrastructure', paragraphs: ['Kanji characters represent meaningful elements inside words. A character is not a picture that always equals one English definition, nor an alphabetic letter with one fixed sound. Its pronunciation depends on the word in which it appears.', 'Japanese readings traditionally fall into kun-readings, associated with native Japanese words, and on-readings, historically connected to Chinese pronunciations. This distinction explains patterns, but the practical unit to learn is still the complete word.'] },
      { title: 'Learn words, not reading lists', paragraphs: ['The character 人 appears as ひと when it is the standalone word “person,” as じん in 日本人, and as にん in 三人. Memorizing 人 = hito/jin/nin without vocabulary gives you no rule for choosing among them.', 'Okurigana—the hiragana attached to a kanji—often reveals grammar and helps distinguish related words. In 食べる, the kanji anchors the meaning “eat,” while べる shows the rest of the dictionary form and later changes during conjugation.'] },
    ],
    rules: [
      { label: '人', value: 'ひと · a person' },
      { label: '日本人', value: 'にほんじん · Japanese person' },
      { label: '三人', value: 'さんにん · three people' },
      { label: '食べる', value: 'たべる · to eat; hiragana ending shows grammar' },
    ],
    examples: [
      { japanese: '日本人の先生', reading: 'にほんじん の せんせい', english: 'a Japanese teacher / a teacher who is Japanese', note: 'The reading じん belongs to the complete word 日本人.' },
      { japanese: '魚を食べない。', reading: 'さかな を たべない。', english: 'I do not eat fish.', note: 'The okurigana changes with the negative conjugation while 食 remains.' },
    ],
    pitfalls: ['Do not try to choose a kanji reading before identifying the full vocabulary word.', 'A one-word English gloss is only a memory aid; context determines the word’s actual nuance.'],
    check: { prompt: 'Why is it more useful to learn 日本人 as にほんじん than to memorize 人 has a reading じん?', answer: 'The complete word tells you exactly when that reading occurs and connects sound, meaning, and usage in one retrievable unit.' },
  },

  'c1-numbers': {
    objectives: ['Build numbers from 1 through 99', 'Understand that some number expressions use alternate readings', 'Ask and state age naturally'],
    sections: [
      { title: 'A regular decimal pattern', paragraphs: ['The basic sequence is 一 いち, 二 に, 三 さん, 四 よん, 五 ご, 六 ろく, 七 なな, 八 はち, 九 きゅう, 十 じゅう. After ten, numbers are built by multiplication and addition: 二十 is two tens, and 二十三 is two tens plus three.', 'Four and seven also have the readings し and しち. Which reading sounds natural depends on the expression. Begin with common complete forms rather than searching for one universal reading.'] },
      { title: 'Age as a counter expression', paragraphs: ['Japanese attaches counters to numbers according to what is being counted. Age uses 歳 さい. Most ages follow number + さい, but one year old is いっさい, eight is はっさい, ten is じゅっさい, and twenty years old has the special word はたち.', 'To ask age, 何歳 なんさい is neutral. おいくつ is a softer or more polite alternative in many contexts.'] },
    ],
    rules: [
      { label: '11', value: '十一 · じゅういち · ten + one' },
      { label: '20', value: '二十 · にじゅう · two tens' },
      { label: '23', value: '二十三 · にじゅうさん' },
      { label: '20 years old', value: '二十歳 · はたち · special reading' },
    ],
    examples: [
      { japanese: '何歳ですか。', reading: 'なんさい です か。', english: 'How old are you?', note: 'Appropriateness depends on the relationship and context.' },
      { japanese: '二十三歳です。', reading: 'にじゅうさんさい です。', english: 'I am twenty-three years old.' },
    ],
    pitfalls: ['Do not assume a number always keeps the same sound before every counter.', 'Age questions can be personal; grammar does not decide whether the question is socially appropriate.'],
    check: { prompt: 'How is 47 constructed before adding any counter?', answer: '四十七: four tens plus seven, normally read よんじゅうなな in a straightforward standalone count.' },
  },

  'c1-summary': {
    objectives: ['Combine the three scripts in a meaningful introduction', 'Apply Japanese timing to familiar information', 'Choose a realistic next step for continued literacy'],
    sections: [
      { title: 'From script knowledge to communication', paragraphs: ['You now have a working model of Japanese writing: kana represents sound and grammatical detail, while kanji packages vocabulary and meaning. The goal is not to finish memorizing the writing system before using Japanese. Reading, listening, and producing small meaningful phrases should reinforce one another.', 'A self-introduction gives the scripts a purpose. A name may appear in katakana, basic grammar in hiragana, and familiar vocabulary in kanji. You do not need advanced grammar to notice how the system cooperates.'] },
      { title: 'A sustainable literacy habit', paragraphs: ['Continue learning kanji through the words that appear in the grammar course. When a word is new, save the whole form: spelling, reading, meaning, and one sentence. This avoids building a disconnected collection of character facts.', 'For pronunciation, shadow short native recordings and compare timing. Focus on one contrast at a time—long vowels, small っ, ん, or a difficult consonant row.'] },
    ],
    rules: [
      { label: 'Read', value: 'Notice script changes and identify complete vocabulary chunks' },
      { label: 'Listen', value: 'Track mora timing and pitch movement' },
      { label: 'Record', value: 'Save words with reading, meaning, and context' },
      { label: 'Use', value: 'Create a small message instead of waiting for perfect recall' },
    ],
    examples: [
      { japanese: 'はじめまして。ベルキンです。', reading: 'はじめまして。ベルキン です。', english: 'Nice to meet you. I’m Berkin.', note: 'A katakana name combines naturally with hiragana grammar.' },
      { japanese: 'トルコ人です。', reading: 'トルコじん です。', english: 'I am Turkish.', note: 'Katakana and kanji combine inside one predicate.' },
    ],
    pitfalls: ['Do not postpone grammar until every character feels perfect.', 'Do not replace Japanese reading practice with permanent romaji.'],
    check: { prompt: 'What four pieces should you save when learning a new kanji word?', answer: 'Its written vocabulary form, pronunciation, meaning in context, and at least one natural example sentence.' },
  },

  'c2-overview': {
    objectives: ['Understand what state-of-being contributes to a sentence', 'See how particles organize information', 'Distinguish noun-like and self-conjugating predicates'],
    sections: [
      { title: 'Describing before acting', paragraphs: ['This chapter builds sentences that identify, classify, and describe. A Japanese sentence does not need a word-for-word copy of English “to be.” In casual speech, a noun or adjective can often stand as the predicate on its own.', 'Particles label how information participates in the sentence. は frames a topic, が identifies focused information, も adds another item, and の connects nouns. These relationships matter more than copying English word order.'] },
      { title: 'Two adjective families', paragraphs: ['い-adjectives contain their own state and conjugate by changing the final い. な-adjectives behave more like nouns: they use な directly before a noun and share many noun conjugations when they end a sentence.', 'The chapter also adds conversational tools—sentence endings, explanatory の, conjunctions, and lists—so descriptions become connected discourse rather than isolated labels.'] },
    ],
    examples: [
      { japanese: 'この町は静かです。', reading: 'この まち は しずか です。', english: 'This town is quiet.', note: 'は frames the town; 静か is a な-adjective predicate.' },
      { japanese: '食べ物もおいしい。', reading: 'たべもの も おいしい。', english: 'The food is delicious too.', note: 'も adds the food to an existing context.' },
    ],
    pitfalls: ['Do not force an explicit subject into every Japanese sentence.', 'Do not treat every word ending in い as an い-adjective.'],
    check: { prompt: 'What is the practical difference between a particle and English word order?', answer: 'A particle explicitly labels a noun’s informational or grammatical role, allowing Japanese word order to remain comparatively flexible.' },
  },

  'c2-state': {
    objectives: ['Make casual and polite noun statements', 'Understand what だ asserts', 'Avoid treating です as a universal form of “is”'],
    sections: [
      { title: 'A noun can be the predicate', paragraphs: ['In a casual context, 学生 can function as a complete answer meaning “(I/he/she) is a student.” The missing participant is recovered from context. Adding だ makes the statement assertive: 学生だ.', 'です adds politeness to a noun statement: 学生です. It does not supply an English subject, and it is not used mechanically wherever English has “is.” Japanese predicate type determines the grammar.'] },
      { title: 'Questions use context and intonation', paragraphs: ['Casual questions can use rising intonation: 学生？ In polite speech, か commonly marks the question: 学生ですか. The answer can remain compact because the topic is already understood.', 'Avoid だ at the end of an ordinary direct question. 学生だ？ can sound rough or confrontational depending on delivery and speaker.'] },
    ],
    rules: [
      { label: '学生', value: 'Student / is a student · neutral casual predicate' },
      { label: '学生だ', value: 'Is a student · casual assertion' },
      { label: '学生です', value: 'Is a student · polite' },
      { label: '学生ですか', value: 'Is [someone] a student? · polite question' },
    ],
    examples: [
      { japanese: '田中さんは先生です。', reading: 'たなかさん は せんせい です。', english: 'Tanaka is a teacher.' },
      { japanese: '先生？— ううん、学生。', reading: 'せんせい？— ううん、がくせい。', english: 'A teacher? — No, a student.', note: 'The casual reply needs no repeated subject.' },
    ],
    pitfalls: ['Do not attach だ after an い-adjective: 高いだ is incorrect.', 'Politeness and grammatical tense are separate dimensions.'],
    check: { prompt: 'What changes when 学生 becomes 学生です?', answer: 'The social register becomes polite. The core classification “is a student” remains the same.' },
  },

  'c2-topic': {
    objectives: ['Use は to establish or contrast a topic', 'Use も to include an additional item', 'Use が to identify focused or newly selected information'],
    sections: [
      { title: 'Topic and comment', paragraphs: ['は takes a phrase and makes it the frame for what follows. 私は学生です is literally organized as “as for me—student.” The comment tells us something relevant about that frame.', 'A topic is not automatically the grammatical subject. は can replace or sit conceptually over several underlying roles. It also creates contrast: コーヒーは飲む can imply “coffee, at least, I drink,” perhaps contrasting it with something else.'] },
      { title: 'Adding and identifying', paragraphs: ['も means “also” or “too” and normally replaces は, が, or を in simple patterns. 私も学生です adds the speaker to another known student.', 'が often identifies the item that satisfies an unknown slot. If someone asks 誰が先生ですか, the answer 田中さんが先生です selects Tanaka as the person who is the teacher.'] },
    ],
    rules: [
      { label: 'X は …', value: 'As for X … · topic or contrast' },
      { label: 'X も …', value: 'X too / also …' },
      { label: 'X が …', value: 'X is the identified or focused participant' },
    ],
    examples: [
      { japanese: '私は学生です。妹も学生です。', reading: 'わたし は がくせい です。いもうと も がくせい です。', english: 'I am a student. My younger sister is also a student.' },
      { japanese: '誰が先生ですか。— 山田さんが先生です。', reading: 'だれ が せんせい です か。— やまださん が せんせい です。', english: 'Who is the teacher? — Yamada is the teacher.' },
    ],
    pitfalls: ['Do not translate は and が with one fixed English word.', 'Do not put は after every noun simply because it appears near the beginning.'],
    check: { prompt: 'Why does 誰が先生ですか use が rather than は?', answer: 'The identity of the teacher is the unknown focus. が marks the slot that the answer will identify.' },
  },

  'c2-people': {
    objectives: ['Address people with names and roles', 'Recognize why pronouns are often omitted', 'Choose common honorifics without overgeneralizing'],
    sections: [
      { title: 'Names are safer than “you”', paragraphs: ['Japanese frequently uses a person’s name plus an honorific where English might use “you.” If the listener is Tanaka, 田中さんは？ can naturally mean “How about you, Tanaka?” Once the person is obvious, no reference may be needed at all.', 'あなた exists, but repeated use can sound distant, confrontational, or unusually intimate depending on context. It is not a universal replacement for English “you.”'] },
      { title: 'Honorifics and titles', paragraphs: ['さん is a broadly useful respectful suffix. 先生 is a title for teachers and certain professionals and can follow a name or stand alone. くん and ちゃん carry social meanings that depend on relationship, age, setting, and speaker; they should not be assigned from gender alone.', 'Do not attach an honorific to your own name when introducing yourself. Honorifics position other people relative to the social context.'] },
    ],
    examples: [
      { japanese: '田中さんは学生ですか。', reading: 'たなかさん は がくせい です か。', english: 'Tanaka, are you a student? / Is Tanaka a student?', note: 'Context identifies whether Tanaka is the listener or a third person.' },
      { japanese: '先生、おはようございます。', reading: 'せんせい、おはよう ございます。', english: 'Good morning, teacher.' },
    ],
    pitfalls: ['Do not add さん to your own name in a self-introduction.', 'Do not assume あなた is the natural default every time English says “you.”'],
    check: { prompt: 'If you know the listener’s name, what is often more natural than repeatedly saying あなた?', answer: 'Use the person’s name with an appropriate honorific, or omit the reference when context already makes it clear.' },
  },

  'c2-ending': {
    objectives: ['Use よ to present information', 'Use ね to seek alignment', 'Recognize that endings shape interaction rather than dictionary meaning'],
    sections: [
      { title: 'Managing shared knowledge', paragraphs: ['Sentence-ending particles show how the speaker positions a statement toward the listener. よ presents information as something the listener should register. ね invites agreement, confirmation, or a shared reaction.', 'They do not have one stable English translation. Depending on tone, よ can resemble “you know” or simple emphasis, while ね can resemble “right?”, “isn’t it?”, or a collaborative “yes, indeed.”'] },
      { title: 'Combining nuance', paragraphs: ['よね combines presentation and a request for alignment: the speaker states a view while expecting the listener to share it. かな often voices uncertainty or wondering, commonly as self-directed thought.', 'Tone and relationship matter. Adding a particle does not automatically make a sentence friendly; a strong delivery can still sound forceful.'] },
    ],
    rules: [
      { label: 'よ', value: 'Presents or emphasizes information for the listener' },
      { label: 'ね', value: 'Seeks agreement, confirmation, or shared feeling' },
      { label: 'よね', value: 'Presents a view while expecting agreement' },
      { label: 'かな', value: 'Expresses wondering or uncertainty' },
    ],
    examples: [
      { japanese: 'この店は安いよ。', reading: 'この みせ は やすい よ。', english: 'This shop is inexpensive, you know.', note: 'The speaker presents useful information.' },
      { japanese: '今日は寒いね。', reading: 'きょう は さむい ね。', english: 'It’s cold today, isn’t it?', note: 'The speaker invites a shared reaction.' },
    ],
    pitfalls: ['Do not assign one English translation to よ or ね in every sentence.', 'Avoid stacking endings you have only seen in fictional character speech without checking real usage.'],
    check: { prompt: 'Which ending better fits a fact you think the listener does not know: よ or ね?', answer: 'よ, because it presents information for the listener to take in. ね would more strongly invite agreement or shared recognition.' },
  },

  'c2-adjectives': {
    objectives: ['Distinguish い-adjectives from な-adjectives', 'Modify nouns and end sentences with both types', 'Form basic negatives accurately'],
    sections: [
      { title: 'Two grammatical behaviors', paragraphs: ['An い-adjective can directly modify a noun: 高い山, “a tall mountain.” It can also end a sentence by itself: 山は高い, “the mountain is tall.” Its final い is part of the conjugating form.', 'A な-adjective uses な before a noun: 静かな町, “a quiet town.” As a casual sentence predicate it behaves like a noun: 町は静か, or assertively 静かだ. In polite speech, 静かです is natural.'] },
      { title: 'Negatives', paragraphs: ['For an い-adjective, replace the final い with くない: 高い becomes 高くない. The adjective いい is exceptional because it conjugates from よい, producing よくない.', 'A な-adjective uses the noun-like negative じゃない: 静かじゃない. Do not add な at the end of the sentence; な only links this adjective type directly to a following noun.'] },
    ],
    rules: [
      { label: '高い山', value: 'tall mountain · い-adjective directly before noun' },
      { label: '静かな町', value: 'quiet town · な links adjective to noun' },
      { label: '高くない', value: 'not tall / not expensive' },
      { label: '静かじゃない', value: 'not quiet' },
    ],
    examples: [
      { japanese: 'この本はおもしろい。', reading: 'この ほん は おもしろい。', english: 'This book is interesting.' },
      { japanese: '便利なアプリです。', reading: 'べんり な アプリ です。', english: 'It is a convenient app.' },
      { japanese: '今日は忙しくない。', reading: 'きょう は いそがしくない。', english: 'I am not busy today.' },
    ],
    pitfalls: ['きれい and 嫌い end in an い sound but are な-adjectives.', 'Do not say 静かなです; use 静かです as the predicate.'],
    check: { prompt: 'How would you say “a quiet room” and “the room is quiet”?', answer: '静かな部屋 for the noun phrase; 部屋は静か or 部屋は静かです for the sentence.' },
  },

  'c2-register': {
    objectives: ['Treat speech style as contextual rather than biologically fixed', 'Recognize marked sentence endings', 'Build a neutral baseline before experimenting with persona'],
    sections: [
      { title: 'Style is social information', paragraphs: ['Japanese speech can index age, region, formality, relationship, and personal identity. Some resources label patterns “male” or “female,” but real usage is more fluid. A form associated with one stereotype may be playful, regional, old-fashioned, fictional, or simply individual.', 'For production, a neutral baseline is safest: ordinary plain forms with friends and です・ます in polite settings. Observe how real speakers shift across contexts before adopting strongly marked endings.'] },
      { title: 'Fiction amplifies contrast', paragraphs: ['Anime and games often give characters exaggerated speech patterns so personality is immediately audible. These patterns are valuable for recognition but unreliable as direct models for everyday conversation.', 'When you notice an ending such as ぞ, わ, or かしら, record who says it, to whom, in what setting, and with what effect. Context is part of the meaning.'] },
    ],
    examples: [
      { japanese: '行くよ。', reading: 'いく よ。', english: 'I’m going / I’ll go, you know.', note: 'A broadly usable plain statement with a common ending.' },
      { japanese: '行きます。', reading: 'いきます。', english: 'I’m going / I’ll go.', note: 'A polite neutral baseline.' },
    ],
    pitfalls: ['Do not imitate a strongly marked fictional ending without understanding its social effect.', 'Do not assume every speaker inside a demographic group uses the same style.'],
    check: { prompt: 'What information should you record when studying a strongly marked speech form?', answer: 'Record the speaker, listener, relationship, setting, emotional tone, and effect—not just a gender label.' },
  },

  'c2-no': {
    objectives: ['Use A の B to make noun relationships', 'Interpret の beyond simple possession', 'Preserve Japanese modifier order'],
    sections: [
      { title: 'A describes B', paragraphs: ['In A の B, the first noun narrows or describes the second. 私の本 is “my book,” 日本語の先生 is “a Japanese-language teacher,” and 木の机 is “a wooden desk.” Possession is only one possible relationship.', 'The final noun is the head—the thing being discussed. Everything before it builds a description. If the order feels confusing, a loose “B of A” reading can help, but natural English may use a possessive or compound noun.'] },
      { title: 'Omission when the head is known', paragraphs: ['The final noun can sometimes be omitted when it is obvious: 私の means “mine” or “my one” in the right context. This is not a free replacement for every noun; the missing item must be recoverable.', 'Long の chains are grammatically possible, but ambiguity grows. Break information into sentences when the listener would need to untangle several possible relationships.'] },
    ],
    rules: [
      { label: '私の本', value: 'my book · possession' },
      { label: '日本語の本', value: 'Japanese-language book · category/content' },
      { label: '木の机', value: 'wooden desk · material' },
      { label: '学校の先生', value: 'school teacher · affiliation' },
    ],
    examples: [
      { japanese: 'これは友達の車です。', reading: 'これ は ともだち の くるま です。', english: 'This is my friend’s car.' },
      { japanese: '日本の会社の名前', reading: 'にほん の かいしゃ の なまえ', english: 'the name of a Japanese company', note: 'Each phrase modifies the noun to its right.' },
    ],
    pitfalls: ['Do not reverse the order under the influence of English possessives.', 'Do not assume の always means ownership.'],
    check: { prompt: 'What is the head noun in 私の日本語の先生?', answer: '先生. 日本語 describes what kind of teacher, and 私の places that teacher in relation to the speaker.' },
  },

  'c2-negative': {
    objectives: ['Negate nouns and な-adjectives', 'Choose casual and polite negative forms', 'Keep い-adjective negation separate'],
    sections: [
      { title: 'The noun-like negative', paragraphs: ['じゃない is the common conversational negative for nouns and な-adjectives. 学生じゃない means “not a student,” and 静かじゃない means “not quiet.” ではない is a more formal or written alternative.', 'Polite conversation often uses じゃないです or ではありません. Both are widely encountered, with ではありません sounding more formal. Politeness is added around the negative relationship rather than by translating “is not” word by word.'] },
      { title: 'Keep predicate families distinct', paragraphs: ['い-adjectives form their own negative by changing い to くない: 高くない. Do not apply じゃない directly to an ordinary い-adjective in the basic pattern.', 'A negative can be a complete casual predicate. As elsewhere, the topic may be omitted when context already supplies it.'] },
    ],
    rules: [
      { label: '学生じゃない', value: 'not a student · casual' },
      { label: '学生じゃないです', value: 'not a student · polite conversational' },
      { label: '学生ではありません', value: 'not a student · more formal polite' },
      { label: '高くない', value: 'not tall / not expensive · い-adjective' },
    ],
    examples: [
      { japanese: '今日は休みじゃない。', reading: 'きょう は やすみ じゃない。', english: 'Today is not a day off.' },
      { japanese: 'この部屋は静かじゃないです。', reading: 'この へや は しずか じゃない です。', english: 'This room is not quiet.' },
    ],
    pitfalls: ['Do not say 高いじゃない for the basic negative “not expensive”; use 高くない.', 'じゃない can also appear in rhetorical patterns later; first master its ordinary negative use.'],
    check: { prompt: 'Why do 静か and 学生 share the same negative pattern?', answer: '静か is a な-adjective and behaves like a noun when it is the sentence predicate, so both use じゃない.' },
  },

  'c2-unknown': {
    objectives: ['Use question words as grammatical placeholders', 'Pair the unknown with an appropriate particle', 'Answer focused identity questions with が'],
    sections: [
      { title: 'The unknown keeps a role', paragraphs: ['Question words occupy the same grammatical position as the missing answer. 誰 asks for a person, 何 for a thing or content, and どれ for a choice among visible or established options. The particle tells us what role that unknown plays.', 'In 誰が先生ですか, が marks the person whose identity is being requested. In 何が好きですか, が marks what is liked because 好き behaves as a descriptive predicate rather than an action verb taking を.'] },
      { title: 'Answers mirror the focus', paragraphs: ['A direct answer often uses が: 山田さんが先生です. This identifies Yamada as the value of the missing slot. Once the identity becomes the ongoing topic, later sentences may switch to は or omit the name.', 'Do not mechanically replace every question-word particle with は. An unknown cannot normally be established as a known topic in the same way.'] },
    ],
    rules: [
      { label: '誰が', value: 'who is / who does · identity or subject focus' },
      { label: '何が', value: 'what is / what does · focused unknown' },
      { label: 'どれが', value: 'which one is / does' },
      { label: '誰の', value: 'whose / belonging to whom' },
    ],
    examples: [
      { japanese: 'どれが田中さんのかばんですか。', reading: 'どれ が たなかさん の かばん です か。', english: 'Which one is Tanaka’s bag?' },
      { japanese: '何が好き？— 音楽が好き。', reading: 'なに が すき？— おんがく が すき。', english: 'What do you like? — I like music.' },
    ],
    pitfalls: ['好き is not an action verb equivalent to English “like”; the liked item commonly takes が.', 'Choose the particle from the missing item’s role, not from the English question word alone.'],
    check: { prompt: 'Why does the answer to どれがあなたの本ですか naturally retain が?', answer: 'The answer identifies which item fills the focused unknown slot introduced with が.' },
  },

  'c2-compound': {
    objectives: ['Connect complete thoughts with consequence and contrast', 'Distinguish sentence connectors from noun-list particles', 'Use context to avoid repetitive subjects'],
    sections: [
      { title: 'Relationships between statements', paragraphs: ['だから introduces a result or conclusion: “therefore” or “so.” でも introduces contrast: “but” or “however.” そして adds another related event or fact. These connectors organize the logic between complete thoughts.', 'Japanese often places the connector at the beginning of the following sentence. This makes it easy to preserve short, clear clauses rather than forcing one long English-style sentence.'] },
      { title: 'Context carries repeated information', paragraphs: ['When two sentences share a topic, Japanese normally avoids repeating it. 今日は休み。だから、学校に行かない means “Today is a day off. So I’m not going to school.” The second sentence does not need 私は.', 'Connectors express how the speaker interprets the relationship. だから claims a consequence; it should not be used where the connection is merely chronological.'] },
    ],
    rules: [
      { label: 'だから', value: 'therefore / so · result or conclusion' },
      { label: 'でも', value: 'but / however · contrast' },
      { label: 'そして', value: 'and then / moreover · related addition' },
    ],
    examples: [
      { japanese: 'この店は安い。でも、おいしくない。', reading: 'この みせ は やすい。でも、おいしくない。', english: 'This shop is inexpensive. But it is not tasty.' },
      { japanese: '明日は休み。だから、暇です。', reading: 'あした は やすみ。だから、ひま です。', english: 'Tomorrow is a day off. So I am free.' },
    ],
    pitfalls: ['Do not confuse でも as a sentence connector with later particle combinations that look similar.', 'Do not repeat 私は in every connected sentence when the topic remains obvious.'],
    check: { prompt: 'Which connector fits when the second statement is presented as a result of the first?', answer: 'だから, because it explicitly frames the following statement as a consequence or conclusion.' },
  },

  'c2-listing': {
    objectives: ['Use と for a contextually complete list', 'Use や for representative examples', 'Recognize とか as a conversational listing option'],
    sections: [
      { title: 'Closed and open lists', paragraphs: ['と links nouns into a list understood as complete for the current purpose: パンと卵 means “bread and eggs.” It can also connect the final listed noun to the rest of the sentence.', 'や presents examples and leaves room for other items: パンや卵 means “bread, eggs, and things like that.” The English word “and” does not preserve this distinction, so choose based on whether your list is exhaustive.'] },
      { title: 'Conversational examples with とか', paragraphs: ['とか can list casual examples, often with a loose “things like” feeling. Repeating it after multiple items is common in conversation: 映画とか音楽とか.', 'The list particle does not decide the role of the whole phrase. After building the noun list, another particle may mark it as topic, object, or location.'] },
    ],
    rules: [
      { label: 'A と B', value: 'A and B · complete list in context' },
      { label: 'A や B', value: 'A, B, and others · representative list' },
      { label: 'A とか B とか', value: 'things like A and B · conversational examples' },
    ],
    examples: [
      { japanese: 'パンと卵を買う。', reading: 'パン と たまご を かう。', english: 'I will buy bread and eggs.', note: 'The pair is presented as the relevant complete list.' },
      { japanese: '休みの日は本や漫画を読む。', reading: 'やすみ の ひ は ほん や まんが を よむ。', english: 'On days off, I read books, manga, and things like that.' },
    ],
    pitfalls: ['Do not use や when you mean “exactly these and no others.”', 'Remember that the completed list can still need を, は, or another role particle.'],
    check: { prompt: 'You are naming two examples of hobbies but have others. Which particle fits?', answer: 'や, because it gives representative examples and leaves the list open.' },
  },

  'c2-explanation': {
    objectives: ['Use explanatory の to connect a statement to context', 'Apply な before の after nouns and な-adjectives', 'Recognize the conversational contraction ん'],
    sections: [
      { title: 'A statement with background relevance', paragraphs: ['Explanatory の presents a statement as an explanation, interpretation, or request for context. 行くの？ can mean “You’re going?” with an implied interest in the situation, rather than a neutral yes/no check.', 'In conversation, のです and のだ frequently contract to んです and んだ. The construction does not mechanically mean “because”; it signals that the statement is tied to a relevant background.'] },
      { title: 'The な bridge', paragraphs: ['A noun or な-adjective needs な before explanatory の: 学生なの？ “Are you a student?” and 静かなの？ “Is it quiet?” Verbs and い-adjectives attach directly: 行くの？ and 高いの？', 'The explanatory form can soften a question by showing interest in circumstances, but tone and context still matter. It can also sound insistent if used repeatedly.'] },
    ],
    rules: [
      { label: 'Verb + の', value: '行くの？ · You’re going? / Is it that you’re going?' },
      { label: 'い-adjective + の', value: '高いの？ · Is it expensive?' },
      { label: 'Noun + なの', value: '学生なの？ · Are you a student?' },
      { label: 'な-adjective + なの', value: '静かなの？ · Is it quiet?' },
    ],
    examples: [
      { japanese: 'どうして遅いんですか。', reading: 'どうして おそい んです か。', english: 'Why are you late?', note: 'The explanatory form explicitly seeks the background reason.' },
      { japanese: '明日は休みなんです。', reading: 'あした は やすみ なんです。', english: 'The thing is, tomorrow is a day off.', note: 'な bridges the noun 休み to explanatory の, contracted to ん.' },
    ],
    pitfalls: ['Do not omit な after a noun or な-adjective before explanatory の.', 'Do not translate every んです as the English word “because.”'],
    check: { prompt: 'Why is 学生なの correct while 学生の is incomplete for this explanatory question pattern?', answer: 'A noun requires な to connect to explanatory の, producing 学生なの.' },
  },

  'c2-summary': {
    objectives: ['Coordinate topic, predicate type, and register', 'Build connected descriptive exchanges', 'Diagnose errors by identifying the predicate family'],
    sections: [
      { title: 'A four-question diagnostic', paragraphs: ['When building a descriptive sentence, ask: What is the topic? What kind of predicate ends the sentence—a noun, な-adjective, or い-adjective? Is the statement positive or negative? What social register fits?', 'This diagnostic explains why 学生じゃない, 静かじゃない, and 高くない differ. The first two share noun-like behavior; the い-adjective conjugates itself.'] },
      { title: 'From labels to conversation', paragraphs: ['Particles and endings transform descriptions into interaction. は frames, も adds, が identifies, の relates nouns, and よ or ね positions the statement toward the listener. Explanatory の links the statement to a situation.', 'Practice short exchanges with omitted information. Japanese fluency depends on trusting context rather than rebuilding every English pronoun and article.'] },
    ],
    rules: [
      { label: 'Noun', value: '学生 · 学生じゃない · 学生です' },
      { label: 'な-adjective', value: '静か · 静かじゃない · 静かです' },
      { label: 'い-adjective', value: '高い · 高くない · 高いです' },
      { label: 'Exception', value: 'いい · よくない · いいです' },
    ],
    examples: [
      { japanese: 'この町は静かで、便利です。', reading: 'この まち は しずか で、べんり です。', english: 'This town is quiet and convenient.' },
      { japanese: '駅は近くない。でも、バスは便利だよ。', reading: 'えき は ちかくない。でも、バス は べんり だ よ。', english: 'The station is not close. But the bus is convenient.' },
    ],
    pitfalls: ['Do not choose a conjugation before identifying the predicate family.', 'Do not overload a sentence with topics when context can carry the connection.'],
    check: { prompt: 'How do you decide between じゃない and くない?', answer: 'Identify the predicate type: nouns and な-adjectives use じゃない; い-adjectives replace final い with くない.' },
  },

  'c3-overview': {
    objectives: ['Understand why verbs anchor Japanese clauses', 'Recognize that a verb can form a complete sentence', 'Read omitted participants from context'],
    sections: [
      { title: 'The clause ends in action', paragraphs: ['A Japanese verb normally closes its clause. In a basic sentence, nouns and their particles appear before the verb, but the verb supplies the final grammatical decision. This makes the end of the clause especially important when listening.', 'A verb can stand alone as a complete sentence: 食べる can mean “I eat,” “she will eat,” or “they eat,” depending on context. Japanese does not require the subject to be spoken when the listener can recover it.'] },
      { title: 'Dictionary form is the foundation', paragraphs: ['The base form listed in dictionaries is also an ordinary plain non-past form. It can describe a habitual action or a future action; context determines the time interpretation.', 'This chapter builds negative and polite forms from the base, then adds particles, existence, desire, questions, adverbs, and verb clauses. Treat each conjugation as a systematic change to a Japanese verb, not a translation of an English auxiliary.'] },
    ],
    rules: [
      { label: '食べる', value: 'eat / eats / will eat · plain non-past' },
      { label: '食べない', value: 'do not eat / will not eat · plain negative' },
      { label: '食べます', value: 'eat / will eat · polite' },
    ],
    examples: [
      { japanese: '毎日、勉強する。', reading: 'まいにち、べんきょう する。', english: 'I study every day.', note: 'The habitual reading comes from 毎日.' },
      { japanese: '明日、勉強する。', reading: 'あした、べんきょう する。', english: 'I will study tomorrow.', note: 'The same verb form receives a future reading from 明日.' },
    ],
    pitfalls: ['Do not search for a separate future tense in the plain non-past form.', 'Do not add a subject merely to make the Japanese resemble English.'],
    check: { prompt: 'How can 食べる mean either “eat” or “will eat”?', answer: 'Japanese non-past does not grammatically separate habitual/general and future readings; time expressions and context do that work.' },
  },

  'c3-particles': {
    objectives: ['Mark direct objects with を', 'Distinguish destination/existence に from action-location で', 'Use へ for direction and と for accompaniment'],
    sections: [
      { title: 'Particles assign roles', paragraphs: ['Japanese particles tell the listener how each noun relates to the verb. を marks the direct object affected by an action. に can mark a destination, a point in time, a recipient, or the location of existence. で marks where an activity takes place or the means used to perform it.', 'へ emphasizes direction toward a destination and is pronounced え as a particle. と can mark a companion or a reciprocal partner. The English preposition may change across translations, but the Japanese particle follows the underlying role.'] },
      { title: 'Location depends on the verb', paragraphs: ['学校に行く uses に because school is the destination of “go.” 学校で勉強する uses で because school is the setting where studying occurs. 学校に先生がいる returns to に because the teacher exists at that location.', 'Do not memorize “at = で” and “to = に.” Identify the verb relationship: destination, existence, action setting, object, companion, or direction.'] },
    ],
    rules: [
      { label: 'を', value: 'Direct object: 本を読む' },
      { label: 'に', value: 'Destination/existence/recipient/time: 学校に行く' },
      { label: 'で', value: 'Action setting or means: 学校で勉強する' },
      { label: 'へ', value: 'Direction toward: 日本へ行く' },
      { label: 'と', value: 'Companion or reciprocal partner: 友達と話す' },
    ],
    examples: [
      { japanese: '友達とカフェでコーヒーを飲む。', reading: 'ともだち と カフェ で コーヒー を のむ。', english: 'I drink coffee with a friend at a café.', note: 'Each particle labels a different relationship to 飲む.' },
      { japanese: '先生にメールを送る。', reading: 'せんせい に メール を おくる。', english: 'I send an email to the teacher.', note: 'に marks the recipient; を marks the thing sent.' },
    ],
    pitfalls: ['Do not choose a location particle without checking the verb’s relationship to that place.', 'The object particle を is pronounced お in modern speech.'],
    check: { prompt: 'Why is 図書館に行く but 図書館で読む?', answer: 'The library is the destination of 行く, so it takes に; it is the action setting of 読む, so it takes で.' },
  },

  'c3-existence': {
    objectives: ['Choose いる for animate existence', 'Choose ある for inanimate existence', 'Build location and possession-style existence sentences'],
    sections: [
      { title: 'Two existence verbs', paragraphs: ['いる generally describes the existence of people and animals. ある generally describes inanimate objects, plants in many ordinary classifications, events, and abstract availability. Both can mean “exist,” “be located,” or produce an English “have” interpretation.', 'The thing that exists is commonly marked by が, while the location takes に: 部屋に猫がいる. If the location is already the topic, 部屋には猫がいる can add contrast or framing.'] },
      { title: 'Possession as existence', paragraphs: ['Japanese can express possession by saying that something exists in relation to a person: 私には兄がいる, literally “as for me, an older brother exists.” English naturally translates this as “I have an older brother.”', 'ある has an irregular negative: ない, not あらない. いる follows the ordinary る-verb pattern and becomes いない.'] },
    ],
    rules: [
      { label: 'いる', value: 'Animate existence: 人がいる · 猫がいる' },
      { label: 'ある', value: 'Inanimate/event existence: 本がある · 会議がある' },
      { label: 'いない', value: 'Animate negative: is not / are not present' },
      { label: 'ない', value: 'Inanimate negative: does not exist / do not have' },
    ],
    examples: [
      { japanese: '公園に子どもがいる。', reading: 'こうえん に こども が いる。', english: 'There are children in the park.' },
      { japanese: '明日は会議がある。', reading: 'あした は かいぎ が ある。', english: 'There is a meeting tomorrow.' },
      { japanese: '私には兄がいる。', reading: 'わたし には あに が いる。', english: 'I have an older brother.' },
    ],
    pitfalls: ['Do not use です as a substitute for existence when location or presence is the point.', 'Remember ある → ない is irregular.'],
    check: { prompt: 'Which verb fits “There is a dog outside,” and why?', answer: 'いる, because a dog is animate: 外に犬がいる.' },
  },

  'c3-negative': {
    objectives: ['Classify る-verbs and う-verbs', 'Form plain negatives', 'Handle する, 来る, and ある as exceptions'],
    sections: [
      { title: 'Verb class controls the change', paragraphs: ['For a る-verb, remove final る and add ない: 食べる → 食べない. For an う-verb, move the final kana to its a-row partner and add ない: 書く → 書かない, 読む → 読まない, 話す → 話さない.', 'A verb ending in る after an i or e sound is often a る-verb, but exceptions exist, including 入る, 走る, and 帰る. Learn uncertain verbs with their class or one conjugated form.'] },
      { title: 'The う ending and exceptions', paragraphs: ['When an う-verb ends in う itself, it changes to わ before ない: 買う → 買わない. This preserves the historical consonant pattern and avoids the incorrect 買あない.', 'The major exceptions are する → しない, 来る → こない, and ある → ない. Compounds ending in する follow the する pattern: 勉強する → 勉強しない.'] },
    ],
    rules: [
      { label: 'る-verb', value: '食べる → 食べない · drop る + ない' },
      { label: 'く う-verb', value: '書く → 書かない · く→か + ない' },
      { label: 'む う-verb', value: '読む → 読まない · む→ま + ない' },
      { label: 'う う-verb', value: '買う → 買わない · う→わ + ない' },
      { label: 'Exceptions', value: 'する→しない · 来る→こない · ある→ない' },
    ],
    examples: [
      { japanese: '肉は食べない。', reading: 'にく は たべない。', english: 'I do not eat meat.' },
      { japanese: '今日は学校に行かない。', reading: 'きょう は がっこう に いかない。', english: 'I am not going to school today.' },
      { japanese: '週末は勉強しない。', reading: 'しゅうまつ は べんきょう しない。', english: 'I do not study on weekends.' },
    ],
    pitfalls: ['Do not classify every verb ending in る as a る-verb.', 'Do not form 買あない; an う ending moves to わ.'],
    check: { prompt: 'How do you form the negative of 泳ぐ?', answer: '泳ぐ is an う-verb. Move ぐ to its a-row partner が and add ない: 泳がない.' },
  },

  'c3-polite': {
    objectives: ['Build the polite stem of both verb classes', 'Use ます and ません', 'Understand why plain forms still matter in polite speech'],
    sections: [
      { title: 'The polite stem', paragraphs: ['For a る-verb, remove る: 食べる → 食べ. For an う-verb, move the final kana to its i-row partner: 書く → 書き, 読む → 読み, 話す → 話し. Add ます for the polite non-past positive.', 'The polite negative replaces ます with ません: 食べません, 書きません. The irregular stems are し for する and き for 来る, producing します and きます.'] },
      { title: 'Politeness is not “more grammatical”', paragraphs: ['Plain forms are complete Japanese, not shortened or careless polite forms. ます communicates social distance or respect toward the listener; it does not add a subject or change the core event.', 'Even a generally polite sentence can contain plain forms inside a noun-modifying clause. Politeness usually appears at the main sentence ending rather than on every verb inside a complex sentence.'] },
    ],
    rules: [
      { label: '食べる', value: '食べます / 食べません' },
      { label: '書く', value: '書きます / 書きません' },
      { label: 'する', value: 'します / しません' },
      { label: '来る', value: 'きます / きません' },
    ],
    examples: [
      { japanese: '毎朝、コーヒーを飲みます。', reading: 'まいあさ、コーヒー を のみます。', english: 'I drink coffee every morning.' },
      { japanese: '今日は運転しません。', reading: 'きょう は うんてん しません。', english: 'I will not drive today.' },
    ],
    pitfalls: ['Do not assume ます changes an action from present to future.', 'Do not use ます merely because a sentence is long; choose it from the social context.'],
    check: { prompt: 'How does 話す become the polite negative?', answer: 'Move final す to the i-row し to create the stem 話し, then add ません: 話しません.' },
  },

  'c3-desire': {
    objectives: ['Form the たい desire pattern', 'Use the volitional for intention and “let’s” suggestions', 'Keep other people’s internal desires appropriately qualified'],
    sections: [
      { title: 'Wanting to perform an action', paragraphs: ['Attach たい to the polite stem: 食べる → 食べたい, 行く → 行きたい, する → したい. The resulting form behaves like an い-adjective, so the negative is 食べたくない and a polite ending can be 食べたいです.', 'たい directly reports the speaker’s desire or asks the listener’s desire. Stating a third person’s private desire as fact can sound overly certain; later patterns such as たがる or reported speech are often more appropriate.'] },
      { title: 'Volitional intention', paragraphs: ['The casual volitional presents intention or suggests shared action. For a る-verb, remove る and add よう: 食べよう. For an う-verb, move the ending to the o-row and add う: 行く → 行こう, 飲む → 飲もう.', 'する becomes しよう and 来る becomes こよう. The polite suggestion uses the stem plus ましょう: 食べましょう, 行きましょう.'] },
    ],
    rules: [
      { label: 'Desire', value: 'stem + たい: 飲みたい · want to drink' },
      { label: 'る-verb volitional', value: '食べる → 食べよう' },
      { label: 'う-verb volitional', value: '行く → 行こう · 読む → 読もう' },
      { label: 'Polite suggestion', value: 'stem + ましょう: 行きましょう' },
    ],
    examples: [
      { japanese: '日本で働きたい。', reading: 'にほん で はたらきたい。', english: 'I want to work in Japan.' },
      { japanese: '一緒に昼ご飯を食べよう。', reading: 'いっしょ に ひるごはん を たべよう。', english: 'Let’s eat lunch together.' },
      { japanese: '少し休みましょう。', reading: 'すこし やすみましょう。', english: 'Let’s take a short break.' },
    ],
    pitfalls: ['Do not use plain たい as an unquestioned report of another person’s private feelings.', 'Remember that たい conjugates like an い-adjective: したくない, not しないたい.'],
    check: { prompt: 'How do you say “I do not want to go” using たい?', answer: '行きたくない. Form 行きたい from the stem, then conjugate it like an い-adjective.' },
  },

  'c3-time': {
    objectives: ['Use に with specific time points', 'Recognize common relative-time expressions without に', 'Mark ranges with から and まで'],
    sections: [
      { title: 'Time as a target', paragraphs: ['A specific time point commonly takes に: 七時に起きる, 月曜日に行く, or 2026年に始める. The particle treats the time as the target at which the event occurs.', 'Relative expressions that locate themselves from the present—今日, 明日, 昨日—and regular frequency words such as 毎日 commonly appear without に. Usage varies with some broader time expressions, so learn natural phrases rather than enforcing a purely mechanical rule.'] },
      { title: 'Ranges and approximate times', paragraphs: ['から marks a starting point and まで an endpoint: 九時から五時まで. They can be used together or independently.', 'ごろ means “around” a clock time: 七時ごろ. ぐらい expresses an approximate duration or amount: 二時間ぐらい. A point in time and a duration answer different questions.'] },
    ],
    rules: [
      { label: '七時に', value: 'at seven · specific time point' },
      { label: '明日', value: 'tomorrow · normally no に' },
      { label: '九時から', value: 'from nine' },
      { label: '五時まで', value: 'until five' },
      { label: '七時ごろ', value: 'around seven' },
    ],
    examples: [
      { japanese: '毎朝六時半に起きます。', reading: 'まいあさ ろくじはん に おきます。', english: 'I wake up at 6:30 every morning.' },
      { japanese: '仕事は九時から五時までです。', reading: 'しごと は くじ から ごじ まで です。', english: 'Work is from nine until five.' },
    ],
    pitfalls: ['Do not automatically add に after 今日, 明日, or 毎日.', 'Do not confuse a clock point with a duration: 七時 versus 七時間.'],
    check: { prompt: 'Why does 七時 usually take に while 明日 usually does not?', answer: '七時 is a specific target time point; 明日 is a relative time expression that normally functions adverbially without に.' },
  },

  'c3-questions': {
    objectives: ['Keep the role particle attached to a question word', 'Build where, what, who, and when questions', 'Avoid mapping all English questions to one Japanese pattern'],
    sections: [
      { title: 'Replace the unknown noun', paragraphs: ['Start with the structure of a normal statement, then replace the missing noun with a question word while keeping its particle. パンを食べる becomes 何を食べる？ “What do you eat?” and 図書館で勉強する becomes どこで勉強する？ “Where do you study?”', 'This method is more reliable than translating an English question from left to right. The particle reveals what the answer will do in the sentence.'] },
      { title: 'Question words and scope', paragraphs: ['誰 asks who, 何 asks what, どこ asks where, いつ asks when, and どう asks how or in what manner. いつ often appears without に, while a question asking a specific clock time can use 何時に.', 'Question words also combine with particles to create broader patterns later, such as 何か “something” or 誰も with polarity-dependent meanings. First master the direct unknown-role pattern.'] },
    ],
    rules: [
      { label: '何を', value: 'what as direct object' },
      { label: 'どこで', value: 'where an action happens' },
      { label: 'どこに / どこへ', value: 'where as destination' },
      { label: '誰と', value: 'with whom' },
      { label: '何時に', value: 'at what time' },
    ],
    examples: [
      { japanese: '週末は何をする？', reading: 'しゅうまつ は なに を する？', english: 'What do you do on weekends?' },
      { japanese: '誰と日本へ行きますか。', reading: 'だれ と にほん へ いきます か。', english: 'Who will you go to Japan with?' },
      { japanese: 'どこで昼ご飯を食べる？', reading: 'どこ で ひるごはん を たべる？', english: 'Where will you eat lunch?' },
    ],
    pitfalls: ['Do not drop the role particle merely because the noun became a question word.', 'Choose どこで versus どこに from action setting versus destination/existence.'],
    check: { prompt: 'How do you turn 友達と話す into “Who do you talk with?”', answer: 'Replace 友達 with 誰 and preserve と: 誰と話す？' },
  },

  'c3-adverbs': {
    objectives: ['Turn い-adjectives into adverbs', 'Turn な-adjectives into adverbs', 'Place frequency and manner information naturally before the verb'],
    sections: [
      { title: 'Changing how an action happens', paragraphs: ['To make an adverb from an い-adjective, replace final い with く: 早い → 早く, “early/quickly,” and 強い → 強く, “strongly.” This is the same く shape that appears inside several adjective conjugations.', 'A な-adjective takes に when it modifies an action: 静かに話す, “speak quietly,” and きれいに書く, “write neatly.” Do not use な before a verb; な links the adjective to a noun.'] },
      { title: 'Standalone adverbs', paragraphs: ['Many adverbs do not derive from adjectives: よく “often/well,” たくさん “a lot,” ゆっくり “slowly/leisurely,” and あまり with a negative predicate meaning “not very.”', 'Adverbs usually appear before the phrase they modify, but exact placement can vary with focus. Particles continue to label noun roles around them.'] },
    ],
    rules: [
      { label: 'い-adjective', value: '早い → 早く話す' },
      { label: 'な-adjective', value: '静か → 静かに話す' },
      { label: 'Frequency', value: 'よく行く · often go' },
      { label: 'Negative partner', value: 'あまり行かない · do not go often' },
    ],
    examples: [
      { japanese: 'もう少しゆっくり話してください。', reading: 'もう すこし ゆっくり はなして ください。', english: 'Please speak a little more slowly.' },
      { japanese: '名前を大きく書きます。', reading: 'なまえ を おおきく かきます。', english: 'I write the name in large letters.' },
      { japanese: '部屋をきれいにする。', reading: 'へや を きれい に する。', english: 'I make the room clean / tidy the room.' },
    ],
    pitfalls: ['Do not use 静かな before a verb; use 静かに.', 'Do not assume よく always means “well”; it can mean “often” depending on the verb and context.'],
    check: { prompt: 'How would you change 早い into “quickly” before a verb?', answer: 'Replace final い with く: 早く, as in 早く食べる.' },
  },

  'c3-clauses': {
    objectives: ['Place a plain verb clause before a noun', 'Understand that Japanese needs no relative pronoun', 'Identify the gap from context'],
    sections: [
      { title: 'A sentence becomes a noun description', paragraphs: ['A plain-form verb clause can sit directly before a noun: 毎日読む本, “the book that I read every day.” Japanese does not insert a relative pronoun equivalent to English “that,” “which,” or “who.” The entire clause modifies the following noun.', 'The relationship between the modified noun and the clause is inferred. 日本で働く友達 means “a friend who works in Japan,” while 友達が読む本 means “a book that my friend reads.” Particles inside the clause help reveal the roles.'] },
      { title: 'Politeness stays outside', paragraphs: ['The modifying clause normally uses a plain form even when the main sentence ends politely: 毎日読む本はおもしろいです. The sentence is polite because of the final です, not because every internal predicate uses a polite ending.', 'Begin with short clauses. Deeply nested descriptions are possible but can overload working memory for both learner and listener.'] },
    ],
    rules: [
      { label: '読む本', value: 'a book [someone] reads' },
      { label: '日本で働く人', value: 'a person who works in Japan' },
      { label: '肉を食べない友達', value: 'a friend who does not eat meat' },
      { label: '毎日使うアプリ', value: 'an app [someone] uses every day' },
    ],
    examples: [
      { japanese: 'これは毎日使う辞書です。', reading: 'これ は まいにち つかう じしょ です。', english: 'This is the dictionary I use every day.' },
      { japanese: '日本語を勉強する友達がいる。', reading: 'にほんご を べんきょう する ともだち が いる。', english: 'I have a friend who studies Japanese.' },
    ],
    pitfalls: ['Do not add a Japanese equivalent of English “who” between the clause and noun.', 'Do not use ます inside the ordinary noun-modifying clause just because the main sentence is polite.'],
    check: { prompt: 'How do you say “a person who works at a hospital” using a verb clause?', answer: '病院で働く人. The action-location phrase and plain verb directly precede 人.' },
  },

  'c3-summary': {
    objectives: ['Read a clause by locating its final verb', 'Select particles from semantic roles', 'Move among plain, negative, polite, and desire forms'],
    sections: [
      { title: 'Work backward from the verb', paragraphs: ['When a sentence feels dense, locate the final verb first. Ask what action or state it expresses, then trace each particle backward: what is the object, destination, action setting, time, or companion?', 'This approach respects Japanese structure and prevents premature English word order from taking control. Omitted participants should be filled only when context supports them.'] },
      { title: 'A compact conjugation system', paragraphs: ['Verb class predicts most changes. The plain form anchors dictionary meaning; the ない form negates; the stem supports ます and たい; and the volitional expresses intention. Irregular verbs are few but frequent.', 'Use these forms inside meaningful tasks: describe a routine, say what you do not do, make a plan, ask a role-preserving question, and describe a person with a verb clause.'] },
    ],
    rules: [
      { label: '食べる', value: 'plain non-past' },
      { label: '食べない', value: 'plain negative' },
      { label: '食べます', value: 'polite non-past' },
      { label: '食べたい', value: 'want to eat' },
      { label: '食べよう', value: 'let’s eat / I’ll eat' },
    ],
    examples: [
      { japanese: '週末は友達と映画を見たい。', reading: 'しゅうまつ は ともだち と えいが を みたい。', english: 'I want to watch a film with a friend this weekend.' },
      { japanese: '駅の近くで働く人を知っています。', reading: 'えき の ちかく で はたらく ひと を しって います。', english: 'I know someone who works near the station.', note: 'The plain clause 駅の近くで働く modifies 人.' },
    ],
    pitfalls: ['Do not translate before identifying the final predicate and particle roles.', 'Do not treat a missing subject as automatically “I”; use the surrounding context.'],
    check: { prompt: 'What three steps help unpack a long verb sentence?', answer: 'Find the final verb, identify the role marked by each particle, and restore omitted participants only when context justifies them.' },
  },
};
