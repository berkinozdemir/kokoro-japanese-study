import type { LessonContent, LessonExample } from './lesson-content';

type Section = { title: string; paragraphs: string[] };
type Rule = { label: string; value: string };

function lesson(
  objectives: string[],
  sections: Section[],
  rules: Rule[],
  examples: LessonExample[],
  pitfalls: string[],
  prompt: string,
  answer: string,
): LessonContent {
  return { objectives, sections, rules, examples, pitfalls, check: { prompt, answer } };
}

export const advancedLessonContent: Record<string, LessonContent> = {
  'c4-overview': lesson(
    ['See tense as a contrast between non-past and past', 'Separate ongoing actions from resulting states', 'Connect clauses without losing their time relationship'],
    [
      { title: 'From isolated actions to a timeline', paragraphs: ['Japanese does not divide tense exactly as English does. The dictionary and ます forms are non-past: context decides whether they describe a habit, a general truth, or a future event. A distinct past form places an action or state before the reference point.', 'This chapter adds aspect as well as tense. The pattern ～ている can show an action in progress, but it can also show the present state produced by a completed change. Meaning depends on the kind of verb and the surrounding situation.'] },
      { title: 'Clauses become narrative tools', paragraphs: ['The te-form connects actions and descriptions, while forms such as ～たり, quotation with と, and noun phrases with こと organize richer stories. These structures let you show sequence, report speech, name experiences, and describe how an event unfolded.', 'Keep locating the final predicate first. It carries the main tense and politeness; earlier linked clauses often depend on it for their full time interpretation.'] },
    ],
    [
      { label: '食べる', value: 'non-past: eat, eats, or will eat from context' },
      { label: '食べた', value: 'plain past: ate' },
      { label: '食べている', value: 'is eating, or is in a resulting state for certain verbs' },
    ],
    [
      { japanese: '明日は家で勉強する。', reading: 'あした は いえ で べんきょう する。', english: 'I will study at home tomorrow.', note: 'The non-past form receives future meaning from 明日.' },
      { japanese: '昨日は家で勉強した。', reading: 'きのう は いえ で べんきょう した。', english: 'I studied at home yesterday.' },
    ],
    ['Do not equate the Japanese non-past with English present tense only.', 'Do not assume every ～ている form describes an action visibly happening now.'],
    'Why can 明日行く use a form that dictionaries call non-past?',
    'Japanese non-past covers present or future situations. 明日 supplies the future time frame, so 行く naturally means “will go.”',
  ),

  'c4-progressive': lesson(
    ['Form the te-form for every major verb class', 'Use ～ている for continuing actions', 'Recognize resultant states such as 知っている and 結婚している'],
    [
      { title: 'The te-form gateway', paragraphs: ['Ru-verbs drop る and add て. U-verbs group by ending: う・つ・る become って; む・ぶ・ぬ become んで; く becomes いて; ぐ becomes いで; and す becomes して. 行く is the familiar exception 行って, while する and 来る become して and 来て.', 'Attach いる to describe a continuing situation. Because いる is itself a ru-verb, the whole expression can become negative, polite, or past: 読んでいない, 読んでいます, 読んでいた.'] },
      { title: 'Action or resulting state', paragraphs: ['With an activity such as 読む, ～ている usually shows the activity in progress. With a change such as 結婚する, 知る, or 太る, it commonly describes the state that exists after the change: married, knowing, or having become heavier.', 'Casual conversation frequently drops the い: 何をしてる？ This contraction changes register, not meaning. Learn the full form so you can recognize both.'] },
    ],
    [
      { label: 'う・つ・る', value: '買う → 買って · 持つ → 持って · 切る → 切って' },
      { label: 'む・ぶ・ぬ', value: '読む → 読んで · 遊ぶ → 遊んで · 死ぬ → 死んで' },
      { label: 'く / ぐ / す', value: '書いて · 泳いで · 話して; 行く → 行って' },
      { label: '～ている', value: 'continuing action or continuing result, depending on the verb' },
    ],
    [
      { japanese: '今、晩ご飯を作っている。', reading: 'いま、ばんごはん を つくって いる。', english: 'I am making dinner now.' },
      { japanese: '田中さんを知っています。', reading: 'たなかさん を しって います。', english: 'I know Tanaka.', note: 'Literally, the speaker is in the state resulting from having come to know Tanaka.' },
      { japanese: '姉は結婚している。', reading: 'あね は けっこん して いる。', english: 'My older sister is married.' },
    ],
    ['Do not form the te-form by adding て directly to every dictionary form.', '知る means “come to know”; the ordinary state “know” is 知っている.'],
    'What is the difference between 結婚する and 結婚している?',
    '結婚する describes marrying or the decision/event of marriage. 結婚している describes the continuing state of being married.',
  ),

  'c4-verb-past': lesson(
    ['Derive plain past forms from the te-form pattern', 'Form negative past verbs', 'Move between plain and polite past without mixing endings'],
    [
      { title: 'Te becomes ta', paragraphs: ['Plain positive past follows the te-form sound pattern: replace て with た and で with だ. 食べて becomes 食べた, 書いて becomes 書いた, and 読んで becomes 読んだ. The same exception remains: 行く becomes 行った.', 'Negative past starts from the plain negative. Replace final い in ～ない with ～なかった: 食べない → 食べなかった and 行かない → 行かなかった.'] },
      { title: 'Polite past has its own ending', paragraphs: ['Attach ました to the verb stem for polite positive past and ませんでした for polite negative past. These forms express the same time contrast as the plain forms but suit a polite interaction.', 'Japanese past can also signal that a completed realization or change has occurred. Context—not an English one-to-one tense label—determines the most natural translation.'] },
    ],
    [
      { label: 'て → た', value: '食べて → 食べた · 書いて → 書いた' },
      { label: 'で → だ', value: '読んで → 読んだ · 泳いで → 泳いだ' },
      { label: '～ない → ～なかった', value: '行かない → 行かなかった' },
      { label: 'Stem + ました', value: '食べました · 行きました' },
    ],
    [
      { japanese: '昨日、その映画を見た。', reading: 'きのう、その えいが を みた。', english: 'I watched that movie yesterday.' },
      { japanese: '朝ご飯を食べなかった。', reading: 'あさごはん を たべなかった。', english: 'I did not eat breakfast.' },
      { japanese: '先週は学校に行きませんでした。', reading: 'せんしゅう は がっこう に いきません でした。', english: 'I did not go to school last week.' },
    ],
    ['Do not replace every final て with た before first forming the correct te-form.', 'Avoid hybrids such as 食べましたった; choose a complete plain or polite pattern.'],
    'If the te-form is 飲んで, what are the plain past and plain negative past?',
    'The plain past is 飲んだ. The negative is 飲まない, so the negative past is 飲まなかった.',
  ),

  'c4-state-past': lesson(
    ['Form past nouns and な-adjectives with だった', 'Form past い-adjectives with ～かった', 'Use polite past forms without attaching でした to an い-adjective'],
    [
      { title: 'Two predicate families', paragraphs: ['Nouns and な-adjectives form the plain positive past with だった: 学生だった and 静かだった. Their negative past comes from じゃない → じゃなかった.', 'い-adjectives replace final い with かった: 高い → 高かった. Their negative past develops from ～くない → ～くなかった. The adjective いい continues to conjugate from よい: よかった and よくなかった.'] },
      { title: 'Adding politeness', paragraphs: ['For nouns and な-adjectives, でした marks polite positive past. For い-adjectives, attach です after the already conjugated plain past: 高かったです. The form 高いでした is not grammatical.', 'Politeness belongs at the end of the predicate. Keep the internal tense form intact before adding です where appropriate.'] },
    ],
    [
      { label: 'Noun / な-adjective', value: '学生だった · 静かだった · 学生じゃなかった' },
      { label: 'い-adjective', value: '高かった · 高くなかった' },
      { label: 'Polite noun', value: '学生でした · 学生じゃなかったです' },
      { label: 'Polite い-adjective', value: '高かったです · 高くなかったです' },
    ],
    [
      { japanese: '子供の時、この町は静かだった。', reading: 'こども の とき、この まち は しずか だった。', english: 'When I was a child, this town was quiet.' },
      { japanese: '旅行は楽しかったです。', reading: 'りょこう は たのしかった です。', english: 'The trip was fun.' },
      { japanese: '昨日は元気じゃなかった。', reading: 'きのう は げんき じゃなかった。', english: 'I was not feeling well yesterday.' },
    ],
    ['Do not say 高いでした; conjugate the adjective first: 高かったです.', 'Remember that いい changes from よい in conjugated forms.'],
    'How would you politely say “The restaurant was not expensive”?',
    'レストランは高くなかったです。 高い becomes 高くない, then 高くなかった, and です adds politeness.',
  ),

  'c4-sequences': lesson(
    ['Connect ordered actions with the te-form', 'Express before, after, and after doing with 時間 expressions', 'Use ～ながら when one subject performs simultaneous actions'],
    [
      { title: 'Linking actions on one timeline', paragraphs: ['The te-form can chain actions that occur in sequence: 起きて、食べて、出かけた. The final predicate normally carries the tense and politeness for the chain.', 'For an explicit boundary, use plain past + 後で for “after doing,” dictionary form + 前に for “before doing,” or te-form + から for “after doing and then.” ～てから emphasizes that the second action follows completion of the first.'] },
      { title: 'Two actions at once', paragraphs: ['Attach ながら to the verb stem of the supporting action and place the main action last: 音楽を聞きながら勉強する. The final verb supplies tense and is usually the action the speaker treats as primary.', 'The same person normally performs both ながら actions. If the subjects differ, use a fuller clause relationship instead.'] },
    ],
    [
      { label: 'Vて、V', value: 'ordered sequence: 朝ご飯を食べて、出かけた' },
      { label: 'Vた後で', value: 'after doing: 食べた後で' },
      { label: 'Vる前に', value: 'before doing: 寝る前に' },
      { label: 'Stem + ながら', value: 'while doing: 聞きながら' },
    ],
    [
      { japanese: 'シャワーを浴びて、朝ご飯を食べた。', reading: 'シャワー を あびて、あさごはん を たべた。', english: 'I took a shower and ate breakfast.' },
      { japanese: '宿題をしてから、ゲームをする。', reading: 'しゅくだい を して から、ゲーム を する。', english: 'I will play a game after doing my homework.' },
      { japanese: '電車に乗りながら本を読んだ。', reading: 'でんしゃ に のりながら ほん を よんだ。', english: 'I read a book while riding the train.' },
    ],
    ['The final verb controls the chain’s main tense; do not conjugate every linked verb independently.', 'Use ながら when the understood subject is shared across the two actions.'],
    'How would you say “After eating dinner, I studied Japanese,” emphasizing completion first?',
    '晩ご飯を食べてから、日本語を勉強した。 ～てから makes the completed first action the starting point for the next.',
  ),

  'c4-listing': lesson(
    ['Use ～たり～たりする for representative actions', 'Use ～し to present non-exhaustive reasons or qualities', 'Keep tense on the final する or final predicate'],
    [
      { title: 'Examples, not a complete sequence', paragraphs: ['To list representative activities, take each plain past form and add り, then finish with する: 読んだり、音楽を聞いたりする. Despite the past-shaped pieces, the final する determines the overall tense.', 'Unlike a te-form chain, ～たり～たり does not promise that the actions occurred in that order or that the list is complete. It means “do things like…” and leaves room for other activities.'] },
      { title: 'Stacking reasons with し', paragraphs: ['Add し to complete plain clauses to give qualities or reasons among others: 安いし、便利だし、ここに住みたい. Add だ before し for a plain noun or な-adjective predicate.', 'The construction often creates an accumulative tone. It can support a final conclusion, or trail off when the conclusion is obvious from context.'] },
    ],
    [
      { label: 'Vた + り', value: '読む → 読んだり · 食べる → 食べたり' },
      { label: '～たり～たりする', value: 'representative list of activities' },
      { label: 'Plain clause + し', value: 'one reason or quality among others' },
      { label: 'Noun / な-adj + だし', value: '学生だし · 静かだし' },
    ],
    [
      { japanese: '週末は料理をしたり、映画を見たりする。', reading: 'しゅうまつ は りょうり を したり、えいが を みたり する。', english: 'On weekends I do things like cook and watch movies.' },
      { japanese: 'この店は安いし、駅にも近い。', reading: 'この みせ は やすい し、えき にも ちかい。', english: 'This shop is inexpensive and also close to the station, among other advantages.' },
    ],
    ['The た inside ～たり is part of the pattern; it does not by itself make the sentence past.', 'Do not use ～たり for a strict chronological chain when the order matters.'],
    'What changes the sentence 読んだり書いたりする into past time?',
    'Conjugate the final する: 読んだり書いたりした. The ～たり pieces remain the same.',
  ),

  'c4-phrasing': lesson(
    ['Quote complete clauses with と', 'Use speech and thought verbs after a quoted phrase', 'Recognize casual って as a quotation or topic marker'],
    [
      { title: 'Packaging a thought', paragraphs: ['Place と after a plain clause to package it as the content of saying, thinking, hearing, or deciding. A noun or な-adjective ending needs だ before と in a plain quotation: 暇だと思う.', 'Direct quotations can use Japanese brackets 「」, but と also introduces paraphrased content. The quoted clause keeps its own internal viewpoint while the final verb reports what happened to that message or thought.'] },
      { title: 'Common reporting verbs', paragraphs: ['と言う reports speech, と思う frames a thought or opinion, と聞く reports hearing, and と決める marks a decision. The final reporting verb carries the sentence’s main politeness and tense.', 'In casual speech, という and quotation と are often shortened to って. Context tells whether って is quoting something, naming it, or setting it up as the conversational topic.'] },
    ],
    [
      { label: 'Plain clause + と言う', value: 'say that…' },
      { label: 'Plain clause + と思う', value: 'think that…' },
      { label: 'Noun / な-adj + だと', value: '学生だと思う · 静かだと言った' },
      { label: '～って', value: 'casual quotation or shortened という pattern' },
    ],
    [
      { japanese: '明日は雨が降ると思う。', reading: 'あした は あめ が ふる と おもう。', english: 'I think it will rain tomorrow.' },
      { japanese: '先生は「来週テストがある」と言った。', reading: 'せんせい は「らいしゅう テスト が ある」と いった。', english: 'The teacher said, “There is a test next week.”' },
      { japanese: 'この言葉はどういう意味ですか。', reading: 'この ことば は どういう いみ です か。', english: 'What does this word mean?' },
    ],
    ['Do not use polite forms inside every quoted clause merely because the final sentence is polite.', 'Remember だ before と after a plain noun or な-adjective predicate.'],
    'How do you say “I think this town is quiet”?',
    'この町は静かだと思う。 静か is a な-adjective predicate, so the plain quoted clause uses だ before と.',
  ),

  'c4-experiences': lesson(
    ['Use past verb + ことがある for life experience', 'Negate the existence of an experience', 'Distinguish experience from a single dated event'],
    [
      { title: 'An event that exists in your history', paragraphs: ['Place a plain past verb before こと and follow it with ある: 日本に行ったことがある. The grammar treats the completed action as an event and says that such an event exists in the person’s experience.', 'Negate ある to say the experience has never occurred: 食べたことがない. Polite conversation uses あります or ありません at the end.'] },
      { title: 'Experience versus occurrence', paragraphs: ['The pattern answers whether something has ever happened, not when a specific event happened. If you name a definite time such as 去年, a simple past sentence is usually more direct.', 'The topic particle can contrast experience areas: 日本には行ったことがある, “As for Japan, I have been there.” が remains common when neutrally stating that the experience exists.'] },
    ],
    [
      { label: 'Vたことがある', value: 'have ever done' },
      { label: 'Vたことがない', value: 'have never done' },
      { label: 'Vたことがありますか', value: 'polite experience question' },
    ],
    [
      { japanese: '沖縄に行ったことがありますか。', reading: 'おきなわ に いった こと が あります か。', english: 'Have you ever been to Okinawa?' },
      { japanese: '納豆を食べたことがない。', reading: 'なっとう を たべた こと が ない。', english: 'I have never eaten natto.' },
      { japanese: '去年、沖縄に行った。', reading: 'きょねん、おきなわ に いった。', english: 'I went to Okinawa last year.', note: 'A simple past sentence reports the specific dated trip.' },
    ],
    ['Do not use the dictionary form before ことがある for life experience; use the past form.', 'Do not force ことがある into a sentence whose purpose is to report one specific dated event.'],
    'Which is better for “I went to Kyoto last April”: 行ったことがある or simple 行った?',
    'Use simple past: 去年の四月に京都に行った. The sentence reports a specific event, not whether the experience has ever existed.',
  ),

  'c4-transitivity': lesson(
    ['Distinguish an event from an agent causing it', 'Select が for an intransitive subject and を for a transitive object', 'Learn common transitive–intransitive pairs as vocabulary'],
    [
      { title: 'Two views of the same change', paragraphs: ['A transitive verb presents an agent acting on an object: 私がドアを開けた, “I opened the door.” Its intransitive partner presents the event or resulting change itself: ドアが開いた, “The door opened.”', 'Japanese often has separate lexical pairs such as 始める/始まる, 入れる/入る, and 消す/消える. The relationship is sometimes predictable, but not reliably enough to invent forms. Learn each pair with its particle frame.'] },
      { title: 'What the speaker chooses to foreground', paragraphs: ['The intransitive sentence can be useful when the agent is unknown, irrelevant, or deliberately backgrounded. It is not merely a passive version of the transitive sentence; it selects a different verb and event structure.', 'Result states commonly combine the intransitive te-form with いる: ドアが開いている, “The door is open.” This focuses on the present state rather than who opened it.'] },
    ],
    [
      { label: 'ドアを開ける', value: 'open the door; transitive, object marked by を' },
      { label: 'ドアが開く', value: 'the door opens; intransitive, changing item marked by が' },
      { label: '電気を消す / 電気が消える', value: 'turn off the light / the light goes out' },
      { label: '授業を始める / 授業が始まる', value: 'start class / class begins' },
    ],
    [
      { japanese: '窓を閉めてください。', reading: 'まど を しめて ください。', english: 'Please close the window.' },
      { japanese: '風で窓が閉まった。', reading: 'かぜ で まど が しまった。', english: 'The window closed because of the wind.' },
      { japanese: '店はもう開いている。', reading: 'みせ は もう あいて いる。', english: 'The shop is already open.' },
    ],
    ['Do not add を to an intransitive verb simply because English has an object-like noun.', 'Learn paired verbs with examples; similar endings are clues, not guaranteed rules.'],
    'How does ドアを開けた differ from ドアが開いた?',
    'The first says an agent opened the door and uses the transitive 開ける. The second reports that the door opened and uses intransitive 開く.',
  ),

  'c4-polite-negative': lesson(
    ['Contrast ～ません with plain negative + です', 'Use ～じゃありません with nouns and な-adjectives', 'Choose a negative form that fits conversation or formal delivery'],
    [
      { title: 'Two polite routes for verbs', paragraphs: ['The ます system forms negatives with ～ません and past negatives with ～ませんでした. Spoken Japanese also commonly adds です to the plain negative: 行かないです and 行かなかったです.', 'Both routes are polite. ～ません can sound more formal, firm, or written, while ～ないです is common in softer conversation. The difference is register and tone rather than core truth conditions.'] },
      { title: 'ありません beyond verbs', paragraphs: ['Because ない is historically related to the negative of ある, ありません can appear in polite negative noun and adjective patterns: 学生じゃありません and 高くありません.', 'Do not mix the pieces randomly. Choose a complete pattern and keep tense visible: じゃありませんでした or じゃなかったです both express a polite negative past with different stylistic shapes.'] },
    ],
    [
      { label: '行きません', value: 'polite negative; formal or firm tone' },
      { label: '行かないです', value: 'polite conversational negative' },
      { label: '学生じゃありません', value: 'polite negative noun predicate' },
      { label: '高くありません', value: 'polite negative い-adjective' },
    ],
    [
      { japanese: '今日は参加しません。', reading: 'きょう は さんか しません。', english: 'I will not participate today.' },
      { japanese: 'この料理は辛くないです。', reading: 'この りょうり は からくない です。', english: 'This dish is not spicy.' },
      { japanese: '予約は必要じゃありません。', reading: 'よやく は ひつよう じゃありません。', english: 'A reservation is not necessary.' },
    ],
    ['Do not attach ません directly to a dictionary form; use the verb stem.', 'Do not treat ～ないです as ungrammatical merely because textbooks foreground ～ません.'],
    'Which form may sound more conversational: 行きません or 行かないです?',
    '行かないです is common in polite conversation and can soften the negative. 行きません remains fully correct and often sounds firmer or more formal.',
  ),

  'c4-summary': lesson(
    ['Coordinate tense, aspect, and politeness', 'Select a clause-linking pattern for sequence, examples, quotation, or experience', 'Read transitivity from both the verb and its particles'],
    [
      { title: 'Choose the relationship first', paragraphs: ['Before conjugating, decide what relationship you need. Use a te-form chain for ordered actions, ～たり for representative activities, と for quoted content, and Vたことがある for experience. Each pattern organizes information differently.', 'Then choose the time and register at the final predicate. A long chain does not require every verb to carry a separate polite ending.'] },
      { title: 'Tell a short story', paragraphs: ['A practical story can combine several chapter tools: say what you were doing, list a few activities, report what someone said, and mention whether you had experienced something before.', 'Review by transforming one base verb through te-form, progressive, past, negative past, and polite variants. Fast recognition matters more than reciting a chart.'] },
    ],
    [
      { label: '読んでいる', value: 'continuing action or state' },
      { label: '読んだ / 読まなかった', value: 'plain past / negative past' },
      { label: '読んだり書いたりした', value: 'did things like reading and writing' },
      { label: '読んだことがある', value: 'have read before' },
    ],
    [
      { japanese: '昨日は本を読んだり、音楽を聞いたりした。', reading: 'きのう は ほん を よんだり、おんがく を きいたり した。', english: 'Yesterday I did things like read and listen to music.' },
      { japanese: '友達はその本がおもしろいと言っていた。', reading: 'ともだち は その ほん が おもしろい と いって いた。', english: 'My friend had been saying that the book was interesting.' },
    ],
    ['Do not select a connector by its English translation alone; decide whether you mean order, examples, cause, or quotation.', 'Keep the source and target particle frames clear when switching between transitive and intransitive verbs.'],
    'How would you combine “I have read it before” and “I think it is interesting”?',
    '前に読んだことがあるし、おもしろいと思う. The experience pattern names the history, and と packages the opinion.',
  ),

  'c5-overview': lesson(
    ['Understand the four-digit grouping of large Japanese numbers', 'Treat counters as part of complete quantity expressions', 'Use amounts, comparisons, dates, and directions in real tasks'],
    [
      { title: 'Numbers live inside systems', paragraphs: ['Japanese builds ordinary numbers with ten, hundred, thousand, and ten-thousand units. The key shift for English speakers is 万: large numbers regroup every four digits rather than every three.', 'Quantities also pair with counters chosen for the type or shape of thing counted. Sound changes frequently occur at the boundary between number and counter, so learn useful combinations as whole expressions.'] },
      { title: 'From quantity to navigation', paragraphs: ['The chapter moves beyond arithmetic. Dates and time place events, amount expressions limit or estimate quantities, comparisons rank choices, and direction words locate objects relative to a viewpoint.', 'Practice with practical outputs: read a price, schedule a meeting, compare two routes, count an order, and explain where something is.'] },
    ],
    [
      { label: '万', value: '10,000; the first four-digit grouping unit' },
      { label: 'Number + counter', value: '三人 · 二本 · 五枚' },
      { label: 'AよりBの方が…', value: 'B is more … than A' },
    ],
    [
      { japanese: '会議は三時からです。', reading: 'かいぎ は さんじ から です。', english: 'The meeting starts at three.' },
      { japanese: '駅は銀行の隣です。', reading: 'えき は ぎんこう の となり です。', english: 'The station is next to the bank.' },
    ],
    ['Do not insert commas mentally every three digits when reading 万-based numbers.', 'Do not use one universal counter for every noun.'],
    'What kinds of real tasks bring the chapter’s grammar together?',
    'Reading prices, counting items, arranging dates and times, comparing options, and explaining locations all combine number vocabulary with grammar and context.',
  ),

  'c5-numeric': lesson(
    ['Build numbers through 万 and 億', 'Recognize common sound changes in hundreds and thousands', 'Read decimals, negatives, room numbers, and fractions'],
    [
      { title: 'A four-digit rhythm', paragraphs: ['Japanese uses 十, 百, 千, then 万 for 10,000. After 万, the same lower units repeat until 億 at 100,000,000. For example, 53,000 is 五万三千 and 2,300,000 is 二百三十万.', 'Convert by identifying the 万 block first instead of translating digit by digit. Written Japanese often mixes Arabic numerals with unit kanji because long all-kanji numbers are difficult to scan.'] },
      { title: 'Readings change at busy boundaries', paragraphs: ['Several combinations compress or voice sounds: 三百 is さんびゃく, 六百 is ろっぴゃく, 八百 is はっぴゃく, 三千 is さんぜん, and 八千 is はっせん. These are pronunciation patterns inside complete numbers.', '点 marks a decimal point, マイナス introduces negative numbers, and X分のY expresses Y/X. まる is often used for zero in phone, room, or code-like sequences.'] },
    ],
    [
      { label: '一万', value: '10,000' },
      { label: '一億', value: '100,000,000' },
      { label: '23.5', value: '二十三点五' },
      { label: '四分の一', value: 'one fourth; one of four parts' },
    ],
    [
      { japanese: 'この車は三百万円です。', reading: 'この くるま は さんびゃくまんえん です。', english: 'This car costs three million yen.' },
      { japanese: '部屋は二〇三号室です。', reading: 'へや は に・まる・さん ごうしつ です。', english: 'The room is number 203.' },
      { japanese: '水を二分の一リットル入れる。', reading: 'みず を にぶん の いち リットル いれる。', english: 'Add half a liter of water.' },
    ],
    ['Do not read 100,000 as a special “hundred-thousand” unit; it is 十万.', 'Sound changes are part of natural combinations, not optional accents.'],
    'How do you organize 2,350,000 using the 万 unit?',
    'Split it as 235 × 10,000: 二百三十五万. Thinking in a four-digit block avoids an English three-digit grouping error.',
  ),

  'c5-counters': lesson(
    ['Choose counters by category or shape', 'Place a counted quantity naturally in a sentence', 'Handle frequent irregular people, day, and object counts'],
    [
      { title: 'The noun chooses a counting lens', paragraphs: ['Japanese normally combines a number with a counter suffix. 人 counts people, 本 counts long cylindrical objects, 枚 counts flat objects, 冊 counts bound volumes, and 台 counts machines or vehicles. The general counter ～つ covers many everyday objects up to ten.', 'A counted phrase often follows the noun and its particle: りんごを三つ買った. The direct object remains marked by を, while 三つ tells the amount of that object.'] },
      { title: 'Learn combinations, not arithmetic alone', paragraphs: ['Counter boundaries trigger sound changes: 一本, 三本, 六本, and 八本 do not share one unchanging pronunciation. People also have high-frequency irregular forms such as 一人 and 二人.', 'Ask quantity with the counter’s question form: 何人, 何本, 何枚, or いくつ. Choosing the counter is part of deciding what kind of answer you expect.'] },
    ],
    [
      { label: '～人', value: 'people: 一人 · 二人 · 三人' },
      { label: '～本', value: 'long objects: 一本 · 三本 · 六本' },
      { label: '～枚', value: 'flat objects: 一枚 · 二枚' },
      { label: '～つ', value: 'general native counter for one through ten' },
    ],
    [
      { japanese: '切符を二枚ください。', reading: 'きっぷ を にまい ください。', english: 'Two tickets, please.' },
      { japanese: 'クラスに学生が二十人いる。', reading: 'クラス に がくせい が にじゅうにん いる。', english: 'There are twenty students in the class.' },
      { japanese: 'ペンを何本買いましたか。', reading: 'ペン を なんぼん かいました か。', english: 'How many pens did you buy?' },
    ],
    ['Do not remove the noun’s role particle when adding a counter phrase.', 'Do not assume a counter keeps the same initial sound after every number.'],
    'How would you request three sheets of paper?',
    '紙を三枚ください. 紙 is the requested object marked with を, and 三枚 counts flat items.',
  ),

  'c5-datetime': lesson(
    ['State calendar dates and clock times', 'Use に with specific time points and omit it where natural', 'Distinguish a point in time from a duration'],
    [
      { title: 'Calendar and clock expressions', paragraphs: ['Years use 年, months use 月, dates use 日, hours use 時, and minutes use 分. Several dates and minute combinations have special readings, but grammatically they behave as complete time expressions.', 'A specific point often takes に: 七時に起きる and 月曜日に会う. Relative words such as 今日, 明日, 毎日, and 去年 usually stand without に because they already function adverbially.'] },
      { title: 'When versus how long', paragraphs: ['A point locates an event; a duration measures its span. 三時に starts at three, while 三時間 describes three hours. Add 間 to many calendar counters when you want to emphasize duration: 二日間, 三週間, 二ヶ月間.', 'から and まで mark a range: 九時から五時まで. They can describe time or spatial endpoints with the same boundary logic.'] },
    ],
    [
      { label: '七時に', value: 'at seven; specific point' },
      { label: '三時間', value: 'for three hours; duration' },
      { label: '九時から五時まで', value: 'from nine until five' },
      { label: '今日 / 毎日', value: 'normally no に' },
    ],
    [
      { japanese: '会議は五月十日の午後二時です。', reading: 'かいぎ は ごがつ とおか の ごご にじ です。', english: 'The meeting is at 2 p.m. on May 10.' },
      { japanese: '毎日、八時に仕事を始める。', reading: 'まいにち、はちじ に しごと を はじめる。', english: 'I start work at eight every day.' },
      { japanese: '日本語を二年間勉強した。', reading: 'にほんご を にねんかん べんきょう した。', english: 'I studied Japanese for two years.' },
    ],
    ['Do not add に mechanically to every word connected with time.', 'Keep 時 “o’clock” separate from 時間 “hours of duration.”'],
    'Why does 毎日八時に起きる use に after 八時 but not after 毎日?',
    '八時 is a specific clock point and takes に. 毎日 is a relative/frequency expression that normally functions without に.',
  ),

  'c5-amounts': lesson(
    ['Express approximate and limited amounts', 'Contrast だけ with しか～ない', 'Use ～すぎる for excess and ほど for degree'],
    [
      { title: 'Approximation and limitation', paragraphs: ['くらい or ぐらい gives an approximate amount: 十分ぐらい, “about ten minutes.” だけ marks a neutral limit, “only this much,” while しか must pair with a negative predicate and often emphasizes that the amount is less than expected.', 'The difference is pragmatic as well as grammatical. 一つだけある simply limits the count; 一つしかない can convey “there is only one” with a sense of scarcity.'] },
      { title: 'Degree and excess', paragraphs: ['ほど describes extent or degree and appears in comparisons and limits. ～すぎる attaches to a verb stem, an い-adjective without final い, or a な-adjective stem to mean “too much”: 食べすぎる, 高すぎる, 静かすぎる.', 'Quantity expressions are often placed after the noun phrase they measure, while degree expressions sit close to the predicate they modify.'] },
    ],
    [
      { label: '～くらい / ～ぐらい', value: 'approximately; about' },
      { label: '～だけ', value: 'only; neutral limit' },
      { label: '～しか + negative', value: 'nothing but; only, often emphasizing insufficiency' },
      { label: 'Stem + すぎる', value: 'too much / excessive' },
    ],
    [
      { japanese: '駅まで十分ぐらいかかる。', reading: 'えき まで じゅっぷん ぐらい かかる。', english: 'It takes about ten minutes to the station.' },
      { japanese: '財布に千円しかない。', reading: 'さいふ に せんえん しか ない。', english: 'I have only one thousand yen in my wallet.' },
      { japanese: '昨日は食べすぎた。', reading: 'きのう は たべすぎた。', english: 'I ate too much yesterday.' },
    ],
    ['しか requires a negative predicate even though the natural English translation is positive “only.”', 'For い-adjectives, remove final い before すぎる: 高すぎる, not 高いすぎる.'],
    'How does 水だけある differ in tone from 水しかない?',
    'Both can mean only water is available. だけ states the limit neutrally; しか～ない often highlights that nothing beyond water is available.',
  ),

  'c5-comparisons': lesson(
    ['Compare two items with より and 方', 'Ask which option is preferable with どちら or どっち', 'Form superlatives with a category and 一番'],
    [
      { title: 'Setting the comparison baseline', paragraphs: ['AよりBの方が高い frames A as the comparison baseline and says B is higher or more expensive. Japanese order may feel reversed if translated word by word, so identify より as “compared with” and 方 as the selected side.', 'In a two-way question, AとBと、どちらの方が… asks which side has the property. Casual speech commonly uses どっち. The answer can name one option with の方が.'] },
      { title: 'Choosing the top item', paragraphs: ['Within a group, use category + の中で and 一番: 果物の中で、りんごが一番好き. The category sets the field, and 一番 marks the highest degree.', 'Comparison language depends on the predicate. 好き is a な-adjective-like predicate, so what is liked is commonly marked by が rather than treated as a direct object.'] },
    ],
    [
      { label: 'AよりBの方が…', value: 'B is more … than A' },
      { label: 'AとBと、どちらが…', value: 'which is more …, A or B?' },
      { label: 'Group の中で X が一番…', value: 'X is the most … in the group' },
    ],
    [
      { japanese: '電車よりバスの方が安い。', reading: 'でんしゃ より バス の ほう が やすい。', english: 'The bus is cheaper than the train.' },
      { japanese: '猫と犬と、どちらが好きですか。', reading: 'ねこ と いぬ と、どちら が すき です か。', english: 'Which do you like better, cats or dogs?' },
      { japanese: 'この三つの中で、青いのが一番いい。', reading: 'この みっつ の なか で、あおい の が いちばん いい。', english: 'Of these three, the blue one is best.' },
    ],
    ['Do not read より as automatically identifying the stronger option; it marks the baseline.', 'Use a defined comparison group before 一番 when the field is not already obvious.'],
    'In 東京より大阪の方が暖かい, which city is warmer?',
    'Osaka is warmer. Tokyo is the より baseline, and 大阪の方 is the side selected as having more of the property.',
  ),

  'c5-directions': lesson(
    ['Locate objects with relative position nouns', 'Describe movement through routes and toward destinations', 'Give stepwise directions using landmarks and sequence'],
    [
      { title: 'Position is a noun relationship', paragraphs: ['Words such as 上, 下, 前, 後ろ, 中, 外, 隣, 近く, and 間 behave like location nouns. Connect a reference object with の: 机の上, 駅の前, 銀行と郵便局の間.', 'Mark existence locations with に and action locations with で: 机の上に本がある, but 駅の前で待つ. The location phrase does not replace the particle that tells how it relates to the predicate.'] },
      { title: 'Routes and instructions', paragraphs: ['へ and に mark destinations, を can mark a route traversed, and から/まで mark endpoints. Turn-by-turn directions often use 曲がる, 渡る, まっすぐ行く, and visible landmarks.', 'Give directions as an ordered chain rather than a dense map description. Confirm the listener’s viewpoint because 左 and 右 depend on orientation.'] },
    ],
    [
      { label: 'Aの上 / 下 / 前 / 後ろ', value: 'above, below, in front of, behind A' },
      { label: 'AとBの間', value: 'between A and B' },
      { label: '道をまっすぐ行く', value: 'go straight along the road; を marks route' },
      { label: '角を右に曲がる', value: 'turn right at the corner' },
    ],
    [
      { japanese: 'コンビニは駅の向かいにあります。', reading: 'コンビニ は えき の むかい に あります。', english: 'The convenience store is across from the station.' },
      { japanese: 'この道をまっすぐ行って、二つ目の角を左に曲がってください。', reading: 'この みち を まっすぐ いって、ふたつめ の かど を ひだり に まがって ください。', english: 'Go straight along this road and turn left at the second corner.' },
    ],
    ['Do not forget に or で after building a location with Aの前 or Aの中.', 'Relative directions depend on the chosen reference object and viewpoint.'],
    'How do you say “Wait in front of the station,” and why is で used?',
    '駅の前で待って. 駅の前 constructs the location, and で marks it as the place where the action of waiting occurs.',
  ),

  'c5-summary': lesson(
    ['Read and produce practical quantities', 'Separate time points, durations, and ranges', 'Compare options and explain a route clearly'],
    [
      { title: 'Build a usable information chain', paragraphs: ['A natural task may combine several systems: state a date, give a departure time, say how long the trip takes, compare fares, and count tickets. Each phrase contributes a different role instead of forming one long number string.', 'When a reading changes, memorize the full useful phrase. When grammar changes, identify the relationship: point, duration, limit, comparison baseline, or relative location.'] },
      { title: 'Practice with decisions', paragraphs: ['Use realistic choices rather than isolated calculations. Compare train and bus travel, choose a meeting time, order quantities, or guide a friend from a station to a café.', 'Accuracy improves when every number answers a communicative question: how many, how much, when, how long, which, or where.'] },
    ],
    [
      { label: '何人 / 何枚', value: 'how many people / flat items' },
      { label: '三時に / 三時間', value: 'at three / for three hours' },
      { label: 'AよりBの方が', value: 'compare B against A' },
      { label: 'Aの隣に', value: 'at the position next to A' },
    ],
    [
      { japanese: '二人分の切符を二枚買った。', reading: 'ふたりぶん の きっぷ を にまい かった。', english: 'I bought two tickets for two people.' },
      { japanese: 'バスの方が安いけど、電車の方が早い。', reading: 'バス の ほう が やすい けど、でんしゃ の ほう が はやい。', english: 'The bus is cheaper, but the train is faster.' },
    ],
    ['Do not treat counters, time suffixes, and comparison particles as interchangeable attachments.', 'Translate the relationship first; only then convert the number or unit.'],
    'What should you identify before interpreting a number phrase in a sentence?',
    'Ask what question it answers—quantity, price, time point, duration, rank, or location—and identify its counter or particle.',
  ),

  'c6-overview': lesson(
    ['Express ability separately from intention', 'Scale claims from possibility to expectation', 'Use conditionals and evidence markers to avoid false certainty'],
    [
      { title: 'Certainty is grammatical information', paragraphs: ['Japanese offers several ways to show how strongly a speaker commits to a claim. Potential forms describe feasibility, かもしれない marks possibility, でしょう offers a probable judgment, and はず points to an expectation grounded in available information.', 'Appearance and hearsay forms identify the evidence source. They distinguish what looks true from what the speaker heard, allowing a statement to remain useful without pretending to firsthand certainty.'] },
      { title: 'Possible worlds and attempted actions', paragraphs: ['Conditionals compare situations and results. ～てみる describes trying an action to see what happens, while ～てしまう often frames completion or an unintended result.', 'These patterns are not decorative hedges. They tell the listener whether a claim is ability, inference, report, attempt, accident, condition, or embedded uncertainty.'] },
    ],
    [
      { label: '読める', value: 'can read; potential' },
      { label: '雨かもしれない', value: 'it may rain' },
      { label: '雨が降りそう', value: 'it looks likely to rain' },
    ],
    [
      { japanese: '明日は雪かもしれない。', reading: 'あした は ゆき かも しれない。', english: 'It may snow tomorrow.' },
      { japanese: 'この漢字は読めるけど、書けない。', reading: 'この かんじ は よめる けど、かけない。', english: 'I can read this kanji, but I cannot write it.' },
    ],
    ['Do not use one English “can” translation for ability, permission, and possibility without checking context.', 'Choose an uncertainty expression that matches your evidence and confidence.'],
    'Why is “I heard it will rain” different from “It looks like rain” in Japanese?',
    'The first is reported information and uses a hearsay pattern; the second is based on present appearance. Japanese marks that evidence difference directly.',
  ),

  'c6-potential': lesson(
    ['Conjugate ru-verbs, u-verbs, and irregular verbs into potential form', 'Use が or topic-marked objects naturally with potential predicates', 'Distinguish ability from spontaneous visibility or audibility'],
    [
      { title: 'Turning an action into feasibility', paragraphs: ['Ru-verbs replace る with られる: 食べる → 食べられる. U-verbs shift the final u-row syllable to its e-row partner and add る: 読む → 読める and 書く → 書ける. する becomes できる, 来る becomes 来られる, and ある uses あり得る for possible existence.', 'Potential forms behave like ru-verbs afterward. Colloquial speech often drops ら from ru-verb potential forms, but the full pattern is the clearest learning base.'] },
      { title: 'The thing that is possible', paragraphs: ['The item within someone’s ability is often marked by が: 日本語が話せる. を is also heard with potential verbs in modern usage, but が clearly presents the thing as available or possible.', '見える and 聞こえる mean that something is visible or audible without emphasizing deliberate ability. 見られる and 聞ける more readily describe being able to watch or listen under the circumstances.'] },
    ],
    [
      { label: 'Ru-verb', value: '食べる → 食べられる' },
      { label: 'U-verb', value: '読む → 読める · 話す → 話せる' },
      { label: 'Irregular', value: 'する → できる · 来る → 来られる' },
      { label: '見える / 聞こえる', value: 'be visible / be audible' },
    ],
    [
      { japanese: 'この店ではカードが使えます。', reading: 'この みせ では カード が つかえます。', english: 'You can use cards at this shop.' },
      { japanese: '後ろの席から画面が見えない。', reading: 'うしろ の せき から がめん が みえない。', english: 'The screen is not visible from the back seats.' },
      { japanese: '来週なら参加できる。', reading: 'らいしゅう なら さんか できる。', english: 'If it is next week, I can participate.' },
    ],
    ['Potential ability is not the same as permission; context or a permission form may be required.', 'Do not treat できる as only the potential of する; it also means that something is completed or comes into existence.'],
    'Why might ここから富士山が見える be better than 見られる?',
    '見える describes the mountain being naturally visible from the location. 見られる would emphasize the ability or opportunity to view it.',
  ),

  'c6-certainty': lesson(
    ['Place claims on a probability scale', 'Use はず for reasoned expectation', 'Use でしょう or だろう without treating them as guaranteed facts'],
    [
      { title: 'Possibility, probability, expectation', paragraphs: ['かもしれない says a claim may be true and leaves substantial uncertainty. でしょう or casual だろう expresses a probable judgment, forecast, or request for confirmation depending on intonation and context.', 'はず means the speaker expects the claim to follow from a reason, plan, or reliable premise. It is stronger than a bare possibility but can still turn out wrong because the underlying information may be incomplete.'] },
      { title: 'Confidence without overclaiming', paragraphs: ['Attach these expressions to plain clauses. A noun or な-adjective uses だ before かもしれない in many plain patterns, while はず behaves as a noun and follows the clause directly.', 'Sentence-ending かな expresses wondering to oneself and softens commitment. It is useful when the speaker is genuinely considering rather than delivering a prediction.'] },
    ],
    [
      { label: '～かもしれない', value: 'may; might; perhaps' },
      { label: '～でしょう / ～だろう', value: 'probably; likely; right?' },
      { label: '～はず', value: 'expected to be, based on a reason' },
      { label: '～かな', value: 'I wonder…' },
    ],
    [
      { japanese: '電車が遅れるかもしれない。', reading: 'でんしゃ が おくれる かも しれない。', english: 'The train may be delayed.' },
      { japanese: '田中さんはもう着いたはずです。', reading: 'たなかさん は もう ついた はず です。', english: 'Tanaka should have arrived already.' },
      { japanese: '明日は晴れるでしょう。', reading: 'あした は はれる でしょう。', english: 'It will probably be sunny tomorrow.' },
    ],
    ['はず expresses an expectation, not an obligation like English “should” sometimes does.', 'でしょう can seek agreement as well as predict; listen to intonation and context.'],
    'Which pattern fits “She should be at work because her shift started”: かもしれない or はず?',
    'Use はず because the expectation follows from known scheduling information: 仕事にいるはず.',
  ),

  'c6-appearance': lesson(
    ['Distinguish visual ～そう from hearsay ～そうだ', 'Use よう or みたい for resemblance and inference', 'Mark the evidence source behind a claim'],
    [
      { title: 'What it looks like', paragraphs: ['Attach ～そう to an adjective stem or verb stem to describe an immediate appearance: おいしそう, “looks delicious,” and 雨が降りそう, “looks likely to rain.” For いい, use よさそう.', 'This form is based on signs available to the speaker. Negative appearance has special shapes such as おいしくなさそう or 降りそうにない rather than simply attaching そう to every negative form.'] },
      { title: 'What you heard or inferred', paragraphs: ['Hearsay そうだ follows a complete plain clause: 明日は雨だそうだ, “I hear it will rain tomorrow.” The clause remains intact, which distinguishes it from the appearance stem pattern.', 'ようだ and conversational みたいだ express resemblance or an inference from evidence: 留守のようだ, “It seems they are out.” よう also forms comparisons with ように and ような.'] },
    ],
    [
      { label: 'Stem + そう', value: 'looks …: おいしそう · 降りそう' },
      { label: 'Plain clause + そうだ', value: 'I hear that…' },
      { label: '～ようだ / ～みたいだ', value: 'seems like; resembles' },
      { label: 'いい → よさそう', value: 'irregular appearance form' },
    ],
    [
      { japanese: 'このケーキはおいしそう。', reading: 'この ケーキ は おいしそう。', english: 'This cake looks delicious.' },
      { japanese: 'ニュースでは、台風が来るそうです。', reading: 'ニュース では、たいふう が くる そう です。', english: 'According to the news, I hear a typhoon is coming.' },
      { japanese: '誰もいないみたいだ。', reading: 'だれ も いない みたい だ。', english: 'It seems nobody is here.' },
    ],
    ['Appearance そう attaches to a stem; hearsay そう follows a complete clause.', 'おいしそう means “looks delicious,” not that the speaker heard it was delicious.'],
    'How does 雨が降りそう differ from 雨が降るそうだ?',
    '降りそう is an appearance-based prediction from visible signs. 降るそうだ reports information heard from another source.',
  ),

  'c6-trying': lesson(
    ['Use ～てみる for trying an action experimentally', 'Use volitional + とする for making an attempt', 'Distinguish sampling an action from struggling to initiate it'],
    [
      { title: 'Try it and see', paragraphs: ['Attach みる to the te-form to mean trying an action to discover the result: 食べてみる, “try eating it.” Here みる is a grammatical extension of “see,” and it conjugates normally: やってみた or 行ってみたい.', 'This pattern suits experiments, new experiences, and suggestions. It focuses on carrying out the action at least once.'] },
      { title: 'Attempting to make it happen', paragraphs: ['Volitional + とする shows an attempt or the moment just before an intended action: ドアを開けようとした, “tried to open the door.” It can imply that the action did not succeed or was interrupted.', 'With non-volitional subjects, ～ようとする can describe something being about to happen: 日が沈もうとしている, “the sun is about to set.”'] },
    ],
    [
      { label: 'Vて + みる', value: 'try doing and see the result' },
      { label: 'Volitional + とする', value: 'attempt to do / be about to do' },
      { label: 'Vてみたい', value: 'want to try doing' },
    ],
    [
      { japanese: 'この料理を食べてみて。', reading: 'この りょうり を たべて みて。', english: 'Try this dish.' },
      { japanese: '日本語で日記を書いてみた。', reading: 'にほんご で にっき を かいて みた。', english: 'I tried writing a diary in Japanese.' },
      { japanese: '早く起きようとしたけど、起きられなかった。', reading: 'はやく おきよう と した けど、おきられなかった。', english: 'I tried to wake up early, but I could not.' },
    ],
    ['～てみる means actually trying the action, not merely thinking about it.', 'Volitional + とする often focuses on the attempt and may imply non-completion.'],
    'Which pattern fits “Try using this app and see how it feels”?',
    'このアプリを使ってみて. ～てみる invites the listener to carry out the action experimentally.',
  ),

  'c6-unintended': lesson(
    ['Use ～てしまう for completion or regrettable outcomes', 'Recognize casual ～ちゃう and ～じゃう', 'Avoid forcing regret when context simply emphasizes completion'],
    [
      { title: 'An action reaches its endpoint', paragraphs: ['Attach しまう to the te-form to show that an action is completed fully: 本を全部読んでしまった. Depending on context, the same completion can feel unfortunate, accidental, or contrary to intention.', 'The emotional reading comes from the situation, not from しまう alone. Finishing a task may be positive; losing a wallet clearly invites regret.'] },
      { title: 'Common conversational contractions', paragraphs: ['～てしまう contracts to ～ちゃう, and ～でしまう contracts to ～じゃう: 食べちゃった and 飲んじゃった. These forms are extremely common in speech and casual writing.', 'The contracted ending conjugates like an u-verb: ちゃった, ちゃわない, and ちゃう. Preserve the original te/で distinction when choosing ちゃう or じゃう.'] },
    ],
    [
      { label: 'Vてしまう', value: 'finish completely; end up doing' },
      { label: '～てしまう → ～ちゃう', value: 'casual contraction' },
      { label: '～でしまう → ～じゃう', value: 'casual contraction after で-form' },
    ],
    [
      { japanese: '宿題を全部してしまった。', reading: 'しゅくだい を ぜんぶ して しまった。', english: 'I finished all the homework.' },
      { japanese: '電車に傘を忘れちゃった。', reading: 'でんしゃ に かさ を わすれちゃった。', english: 'I accidentally left my umbrella on the train.' },
      { japanese: 'ケーキを一人で食べちゃうの？', reading: 'ケーキ を ひとり で たべちゃう の？', english: 'Are you going to eat the cake all by yourself?' },
    ],
    ['Do not translate every ～てしまう as “accidentally”; completion may be the only focus.', 'Use ～じゃう after a で-form such as 読んで → 読んじゃう.'],
    'Why can 読んでしまった be neutral while 忘れてしまった often sounds regretful?',
    'しまう marks completed outcome. Reading a book may be desired completion, while forgetting something is normally unwanted; context supplies the emotion.',
  ),

  'c6-conditional': lesson(
    ['Choose among と, ば, たら, and なら', 'Match the conditional to automatic result, hypothetical relation, completed condition, or contextual premise', 'Avoid incompatible commands in automatic と clauses'],
    [
      { title: 'Four conditional viewpoints', paragraphs: ['Plain non-past + と presents a reliable or automatic result: 春になると暖かくなる. The ～ば form presents a logical condition and result. ～たら starts from a completed condition—“when/if that has happened”—and is flexible in conversation.', 'なら responds to a premise already raised or selected: 日本に行くなら、京都もいい. It means “if that is the case / if we are talking about…” rather than predicting an automatic event.'] },
      { title: 'The result clause matters', paragraphs: ['Because と describes an automatic consequence, commands, requests, and deliberate invitations are usually awkward in its result clause. ～たら and なら work better when the speaker wants to advise or request after the condition.', '～ば often foregrounds the condition itself. With volitional results, its naturalness depends on whether the condition is outside the speaker’s control and on the intended nuance.'] },
    ],
    [
      { label: 'Plain + と', value: 'whenever/when; automatic result' },
      { label: '～ば', value: 'if; logical or general condition' },
      { label: 'Past + ら', value: 'if/when the condition is completed' },
      { label: 'Noun / plain clause + なら', value: 'if that is the case; given that premise' },
    ],
    [
      { japanese: 'このボタンを押すと、ドアが開く。', reading: 'この ボタン を おす と、ドア が あく。', english: 'When you press this button, the door opens.' },
      { japanese: '時間があれば、一緒に行きましょう。', reading: 'じかん が あれば、いっしょ に いきましょう。', english: 'If you have time, let’s go together.' },
      { japanese: '駅に着いたら、電話してください。', reading: 'えき に ついたら、でんわ して ください。', english: 'When you arrive at the station, please call.' },
      { japanese: '京都に行くなら、秋がおすすめです。', reading: 'きょうと に いく なら、あき が おすすめ です。', english: 'If you are going to Kyoto, autumn is recommended.' },
    ],
    ['Do not use と for every English “if”; its automatic-result nuance can clash with a request.', 'なら often takes the other person’s plan or a contextual premise as its starting point.'],
    'Which conditional best fits “When you arrive, please message me”?',
    'Use ～たら: 着いたら、メッセージしてください. The request follows completion of the arrival condition.',
  ),

  'c6-questions': lesson(
    ['Embed a question with か', 'Use かどうか for whether-or-not content', 'Keep the embedded clause plain while the final verb carries politeness'],
    [
      { title: 'A question becomes sentence content', paragraphs: ['Place か after a question clause to turn the unknown into the object of verbs such as 分かる, 知る, 聞く, or 決める: どこに行くか分からない. The sentence no longer directly asks the listener; it states uncertainty about the answer.', 'Question words keep their normal particle roles inside the embedded clause: 誰が来るか, 何を買うか, and どこで会うか.'] },
      { title: 'Yes-or-no uncertainty', paragraphs: ['When there is no question word, add かどうか to mean “whether or not”: 行くかどうか決めていない. Repeating the negative alternative is possible, but かどうか is compact and common.', 'Use a plain form inside the embedded clause even if the outer sentence is polite: 田中さんが来るか知っていますか. The final predicate controls the interactional politeness.'] },
    ],
    [
      { label: 'Question clause + か', value: 'embedded unknown: いつ来るか分からない' },
      { label: 'Plain clause + かどうか', value: 'whether or not' },
      { label: 'Embedded plain + final polite', value: '来るか知っていますか' },
    ],
    [
      { japanese: '会議が何時に始まるか知っていますか。', reading: 'かいぎ が なんじ に はじまる か しって います か。', english: 'Do you know what time the meeting starts?' },
      { japanese: '明日行くかどうか、まだ決めていない。', reading: 'あした いく か どうか、まだ きめて いない。', english: 'I have not decided whether I will go tomorrow.' },
    ],
    ['An embedded question is not automatically a direct question to the listener.', 'Do not place ます inside the ordinary embedded question clause.'],
    'How do you say “I don’t know where she lives”?',
    '彼女がどこに住んでいるか分からない. どこ keeps に because it is the location with 住む, and か embeds the question.',
  ),

  'c6-summary': lesson(
    ['Separate ability, evidence, probability, and expectation', 'Choose a conditional based on the relationship between clauses', 'Report attempts and unintended results accurately'],
    [
      { title: 'Label your evidence', paragraphs: ['Before choosing an uncertainty form, ask what supports the claim. Direct appearance suggests stem + そう; a report suggests plain clause + そうだ; weak possibility suggests かもしれない; reasoned expectation suggests はず.', 'Potential says whether an action is feasible, not whether it will actually occur. Embedded questions preserve the unknown without forcing an answer.'] },
      { title: 'Control the hypothetical frame', paragraphs: ['Use と for automatic results, ～たら for a completed condition followed by a flexible result, ～ば for a logical condition, and なら for a contextual premise. This choice changes how the listener understands the connection.', 'Trying and unintended-action forms then show how an actor engaged with the event: tested it, attempted it, completed it, or ended up doing it.'] },
    ],
    [
      { label: 'できる', value: 'feasible / can do' },
      { label: '～そう / ～そうだ', value: 'appearance / hearsay' },
      { label: '～かもしれない / ～はず', value: 'possibility / grounded expectation' },
      { label: '～てみる / ～てしまう', value: 'try / end up completing' },
    ],
    [
      { japanese: '雨が降りそうだから、傘を持っていった方がいい。', reading: 'あめ が ふりそう だから、かさ を もって いった ほう が いい。', english: 'It looks like rain, so you should take an umbrella.' },
      { japanese: '間に合うかどうか分からないけど、行ってみる。', reading: 'まにあう か どうか わからない けど、いって みる。', english: 'I do not know whether I will make it in time, but I will try going.' },
    ],
    ['Do not choose an uncertainty marker solely by English translation; match confidence and evidence.', 'Do not assume a conditional is interchangeable just because each can translate as “if.”'],
    'What two questions guide an uncertainty choice?',
    'Ask how certain the speaker is and what evidence supports the claim—direct signs, a report, a reasoned expectation, or mere possibility.',
  ),

  'c7-overview': lesson(
    ['Ask permission and describe obligations', 'Make requests and suggestions at appropriate strength', 'Track viewpoint when giving, receiving, causing, or being affected'],
    [
      { title: 'Social action lives in grammar', paragraphs: ['Permission, obligation, favors, commands, and suggestions all shape relationships between people. A grammatically correct form can still be too strong, too intimate, or too indirect for a situation.', 'This chapter builds from consequences: if doing something is acceptable, it is permitted; if not doing it creates an unacceptable result, it becomes required.'] },
      { title: 'Viewpoint and control', paragraphs: ['Giving and receiving verbs identify whose perspective organizes an exchange. Causative and passive forms identify who causes an action and who experiences its effect.', 'Learn the structural roles together with social nuance. The same event can be framed as someone doing a favor for you, you receiving help, or someone being made to act.'] },
    ],
    [
      { label: '～てもいい', value: 'it is okay even if; permission' },
      { label: '～なければならない', value: 'must do; not doing will not do' },
      { label: '～てくれる', value: 'someone does a favor toward me/us' },
    ],
    [
      { japanese: 'ここに座ってもいいですか。', reading: 'ここ に すわって も いい です か。', english: 'May I sit here?' },
      { japanese: '明日までに出さなければならない。', reading: 'あした まで に ださなければ ならない。', english: 'I must submit it by tomorrow.' },
    ],
    ['Do not treat direct English translations as reliable guides to social force.', 'Always identify giver, receiver, actor, causer, and affected person before choosing a form.'],
    'Why should requests be learned with social context rather than as interchangeable translations of “please”?',
    'Different forms signal different strength, familiarity, and assumptions about the listener. A structurally correct command may be inappropriate in ordinary polite interaction.',
  ),

  'c7-consequences': lesson(
    ['Use ～ても for “even if” or “no matter”', 'Ask and grant permission with ～てもいい', 'Express lack of necessity with ～なくてもいい'],
    [
      { title: 'A result survives the condition', paragraphs: ['Attach も to a te-form clause to say the outcome holds even if the condition is true: 雨が降っても行く, “I will go even if it rains.” Nouns and な-adjectives use でも, while negative predicates use ～なくても.', 'Question words plus ～ても can broaden the meaning: どこに行っても, “wherever one goes,” and 何をしても, “no matter what one does.”'] },
      { title: 'Permission and non-requirement', paragraphs: ['If an action is “okay even if done,” ～てもいい grants or requests permission. If it is okay even when the action is not done, ～なくてもいい means it is unnecessary.', 'Permission answers whether an action is allowed; potential answers whether it is possible. Keep these separate even when English uses “can” for both.'] },
    ],
    [
      { label: 'Vても', value: 'even if one does' },
      { label: 'Noun / な-adj + でも', value: 'even if it is…' },
      { label: 'Vてもいい', value: 'may do / it is okay to do' },
      { label: 'Vなくてもいい', value: 'do not have to do' },
    ],
    [
      { japanese: '高くても、この靴を買いたい。', reading: 'たかくても、この くつ を かいたい。', english: 'Even if these shoes are expensive, I want to buy them.' },
      { japanese: '写真を撮ってもいいですか。', reading: 'しゃしん を とって も いい です か。', english: 'May I take a photo?' },
      { japanese: '明日は来なくてもいい。', reading: 'あした は こなくても いい。', english: 'You do not have to come tomorrow.' },
    ],
    ['～てもいい grants permission; it does not describe physical ability.', 'Negative + ～てもいい means absence of obligation, not prohibition.'],
    'What is the difference between 来なくてもいい and 来てはいけない?',
    '来なくてもいい means coming is not required. 来てはいけない means coming is prohibited.',
  ),

  'c7-required': lesson(
    ['Build obligation from a negative condition', 'Recognize common full and contracted requirement forms', 'Distinguish obligation from advice'],
    [
      { title: 'If not doing is unacceptable', paragraphs: ['Japanese obligation often uses a double-negative logic: “if one does not do it, it will not do.” Forms include ～なければならない and ～なくてはいけない. Begin with the plain negative, then replace or extend the ending.', 'The full patterns are useful in writing and careful speech. The final ならない or いけない expresses that the negative condition is not acceptable.'] },
      { title: 'Everyday contractions', paragraphs: ['Conversation shortens these forms to ～なきゃ, ～なくちゃ, or even a trailing ～ないと when the consequence is understood: もう行かなきゃ, “I have to go.”', 'Obligation is stronger than a suggestion with ～た方がいい. Choose according to whether the action is required by a rule or circumstance, or merely recommended.'] },
    ],
    [
      { label: 'Vなければならない', value: 'must do; full requirement pattern' },
      { label: 'Vなくてはいけない', value: 'must do; full alternative' },
      { label: 'Vなきゃ / Vなくちゃ', value: 'casual contractions' },
      { label: 'Vないと', value: 'casual “if not…” with consequence omitted' },
    ],
    [
      { japanese: 'パスポートを持っていかなければならない。', reading: 'パスポート を もって いかなければ ならない。', english: 'I must take my passport.' },
      { japanese: '薬を毎日飲まなくてはいけません。', reading: 'くすり を まいにち のまなくては いけません。', english: 'I have to take the medicine every day.' },
      { japanese: 'もう寝なきゃ。', reading: 'もう ねなきゃ。', english: 'I have to go to bed now.' },
    ],
    ['The negative inside the pattern does not make the final meaning negative; the whole construction expresses necessity.', 'Casual contractions can sound abrupt in formal writing.'],
    'Why does 行かなければならない mean “must go” although it contains a negative?',
    'Its logic is “if I do not go, that will not do.” Rejecting the not-going condition creates the obligation to go.',
  ),

  'c7-giving': lesson(
    ['Choose あげる, くれる, or もらう from viewpoint', 'Mark giver, receiver, and object clearly', 'Avoid presenting the speaker’s benefaction too proudly'],
    [
      { title: 'Three perspectives on transfer', paragraphs: ['あげる describes giving outward from the chosen viewpoint to someone else. くれる describes someone giving toward the speaker or the speaker’s in-group. もらう frames the receiver as obtaining something from a giver.', 'The physical transfer may be identical, but the verb tells the listener whose perspective organizes the event. That viewpoint is part of the meaning, not an optional stylistic flourish.'] },
      { title: 'Particle frames', paragraphs: ['With あげる or くれる, the giver is usually the subject, the receiver takes に, and the item takes を. With もらう, the receiver is the subject and the source takes に or から.', 'When speaking about giving to a socially superior person, neutral alternatives or honorific patterns may be more appropriate than casually emphasizing what you did for them.'] },
    ],
    [
      { label: 'AがBにXをあげる', value: 'A gives X to B' },
      { label: 'Aが私にXをくれる', value: 'A gives X to me/us' },
      { label: 'BがAにXをもらう', value: 'B receives X from A' },
    ],
    [
      { japanese: '私は妹に本をあげた。', reading: 'わたし は いもうと に ほん を あげた。', english: 'I gave my younger sister a book.' },
      { japanese: '友達が誕生日プレゼントをくれた。', reading: 'ともだち が たんじょうび プレゼント を くれた。', english: 'My friend gave me a birthday present.' },
      { japanese: '先生から辞書をもらいました。', reading: 'せんせい から じしょ を もらいました。', english: 'I received a dictionary from my teacher.' },
    ],
    ['Do not use くれる for a transfer unrelated to the speaker’s viewpoint or in-group.', 'Identify viewpoint before translating English “give.”'],
    'A friend gives you a ticket. Which verb naturally frames the friend as subject?',
    'くれる: 友達が切符をくれた. The transfer moves toward the speaker, so くれる matches that viewpoint.',
  ),

  'c7-favors': lesson(
    ['Attach giving and receiving verbs to the te-form', 'Describe help from giver or receiver viewpoint', 'Make requests without assuming a favor is automatically owed'],
    [
      { title: 'Actions can be transferred as benefits', paragraphs: ['Attach あげる, くれる, or もらう to a te-form action. ～てあげる frames an action done for someone else; ～てくれる frames someone’s action as a favor toward the speaker; ～てもらう frames the subject as receiving the benefit of someone doing it.', 'The benefactive verb adds viewpoint and social interpretation to the action. It does not merely mean that two verbs happened in sequence.'] },
      { title: 'Requests and gratitude', paragraphs: ['～てくれる？ can request a favor by asking whether the listener will do it for the speaker. ～てもらえますか asks whether receiving that favor is possible and often sounds more indirect.', 'Saying ～てあげる can imply that your action benefits the other person. Use it thoughtfully, especially with superiors or when the benefit is not obvious.'] },
    ],
    [
      { label: 'Vてあげる', value: 'do V for someone' },
      { label: 'Vてくれる', value: 'someone does V for me/us' },
      { label: 'Vてもらう', value: 'receive the favor of someone doing V' },
      { label: 'Vてもらえますか', value: 'could I receive the favor of V?' },
    ],
    [
      { japanese: '友達が引っ越しを手伝ってくれた。', reading: 'ともだち が ひっこし を てつだって くれた。', english: 'My friend helped me move.' },
      { japanese: '先生に作文を直してもらった。', reading: 'せんせい に さくぶん を なおして もらった。', english: 'I had my teacher correct my composition.' },
      { japanese: 'ちょっと待ってくれる？', reading: 'ちょっと まって くれる？', english: 'Could you wait a moment?' },
    ],
    ['Do not use ～てあげる automatically whenever you do something; it can sound self-congratulatory.', 'Keep the actor of the te-form action distinct from the receiver of the benefit.'],
    'How does 先生が教えてくれた differ from 先生に教えてもらった?',
    'Both describe receiving instruction. The first makes the teacher the giver of the favor; the second makes the learner the receiver who obtained it.',
  ),

  'c7-requests': lesson(
    ['Make affirmative and negative requests with ください', 'Recognize casual te-form requests', 'Choose strength appropriate to the relationship'],
    [
      { title: 'Clear polite requests', paragraphs: ['Attach ください to the te-form for a polite request: 読んでください. For a negative request, use the plain negative + でください: 入らないでください.', 'This is direct but polite. In service, classroom, and instructional settings it is common; in delicate personal requests, a question such as ～てもらえますか may sound less imposing.'] },
      { title: 'Casual and emphatic variants', paragraphs: ['Casual conversation can use the te-form alone: ちょっと見て. ちょうだい can request an object or follow a te-form in familiar speech, but it carries a casual, sometimes childlike nuance.', 'Adding explanatory context or ちょっと can soften the approach, yet the relationship still determines whether a direct request is welcome.'] },
    ],
    [
      { label: 'Vてください', value: 'please do V' },
      { label: 'Vないでください', value: 'please do not do V' },
      { label: 'Vて', value: 'casual direct request' },
      { label: 'Nをちょうだい', value: 'give me N; familiar request' },
    ],
    [
      { japanese: 'ここに名前を書いてください。', reading: 'ここ に なまえ を かいて ください。', english: 'Please write your name here.' },
      { japanese: 'この部屋では写真を撮らないでください。', reading: 'この へや では しゃしん を とらないで ください。', english: 'Please do not take photos in this room.' },
      { japanese: 'あとで電話して。', reading: 'あと で でんわ して。', english: 'Call me later.' },
    ],
    ['Negative requests use ～ないでください, not a negative te-form plus ください.', 'A polite ending does not make a highly demanding request appropriate in every situation.'],
    'How would you politely ask someone not to open the window?',
    '窓を開けないでください. Use the plain negative 開けない followed by でください.',
  ),

  'c7-suggestions': lesson(
    ['Offer advice with ～た方がいい', 'Suggest an option with ～たらどう', 'Use the volitional for shared proposals'],
    [
      { title: 'Advice based on a better course', paragraphs: ['Plain past + 方がいい recommends doing: 早く寝た方がいい. Plain negative + 方がいい recommends not doing: 無理しない方がいい. The expression compares the suggested course as the better side.', 'Advice can sound personal or strong when unsolicited. Add context, soften with と思う, or ask whether the person wants a suggestion.'] },
      { title: 'Proposals and possibilities', paragraphs: ['～たらどう asks “how would it be if…?” and offers an option: 先生に聞いたらどう？ Depending on tone, it can be supportive or impatient.', 'The volitional form proposes shared action or states an intention: 一緒に勉強しよう. Polite ～ましょう is appropriate for a courteous shared proposal.'] },
    ],
    [
      { label: 'Vた方がいい', value: 'it is better to do; should' },
      { label: 'Vない方がいい', value: 'it is better not to do' },
      { label: 'Vたらどう', value: 'how about doing?' },
      { label: 'Volitional / ～ましょう', value: 'let’s do; shared proposal' },
    ],
    [
      { japanese: '熱があるなら、休んだ方がいい。', reading: 'ねつ が ある なら、やすんだ ほう が いい。', english: 'If you have a fever, you should rest.' },
      { japanese: '分からないなら、先生に聞いたらどう？', reading: 'わからない なら、せんせい に きいたら どう？', english: 'If you do not understand, how about asking the teacher?' },
      { japanese: '今度、一緒に練習しましょう。', reading: 'こんど、いっしょ に れんしゅう しましょう。', english: 'Let’s practice together next time.' },
    ],
    ['～た方がいい is advice, not the same as a rule-based obligation.', 'Tone can turn ～たらどう from a gentle idea into “why don’t you just…?”'],
    'Which form fits a friendly proposal to study together?',
    '一緒に勉強しよう or polite 一緒に勉強しましょう. The volitional directly proposes shared action.',
  ),

  'c7-causative-passive': lesson(
    ['Form causative and passive verbs', 'Identify causer, actor, and affected person from particles', 'Recognize the causative-passive as being made to do something'],
    [
      { title: 'Making or letting an action happen', paragraphs: ['The causative adds a causer who makes or allows another person to act. Ru-verbs replace る with させる; u-verbs shift to the a-row and add せる; する becomes させる and 来る becomes 来させる.', 'The person caused to act is commonly marked by に for transitive actions, while intransitive patterns may use を. Context distinguishes coercive “make” from permissive “let.”'] },
      { title: 'Being affected by an action', paragraphs: ['The passive makes the affected entity the subject. Ru-verbs replace る with られる; u-verbs shift to the a-row and add れる. The actor is commonly marked by に.', 'Causative-passive combines both viewpoints to mean being made to do something: 食べさせられる. These forms become long, so read from the final voice ending backward and identify each participant.'] },
    ],
    [
      { label: 'Ru causative', value: '食べる → 食べさせる' },
      { label: 'U causative', value: '書く → 書かせる' },
      { label: 'Ru passive', value: '食べる → 食べられる' },
      { label: 'U passive', value: '書く → 書かれる' },
    ],
    [
      { japanese: '先生は学生に作文を書かせた。', reading: 'せんせい は がくせい に さくぶん を かかせた。', english: 'The teacher made the students write a composition.' },
      { japanese: '私は犬に手をかまれた。', reading: 'わたし は いぬ に て を かまれた。', english: 'I was bitten on the hand by a dog.' },
      { japanese: '子供の時、毎日野菜を食べさせられた。', reading: 'こども の とき、まいにち やさい を たべさせられた。', english: 'As a child, I was made to eat vegetables every day.' },
    ],
    ['The passive and ru-verb potential can share ～られる; particles and context disambiguate them.', 'Causative can mean make or let, so do not assume coercion without context.'],
    'In 先生は学生に本を読ませた, who reads the book?',
    'The student reads it. 先生 is the causer, 学生 is the caused actor marked by に, and 本 is the object of 読む.',
  ),

  'c7-commands': lesson(
    ['Recognize direct imperative forms', 'Use ～なさい for firm instruction and dictionary form + な for prohibition', 'Avoid command forms in ordinary polite requests'],
    [
      { title: 'Direct command shapes', paragraphs: ['Ru-verbs drop る and add ろ; u-verbs shift the final syllable to the e-row: 読む → 読め. する becomes しろ and 来る becomes 来い. These imperatives are forceful and appear in emergencies, sports, military-style direction, or deliberately rough speech.', '～なさい attaches to the verb stem and gives a firm instruction often used by parents, teachers, or authorities. Casual speech sometimes shortens it to the stem + な, which must not be confused with prohibition.'] },
      { title: 'Negative commands', paragraphs: ['Dictionary form + な means “do not”: 入るな and 触るな. This is structurally different from stem + な as a shortened ～なさい: 食べな, “eat.”', 'For ordinary interaction, prefer a request such as ～てください or ～ないでください. Recognizing commands is essential; imitating them without attention to context can sound hostile.'] },
    ],
    [
      { label: 'Ru imperative', value: '食べる → 食べろ' },
      { label: 'U imperative', value: '読む → 読め · 行く → 行け' },
      { label: 'Stem + なさい', value: 'firm instruction: 食べなさい' },
      { label: 'Dictionary + な', value: 'prohibition: 食べるな' },
    ],
    [
      { japanese: '危ない！止まれ！', reading: 'あぶない！とまれ！', english: 'Danger! Stop!' },
      { japanese: '宿題をしなさい。', reading: 'しゅくだい を しなさい。', english: 'Do your homework.' },
      { japanese: 'ここに入るな。', reading: 'ここ に はいる な。', english: 'Do not enter here.' },
    ],
    ['Do not use bare imperatives as a default way to ask strangers or colleagues to act.', '食べな can mean “eat” as shortened なさい, while 食べるな means “do not eat.”'],
    'Why are 写真を撮るな and 写真を撮らないでください socially different?',
    'Both prohibit photos, but 撮るな is a blunt direct command. 撮らないでください is a polite negative request suited to ordinary public guidance.',
  ),

  'c7-summary': lesson(
    ['Map permission, non-requirement, obligation, advice, and prohibition', 'Choose a giving or favor verb from viewpoint', 'Escalate request strength deliberately'],
    [
      { title: 'A scale of social force', paragraphs: ['～てもいい grants permission, ～なくてもいい removes necessity, ～なければならない imposes obligation, ～た方がいい advises, and ～てはいけない prohibits. Similar English modal verbs can hide these distinct relationships.', 'Requests range from indirect ～てもらえますか through polite ～てください to firm instructions and commands. Select the weakest form that clearly accomplishes the purpose.'] },
      { title: 'Who benefits and who controls', paragraphs: ['Giving and favor verbs encode the direction of benefit. Causative and passive verbs encode control and affectedness. Before conjugating, label the participants and their roles.', 'Practice by re-framing one event from multiple viewpoints: someone helped you, you received help, an authority made someone act, or someone was affected by another’s action.'] },
    ],
    [
      { label: 'Permission', value: 'Vてもいい' },
      { label: 'No obligation / obligation', value: 'Vなくてもいい / Vなければならない' },
      { label: 'Advice / prohibition', value: 'Vた方がいい / Vてはいけない' },
      { label: 'Favor viewpoint', value: 'Vてあげる · Vてくれる · Vてもらう' },
    ],
    [
      { japanese: '明日は来なくてもいいけど、金曜日は来なければならない。', reading: 'あした は こなくても いい けど、きんようび は こなければ ならない。', english: 'You do not have to come tomorrow, but you must come Friday.' },
      { japanese: '友達に駅まで送ってもらった。', reading: 'ともだち に えき まで おくって もらった。', english: 'I had a friend take me to the station.' },
    ],
    ['Do not collapse permission, ability, and absence of obligation into one undifferentiated “can.”', 'Do not choose a favor verb before identifying whose perspective the sentence takes.'],
    'What is a reliable process for choosing a request or obligation form?',
    'Identify whether the action is permitted, optional, required, advised, requested, or prohibited; then match the social strength and relationship.',
  ),

  'c8-overview': lesson(
    ['Recognize common reductions in casual speech', 'Use te-form extensions for preparation, maintained states, and movement', 'Express recency, difficulty, amount, and inaction with precise patterns'],
    [
      { title: 'From core grammar to expressive range', paragraphs: ['The final chapter combines patterns that appear constantly in conversation and reading. Many build on familiar foundations—verb stems, te-forms, conditionals, and noun-like expressions—but add useful shades of timing, effort, quantity, and state.', 'Casual reductions are included so authentic speech becomes understandable. Recognition comes before imitation: observe who uses a form, with whom, and in what setting.'] },
      { title: 'Contrast similar English translations', paragraphs: ['Several structures translate similarly but frame different situations: ～たばかり versus ～たところ for recent actions, ～ないで versus ～たまま for inaction or unchanged state, and ～にくい versus ～づらい for kinds of difficulty.', 'Learn the construction together with its viewpoint and a complete example rather than relying on a one-word English gloss.'] },
    ],
    [
      { label: 'Vておく', value: 'do in advance; leave prepared' },
      { label: 'Stem + にくい', value: 'hard to do' },
      { label: 'Vたばかり', value: 'just did, from speaker’s sense of recency' },
    ],
    [
      { japanese: '旅行の前にホテルを予約しておく。', reading: 'りょこう の まえ に ホテル を よやく して おく。', english: 'I will reserve a hotel in advance before the trip.' },
      { japanese: '日本に来たばかりです。', reading: 'にほん に きた ばかり です。', english: 'I have only recently come to Japan.' },
    ],
    ['Do not imitate slang without understanding its social tone.', 'Do not assume two “just” or “without” patterns describe the same time relationship.'],
    'What should guide your use of a casual contraction?',
    'Observe its speaker, relationship, and setting. First learn to recognize it; then use it only where its register fits.',
  ),

  'c8-slang': lesson(
    ['Recognize casual question patterns with の and rising intonation', 'Understand how か changes tone in casual speech', 'Decode frequent contractions without treating them as careless errors'],
    [
      { title: 'Casual questions are not polite questions minus です', paragraphs: ['A neutral casual question can use rising intonation or explanatory の: もう帰る？ and どうしたの？ Casual か often sounds rough, rhetorical, self-directed, or confirmatory rather than like the polite question marker.', 'Context and voice matter. これでいいか can be self-checking or blunt; これでいい？ is a more neutral conversational question.'] },
      { title: 'Sounds compress in predictable ways', paragraphs: ['Speech often reduces ～ている to ～てる and slurs /r/ sequences into ん: 分からない → 分かんない, しているの → してんの. Quotation and topic expressions frequently use って.', 'These forms reflect regular casual speech processes. Keep the standard form in mind so you can recover grammar and choose an appropriate written or spoken register.'] },
    ],
    [
      { label: '～ている → ～てる', value: 'している → してる' },
      { label: '～らない → ～んない', value: '分からない → 分かんない' },
      { label: '～の？', value: 'casual explanatory question' },
      { label: '～って', value: 'casual quotation, naming, or topic pattern' },
    ],
    [
      { japanese: '何してるの？', reading: 'なに してる の？', english: 'What are you doing?' },
      { japanese: 'それ、よく分かんない。', reading: 'それ、よく わかんない。', english: 'I do not really understand that.' },
      { japanese: '田中さんって誰？', reading: 'たなかさん って だれ？', english: 'Who is this Tanaka person?' },
    ],
    ['Do not use rough casual か as a universal substitute for polite か.', 'Contractions are register choices; preserve standard forms in formal writing.'],
    'What full form lies behind 何してんの？',
    'It comes from 何をしているの？ through object omission and casual reductions: しているの → してるの → してんの.',
  ),

  'c8-te-states': lesson(
    ['Use ～てある for an intentional resulting state', 'Use ～ておく for preparation or leaving something as-is', 'Use ～ていく and ～てくる for physical or abstract direction'],
    [
      { title: 'A prepared result', paragraphs: ['Transitive te-form + ある describes a present state left by someone’s intentional action: ドアが開けてある, “the door has been left open intentionally.” The object of the original action is commonly marked by が as the thing now in that prepared state.', '～ておく focuses on doing something in advance or leaving it that way: 資料を読んでおく. Casual speech often contracts it to ～とく.'] },
      { title: 'Movement through space or time', paragraphs: ['～ていく adds movement away from the current viewpoint or change continuing into the future. ～てくる adds movement toward the viewpoint or a change that has developed up to now.', 'The motion can be physical—持ってくる, “bring”—or abstract—寒くなってきた, “it has started getting cold.” The viewpoint anchors the direction.'] },
    ],
    [
      { label: 'Vてある', value: 'intentional action’s result remains' },
      { label: 'Vておく / Vとく', value: 'do in advance; leave prepared' },
      { label: 'Vていく', value: 'move away / continue from now onward' },
      { label: 'Vてくる', value: 'move toward / develop up to now' },
    ],
    [
      { japanese: '会議室に椅子が並べてある。', reading: 'かいぎしつ に いす が ならべて ある。', english: 'Chairs have been arranged in the meeting room.' },
      { japanese: '明日のために資料を読んでおく。', reading: 'あした の ため に しりょう を よんで おく。', english: 'I will read the materials in advance for tomorrow.' },
      { japanese: '日本語が少しずつ分かってきた。', reading: 'にほんご が すこしずつ わかって きた。', english: 'I have gradually come to understand Japanese.' },
    ],
    ['～てある normally implies an intentional transitive action behind the state.', 'Choose いく or くる from the discourse viewpoint, not only literal map direction.'],
    'How does 窓が開いている differ from 窓が開けてある?',
    '開いている states that the window is open. 開けてある implies someone intentionally opened it and left it prepared that way.',
  ),

  'c8-easy-difficult': lesson(
    ['Form ～やすい and ～にくい from verb stems', 'Distinguish neutral difficulty from subjective ～づらい', 'Recognize restricted ～がたい for things hard to accept or imagine'],
    [
      { title: 'Properties of an action', paragraphs: ['Attach やすい to a verb stem for “easy to do” and にくい for “hard to do”: 読みやすい and 読みにくい. The result behaves like an い-adjective and can modify nouns or conjugate: 読みにくかった.', 'These forms often describe design, conditions, or general tendencies rather than a person’s current ability. 字が小さくて読みにくい says the text is hard to read because of its properties.'] },
      { title: 'Different flavors of difficulty', paragraphs: ['～づらい emphasizes subjective pain, awkwardness, or psychological difficulty: 言いづらい. ～がたい is more formal and often limited to acceptance, belief, imagination, or forgiveness: 信じがたい.', 'Choose the expression from the source of difficulty. A physically illegible screen is naturally 読みにくい; painful personal news may be 言いづらい.'] },
    ],
    [
      { label: 'Stem + やすい', value: 'easy to do' },
      { label: 'Stem + にくい', value: 'hard to do; neutral/general' },
      { label: 'Stem + づらい', value: 'painful or awkward to do' },
      { label: 'Stem + がたい', value: 'hard to accept, believe, or imagine; formal' },
    ],
    [
      { japanese: 'この辞書は使いやすい。', reading: 'この じしょ は つかいやすい。', english: 'This dictionary is easy to use.' },
      { japanese: '字が小さくて読みにくい。', reading: 'じ が ちいさくて よみにくい。', english: 'The writing is small and hard to read.' },
      { japanese: '本人には言いづらい話だ。', reading: 'ほんにん には いいづらい はなし だ。', english: 'It is something difficult to tell the person directly.' },
    ],
    ['These forms attach to the verb stem, not the dictionary form.', 'Do not use ～がたい as a universal everyday synonym for ～にくい.'],
    'Why is this app being easy to use expressed as 使いやすい rather than 使える?',
    '使える says use is possible. 使いやすい evaluates the action’s ease—the app’s design makes using it easy.',
  ),

  'c8-more-amounts': lesson(
    ['Use ばかり for concentration or approximate recency', 'Use さえ for an extreme minimum example', 'Build proportional change with ～ば～ほど'],
    [
      { title: 'Focusing the amount', paragraphs: ['ばかり can show that an activity or category dominates: 甘い物ばかり食べる, “eat nothing but sweet things.” With quantities it can also mean approximately, and with a past verb it contributes to a recency pattern covered separately.', 'さえ highlights an extreme example that is sufficient to prove a point: 名前さえ書けない, “cannot even write the name.” It often establishes a surprising minimum.'] },
      { title: 'Amount changes with a condition', paragraphs: ['The pattern ～ば～ほど expresses “the more…, the more…” by pairing a conditional form with the same predicate plus ほど: 読めば読むほど分かる.', 'For nouns and な-adjectives, use であれば…であるほど in careful style. The construction makes one degree track another rather than simply comparing two fixed items.'] },
    ],
    [
      { label: 'Nばかり / Vてばかりいる', value: 'mostly/nothing but; keep doing only…' },
      { label: 'Nさえ', value: 'even N; at least N as an extreme example' },
      { label: 'VばVるほど', value: 'the more one does, the more…' },
      { label: 'AdjければAdjいほど', value: 'the more adjective, the more…' },
    ],
    [
      { japanese: '弟はゲームばかりしている。', reading: 'おとうと は ゲーム ばかり して いる。', english: 'My younger brother does almost nothing but play games.' },
      { japanese: '忙しくて、昼ご飯さえ食べられなかった。', reading: 'いそがしくて、ひるごはん さえ たべられなかった。', english: 'I was so busy that I could not even eat lunch.' },
      { japanese: '練習すればするほど、自然に話せる。', reading: 'れんしゅう すれば する ほど、しぜん に はなせる。', english: 'The more you practice, the more naturally you can speak.' },
    ],
    ['ばかり often carries an evaluative “too much of only this” tone; check context.', 'In ～ば～ほど, repeat the same predicate in the required forms.'],
    'What relationship does 見れば見るほど好きになる express?',
    'The degree of liking increases together with repeated looking: “The more I look, the more I come to like it.”',
  ),

  'c8-recent': lesson(
    ['Use ～たばかり for subjective recency', 'Use ～たところ for an action just completed at that moment', 'Use ところ with different verb forms to locate an action in progress'],
    [
      { title: 'Recent from whose perspective?', paragraphs: ['Past verb + ばかり says the action feels recent from the speaker’s perspective. The actual interval can be minutes or much longer depending on context: 日本に来たばかり can be said after a period that still feels new.', 'Past verb + ところ describes the point immediately after completion: 今着いたところ. It is more tightly anchored to the present stage of the event.'] },
      { title: 'An action’s stage', paragraphs: ['Dictionary form + ところ means about to do, ～ているところ means in the middle of doing, and past + ところ means just finished. ところ presents the action as a point or phase.', 'These forms are useful when answering what is happening now. Add だった or です to place the stage into the needed register or time frame.'] },
    ],
    [
      { label: 'Vるところ', value: 'about to do' },
      { label: 'Vているところ', value: 'in the middle of doing' },
      { label: 'Vたところ', value: 'have just finished doing' },
      { label: 'Vたばかり', value: 'did recently, as the speaker perceives it' },
    ],
    [
      { japanese: '今、家を出るところです。', reading: 'いま、いえ を でる ところ です。', english: 'I am just about to leave home.' },
      { japanese: 'ちょうど昼ご飯を食べているところ。', reading: 'ちょうど ひるごはん を たべて いる ところ。', english: 'I am right in the middle of eating lunch.' },
      { japanese: '先月、日本に来たばかりです。', reading: 'せんげつ、にほん に きた ばかり です。', english: 'I only recently came to Japan last month.' },
    ],
    ['～たばかり does not guarantee that only seconds have passed.', 'Choose the verb form before ところ to identify about-to, in-progress, or just-finished stage.'],
    'Which fits “I finished the report just this moment”: ～たばかり or ～たところ?',
    'レポートを書き終わったところです is precise for the immediate completion point. ～たばかり would express broader subjective recency.',
  ),

  'c8-inaction': lesson(
    ['Use ～ないで or ～ずに for doing one action without another', 'Use ～たまま for leaving a resulting state unchanged', 'Distinguish omitted action from maintained state'],
    [
      { title: 'Without doing', paragraphs: ['Plain negative + で links a missing action to what happened instead: 朝ご飯を食べないで出かけた, “left without eating breakfast.” ～ずに is a more literary or formal alternative; する becomes せずに.', 'The pattern describes the non-occurrence of one action while another proceeds. It is different from a negative request, although ～ないで alone can function as “don’t.”'] },
      { title: 'A state left unchanged', paragraphs: ['Past verb + まま describes a resulting state that remains while another action happens: 電気をつけたまま寝た, “slept with the light left on.” Noun + のまま and な-adjective + なまま describe an unchanged identity or condition.', 'The focus is not merely that an action was skipped. It is that a state continues as-is through the next situation.'] },
    ],
    [
      { label: 'Vないで', value: 'without doing V; also “don’t V” when standalone' },
      { label: 'Vずに', value: 'without doing; formal/literary' },
      { label: 'Vたまま', value: 'with the result of V left unchanged' },
      { label: 'Nのまま / な-adjなまま', value: 'remaining as N / in that condition' },
    ],
    [
      { japanese: '傘を持たないで出かけた。', reading: 'かさ を もたないで でかけた。', english: 'I went out without taking an umbrella.' },
      { japanese: '何も言わずに帰った。', reading: 'なにも いわず に かえった。', english: 'They went home without saying anything.' },
      { japanese: '窓を開けたまま寝てしまった。', reading: 'まど を あけた まま ねて しまった。', english: 'I accidentally fell asleep with the window left open.' },
    ],
    ['～ないで links an omitted action; ～たまま emphasizes a maintained result state.', 'The ～ず form of する is せず, not しず.'],
    'Why does 靴を履いたまま入る use まま rather than ないで?',
    'The shoes were put on and that resulting state remains while entering. まま highlights the unchanged state; ～ないで would mean entering without putting them on.',
  ),
};
