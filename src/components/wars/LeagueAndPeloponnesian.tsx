import { useState } from 'react'
import { leagueComparison, leagueHistory } from '../../data/wars/delianLeague'
import { polisComparison, warCauses, warPhases } from '../../data/wars/peloponnesianWars'
import { AllianceSimulation } from './AllianceSimulation'

export function DelianLeague() {
  return <>
    <section className="panel war-panel">
      <p className="kicker">기원전 478/477~404년</p>
      <h2>공동 방어에서 아테네의 지배로</h2>
      <div className="war-grid">
        {leagueHistory.map(item => <article className="war-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
      </div>
    </section>
    <section className="panel war-panel">
      <h2>초기와 후기의 동맹 비교</h2>
      <div className="war-grid war-comparison">
        {leagueComparison.map(([title, ...items]) => <article className="war-card" key={title}>
          <h3>{title}</h3>
          <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
        </article>)}
      </div>
    </section>
    <AllianceSimulation/>
  </>
}

function PolisComparison() {
  return <section className="panel war-panel">
    <h2>아테네와 스파르타</h2>
    <p>두 폴리스는 서로 다른 정치 체제와 세력 기반을 갖고 있었다.</p>
    <table className="war-polis">
      <thead><tr><th scope="col">비교 항목</th><th scope="col"><span aria-hidden="true">≈</span> 아테네</th><th scope="col"><span aria-hidden="true">◆</span> 스파르타</th></tr></thead>
      <tbody>{polisComparison.map(([item, athens, sparta]) => <tr key={item}>
        <th scope="row">{item}</th><td>{athens}</td><td>{sparta}</td>
      </tr>)}</tbody>
    </table>
    <a className="exhibit-link" href="#assembly">아테네의 직접 민주정 체험하기 →</a>
  </section>
}

export function PeloponnesianWars() {
  const [phase, setPhase] = useState(0)
  const selected = warPhases[phase]
  return <>
    <PolisComparison/>
    <section className="panel war-panel">
      <h2>왜 전쟁이 시작됐을까?</h2>
      <p>기원전 431년부터 404년까지 아테네와 스파르타의 연합 세력이 대립했다.</p>
      <figure className="war-relation">
        <ol aria-label="모도시에서 식민시로 이어지는 관계">
          <li><strong>코린토스</strong><span>케르키라의 모도시</span></li>
          <li><strong>케르키라</strong><span>코린토스의 식민시이자 에피담노스의 모도시</span></li>
          <li><strong>에피담노스</strong><span>케르키라의 식민시</span></li>
        </ol>
        <figcaption>자체 제작 관계도 · 강의안 17쪽과 투키디데스 《역사》 1권 24~25장 참고</figcaption>
      </figure>
      <div className="war-disclosures">
        {warCauses.map(cause => <details className="work-card" key={cause.title}><summary>{cause.title}</summary><p>{cause.text}</p></details>)}
      </div>
    </section>
    <section className="panel war-panel">
      <h2>전쟁의 세 시기</h2>
      <div className="war-controls" role="group" aria-label="전쟁 시기 선택">
        {warPhases.map((item, index) => <button type="button" key={item.title} className="outline" aria-pressed={phase === index}
          aria-controls="war-phase-detail" onClick={() => setPhase(index)}>{item.title}</button>)}
      </div>
      <article className="war-card" id="war-phase-detail" aria-live="polite">
        <p className="kicker">기원전 {selected.year}년</p>
        <h3>{selected.title}</h3>
        <p>{selected.text}</p>
        <ul>{selected.events.map(event => <li key={event}>{event}</li>)}</ul>
      </article>
    </section>
    <section className="panel war-panel">
      <h2>전쟁 이후의 그리스</h2>
      <p>기원전 404년 아테네가 패배하고 스파르타가 승리했다. 델로스 동맹은 해산됐으며 장기전을 거치며 여러 폴리스가 약해지고 그리스 세계 내부의 정치적 갈등이 깊어졌다.</p>
      <p>페르시아 전쟁 때에는 외부의 위협이 폴리스들을 하나로 묶었다. 이후 아테네의 성장과 이를 둘러싼 폴리스들의 이해관계가 그리스 내부의 전쟁으로 이어졌다.</p>
    </section>
  </>
}
