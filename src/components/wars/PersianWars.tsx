import { useState } from 'react'
import { citizenChoices, mapPlaces, persianTopics } from '../../data/wars/persianWars'
import { InteractiveHistoryMap } from './InteractiveHistoryMap'

const triremeSource = 'https://www.theacropolismuseum.gr/en/relief-depicting-trireme-lenormant-relief'

function PersianDecisionGame() {
  const [choice, setChoice] = useState<typeof citizenChoices[number]>()
  return <section className="panel war-panel" aria-labelledby="war-citizen">
    <p className="kicker">교육용 가상 시나리오</p>
    <h2 id="war-citizen">당신이 아테네의 시민이라면?</h2>
    <p>기원전 483/482년, 아테네 민회에서 라우레이온 은광 수익의 사용처를 논의합니다. 테미스토클레스는 삼단노선을 건조하자고 제안합니다.</p>
    <div className="war-picks" role="group" aria-label="은광 수익 사용처">
      {citizenChoices.map((option, index) => <button type="button" key={option.label} className="outline"
        aria-pressed={choice === option} onClick={() => setChoice(option)}>{'ABC'[index]}. {option.label}</button>)}
    </div>
    <div aria-live="polite">
      {choice && <div className="war-feedback">
        <p><strong>선택한 결정</strong> {choice.label}</p>
        <p><strong>예상 장점</strong> {choice.gain}</p>
        <p><strong>예상 단점</strong> {choice.cost}</p>
        <div className="war-history-note"><h3>실제 역사</h3><p>아테네는 테미스토클레스의 제안에 따라 함선을 건조해 해군력을 키웠습니다. 이 함선들은 기원전 480년 살라미스에서 그리스 연합 함대의 중요한 전력이 됐습니다.</p></div>
        <button type="button" className="outline" onClick={event => {
          event.currentTarget.closest('section')?.querySelector('button')?.focus()
          setChoice(undefined)
        }}>다시 체험하기</button>
      </div>}
    </div>
    <a className="exhibit-link" href="#assembly">아테네 민회 표결 체험하기 →</a>
  </section>
}

function Trireme() {
  return <section className="panel war-panel" aria-labelledby="war-trireme-title">
    <p className="kicker">기원전 483/482년 · 라우레이온 은광</p>
    <h2 id="war-trireme-title">테미스토클레스와 삼단노선</h2>
    <p>테미스토클레스는 은광 수익을 함선 건조에 쓰자고 제안했다. 배의 양쪽에 노를 세 층으로 배치한 삼단노선은 여러 노잡이가 함께 움직이는 배였다. 이렇게 늘어난 아테네 함대는 이후 살라미스에서 연합군의 전력에 보탬이 되었다.</p>
    <figure className="war-ship">
      <svg viewBox="0 0 520 220" role="img" aria-labelledby="war-ship-alt">
        <title id="war-ship-alt">삼단노선의 배 옆면과 높이가 다른 세 줄의 노</title>
        <rect width="520" height="220" fill="#efe1c6"/>
        <path d="M0 163q26-11 52 0t52 0t52 0t52 0t52 0t52 0t52 0t52 0t52 0t52 0v57H0Z" fill="#dce8e5"/>
        <path d="M53 82Q75 114 113 111H432L469 83Q458 116 483 147L453 152Q425 169 383 170H147Q89 169 66 125Z" fill="#a66645" stroke="#5a3b2e" strokeWidth="3"/>
        <path d="M78 112h364M106 122h314M127 154h274" fill="none" stroke="#f0c995" strokeWidth="3"/>
        <path d="M247 110V32M225 51h92M229 54q13 36-2 48h78q19-18 7-48" fill="#f8edd8" stroke="#775744" strokeWidth="3"/>
        {['#4c2e21', '#883d25', '#315a57'].map((stroke, row) =>
          <path key={stroke} d={Array.from({ length: 12 }, (_, index) => {
            const x = 122 + index * 24 + row * 5
            const y = 121 + row * 12
            return `M${x} ${y}l-24 ${41 + row * 3}`
          }).join(' ')} fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round"/>
        )}
        <text x="24" y="40" fill="#4f362a" fontSize="19" fontWeight="bold">세 줄로 배열한 노</text>
        <path d="M108 53L145 113" fill="none" stroke="#775744" strokeDasharray="4 3"/>
      </svg>
      <figcaption>자체 제작 구조도. 노의 배열을 강조한 개략 그림입니다. 유물 참고 자료는 강의안 14쪽과 <a href={triremeSource}>아크로폴리스 박물관의 레노르망 부조</a>입니다.</figcaption>
    </figure>
  </section>
}

export function PersianWars() {
  return <>
    <section className="panel war-panel">
      <p className="kicker">기원전 492~479년</p>
      <h2>반란에서 공동 방어까지</h2>
      <p>이오니아 반란을 진압한 페르시아는 그리스 본토로 원정을 떠났다. 그리스 폴리스들은 세 번째 원정에 맞서 육지와 바다에서 협력했다.</p>
      <div className="war-disclosures">
        {persianTopics.map(topic => <details className="work-card" key={topic.title}>
          <summary>{topic.title} <small>{topic.summary}</small></summary><p>{topic.detail}</p>
        </details>)}
      </div>
      <h3>주요 전투 기록</h3>
      <div className="war-disclosures">
        {mapPlaces.map(place => place.battle && <details className="work-card" key={place.name}>
          <summary>{place.name} · 기원전 {place.battle.year}년</summary>
          <dl className="war-facts">
            <div><dt>주요 세력</dt><dd>{place.battle.sides}</dd></div>
            <div><dt>결과</dt><dd>{place.battle.result}</dd></div>
            <div><dt>역사적 의미</dt><dd>{place.battle.meaning}</dd></div>
          </dl>
        </details>)}
      </div>
    </section>
    <InteractiveHistoryMap/>
    <Trireme/>
    <PersianDecisionGame/>
  </>
}
