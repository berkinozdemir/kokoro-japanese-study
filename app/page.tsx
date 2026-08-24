'use client';

import { useEffect, useMemo, useState } from 'react';
import { advancedLessonContent } from './advanced-lesson-content';
import { allLessons, chapterDrills, chapters, quizQuestions, reviewCards } from './course-data';
import { lessonContent } from './lesson-content';

type View = 'course' | 'quiz' | 'review' | 'notebook';
type ReviewSchedule = { interval: number; due: number };
type StudyState = {
  completed: string[];
  bookmarks: string[];
  notes: Record<string, string>;
  reviews: Record<string, ReviewSchedule>;
  quizAttempts: number;
  lastLessonId: string;
};

const STORAGE_KEY = 'kokoro-study-v2';
const DAY = 86_400_000;
const defaultState: StudyState = {
  completed: [],
  bookmarks: [],
  notes: {},
  reviews: {},
  quizAttempts: 0,
  lastLessonId: 'c1-overview',
};

function lessonById(id: string) {
  return allLessons.find((lesson) => lesson.id === id);
}

export default function Home() {
  const [study, setStudy] = useState<StudyState>(defaultState);
  const [hydrated, setHydrated] = useState(false);
  const [view, setView] = useState<View>('course');
  const [activeChapterId, setActiveChapterId] = useState('writing');
  const [activeLessonId, setActiveLessonId] = useState('c1-overview');
  const [courseMenuOpen, setCourseMenuOpen] = useState(false);
  const [expandedMenuChapterId, setExpandedMenuChapterId] = useState('writing');
  const [drillReveal, setDrillReveal] = useState<number | null>(null);
  const [checkReveal, setCheckReveal] = useState(false);
  const [reviewReveal, setReviewReveal] = useState(false);
  const [quizScope, setQuizScope] = useState('all');
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StudyState>;
        const merged = { ...defaultState, ...parsed, notes: parsed.notes ?? {}, reviews: parsed.reviews ?? {} };
        setStudy(merged);
        const last = lessonById(merged.lastLessonId);
        if (last) {
          setActiveLessonId(last.id);
          setActiveChapterId(last.chapterId);
          setExpandedMenuChapterId(last.chapterId);
        }
      }
    } catch {
      // A clean local state is a safe fallback if browser storage is unavailable.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(study));
    } catch {
      // The app stays usable in-memory when storage is unavailable.
    }
  }, [study, hydrated]);

  const activeChapter = chapters.find((chapter) => chapter.id === activeChapterId) ?? chapters[0];
  const activeLesson = activeChapter.lessons.find((lesson) => lesson.id === activeLessonId) ?? activeChapter.lessons[0];
  const content = lessonContent[activeLesson.id] ?? advancedLessonContent[activeLesson.id];
  const totalLessons = allLessons.length;
  const overallProgress = Math.round((study.completed.length / totalLessons) * 100);
  const activeProgress = Math.round((activeChapter.lessons.filter((lesson) => study.completed.includes(lesson.id)).length / activeChapter.lessons.length) * 100);
  const notesCount = Object.values(study.notes).filter((note) => note.trim()).length;

  const quizPool = useMemo(
    () => quizScope === 'all' ? quizQuestions : quizQuestions.filter((question) => question.chapterId === quizScope),
    [quizScope],
  );
  const currentQuestion = quizPool[quizIndex];

  const dueCards = useMemo(
    () => reviewCards.filter((card) => (study.reviews[card.id]?.due ?? 0) <= Date.now()),
    [study.reviews],
  );
  const currentReview = dueCards[0];

  function openLesson(chapterId: string, lessonId: string) {
    setActiveChapterId(chapterId);
    setActiveLessonId(lessonId);
    setExpandedMenuChapterId(chapterId);
    setCourseMenuOpen(false);
    setView('course');
    setDrillReveal(null);
    setCheckReveal(false);
    setStudy((current) => ({ ...current, lastLessonId: lessonId }));
    window.setTimeout(() => document.querySelector('#workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  }

  function toggleInList(key: 'completed' | 'bookmarks', id: string) {
    setStudy((current) => ({
      ...current,
      [key]: current[key].includes(id) ? current[key].filter((item) => item !== id) : [...current[key], id],
    }));
  }

  function updateNote(value: string) {
    setStudy((current) => ({ ...current, notes: { ...current.notes, [activeLesson.id]: value } }));
  }

  function rateReview(rating: 'again' | 'hard' | 'good' | 'easy') {
    if (!currentReview) return;
    const previous = study.reviews[currentReview.id]?.interval ?? 0;
    const nextInterval = rating === 'again' ? 0 : rating === 'hard' ? Math.max(1, Math.round(previous * 1.3)) : rating === 'good' ? (previous ? Math.round(previous * 2.3) : 2) : (previous ? Math.round(previous * 3.2) : 4);
    const due = rating === 'again' ? Date.now() + 10 * 60_000 : Date.now() + nextInterval * DAY;
    setStudy((current) => ({ ...current, reviews: { ...current.reviews, [currentReview.id]: { interval: nextInterval, due } } }));
    setReviewReveal(false);
  }

  function resetQuiz(scope = quizScope) {
    setQuizScope(scope);
    setQuizIndex(0);
    setQuizChoice(null);
    setQuizScore(0);
    setQuizFinished(false);
  }

  function answerQuiz(choice: number) {
    if (quizChoice !== null || !currentQuestion) return;
    setQuizChoice(choice);
    if (choice === currentQuestion.correct) setQuizScore((score) => score + 1);
  }

  function nextQuiz() {
    if (quizIndex === quizPool.length - 1) {
      setQuizFinished(true);
      setStudy((current) => ({ ...current, quizAttempts: current.quizAttempts + 1 }));
      return;
    }
    setQuizIndex((index) => index + 1);
    setQuizChoice(null);
  }

  const navItems: { id: View; label: string; count?: number }[] = [
    { id: 'course', label: 'Course' },
    { id: 'quiz', label: 'Practice' },
    { id: 'review', label: 'Review', count: dueCards.length },
    { id: 'notebook', label: 'Notebook', count: study.bookmarks.length + notesCount },
  ];

  return (
    <main className="min-h-screen bg-[#f4f0e7] text-[#24231f]">
      <header className="sticky top-0 z-40 border-b border-[#24231f]/10 bg-[#f4f0e7]/92 px-4 backdrop-blur-xl md:px-8">
        <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between gap-4">
          <button onClick={() => setView('course')} className="flex items-center gap-3 text-left" aria-label="Open course">
            <span className="grid size-10 place-items-center rounded-full bg-[#e95638] font-serif text-lg font-bold text-white">心</span>
            <span className="hidden sm:block">
              <strong className="block font-serif text-xl leading-none">Kokoro</strong>
              <small className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#6f6b60]">Japanese Study</small>
            </span>
          </button>

          <nav aria-label="Primary navigation" className="scrollbar-hide flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-white/55 p-1">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => setView(item.id)} className={`flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold transition sm:px-5 sm:text-sm ${view === item.id ? 'bg-[#24231f] text-white shadow-sm' : 'text-[#6f6b60] hover:bg-white'}`}>
                {item.label}
                {item.count !== undefined && item.count > 0 && <span className={`grid min-w-5 place-items-center rounded-full px-1 text-[10px] ${view === item.id ? 'bg-[#e95638] text-white' : 'bg-[#e95638]/10 text-[#e95638]'}`}>{item.count}</span>}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <span className="text-xs font-semibold text-[#6f6b60]">Stored on this device</span>
            <span className="grid size-9 place-items-center rounded-full border border-[#24231f]/15 bg-white text-xs font-bold">TK</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] px-4 py-8 md:px-8 md:py-10">
        <section className="mb-8 grid gap-4 md:grid-cols-[1.4fr_0.6fr]">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e95638]">Complete Guide · Personal course</p>
            <h1 className="font-serif text-4xl leading-tight tracking-[-0.035em] md:text-6xl">Learn the logic.<br/><em className="font-normal text-[#777165]">Make it yours.</em></h1>
          </div>
          <div className="flex items-end">
            <div className="w-full rounded-2xl border border-[#24231f]/10 bg-white/55 p-5">
              <div className="flex items-end justify-between">
                <span><strong className="font-serif text-3xl">{overallProgress}%</strong><small className="ml-2 text-[#777165]">overall</small></span>
                <span className="text-xs text-[#777165]">{study.completed.length} / {totalLessons} lessons</span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#24231f]/10"><span className="block h-full rounded-full bg-[#e95638] transition-all" style={{ width: `${overallProgress}%` }} /></div>
            </div>
          </div>
        </section>

        <section className="mb-8" aria-label="Course navigation" onKeyDown={(event) => { if (event.key === 'Escape') setCourseMenuOpen(false); }}>
          <div className="overflow-hidden rounded-[26px] border border-[#24231f]/10 bg-[#fffdf8] shadow-[0_18px_55px_rgba(36,35,31,0.06)]">
            <button
              type="button"
              aria-expanded={courseMenuOpen}
              aria-controls="course-menu"
              onClick={() => {
                if (!courseMenuOpen) setExpandedMenuChapterId(activeChapter.id);
                setCourseMenuOpen((open) => !open);
              }}
              className="group flex w-full items-center gap-4 p-4 text-left transition hover:bg-white md:gap-5 md:p-5"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl font-serif text-lg font-bold md:size-14" style={{ background: activeChapter.color }}>{activeChapter.number}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#e95638]">Course menu</span>
                <strong className="mt-1 block truncate font-serif text-xl leading-tight md:text-2xl">{activeChapter.title}</strong>
                <small className="mt-1 block truncate text-[#777165]">Current lesson · {activeLesson.title}</small>
              </span>
              <span className="hidden min-w-28 sm:block">
                <span className="flex justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-[#777165]"><span>Chapter</span><span>{activeProgress}%</span></span>
                <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[#24231f]/10"><span className="block h-full rounded-full bg-[#e95638] transition-all" style={{ width: `${activeProgress}%` }} /></span>
              </span>
              <span className="hidden rounded-full border border-[#24231f]/10 px-4 py-2 text-xs font-bold text-[#615d54] transition group-hover:bg-[#f4f0e7] md:block">{courseMenuOpen ? 'Close menu' : 'Change lesson'}</span>
              <span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded-full bg-[#24231f] text-lg text-white transition-transform ${courseMenuOpen ? 'rotate-180' : ''}`}>⌄</span>
            </button>

            {courseMenuOpen && (
              <div id="course-menu" className="border-t border-[#24231f]/10 bg-[#f4f0e7]/70 p-3 md:p-4">
                <div className="mb-3 flex items-center justify-between gap-4 px-2 py-1">
                  <p className="text-xs font-semibold text-[#6f6b60]">Choose a chapter, then select a lesson.</p>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b8579]">{chapters.length} chapters · {totalLessons} lessons</span>
                </div>
                <div className="max-h-[68vh] space-y-2 overflow-y-auto pr-1">
                  {chapters.map((chapter) => {
                    const complete = chapter.lessons.filter((lesson) => study.completed.includes(lesson.id)).length;
                    const progress = Math.round((complete / chapter.lessons.length) * 100);
                    const expanded = expandedMenuChapterId === chapter.id;
                    const current = activeChapter.id === chapter.id;
                    return (
                      <div key={chapter.id} className={`overflow-hidden rounded-2xl border transition ${current ? 'border-[#24231f]/35 bg-white shadow-sm' : 'border-[#24231f]/10 bg-white/60'}`}>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setExpandedMenuChapterId(expanded ? '' : chapter.id)}
                          className="flex w-full items-center gap-3 p-3 text-left transition hover:bg-white md:gap-4 md:p-4"
                        >
                          <span className="grid size-10 shrink-0 place-items-center rounded-xl font-mono text-xs font-bold" style={{ background: chapter.color }}>{chapter.number}</span>
                          <span className="min-w-0 flex-1">
                            <strong className="block truncate font-serif text-lg leading-tight">{chapter.title}</strong>
                            <small lang="ja" className="mt-0.5 block truncate text-[#777165]">{chapter.japanese}</small>
                          </span>
                          <span className="hidden text-right sm:block"><strong className="block text-xs">{complete}/{chapter.lessons.length}</strong><small className="text-[10px] uppercase tracking-wider text-[#8b8579]">complete</small></span>
                          <span className="w-16 text-right text-xs font-bold text-[#777165]">{progress}%</span>
                          <span aria-hidden="true" className={`grid size-7 place-items-center rounded-full border border-[#24231f]/10 text-sm transition-transform ${expanded ? 'rotate-180 bg-[#24231f] text-white' : 'bg-white'}`}>⌄</span>
                        </button>

                        {expanded && (
                          <div className="grid gap-2 border-t border-[#24231f]/10 bg-[#f4f0e7]/55 p-2 sm:grid-cols-2 lg:grid-cols-3">
                            {chapter.lessons.map((lesson, index) => {
                              const done = study.completed.includes(lesson.id);
                              const saved = study.bookmarks.includes(lesson.id);
                              const selected = activeLesson.id === lesson.id;
                              return (
                                <button
                                  key={lesson.id}
                                  type="button"
                                  aria-current={selected ? 'page' : undefined}
                                  onClick={() => openLesson(chapter.id, lesson.id)}
                                  className={`flex min-h-16 items-center gap-3 rounded-xl border p-3 text-left transition ${selected ? 'border-[#24231f] bg-[#24231f] text-white shadow-sm' : 'border-[#24231f]/8 bg-white/80 hover:border-[#24231f]/20 hover:bg-white'}`}
                                >
                                  <span className={`grid size-7 shrink-0 place-items-center rounded-full border text-[10px] font-bold ${done ? 'border-[#e95638] bg-[#e95638] text-white' : selected ? 'border-white/25 text-white/65' : 'border-[#24231f]/15 text-[#777165]'}`}>{done ? '✓' : index + 1}</span>
                                  <span className="min-w-0 flex-1"><strong className="block truncate text-sm">{lesson.title}</strong><small className={selected ? 'text-white/50' : 'text-[#8b8579]'}>{lesson.minutes} min</small></span>
                                  {saved && <span className="text-[#f6b959]" aria-label="Bookmarked">◆</span>}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {view === 'course' && (
          <section id="workspace" className="grid scroll-mt-24 gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
            <aside className="overflow-hidden rounded-[24px] border border-[#24231f]/10 bg-white/50">
              <div className="border-b border-[#24231f]/10 p-5">
                <div className="flex items-center justify-between"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#777165]">Chapter {activeChapter.number}</p><span className="text-xs text-[#777165]">{activeProgress}%</span></div>
                <h2 className="mt-2 font-serif text-2xl leading-tight">{activeChapter.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#6f6b60]">{activeChapter.description}</p>
              </div>
              <div className="max-h-[670px] overflow-y-auto p-2">
                {activeChapter.lessons.map((lesson, index) => {
                  const done = study.completed.includes(lesson.id);
                  const saved = study.bookmarks.includes(lesson.id);
                  return (
                    <button key={lesson.id} onClick={() => openLesson(activeChapter.id, lesson.id)} className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${activeLesson.id === lesson.id ? 'bg-[#24231f] text-white' : 'hover:bg-white'}`}>
                      <span className={`grid size-7 shrink-0 place-items-center rounded-full border text-[10px] font-bold ${done ? 'border-[#e95638] bg-[#e95638] text-white' : activeLesson.id === lesson.id ? 'border-white/25 text-white/65' : 'border-[#24231f]/15 text-[#777165]'}`}>{done ? '✓' : index + 1}</span>
                      <span className="min-w-0 flex-1"><strong className="block truncate text-sm">{lesson.title}</strong><small className={activeLesson.id === lesson.id ? 'text-white/50' : 'text-[#8b8579]'}>{lesson.minutes} min</small></span>
                      {saved && <span className="text-[#f6b959]" aria-label="Bookmarked">◆</span>}
                    </button>
                  );
                })}
              </div>
            </aside>

            <article className="overflow-hidden rounded-[24px] border border-[#24231f]/10 bg-[#fffdf8]">
              <div className="p-6 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider" style={{ background: activeChapter.color }}>Lesson {activeChapter.lessons.findIndex((lesson) => lesson.id === activeLesson.id) + 1} · {activeLesson.minutes} min</span>
                  <div className="flex gap-2">
                    <button onClick={() => toggleInList('bookmarks', activeLesson.id)} className={`rounded-full border px-4 py-2 text-xs font-bold transition ${study.bookmarks.includes(activeLesson.id) ? 'border-[#e95638] bg-[#e95638] text-white' : 'border-[#24231f]/15 hover:bg-[#f4f0e7]'}`}>{study.bookmarks.includes(activeLesson.id) ? '◆ Bookmarked' : '◇ Bookmark'}</button>
                    <a href={activeLesson.source} target="_blank" rel="noreferrer" className="rounded-full border border-[#24231f]/15 px-4 py-2 text-xs font-bold transition hover:bg-[#f4f0e7]">Tae Kim lesson ↗</a>
                  </div>
                </div>

                <h2 className="mt-9 max-w-3xl font-serif text-4xl leading-tight tracking-tight md:text-5xl">{activeLesson.title}</h2>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#615d54]">{activeLesson.summary}</p>

                <div className="mt-8 rounded-2xl border-l-4 border-[#e95638] bg-[#f4f0e7] p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e95638]">Core principle</p>
                  <p className="mt-3 max-w-3xl font-serif text-xl leading-relaxed">{activeLesson.keyIdea}</p>
                </div>

                <section className="mt-10">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777165]">By the end of this lesson</p>
                  <ul className="mt-4 grid gap-3 md:grid-cols-3">
                    {content.objectives.map((objective, index) => (
                      <li key={objective} className="flex gap-3 rounded-xl border border-[#24231f]/10 bg-white p-4 text-sm leading-relaxed"><span className="font-mono text-xs text-[#e95638]">0{index + 1}</span><span>{objective}</span></li>
                    ))}
                  </ul>
                </section>

                <section className="mt-12 space-y-10">
                  {content.sections.map((section) => (
                    <div key={section.title} className="max-w-4xl">
                      <h3 className="font-serif text-2xl tracking-tight md:text-3xl">{section.title}</h3>
                      <div className="mt-4 space-y-4 text-[16px] leading-8 text-[#565248]">
                        {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                    </div>
                  ))}
                </section>

                {content.rules && (
                  <section className="mt-10 overflow-hidden rounded-2xl border border-[#24231f]/10">
                    <div className="border-b border-[#24231f]/10 bg-[#f4f0e7] px-5 py-3"><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777165]">Pattern reference</p></div>
                    <dl className="divide-y divide-[#24231f]/10">
                      {content.rules.map((rule) => <div key={rule.label} className="grid gap-1 bg-white px-5 py-4 sm:grid-cols-[190px_1fr]"><dt lang="ja" className="font-serif text-lg font-semibold">{rule.label}</dt><dd className="text-sm leading-relaxed text-[#625e54]">{rule.value}</dd></div>)}
                    </dl>
                  </section>
                )}

                <section className="mt-10">
                  <div className="flex items-end justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777165]">Worked examples</p><h3 className="mt-1 font-serif text-2xl">See the idea in context.</h3></div><span className="hidden text-xs text-[#9a9488] sm:block">Original examples</span></div>
                  <div className="mt-5 space-y-3">
                    {content.examples.map((example) => (
                      <div key={`${example.japanese}-${example.english}`} className="rounded-2xl border border-[#24231f]/10 bg-white p-5 md:p-6">
                        <p lang="ja" className="font-serif text-2xl leading-relaxed md:text-3xl">{example.japanese}</p>
                        {example.reading && <p lang="ja" className="mt-2 text-sm text-[#9a7167]">{example.reading}</p>}
                        <p className="mt-3 text-sm font-semibold">{example.english}</p>
                        {example.note && <p className="mt-2 text-sm leading-relaxed text-[#777165]">{example.note}</p>}
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-10 grid gap-4 md:grid-cols-[1fr_1fr]">
                  <div className="rounded-2xl bg-[#f7e3dc] p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b64c35]">Common traps</p>
                    <ul className="mt-4 space-y-3">{content.pitfalls.map((pitfall) => <li key={pitfall} className="flex gap-3 text-sm leading-relaxed"><span className="text-[#e95638]">×</span><span>{pitfall}</span></li>)}</ul>
                  </div>
                  <div className="rounded-2xl bg-[#dce5d5] p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#56704d]">Check your understanding</p>
                    <p className="mt-4 font-serif text-lg leading-relaxed">{content.check.prompt}</p>
                    <button onClick={() => setCheckReveal(!checkReveal)} className="mt-4 text-xs font-bold underline decoration-[#e95638] underline-offset-4">{checkReveal ? 'Hide answer' : 'Reveal answer'}</button>
                    {checkReveal && <p className="mt-4 rounded-xl bg-white/55 p-4 text-sm leading-relaxed">{content.check.answer}</p>}
                  </div>
                </section>

                <div className="mt-10 border-t border-[#24231f]/10 pt-8">
                  <div className="flex items-center justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777165]">Original practice</p><h3 className="mt-1 font-serif text-2xl">Chapter drills</h3></div><span className="rounded-full bg-[#f3dfa4] px-3 py-1 text-[10px] font-bold uppercase tracking-wider">No character recall</span></div>
                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    {chapterDrills[activeChapter.id].map((drill, index) => (
                      <div key={drill.title} className="rounded-2xl border border-[#24231f]/10 p-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#e95638]">{drill.title}</p>
                        <p className="mt-3 text-sm leading-relaxed">{drill.prompt}</p>
                        <p className="mt-3 text-xs italic text-[#777165]">Hint: {drill.hint}</p>
                        <button onClick={() => setDrillReveal(drillReveal === index ? null : index)} className="mt-4 text-xs font-bold underline decoration-[#e95638] underline-offset-4">{drillReveal === index ? 'Hide model answer' : 'Show model answer'}</button>
                        {drillReveal === index && <p className="mt-4 rounded-xl bg-[#f4f0e7] p-4 text-sm leading-relaxed">{drill.answer}</p>}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10 grid gap-5 border-t border-[#24231f]/10 pt-8 md:grid-cols-[1fr_auto]">
                  <label>
                    <span className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.17em] text-[#777165]"><span>Lesson notes</span><span className="normal-case tracking-normal text-[#9a9488]">Saved automatically on this device</span></span>
                    <textarea value={study.notes[activeLesson.id] ?? ''} onChange={(event) => updateNote(event.target.value)} placeholder="Capture a rule in your own words, add an example, or leave yourself a question…" className="mt-3 min-h-32 w-full resize-y rounded-2xl border border-[#24231f]/15 bg-white p-4 text-sm leading-relaxed outline-none transition placeholder:text-[#aaa398] focus:border-[#e95638]" />
                  </label>
                  <button onClick={() => toggleInList('completed', activeLesson.id)} className={`self-end rounded-full px-6 py-3 text-sm font-bold transition ${study.completed.includes(activeLesson.id) ? 'bg-[#dce5d5] text-[#3f4e39]' : 'bg-[#24231f] text-white hover:bg-[#e95638]'}`}>{study.completed.includes(activeLesson.id) ? '✓ Completed — undo' : 'Mark lesson complete'}</button>
                </div>
              </div>
            </article>
          </section>
        )}

        {view === 'quiz' && (
          <section className="rounded-[28px] bg-[#24231f] p-6 text-white md:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-7 md:flex-row md:items-end">
              <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f6b959]">Practice studio</p><h2 className="mt-2 font-serif text-4xl">Balanced checkpoints.</h2><p className="mt-2 text-sm text-white/55">Translation, grammar recognition, and sentence construction—without kana or kanji recall.</p></div>
              <div className="flex flex-wrap gap-2">
                {[{ id: 'all', label: 'Mixed' }, ...chapters.map((chapter) => ({ id: chapter.id, label: `Ch. ${chapter.number}` }))].map((scope) => <button key={scope.id} onClick={() => resetQuiz(scope.id)} className={`rounded-full px-4 py-2 text-xs font-bold ${quizScope === scope.id ? 'bg-[#e95638]' : 'bg-white/10 hover:bg-white/15'}`}>{scope.label}</button>)}
              </div>
            </div>

            {!quizFinished && currentQuestion ? (
              <div className="mx-auto max-w-3xl py-10 md:py-16">
                <div className="flex items-center justify-between text-xs text-white/45"><span>{currentQuestion.type}</span><span>{quizIndex + 1} / {quizPool.length}</span></div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10"><span className="block h-full bg-[#e95638] transition-all" style={{ width: `${((quizIndex + 1) / quizPool.length) * 100}%` }} /></div>
                <h3 className="mt-8 font-serif text-3xl leading-snug md:text-4xl">{currentQuestion.prompt}</h3>
                {currentQuestion.context && <p lang="ja" className="mt-5 rounded-2xl bg-white/5 p-5 text-center font-serif text-2xl">{currentQuestion.context}</p>}
                <div className="mt-8 grid gap-3">
                  {currentQuestion.options.map((option, index) => {
                    const chosen = quizChoice === index;
                    const correct = quizChoice !== null && index === currentQuestion.correct;
                    const wrong = chosen && index !== currentQuestion.correct;
                    return <button key={option} onClick={() => answerQuiz(index)} className={`rounded-2xl border p-4 text-left text-sm transition ${correct ? 'border-[#9fc28f] bg-[#9fc28f]/20' : wrong ? 'border-[#e95638] bg-[#e95638]/15' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}><span className="mr-3 text-white/35">{String.fromCharCode(65 + index)}</span>{option}</button>;
                  })}
                </div>
                {quizChoice !== null && (
                  <div className="mt-6 rounded-2xl bg-white/8 p-5"><p className={`text-sm font-bold ${quizChoice === currentQuestion.correct ? 'text-[#b7d8a8]' : 'text-[#f59b86]'}`}>{quizChoice === currentQuestion.correct ? 'Correct' : 'Not quite'}</p><p className="mt-2 text-sm leading-relaxed text-white/65">{currentQuestion.explanation}</p><button onClick={nextQuiz} className="mt-5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#24231f]">{quizIndex === quizPool.length - 1 ? 'See results' : 'Next question →'}</button></div>
                )}
              </div>
            ) : (
              <div className="mx-auto max-w-xl py-16 text-center"><span className="text-5xl">◎</span><h3 className="mt-5 font-serif text-4xl">{quizScore} / {quizPool.length}</h3><p className="mt-3 text-white/60">You completed this checkpoint. Explanations matter more than a perfect first score—review the related lesson when a pattern still feels uncertain.</p><button onClick={() => resetQuiz()} className="mt-7 rounded-full bg-[#e95638] px-6 py-3 text-sm font-bold">Try again</button></div>
            )}
          </section>
        )}

        {view === 'review' && (
          <section className="grid gap-5 lg:grid-cols-[0.65fr_1.35fr]">
            <div className="rounded-[24px] border border-[#24231f]/10 bg-white/50 p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e95638]">Spaced repetition</p>
              <h2 className="mt-3 font-serif text-4xl">Review what is nearly forgotten.</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#6f6b60]">Rate each concept after revealing the answer. Kokoro schedules difficult ideas sooner and familiar ideas later—all on this device.</p>
              <div className="mt-8 grid grid-cols-2 gap-3"><div className="rounded-xl bg-[#f4f0e7] p-4"><strong className="font-serif text-2xl">{dueCards.length}</strong><p className="text-xs text-[#777165]">due now</p></div><div className="rounded-xl bg-[#f4f0e7] p-4"><strong className="font-serif text-2xl">{Object.keys(study.reviews).length}</strong><p className="text-xs text-[#777165]">studied</p></div></div>
              {dueCards.length === 0 && <button onClick={() => setStudy((current) => ({ ...current, reviews: {} }))} className="mt-6 text-xs font-bold underline decoration-[#e95638] underline-offset-4">Make the sample deck due again</button>}
            </div>

            <div className="rounded-[24px] bg-[#e95638] p-6 text-white md:p-10">
              {currentReview ? (
                <>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white/65"><span>{currentReview.tag}</span><span>{dueCards.length} due</span></div>
                  <button onClick={() => setReviewReveal(true)} className="mt-8 grid min-h-72 w-full place-items-center rounded-2xl border border-white/20 bg-white/10 p-8 text-center transition hover:bg-white/15">
                    <span><strong className="block font-serif text-2xl leading-relaxed md:text-3xl">{reviewReveal ? currentReview.answer : currentReview.prompt}</strong><small className="mt-6 block text-white/60">{reviewReveal ? 'How well did you remember?' : 'Think it through, then reveal'}</small></span>
                  </button>
                  {!reviewReveal ? <button onClick={() => setReviewReveal(true)} className="mx-auto mt-5 block rounded-full bg-white px-6 py-3 text-sm font-bold text-[#24231f]">Reveal answer</button> : <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">{([['again', 'Again · 10m'], ['hard', 'Hard · 1d'], ['good', 'Good · 2d'], ['easy', 'Easy · 4d']] as const).map(([rating, label]) => <button key={rating} onClick={() => rateReview(rating)} className="rounded-xl bg-white/12 px-3 py-3 text-xs font-bold hover:bg-white/20">{label}</button>)}</div>}
                </>
              ) : <div className="grid min-h-96 place-items-center text-center"><span><span className="text-5xl">✓</span><h3 className="mt-5 font-serif text-3xl">Review complete.</h3><p className="mt-2 text-white/65">Nothing else is due right now. Your next concepts are scheduled automatically.</p></span></div>}
            </div>
          </section>
        )}

        {view === 'notebook' && (
          <section className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[24px] border border-[#24231f]/10 bg-white/50 p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e95638]">Bookmarks</p><h2 className="mt-2 font-serif text-3xl">Saved lessons</h2>
              <div className="mt-6 space-y-2">
                {study.bookmarks.length ? study.bookmarks.map((id) => { const lesson = lessonById(id); if (!lesson) return null; return <button key={id} onClick={() => openLesson(lesson.chapterId, lesson.id)} className="flex w-full items-center justify-between rounded-xl bg-[#f4f0e7] p-4 text-left hover:bg-white"><span><strong className="block text-sm">{lesson.title}</strong><small className="text-[#777165]">{lesson.chapterTitle}</small></span><span>→</span></button>; }) : <p className="rounded-xl border border-dashed border-[#24231f]/15 p-6 text-sm text-[#777165]">Bookmark a lesson to keep it close.</p>}
              </div>
            </div>
            <div className="rounded-[24px] border border-[#24231f]/10 bg-white/50 p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e95638]">Notes</p><h2 className="mt-2 font-serif text-3xl">Your observations</h2>
              <div className="mt-6 space-y-2">
                {Object.entries(study.notes).filter(([, note]) => note.trim()).length ? Object.entries(study.notes).filter(([, note]) => note.trim()).map(([id, note]) => { const lesson = lessonById(id); if (!lesson) return null; return <button key={id} onClick={() => openLesson(lesson.chapterId, lesson.id)} className="block w-full rounded-xl bg-[#f4f0e7] p-4 text-left hover:bg-white"><strong className="block text-sm">{lesson.title}</strong><p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6f6b60]">{note}</p></button>; }) : <p className="rounded-xl border border-dashed border-[#24231f]/15 p-6 text-sm text-[#777165]">Notes you write inside lessons will appear here.</p>}
              </div>
            </div>
          </section>
        )}
      </div>

      <footer className="mt-10 border-t border-[#24231f]/10 px-4 py-8 text-sm text-[#6f6b60] md:px-8">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-3 sm:flex-row"><p><strong className="font-serif text-[#24231f]">Kokoro</strong> · Progress and notes stay in this browser.</p><p>Original study tools organized around <a href="https://guidetojapanese.org/learn/complete/" target="_blank" rel="noreferrer" className="underline decoration-[#e95638] underline-offset-4">Tae Kim’s Complete Guide</a>.</p></div>
      </footer>
    </main>
  );
}
