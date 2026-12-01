'use client';

import React, { useState, useEffect } from 'react';
import { QUIZ_QUESTIONS, WORD_SCRAMBLE_ITEMS } from '../lib/initialData';
import {
  Gamepad2,
  Award,
  RefreshCw,
  CheckCircle,
  XCircle,
  HelpCircle,
  Sparkles,
  Trophy,
  Clock,
} from 'lucide-react';

// CHANGED: seconds allowed per Quiz question and per Word Scramble word
const GAME_SECONDS = 120;

export const GamesSection: React.FC = () => {
  const [activeGameTab, setActiveGameTab] = useState<
    'quiz' | 'scramble'
  >('quiz');

  // --- QUIZ GAME STATE ---
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizTimer, setQuizTimer] = useState(GAME_SECONDS);

  const currentQuestion = QUIZ_QUESTIONS[quizIdx];

  const handleSelectOption = (index: number) => {
    if (selectedOption !== null) return;

    setSelectedOption(index);

    if (index === currentQuestion.correctAnswer) {
      setQuizScore((prev) => prev + 20);
    }
  };

  const handleNextQuestion = () => {
    if (quizIdx + 1 < QUIZ_QUESTIONS.length) {
      setQuizIdx((prev) => prev + 1);
      setSelectedOption(null);
      setQuizTimer(GAME_SECONDS);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setQuizIdx(0);
    setQuizScore(0);
    setSelectedOption(null);
    setQuizFinished(false);
    setQuizTimer(GAME_SECONDS);
  };

  // Quiz Timer Effect (GAME_SECONDS per question)
  useEffect(() => {
    if (
      activeGameTab !== 'quiz' ||
      quizFinished ||
      selectedOption !== null
    ) {
      return;
    }

    if (quizTimer <= 0) {
      setSelectedOption(-1); // -1 indicates timed out
      return;
    }

    const interval = setInterval(() => {
      setQuizTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [activeGameTab, quizFinished, selectedOption, quizTimer]);

  // --- WORD SCRAMBLE STATE ---
  const [scrambleIdx, setScrambleIdx] = useState(0);
  const [scrambleInput, setScrambleInput] = useState('');
  const [scrambleScore, setScrambleScore] = useState(0);
  const [scrambleFeedback, setScrambleFeedback] = useState<
    'correct' | 'incorrect' | 'timeout' | null
  >(null);
  const [showHint, setShowHint] = useState(false);
  const [scrambleFinished, setScrambleFinished] = useState(false);
  const [scrambleTimer, setScrambleTimer] = useState(GAME_SECONDS);

  const currentScramble = WORD_SCRAMBLE_ITEMS[scrambleIdx];

  const handleScrambleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      scrambleFeedback === 'correct' ||
      scrambleFeedback === 'timeout'
    ) {
      return;
    }

    if (scrambleInput.trim().toUpperCase() === currentScramble.word) {
      setScrambleFeedback('correct');
      setScrambleScore((prev) => prev + (showHint ? 15 : 25));
    } else {
      setScrambleFeedback('incorrect');
    }
  };

  const handleNextScramble = () => {
    if (scrambleIdx + 1 < WORD_SCRAMBLE_ITEMS.length) {
      setScrambleIdx((prev) => prev + 1);
      setScrambleInput('');
      setScrambleFeedback(null);
      setShowHint(false);
      setScrambleTimer(GAME_SECONDS);
    } else {
      setScrambleFinished(true);
    }
  };

  const restartScramble = () => {
    setScrambleIdx(0);
    setScrambleInput('');
    setScrambleScore(0);
    setScrambleFeedback(null);
    setShowHint(false);
    setScrambleFinished(false);
    setScrambleTimer(GAME_SECONDS);
  };

  // Word Scramble Timer Effect (GAME_SECONDS per word)
  useEffect(() => {
    if (
      activeGameTab !== 'scramble' ||
      scrambleFinished ||
      scrambleFeedback === 'correct' ||
      scrambleFeedback === 'timeout'
    ) {
      return;
    }

    if (scrambleTimer <= 0) {
      setScrambleFeedback('timeout');
      return;
    }

    const interval = setInterval(() => {
      setScrambleTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [
    activeGameTab,
    scrambleFinished,
    scrambleFeedback,
    scrambleTimer,
  ]);

  
return (
  <section
    id="games"
    className="py-20 bg-[#F9F4EE] relative border-b-2 border-[#1A100C]/15"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A100C] text-[#D4AF37] text-xs font-semibold uppercase tracking-wider shadow-sm">
          <Gamepad2 className="w-3.5 h-3.5" />
          <span>Interactive Cultural Mini-Games</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A100C]">
          Heritage Arcade
        </h2>

        <p className="text-sm sm:text-base text-[#2B231F]/90">
          Test your knowledge of Balochi folklore and solve timed
          language scrambles.
        </p>
      </div>

      <div className="flex justify-center gap-3 mb-10 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveGameTab('quiz')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ${
            activeGameTab === 'quiz'
              ? 'bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] text-[#1A100C] shadow-md border border-[#FFF8DC]'
              : 'bg-[#1A100C] text-[#F9F4EE] hover:bg-[#281C16] border border-[#D4AF37]/20'
          }`}
        >
          <Award
            className={`w-4 h-4 ${
              activeGameTab === 'quiz'
                ? 'text-[#1A100C]'
                : 'text-[#A8452C]'
            }`}
          />
          1. Cultural Quiz (10s)
        </button>

        <button
          onClick={() => setActiveGameTab('scramble')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ${
            activeGameTab === 'scramble'
              ? 'bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] text-[#1A100C] shadow-md border border-[#FFF8DC]'
              : 'bg-[#1A100C] text-[#F9F4EE] hover:bg-[#281C16] border border-[#D4AF37]/20'
          }`}
        >
          <Sparkles
            className={`w-4 h-4 ${
              activeGameTab === 'scramble'
                ? 'text-[#1A100C]'
                : 'text-[#A8452C]'
            }`}
          />
          2. Word Scramble (10s)
        </button>
      </div>

      {activeGameTab === 'quiz' && (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 sm:p-8 border border-[#1A100C]/15 shadow-md">
          {quizFinished ? (
            <div className="text-center py-8 space-y-4">
              <Trophy className="w-16 h-16 text-[#D4AF37] mx-auto animate-bounce" />

              <h3 className="font-serif text-2xl font-bold text-[#1A100C]">
                Quiz Completed!
              </h3>

              <p className="text-lg text-[#A8452C] font-semibold">
                Your Final Score: {quizScore} /{' '}
                {QUIZ_QUESTIONS.length * 20} Points
              </p>

              <p className="text-xs text-[#2B231F]/80 max-w-sm mx-auto">
                {quizScore >= 80
                  ? 'Masterful! You possess deep wisdom regarding Balochi culture and history.'
                  : 'Great effort! Explore more stories in the Regional Explorer to boost your knowledge.'}
              </p>

              <button
                onClick={restartQuiz}
                className="mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-[#1A100C] font-extrabold text-xs uppercase tracking-wider hover:shadow-md transition-all inline-flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Try Quiz Again
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs text-[#1A100C] font-bold pb-3 border-b border-[#1A100C]/15">
                <span>
                  Question {quizIdx + 1} of {QUIZ_QUESTIONS.length}
                </span>

                <div className="flex items-center gap-2">
                  <div
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold border ${
                      quizTimer <= 10
                        ? 'bg-rose-100 text-rose-700 border-rose-400 animate-pulse'
                        : 'bg-[#F9F4EE] text-[#1A100C] border-[#1A100C]/15'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 text-[#A8452C]" />
                    <span>{quizTimer}s</span>
                  </div>

                  <span className="bg-[#F9F4EE] px-3 py-1 rounded border border-[#1A100C]/15">
                    Score: {quizScore} pts
                  </span>
                </div>
              </div>

              <div className="w-full bg-[#1A100C]/10 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full w-full origin-left transition-transform duration-1000 ease-linear ${
                    quizTimer <= 10 ? 'bg-rose-500' : 'bg-[#D4AF37]'
                  }`}
                  style={{ transform: `scaleX(${quizTimer / GAME_SECONDS})` }}
                />
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A100C] leading-snug">
                {currentQuestion.question}
              </h3>

              {/* NEW: quiz questions can have a picture and/or a sound (imageUrl / audioUrl) */}
              {currentQuestion.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={currentQuestion.imageUrl}
                  alt="Quiz clue"
                  className="mx-auto max-h-56 w-auto rounded-xl border border-[#1A100C]/15 object-contain"
                />
              )}
              {currentQuestion.audioUrl && (
                <audio
                  key={currentQuestion.id}
                  controls
                  src={currentQuestion.audioUrl}
                  className="w-full"
                />
              )}

              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctAnswer;

                  let btnStyle =
                    'bg-[#F9F4EE] text-[#2B231F] border-[#1A100C]/15 hover:border-[#A8452C]';

                  if (selectedOption !== null) {
                    if (isCorrect) {
                      btnStyle =
                        'bg-emerald-100 border-emerald-500 text-emerald-900 font-bold';
                    } else if (isSelected) {
                      btnStyle =
                        'bg-rose-100 border-rose-500 text-rose-900 font-bold';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={selectedOption !== null}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{option}</span>

                      {selectedOption !== null && isCorrect && (
                        <CheckCircle className="w-5 h-5 text-emerald-600" />
                      )}

                      {selectedOption !== null &&
                        isSelected &&
                        !isCorrect && (
                          <XCircle className="w-5 h-5 text-rose-600" />
                        )}
                    </button>
                  );
                })}
              </div>

              {selectedOption === -1 && (
                <div className="p-3.5 rounded-xl bg-amber-100 border border-amber-500 text-amber-900 text-xs font-bold flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-amber-700 animate-spin" />
                    ⏰ Time&apos;s Up! {GAME_SECONDS} seconds expired for this question.
                  </span>
                </div>
              )}

              {selectedOption !== null && (
                <div className="p-4 rounded-xl bg-[#F9F4EE] border border-[#1A100C]/15 space-y-3">
                  <p className="text-xs text-[#2B231F] leading-relaxed">
                    💡 <strong>Insight:</strong>{' '}
                    {currentQuestion.explanation}
                  </p>

                  <div className="flex justify-end">
                    <button
                      onClick={handleNextQuestion}
                      className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-[#1A100C] font-bold text-xs uppercase tracking-wider hover:shadow-md transition-all"
                    >
                      {quizIdx + 1 < QUIZ_QUESTIONS.length
                        ? 'Next Question →'
                        : 'Finish Quiz'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeGameTab === 'scramble' && (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl p-6 sm:p-8 border border-[#1A100C]/15 shadow-md">
          {scrambleFinished ? (
            <div className="text-center py-8 space-y-4">
              <Trophy className="w-16 h-16 text-[#D4AF37] mx-auto animate-bounce" />

              <h3 className="font-serif text-2xl font-bold text-[#1A100C]">
                Vocabulary Challenge Complete!
              </h3>

              <p className="text-lg text-[#A8452C] font-semibold">
                Your Scramble Score: {scrambleScore} Points
              </p>

              <button
                onClick={restartScramble}
                className="mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-[#1A100C] font-extrabold text-xs uppercase tracking-wider hover:shadow-md inline-flex items-center gap-2 transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                Play Scramble Again
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs text-[#1A100C] font-bold pb-3 border-b border-[#1A100C]/15">
                <span>
                  Word {scrambleIdx + 1} of {WORD_SCRAMBLE_ITEMS.length}
                </span>

                <div className="flex items-center gap-2">
                  <div
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold border ${
                      scrambleTimer <= 10
                        ? 'bg-rose-100 text-rose-700 border-rose-400 animate-pulse'
                        : 'bg-[#F9F4EE] text-[#1A100C] border-[#1A100C]/15'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 text-[#A8452C]" />
                    <span>{scrambleTimer}s</span>
                  </div>

                  <span className="bg-[#F9F4EE] px-3 py-1 rounded border border-[#1A100C]/15">
                    Score: {scrambleScore} pts
                  </span>
                </div>
              </div>

              <div className="w-full bg-[#1A100C]/10 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full w-full origin-left transition-transform duration-1000 ease-linear ${
                    scrambleTimer <= 10 ? 'bg-rose-500' : 'bg-[#D4AF37]'
                  }`}
                  style={{ transform: `scaleX(${scrambleTimer / GAME_SECONDS})` }}
                />
              </div>

              <div className="text-center py-6 bg-[#F9F4EE] rounded-2xl border border-[#1A100C]/15">
                <span className="text-xs uppercase tracking-widest text-[#A8452C] font-bold">
                  Unscramble the Cultural Term:
                </span>

                <div className="font-serif text-4xl sm:text-5xl font-extrabold text-[#1A100C] tracking-widest my-3">
                  {currentScramble.scrambled}
                </div>

                {showHint ? (
                  <p className="text-xs text-[#2B231F] bg-white px-4 py-2 rounded-lg inline-block border border-[#1A100C]/15">
                    💡 <strong>Hint:</strong> {currentScramble.hint}
                  </p>
                ) : (
                  <button
                    onClick={() => setShowHint(true)}
                    className="text-xs text-[#A8452C] underline hover:text-[#9A3B1B] flex items-center gap-1 mx-auto font-bold"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    Reveal Hint (-10 pts)
                  </button>
                )}
              </div>

              <form onSubmit={handleScrambleSubmit} className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={scrambleInput}
                    onChange={(e) => setScrambleInput(e.target.value)}
                    placeholder="Type unscrambled word..."
                    disabled={
                      scrambleFeedback === 'correct' ||
                      scrambleFeedback === 'timeout'
                    }
                    className="flex-1 bg-white border border-[#1A100C]/20 rounded-xl px-4 py-3 text-sm text-[#1A100C] focus:border-[#A8452C] uppercase tracking-wider font-bold disabled:opacity-50"
                  />

                  <button
                    type="submit"
                    disabled={
                      scrambleFeedback === 'correct' ||
                      scrambleFeedback === 'timeout'
                    }
                    className="px-6 py-3 rounded-xl bg-[#A8452C] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#9A3B1B] transition-colors disabled:opacity-50"
                  >
                    Check Word
                  </button>
                </div>
              </form>

              {scrambleFeedback === 'correct' && (
                <div className="p-4 rounded-xl bg-emerald-100 border border-emerald-500 text-emerald-900 text-xs space-y-2">
                  <div className="font-bold text-sm flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    Correct Answer!
                  </div>

                  <p>{currentScramble.meaning}</p>

                  <button
                    onClick={handleNextScramble}
                    className="mt-2 px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs uppercase"
                  >
                    {scrambleIdx + 1 < WORD_SCRAMBLE_ITEMS.length
                      ? 'Next Word →'
                      : 'Complete Game'}
                  </button>
                </div>
              )}

              {scrambleFeedback === 'timeout' && (
                <div className="p-4 rounded-xl bg-amber-100 border border-amber-500 text-amber-900 text-xs space-y-2">
                  <div className="font-bold text-sm flex items-center gap-1.5 text-amber-800">
                    <Clock className="w-4 h-4 text-amber-700 animate-spin" />
                    ⏰ Time&apos;s Up! ({GAME_SECONDS}s Expired)
                  </div>

                  <p>
                    The correct answer was:{' '}
                    <strong className="uppercase">
                      {currentScramble.word}
                    </strong>{' '}
                    — {currentScramble.meaning}
                  </p>

                  <button
                    onClick={handleNextScramble}
                    className="mt-2 px-4 py-2 rounded-lg bg-amber-800 text-white font-bold text-xs uppercase hover:bg-amber-900 transition-colors"
                  >
                    {scrambleIdx + 1 < WORD_SCRAMBLE_ITEMS.length
                      ? 'Next Word →'
                      : 'Complete Game'}
                  </button>
                </div>
              )}

              {scrambleFeedback === 'incorrect' && (
                <div className="p-3 rounded-xl bg-rose-100 border border-rose-500 text-rose-900 text-xs flex items-center justify-between">
                  <span>
                    Incorrect guess. Check spelling and try again!
                  </span>

                  <button
                    onClick={() => setScrambleFeedback(null)}
                    className="underline text-rose-800 font-bold"
                  >
                    Retry
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  </section>
);
};