import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X, RotateCcw, ArrowRight, Trophy, Info } from 'lucide-react';
import type { QuizQuestion } from '../data/types';

type Props = {
  questions: QuizQuestion[];
  title?: string;
};

export default function Quiz({ questions, title = 'Проверка знаний' }: Props) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    questions.map(() => null),
  );
  const [finished, setFinished] = useState(false);

  const answered = answers[current] !== null;
  const score = useMemo(
    () =>
      answers.reduce<number>(
        (sum, answer, index) => (answer === questions[index].correct ? sum + 1 : sum),
        0,
      ),
    [answers, questions],
  );

  const select = (index: number) => {
    if (answered) return;
    setAnswers((previous) => {
      const next = [...previous];
      next[current] = index;
      return next;
    });
  };

  const next = () => {
    if (current === questions.length - 1) {
      setFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrent((value) => value + 1);
    }
  };

  const restart = () => {
    setAnswers(questions.map(() => null));
    setCurrent(0);
    setFinished(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const message =
    score >= 9
      ? 'Отличный результат: материал усвоен уверенно.'
      : score >= 7
        ? 'Хороший результат: основные события и причины понятны.'
        : score >= 5
          ? 'Удовлетворительно: стоит вернуться к разделам о ходе боя и итогах.'
          : 'Пока тяжело: перечитайте главы о предыстории и сражении, затем попробуйте снова.';

  if (finished) {
    return (
      <div className="border border-gold/25 bg-ink-2">
        <div className="border-b border-gold/20 p-6 text-center md:p-10">
          <Trophy className="mx-auto text-gold" size={28} strokeWidth={1.4} />
          <p className="mt-4 font-mono text-[10px] tracking-[0.22em] text-gold uppercase">
            {title} · результат
          </p>
          <p className="mt-3 font-display text-[clamp(3.5rem,10vw,6.5rem)] leading-none text-paper">
            {score}
            <span className="text-gold/50"> / {questions.length}</span>
          </p>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-paper/65">
            {message}
          </p>
          <button
            type="button"
            onClick={restart}
            className="mt-7 inline-flex items-center gap-2 border border-gold/45 px-5 py-3 font-mono text-[10px] tracking-[0.18em] text-gold-soft uppercase transition-colors hover:bg-gold/10"
          >
            <RotateCcw size={13} />
            Пройти заново
          </button>
        </div>

        <div className="p-5 md:p-8">
          <p className="mono-label text-gold/70">Разбор ответов</p>
          <ol className="mt-6 space-y-6">
            {questions.map((question, index) => {
              const userAnswer = answers[index];
              const correct = userAnswer === question.correct;
              return (
                <li key={question.q} className="border-t border-gold/15 pt-5 first:border-0 first:pt-0">
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center border ${
                        correct
                          ? 'border-gold/50 bg-gold/15 text-gold-soft'
                          : 'border-wine-bright/60 bg-wine/20 text-[#e0a7ac]'
                      }`}
                    >
                      {correct ? <Check size={13} /> : <X size={13} />}
                    </span>
                    <div>
                      <p className="font-display text-xl leading-snug text-paper">
                        {index + 1}. {question.q}
                      </p>
                      {!correct && (
                        <p className="mt-1.5 text-[13px] text-[#e0a7ac]">
                          Ваш ответ: {question.options[userAnswer ?? 0]}
                        </p>
                      )}
                      <p className="mt-1.5 text-[13px] text-paper/60">
                        Правильно: <span className="text-gold-soft">{question.options[question.correct]}</span>
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-paper/50">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    );
  }

  const question = questions[current];

  return (
    <div className="border border-gold/25 bg-ink-2">
      <div className="flex items-center justify-between gap-4 border-b border-gold/20 px-5 py-4 md:px-8">
        <p className="mono-label text-gold/75">{title}</p>
        <p className="font-mono text-[10px] tracking-[0.14em] text-paper/50">
          {String(current + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
        </p>
      </div>
      <div className="h-[2px] bg-gold/10">
        <motion.div
          className="h-full bg-gold/80"
          animate={{ width: `${((current + (answered ? 1 : 0)) / questions.length) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <div className="p-5 md:p-9">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="max-w-3xl font-display text-[clamp(1.5rem,3vw,2.15rem)] leading-snug text-paper">
              {question.q}
            </h3>

            <div className="mt-6 grid gap-2.5" role="group" aria-label="Варианты ответа">
              {question.options.map((option, index) => {
                const isCorrect = index === question.correct;
                const isChosen = answers[current] === index;
                let style =
                  'border-gold/20 bg-forest/20 text-paper/82 hover:border-gold/60 hover:bg-forest/45';
                if (answered && isCorrect)
                  style = 'border-gold/70 bg-gold/12 text-paper';
                if (answered && isChosen && !isCorrect)
                  style = 'border-wine-bright/70 bg-wine/20 text-paper';

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => select(index)}
                    disabled={answered}
                    className={`flex w-full items-start gap-3 border px-4 py-3.5 text-left text-[14.5px] leading-snug transition-colors disabled:cursor-default ${style}`}
                  >
                    <span className="mt-[2px] flex h-5 w-5 flex-none items-center justify-center border border-current/30 font-mono text-[9px] text-gold/70">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1">{option}</span>
                    {answered && isCorrect && <Check size={15} className="mt-0.5 flex-none text-gold-soft" />}
                    {answered && isChosen && !isCorrect && (
                      <X size={15} className="mt-0.5 flex-none text-[#dba3a8]" />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {answered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 flex gap-3 border border-gold/20 bg-forest/25 p-4">
                    <Info size={16} className="mt-0.5 flex-none text-gold/80" />
                    <div>
                      <p className="font-mono text-[9px] tracking-[0.16em] text-gold/80 uppercase">
                        {answers[current] === question.correct ? 'Верно' : 'Неверно'} · пояснение
                      </p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-paper/65">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={next}
                    className="mt-5 inline-flex items-center gap-2 border border-gold/45 bg-gold/10 px-5 py-3 font-mono text-[10px] tracking-[0.18em] text-gold-soft uppercase transition-colors hover:bg-gold/20"
                  >
                    {current === questions.length - 1 ? 'Показать результат' : 'Следующий вопрос'}
                    <ArrowRight size={13} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
