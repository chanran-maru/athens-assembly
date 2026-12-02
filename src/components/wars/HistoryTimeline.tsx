import { useState } from 'react'
import { causalFlow, sectionNames, timeline, warPaths, type Era } from '../../data/wars/timeline'

const filters = ['all', 'persian', 'delian', 'peloponnesian'] as const

export function HistoryTimeline() {
  const [filter, setFilter] = useState<Era | 'all'>('all')
  const [selection, setSelection] = useState(timeline[0])
  const visible = timeline.filter(item => filter === 'all' || item.era === filter)
  const navigate = (era: typeof filter) => {
    setFilter(era)
    if (era !== 'all' && selection.era !== era) {
      setSelection(timeline.find(item => item.era === era)!)
    }
  }

  return <>
    <section className="panel war-panel" aria-labelledby="war-flow-title">
      <div className="war-section-heading">
        <p className="kicker">기원전 499~404년</p>
        <h2 id="war-flow-title">협력은 어떻게 전쟁으로 바뀌었을까?</h2>
      </div>
      <ol className="war-flow">
        {causalFlow.map(step => <li key={step}>{step}</li>)}
      </ol>
    </section>
    <section className="panel war-panel" aria-labelledby="war-events-title">
      <h2 id="war-events-title">사건별 타임라인</h2>
      <p>사건을 선택해 배경과 결과를 살펴보세요.</p>
      <div className="war-controls" role="group" aria-label="시기별 필터">
        {filters.map(era => <button type="button" key={era} className="outline" aria-pressed={filter === era} onClick={() => navigate(era)}>
          {era === 'all' ? '전체' : sectionNames[era]}
        </button>)}
      </div>
      <div className="war-timeline">
        <ol className="war-event-list">
          {visible.map(item => <li key={item.title}>
            <button type="button" className="outline war-event" aria-pressed={selection === item} aria-controls="war-event-detail" onClick={() => setSelection(item)}>
              <span>기원전 {item.year}년</span>{item.title}
            </button>
            {selection === item && <article className="war-card war-event-detail" id="war-event-detail" aria-live="polite">
              <p className="kicker">{sectionNames[item.era]}</p>
              <h3>{item.title}</h3>
              <dl className="war-facts">
                <div><dt>배경</dt><dd>{item.background}</dd></div>
                <div><dt>주요 내용</dt><dd>{item.event}</dd></div>
                <div><dt>결과</dt><dd>{item.result}</dd></div>
                <div><dt>역사적 의미</dt><dd>{item.significance}</dd></div>
              </dl>
              <a className="exhibit-link" href={warPaths[item.era]}>{sectionNames[item.era]} 전시 보기 <span aria-hidden="true">→</span></a>
            </article>}
          </li>)}
        </ol>
      </div>
    </section>
  </>
}
