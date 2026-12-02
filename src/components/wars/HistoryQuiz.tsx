import { useLayoutEffect, useRef, useState } from 'react'
import { quizRank, quizRound, quizScore } from '../../data/wars/learning'
import { questions, type Question, type QuizCategory } from '../../data/wars/quizQuestions'
import { sectionNames, warPaths } from '../../data/wars/timeline'

const bestKey = 'athens-assembly-wars-quiz-best'
const roundSize = 10
const reviewNames: Record<QuizCategory, string> = { ...sectionNames, timeline: '전체 역사적 흐름' }

function readBest() {
  try {
    const stored = localStorage.getItem(bestKey)
    if (stored === null) return null
    const score = Number(stored)
    return Number.isInteger(score) && score >= 0 && score <= 100 ? score : null
  } catch {
    return null
  }
}

export function HistoryQuiz() {
  const [round, setRound] = useState(() => quizRound(questions, roundSize))
  const [answers, setAnswers] = useState<string[]>([])
  const [index, setIndex] = useState(0)
  const [retry, setRetry] = useState(false)
  const [best, setBest] = useState(readBest)
  const heading = useRef<HTMLHeadingElement>(null)
  const pendingFocus = useRef(false)
  const current = round[index]
  const answer = answers[index]

  useLayoutEffect(() => {
    if (pendingFocus.current) {
      heading.current?.focus()
      pendingFocus.current = false
    }
  }, [round, index])

  function start(bank: readonly Question[], isRetry: boolean) {
    pendingFocus.current = true
    setRound(quizRound(bank, isRetry ? bank.length : roundSize))
    setAnswers([])
    setIndex(0)
    setRetry(isRetry)
  }

  function advance() {
    if (answer === undefined) return
    if (index + 1 === round.length && !retry) {
      const { score } = quizScore(round.map(item => item.question), answers)
      if (best === null || score > best) {
        setBest(score)
        try { localStorage.setItem(bestKey, String(score)) } catch { /* 저장 제한 시 현재 관람 중에는 점수를 표시한다. */ }
      }
    }
    pendingFocus.current = true
    setIndex(index + 1)
  }

  return <section className="panel war-panel" aria-labelledby="war-quiz-title">
    <h2 id="war-quiz-title">역사 지식 퀴즈</h2>
    {best !== null && <p className="kicker">전체 퀴즈 최고 점수 {best}점</p>}
    {current ? <>
      <div className="war-quiz-progress">
        <label htmlFor="war-quiz-progress">{retry ? '오답 복습' : '전체 퀴즈'} · {index + 1} / {round.length}문제</label>
        <progress id="war-quiz-progress" value={index + (answer === undefined ? 0 : 1)} max={round.length}/>
      </div>
      <p className="kicker">{reviewNames[current.question.category]}</p>
      <h3 ref={heading} tabIndex={-1}>{current.question.prompt}</h3>
      <div className="war-picks" role="group" aria-label="답안 선택">
        {current.options.map((option, optionIndex) => <button type="button" key={option} className="outline"
          aria-disabled={answer !== undefined} aria-pressed={answer === option}
          onClick={() => setAnswers(previous => previous.length === index ? [...previous, option] : previous)}>
          {'ABCD'[optionIndex]}. {option}
        </button>)}
      </div>
      <div aria-live="polite">
        {answer !== undefined && <div className="war-feedback">
          <strong>{answer === current.question.correct ? '정답입니다.' : '오답입니다.'}</strong>
          <p><strong>정답</strong> {current.question.correct}</p>
          <p>{current.question.explanation}</p>
          <button type="button" onClick={advance}>{index + 1 === round.length ? '결과 보기' : '다음 문제'}</button>
        </div>}
      </div>
    </> : <QuizResult round={round.map(item => item.question)} answers={answers} retry={retry} heading={heading} onStart={start}/>}
  </section>
}

function QuizResult({ round, answers, retry, heading, onStart }: {
  round: readonly Question[]
  answers: readonly string[]
  retry: boolean
  heading: React.Ref<HTMLHeadingElement>
  onStart: (bank: readonly Question[], isRetry: boolean) => void
}) {
  const { wrong, correct, score } = quizScore(round, answers)
  const review = [...new Set(wrong.map(question => question.category))]
  return <>
    <p className="kicker">{retry ? '오답 복습 결과' : '전체 퀴즈 결과'}</p>
    <h3 ref={heading} tabIndex={-1}>{retry ? '다시 푼 문제' : quizRank(score)}</h3>
    <div className="war-score"><strong>{score}점</strong><span>100점 만점 · 정답 {correct}개 · 오답 {wrong.length}개</span></div>
    {review.length > 0 && <>
      <h4>복습할 전시</h4>
      <ul className="war-review-list">
        {review.map(category => <li key={category}><a className="exhibit-link" href={warPaths[category]}>{reviewNames[category]} ({wrong.filter(question => question.category === category).length}문제) →</a></li>)}
      </ul>
    </>}
    <div className="war-controls">
      {wrong.length > 0 && <button type="button" onClick={() => onStart(wrong, true)}>틀린 문제만 다시 풀기</button>}
      <button type="button" className="outline" onClick={() => onStart(questions, false)}>전체 퀴즈 다시 시작하기</button>
    </div>
  </>
}
