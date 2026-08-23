'use client';

import { useEffect, useMemo, useState } from 'react';

type Chapter = {
  number: string;
  title: string;
  detail: string;
  lessons: number;
  progress: number;
  color: string;
};

const chapters: Chapter[] = [
  { number: '01', title: 'Writing systems', detail: 'Hiragana, katakana & pronunciation', lessons: 8, progress: 72, color: '#dce5d5' },
  { number: '02', title: 'Nouns & adjectives', detail: 'States, particles & description', lessons: 13, progress: 28, color: '#f0c8b3' },
  { number: '03', title: 'Verbs', detail: 'Actions, forms & verb particles', lessons: 11, progress: 0, color: '#ddd3e8' },
  { number: '04', title: 'Tenses & clauses', detail: 'Time, sequences & experiences', lessons: 11, progress: 0, color: '#f3dfa4' },
  { number: '05', title: 'Numbers & directions', detail: 'Counting, dates & comparisons', lessons: 8, progress: 0, color: '#bddbe0' },
  { number: '06', title: 'Potential & uncertainty', detail: 'Possibility, hearsay & conditions', lessons: 9, progress: 0, color: '#d9ddbd' },
  { number: '07', title: 'Optional & required', detail: 'Requests, favors & commands', lessons: 10, progress: 0, color: '#e8c6cf' },
  { number: '08', title: 'Useful expressions', detail: 'Natural patterns for daily Japanese', lessons: 12, progress: 0, color: '#d8d5cb' },
];

const today = [
  { type: 'Grammar', title: 'The topic particle は', meta: '8 min', mark: 'は', tone: '#dce5d5' },
  { type: 'Vocabulary', title: 'People & relationships', meta: '12 cards', mark: '人', tone: '#f0c8b3' },
  { type: 'Listening', title: 'Casual introductions', meta: '4 min', mark: '耳', tone: '#ddd3e8' },
];

export default function Home() {
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [lessonOpen, setLessonOpen] = useState(false);
  const [answerVisible, setAnswerVisible] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setCompleted(window.localStorage.getItem('kokoro-topic-complete') === 'yes');
  }, []);

  const selected = chapters[selectedChapter];
  const weeklyProgress = useMemo(() => (completed ? 4 : 3), [completed]);

  function finishLesson() {
    const next = !completed;
    setCompleted(next);
    window.localStorage.setItem('kokoro-topic-complete', next ? 'yes' : 'no');
  }

  function openLesson() {
    setLessonOpen(true);
    window.setTimeout(() => document.querySelector('#lesson')?.scrollIntoView({ behavior: 'smooth' }), 50);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f4f0e7] text-[#24231f]">
      <header className="sticky top-0 z-30 border-b border-[#24231f]/10 bg-[#f4f0e7]/90 px-5 py-4 backdrop-blur-xl md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="#top" className="flex items-center gap-3" aria-label="Kokoro home">
            <span className="grid size-10 place-items-center rounded-full bg-[#e95638] font-serif text-lg font-bold text-white">心</span>
            <span>
              <strong className="block font-serif text-xl leading-none">Kokoro</strong>
              <small className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#6f6b60]">Japanese Study</small>
            </span>
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm font-semibold md:flex">
            <a className="text-[#e95638]" href="#top">Today</a>
            <a className="transition hover:text-[#e95638]" href="#chapters">Library</a>
            <a className="transition hover:text-[#e95638]" href="#review">Review</a>
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-[#f3dfa4] px-3 py-1.5 text-xs font-bold sm:inline">火 12 day streak</span>
            <span className="grid size-10 place-items-center rounded-full border border-[#24231f]/15 bg-white font-bold">TK</span>
          </div>
        </div>
      </header>

      <div id="top" className="mx-auto grid max-w-7xl gap-8 px-5 py-8 lg:grid-cols-[270px_1fr] lg:px-10 lg:py-12">
        <aside>
          <div className="sticky top-28">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7b766a]">Your path</p>
              <span className="text-xs text-[#7b766a]">18%</span>
            </div>
            <nav aria-label="Learning chapters" className="scrollbar-hide flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-2 lg:overflow-visible">
              {chapters.slice(0, 5).map((chapter, index) => (
                <button
                  key={chapter.number}
                  onClick={() => setSelectedChapter(index)}
                  className={`group min-w-60 rounded-2xl p-4 text-left transition lg:block lg:w-full ${selectedChapter === index ? 'bg-[#24231f] text-white shadow-lg shadow-black/10' : 'hover:bg-white/70'}`}
                >
                  <span className="flex gap-3">
                    <span className={`font-mono text-xs ${selectedChapter === index ? 'text-[#f6b959]' : 'text-[#e95638]'}`}>{chapter.number}</span>
                    <span className="min-w-0 flex-1">
                      <strong className="block font-serif text-[17px] leading-tight">{chapter.title}</strong>
                      <small className={`mt-1 block leading-snug ${selectedChapter === index ? 'text-white/55' : 'text-[#777165]'}`}>{chapter.detail}</small>
                    </span>
                  </span>
                  <span className={`mt-3 block h-1 overflow-hidden rounded-full ${selectedChapter === index ? 'bg-white/15' : 'bg-[#24231f]/10'}`}>
                    <span className="block h-full rounded-full bg-[#e95638]" style={{ width: `${chapter.progress}%` }} />
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <section>
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#e95638]">Monday · Lesson 8</p>
            <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.04em] md:text-7xl">Small steps.<br/><em className="font-normal text-[#777165]">Real Japanese.</em></h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#625e54]">Build an intuitive foundation through short lessons, clear examples, and active recall.</p>
          </div>

          <article className="overflow-hidden rounded-[28px] bg-[#dce5d5] shadow-[0_22px_70px_rgba(50,55,40,0.10)]">
            <div className="grid md:grid-cols-[1.35fr_0.65fr]">
              <div className="p-7 md:p-10">
                <div className="mb-12 flex items-center justify-between">
                  <span className="rounded-full bg-white/60 px-3 py-1 text-xs font-bold uppercase tracking-wider">{completed ? 'Completed' : 'Continue learning'}</span>
                  <span className="font-mono text-xs text-[#58614f]">8 min</span>
                </div>
                <p className="mb-2 text-sm font-semibold text-[#627157]">Chapter 2 · Nouns & adjectives</p>
                <h2 className="max-w-lg font-serif text-4xl leading-tight tracking-tight md:text-5xl">The topic particle <span lang="ja" className="text-[#e95638]">「は」</span></h2>
                <p className="mt-4 max-w-lg leading-relaxed text-[#4f5948]">Learn how Japanese marks what a sentence is about—and why the topic is not always the grammatical subject.</p>
                <button onClick={openLesson} className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#24231f] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#e95638]">
                  {completed ? 'Review lesson' : 'Resume lesson'} <span aria-hidden="true">→</span>
                </button>
              </div>
              <div className="kana-panel relative min-h-64 overflow-hidden border-t border-[#24231f]/10 bg-[#cad9c1] md:border-l md:border-t-0">
                <span lang="ja" className="absolute -bottom-10 -right-4 select-none font-serif text-[15rem] leading-none text-white/60">は</span>
                <div className="absolute left-7 top-7 border-l-2 border-[#e95638] pl-4">
                  <p lang="ja" className="font-serif text-2xl">私は学生です。</p>
                  <p className="mt-1 text-sm text-[#5b6453]">As for me, I am a student.</p>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ['72%', 'Kana mastered'],
              ['46', 'Words reviewed'],
              [String(weeklyProgress), 'Lessons this week'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-[#24231f]/10 bg-white/55 p-5">
                <strong className="font-serif text-3xl">{value}</strong>
                <p className="mt-1 text-sm text-[#777165]">{label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {lessonOpen && (
        <section id="lesson" className="border-y border-[#24231f]/10 bg-[#24231f] px-5 py-16 text-white md:px-10 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#f6b959]">Grammar note 02.3</p>
              <h2 className="font-serif text-5xl leading-tight">What are we talking about?</h2>
              <div className="mt-8 h-1 w-16 bg-[#e95638]" />
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-white/75">
              <p><span lang="ja" className="font-serif text-3xl text-white">は</span> marks the topic—the thing the rest of the sentence comments on. Think “as for…” rather than forcing a direct English translation.</p>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <p lang="ja" className="font-serif text-3xl text-white">今日は暑い。</p>
                <p className="mt-2 text-sm">As for today, it’s hot. → It’s hot today.</p>
              </div>
              <p>The topic can be omitted when everyone already knows what is being discussed. Japanese relies heavily on shared context.</p>
              <button onClick={finishLesson} className={`rounded-full px-6 py-3 text-sm font-bold transition ${completed ? 'bg-white text-[#24231f]' : 'bg-[#e95638] text-white hover:bg-[#f36d51]'}`}>
                {completed ? '✓ Lesson complete — undo' : 'Mark lesson complete'}
              </button>
            </div>
          </div>
        </section>
      )}

      <section id="chapters" className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#e95638]">Course library</p>
              <h2 className="font-serif text-4xl tracking-tight md:text-5xl">A path that builds naturally.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#6f6b60]">Each chapter builds on the last, moving from written Japanese to natural everyday expression.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {chapters.map((chapter, index) => (
              <button key={chapter.number} onClick={() => { setSelectedChapter(index); document.querySelector('#top')?.scrollIntoView({ behavior: 'smooth' }); }} className="chapter-card group min-h-64 rounded-[24px] p-6 text-left transition hover:-translate-y-1" style={{ background: chapter.color }}>
                <span className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#4f4c44]/70">
                  Chapter {chapter.number}<span>{chapter.lessons} lessons</span>
                </span>
                <div className="mt-14">
                  <span lang="ja" className="mb-3 block font-serif text-4xl opacity-35">{['あ', '名', '動', '時', '数', '可', '要', '表'][index]}</span>
                  <h3 className="font-serif text-2xl leading-tight">{chapter.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5f5b52]">{chapter.detail}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="review" className="bg-[#ebe5d9] px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#e95638]">Today’s queue</p>
            <h2 className="mb-8 font-serif text-4xl tracking-tight">Keep the rhythm.</h2>
            <div className="space-y-3">
              {today.map((item, index) => (
                <button key={item.title} onClick={index === 0 ? openLesson : undefined} className="flex w-full items-center gap-5 rounded-2xl bg-white/70 p-4 text-left transition hover:bg-white">
                  <span className="grid size-14 shrink-0 place-items-center rounded-xl font-serif text-2xl" style={{ background: item.tone }}>{item.mark}</span>
                  <span className="min-w-0 flex-1">
                    <small className="text-xs font-bold uppercase tracking-wider text-[#8b8579]">{item.type}</small>
                    <strong className="mt-1 block font-serif text-lg">{item.title}</strong>
                  </span>
                  <span className="text-sm text-[#777165]">{item.meta}</span>
                  <span aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-[#e95638] p-7 text-white md:p-10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Quick review</span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs">Card 1 of 12</span>
            </div>
            <button onClick={() => setAnswerVisible(!answerVisible)} className="mt-8 grid min-h-64 w-full place-items-center rounded-2xl border border-white/25 bg-white/10 p-8 text-center transition hover:bg-white/15" aria-pressed={answerVisible}>
              {answerVisible ? (
                <span>
                  <strong className="block font-serif text-4xl">person</strong>
                  <span className="mt-3 block text-sm text-white/70">音読み: じん・にん<br/>訓読み: ひと</span>
                </span>
              ) : (
                <span>
                  <strong lang="ja" className="block font-serif text-8xl">人</strong>
                  <span className="mt-5 block text-sm text-white/70">Tap to reveal</span>
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#24231f]/10 px-5 py-8 text-sm text-[#6f6b60] md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row">
          <p><strong className="font-serif text-[#24231f]">Kokoro</strong> · A personal Japanese study space.</p>
          <p>Curriculum inspired by <a className="underline decoration-[#e95638] underline-offset-4" href="https://guidetojapanese.org/learn/" target="_blank" rel="noreferrer">Tae Kim’s Guide to Japanese</a>.</p>
        </div>
      </footer>
    </main>
  );
}
