import { useRef, useState } from 'react'
import { allianceSteps, metricNames } from '../../data/wars/delianLeague'
import { allianceProfile, applyChoice, initialMetrics, metrics } from '../../data/wars/learning'

export function AllianceSimulation() {
  const [selections, setSelections] = useState<number[]>([])
  const [reportedStep, setReportedStep] = useState<number | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const choices = selections.map((selection, index) => allianceSteps[index].choices[selection])
  const values = choices.reduce(applyChoice, initialMetrics)
  const next = allianceSteps[selections.length]
  const feedback = reportedStep === null ? undefined : choices[reportedStep]
  const priorValues = choices.slice(0, -1).reduce(applyChoice, initialMetrics)
  const centralized = selections.filter(selection => selection === 1).length

  function advance() {
    setReportedStep(null)
    heading.current?.focus()
  }

  function reset() {
    setSelections([])
    advance()
  }

  return <section className="panel war-panel" aria-labelledby="war-alliance-title">
    <p className="kicker">교육용 가상 시뮬레이션</p>
    <h2 id="war-alliance-title">당신이 아테네의 지도자라면?</h2>
    <p>동맹 운영에 관한 결정을 네 번 내리세요. 지표는 50에서 시작해 0~100 사이에서 움직입니다. 수치와 운영 유형은 역사적 이해를 돕기 위해 단순화한 모형입니다.</p>
    <div className="war-meter-grid" aria-live="polite">
      {metrics.map(metric => <div className="war-meter" key={metric}>
        <label htmlFor={`war-metric-${metric}`}>{metricNames[metric]} <strong>{values[metric]}</strong></label>
        <meter id={`war-metric-${metric}`} min={0} max={100} value={values[metric]}/>
      </div>)}
    </div>
    <h3 ref={heading} tabIndex={-1}>{feedback ? `${selections.length} / 4단계 · 선택 결과` : next ? `${selections.length + 1} / 4단계 · ${next.title}` : allianceProfile(centralized)}</h3>
    {feedback ? <div className="war-feedback" role="status">
      <p><strong>선택한 결정</strong> {feedback.label}</p>
      <p><strong>장점</strong> {feedback.gain}</p>
      <p><strong>단점</strong> {feedback.cost}</p>
      <p>{metrics.map(metric => {
        const diff = values[metric] - priorValues[metric]
        return `${metricNames[metric]} ${diff > 0 ? '+' : ''}${diff}`
      }).join(' · ')}</p>
      <button type="button" onClick={advance}>{next ? '다음 단계' : '최종 결과 보기'}</button>
    </div> : next ? <div className="war-picks">
      {next.choices.map((choice, index) => <button type="button" className="outline" key={choice.label} onClick={() => {
        setSelections([...selections, index])
        setReportedStep(selections.length)
        heading.current?.focus()
      }}>{'AB'[index]}. {choice.label}</button>)}
    </div> : <>
      <p>네 결정 중 {centralized}번 아테네에 권한을 집중하고 {4 - centralized}번 공동 운영이나 협상을 택했습니다. 이 선택을 기준으로 모형에서 동맹 유형을 분류합니다.</p>
      <ol className="war-decision-history">
        {choices.map((choice, index) => <li key={choice.label}><strong>{allianceSteps[index].title}</strong><p>{choice.label} {choice.gain} {choice.cost}</p></li>)}
      </ol>
      <div className="war-history-note"><h3>실제 역사와 비교</h3><p>동맹 초기에는 회원국이 함선이나 자금을 내고 델로스에 공동 금고를 두었다. 아테네의 영향력이 커지면서 기원전 454년 공동 금고가 아테네로 옮겨갔고, 이후 회원국의 자율성이 약해졌다.</p>
        <p>{selections[2] === 1 ? '당신도 금고를 아테네로 옮겼습니다. 이 결정이 재정과 해군 운용 권한에 어떤 영향을 주었는지 지표와 비교해 보세요.' : '당신은 금고를 델로스에 남겼습니다. 실제 금고 이전이 왜 아테네에 더 많은 권한을 주었는지 생각해 보세요.'}</p>
      </div>
    </>}
    {selections.length > 0 && <button type="button" className="outline war-reset" onClick={reset}>다시 체험하기</button>}
  </section>
}
