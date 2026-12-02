import { metricNames, type AllianceChoice, type Metric, type Metrics } from './delianLeague'
import type { Question } from './quizQuestions'

export const metrics = Object.keys(metricNames) as Metric[]
export const initialMetrics: Metrics = { influence: 50, trust: 50, defense: 50, autonomy: 50 }

export function applyChoice(current: Metrics, choice: AllianceChoice): Metrics {
  const updated = { ...current }
  for (const key of metrics) updated[key] = Math.max(0, Math.min(100, current[key] + choice.delta[key]))
  return updated
}

export function allianceProfile(centralized: number) {
  if (centralized === 0) return '협력 중심의 해상 동맹'
  if (centralized <= 2) return '균형 중심의 동맹'
  if (centralized === 3) return '아테네 주도형 동맹'
  return '제국주의적 동맹'
}

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1))
    ;[copy[index], copy[other]] = [copy[other], copy[index]]
  }
  return copy
}

export function quizRound(bank: readonly Question[], count: number, random = Math.random) {
  return shuffle(bank, random).slice(0, count).map(question => ({
    question,
    options: shuffle([question.correct, ...question.distractors], random),
  }))
}

export function quizScore(round: readonly Question[], answers: readonly string[]) {
  const wrong = round.filter((question, index) => question.correct !== answers[index])
  const correct = round.length - wrong.length
  return { wrong, correct, score: round.length ? Math.round(100 * correct / round.length) : 0 }
}

export function quizRank(score: number) {
  if (score === 100) return '그리스 역사 전문가'
  if (score >= 80) return '그리스 역사 연구가'
  if (score >= 60) return '그리스 역사 탐험가'
  return '그리스 역사 입문자'
}
