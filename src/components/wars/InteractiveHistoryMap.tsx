import { useState } from 'react'
import coast from '../../data/wars/aegean-coast.svg'
import { mapPlaces } from '../../data/wars/persianWars'

const kinds = [
  { id: 'polis', name: '그리스 본토 폴리스' },
  { id: 'persia', name: '페르시아 지배 아래 있던 그리스 연안' },
  { id: 'battle', name: '전투 장소' },
]

const pinOffsets = [[16, 18], [-2, 17], [23, 13], [18, -19], [32, -18], [40, 3], [-20, -15], [18, -14], [-25, 14], [-29, -1], [-12, 10]]
const mapX = (lng: number) => (lng - 20) * 64
const mapY = (lat: number) => (41 - lat) * 81

export function InteractiveHistoryMap() {
  const [selected, setSelected] = useState(0)
  const place = mapPlaces[selected]
  return <section className="panel war-panel" aria-labelledby="war-map-title">
    <h2 id="war-map-title">에게해 역사 지도</h2>
    <p>지도 또는 장소 목록에서 한 곳을 선택해 사건을 살펴보세요.</p>
    <figure className="war-map-figure">
      <div className="war-map">
        <svg viewBox="0 0 560 400" aria-hidden="true" focusable="false">
          <rect width="560" height="400" fill="#dce8e5"/>
          <g fill="none" stroke="#aec5c1" strokeDasharray="3 7">
            <path d="M0 81H560M0 162H560M0 243H560M0 324H560M64 0V400M192 0V400M320 0V400M448 0V400"/>
          </g>
          <image href={coast} width="560" height="400"/>
          <g className="war-map-label"><text x="30" y="115">그리스 본토</text><text x="287" y="219">에게해</text><text x="462" y="116">소아시아</text></g>
          {mapPlaces.map((item, index) => {
            const x = mapX(item.lng)
            const y = mapY(item.lat)
            const [dx, dy] = pinOffsets[index]
            return <path key={item.name} stroke="#514840" strokeWidth={selected === index ? 2.5 : 1} d={`M${x},${y}l${dx},${dy}`}/>
          })}
        </svg>
        {mapPlaces.map((item, index) => {
          const [dx, dy] = pinOffsets[index]
          return <button key={item.name} type="button" className={`war-pin war-kind-${item.kind}`}
            style={{ left: `${100 * (mapX(item.lng) + dx) / 560}%`, top: `${100 * (mapY(item.lat) + dy) / 400}%` }}
            aria-label={item.name} aria-pressed={selected === index} aria-controls="war-place-detail" onClick={() => setSelected(index)}>
            {index + 1}
          </button>
        })}
      </div>
      <figcaption>교육용 개략도. 현대 해안선을 단순화했으며 연결선 끝이 사건 장소의 대략적 위치를 가리킵니다. 해안선은 <a href="https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/">Natural Earth</a>의 <a href="https://www.naturalearthdata.com/about/terms-of-use/">퍼블릭 도메인 자료</a>를 편집했고, 사건 위치는 강의안 5~8·12쪽을 참고했습니다.</figcaption>
    </figure>
    <ul className="war-legend" aria-label="지도 범례">
      {kinds.map(kind => <li key={kind.id}><span className={`war-kind-${kind.id}`} aria-hidden="true"/>{kind.name}</li>)}
    </ul>
    <div className="war-controls" role="group" aria-label="지도 장소 목록">
      {mapPlaces.map((item, index) => <button key={item.name} type="button" className="outline" aria-pressed={selected === index}
        aria-controls="war-place-detail" onClick={() => setSelected(index)}>{index + 1}. {item.name}</button>)}
    </div>
    <article className="war-card" id="war-place-detail" aria-live="polite">
      <h3>{place.name}</h3>
      <p>{place.description}</p>
      {place.battle && <dl className="war-facts">
        <div><dt>연도</dt><dd>기원전 {place.battle.year}년</dd></div>
        <div><dt>주요 세력</dt><dd>{place.battle.sides}</dd></div>
        <div><dt>결과</dt><dd>{place.battle.result}</dd></div>
        <div><dt>역사적 의미</dt><dd>{place.battle.meaning}</dd></div>
      </dl>}
    </article>
  </section>
}
