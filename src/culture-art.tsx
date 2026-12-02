import { useState } from 'react'
import { columnOrders, type ColumnOrder } from './culture-data'

function ColumnDrawing({ order }: { order: ColumnOrder }) {
  return (
    <svg viewBox="0 0 160 112" aria-hidden="true" className="column-drawing">
      <g fill="#e6c59f" stroke="#74452f" strokeWidth="2" strokeLinejoin="round">
        <path d="M56 57h48l4 48H52z"/>
        <path d="M63 65l-2 39m12-39-1 39m10-39v39m9-39 1 39m9-39 2 39" fill="none" opacity=".55"/>
        {order === 'doric' && <>
          <path d="M45 40h70c-4 8-12 16-15 18H60c-5-3-12-10-15-18Z"/>
          <path d="M37 29h86v11H37zM56 58h48v5H56z"/>
        </>}
        {order === 'ionic' && <>
          <path d="M39 30h82v9H39zM52 36h56l-8 25H60z"/>
          <path d="M50 34c-24-2-24 30-6 30 16 0 17-23 4-23-11 0-10 15-2 15 4 0 7-5 3-7m61-15c24-2 24 30 6 30-16 0-17-23-4-23 11 0 10 15 2 15-4 0-7-5-3-7"/>
          <path d="M65 45h30m-27 7h24" fill="none"/>
        </>}
        {order === 'corinthian' && <>
          <path d="M41 24h78v7l-9 6-10 24H60L50 37l-9-6Z"/>
          <path d="M80 62C62 58 54 52 54 41c10 1 15 7 19 14-5-11-4-17-1-24 6 4 8 12 8 20 0-8 2-16 8-20 3 7 4 13-1 24 4-7 9-13 19-14 0 11-8 17-26 21Z" fill="#c58a5d"/>
          <path d="M62 43c-1-9-9-12-14-11m50 11c1-9 9-12 14-11M80 38v23M61 47l13 11m25-11L86 58" fill="none"/>
        </>}
      </g>
    </svg>
  )
}

export function Architecture() {
  const [order, setOrder] = useState<ColumnOrder>('doric')
  const exhibit = columnOrders.find(item => item.id === order)!

  return (
    <>
      <div className="exhibit-heading"><h3>기둥 머리 비교</h3><span>PDF 34–39쪽</span></div>
      <p>같은 크기의 도식에서 기둥 머리를 비교하고, 양식을 선택해 대표 신전을 확인해 보세요.</p>
      <div className="column-options" role="group" aria-label="건축 양식">
        {columnOrders.map(item => (
          <button type="button" key={item.id} aria-pressed={order === item.id} onClick={() => setOrder(item.id)}>
            <ColumnDrawing order={item.id}/>
            <span>{item.name}<br className="mobile-break"/> 양식</span>
          </button>
        ))}
      </div>
      <p className="diagram-note">설명용 도식</p>
      <div className="exhibit-detail" aria-live="polite" aria-atomic="true">
        <div className="exhibit-heading">
          <h4>{exhibit.name}{order === 'corinthian' && '(코린토스)'} 양식 · {exhibit.temple}</h4>
          <span>PDF {exhibit.pages}쪽</span>
        </div>
        <p>{exhibit.feature}</p>
        {order === 'doric' && (
          <p className="context-note">파르테논은 페리클레스 시기 아테네의 건축 사업 가운데 하나였습니다. 「폴리스·민주정」 PDF 28쪽에서는 이 사업을 일자리 창출과 연결합니다.</p>
        )}
      </div>
    </>
  )
}

function PotteryDrawing({ red }: { red: boolean }) {
  const clay = '#df9162'
  const black = '#2b211c'
  const figure = red ? clay : black
  const background = red ? black : clay

  return (
    <svg viewBox="0 0 240 210" aria-hidden="true" className="pottery-drawing">
      <g stroke={black} strokeLinejoin="round">
        <path d="M91 45C46 24 38 67 74 91m75-46c45-21 53 22 17 46" fill="none" strokeWidth="8"/>
        <path d="M88 22h64l-6 26c3 12 23 15 36 38 22 38 3 70-33 92l-4 9 13 8v6H82v-6l13-8-4-9c-36-22-55-54-33-92 13-23 33-26 36-38z" fill={background} strokeWidth="3"/>
        <path d="M87 21h66v9H87zM79 193h82v9H79z" fill={clay} strokeWidth="3"/>
      </g>
      <path d="M91 51h58M65 80h110M67 152h106M76 162h88" fill="none" stroke={figure} strokeWidth="2"/>
      <path d="m80 155 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4" fill="none" stroke={figure} strokeWidth="1.5"/>
      <g fill={figure} stroke={figure} strokeLinejoin="round">
        <circle cx="124" cy="99" r="9" stroke="none"/>
        <path d="m128 94 6 6-5 2m-13 3 10 3 7 24h-28l9-19Z" strokeWidth="2"/>
        <path d="m122 113 15 7 13-8m-37 4-14 9-8-6m23 12-8 8-10 4m27-12 5 10 10 3" fill="none" strokeWidth="5" strokeLinecap="round"/>
        <path d="m150 104 3 41" fill="none" strokeWidth="2.5" strokeLinecap="round"/>
      </g>
      <path d="m117 113-7 15m12-14 4 13" stroke={background} fill="none" strokeWidth="1.3"/>
    </svg>
  )
}

export function Pottery() {
  const [red, setRed] = useState(false)

  return (
    <>
      <div className="exhibit-heading"><h3>도기화의 인물과 배경</h3><span>PDF 40–42쪽</span></div>
      <div className="pottery-layout">
        <figure className="pottery-display">
          <PotteryDrawing red={red}/>
          <figcaption className="diagram-note">설명용 도식</figcaption>
        </figure>
        <div className="pottery-controls">
          <p>같은 인물을 두 가지 방식으로 살펴보세요.</p>
          <div className="technique-options" role="group" aria-label="도기화 방식">
            <button type="button" aria-pressed={!red} onClick={() => setRed(false)}>흑색상 도기</button>
            <button type="button" aria-pressed={red} onClick={() => setRed(true)}>적색상 도기</button>
          </div>
          <div className="exhibit-detail" aria-live="polite" aria-atomic="true">
            <p>{red ? '적색상 도기에서는 인물이 밝은 점토색으로 남고 배경은 검게 보입니다.' : '흑색상 도기에서는 인물이 검게 보이고 배경은 밝은 점토색으로 남습니다.'}</p>
            <p className="context-note">강의안 예시 · {red ? '헤르메스' : '히포캄포스를 탄 포세이돈'} (PDF 42쪽)</p>
          </div>
        </div>
      </div>
    </>
  )
}

const statues = [
  { id: 'kouros', name: '크로이소스 쿠로스', period: '아르카이크기 · 청년상' },
  { id: 'kore', name: '페플로스 코레', period: '아르카이크기 · 처녀상' },
  { id: 'kritios', name: '크리티오스 소년', period: '고전기 · 콘트라포스토' },
] as const

type Statue = typeof statues[number]['id']

function StatueDrawing({ statue, weights }: { statue: Statue; weights: boolean }) {
  const isKore = statue === 'kore'
  const isKritios = statue === 'kritios'

  return (
    <svg viewBox="0 0 100 180" aria-hidden="true" className="statue-drawing">
      <g fill="#e8c59e" stroke="#724930" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M20 161h60v8H20z" fill="#b38761"/>
        {isKritios ? <>
          <path d="M60 89c2 9 1 18 1 29l-1 26 2 12 8 4H52l-1-11 1-27-5-26z"/>
          <path d="M49 91c-1 12-6 25-9 33l-5 18 1 12-11 2 2-15 2-20 8-29z"/>
          <path d="M37 43l17-5 12 6 6 24 5 16-7 3-8-18-5-10 3 16 4 17-29 8-4-10 6-16 1-15-5 10-4 19-8-1 4-25 4-13Z"/>
        </> : isKore ? <>
          <path d="M33 42l9-5h15l11 6 6 25-2 12-9 1-2-19-2 20 6 30 4 44H31l4-43 6-33-3-18-5 28-8-1 4-28Z"/>
          <path d="M40 79h20M36 105h28m-19 3-4 46m9-46v46m5-46 4 46" fill="none"/>
          <path d="M36 24c0-16 27-16 28 0l6 29-5 10-8-26H43l-8 26-6-10Z" fill="#ba936c"/>
        </> : <>
          <path d="M38 90h24l-1 32-2 25 5 11H51l-2-14 1-24-3-14-1 16-2 23 3 8-12 7-2-8 2-27-1-24z"/>
          <path d="M31 44l12-7h14l12 7 8 42-7 15-5-3 4-13-7-25-1 20 3 17H36l3-17-1-20-7 25 4 13-5 3-7-15Z"/>
          <path d="M38 25c0-18 24-18 24 0l3 20-7 4-3-14H45l-3 14-7-4Z" fill="#ba936c"/>
        </>}
        <path d={isKritios ? 'M39 25c-5-16 22-20 23-4 1 9-3 15-10 18l-2 4-8 2 2-8c-4-2-6-8-5-12Z' : 'M39 23c0-14 22-14 22 0 0 8-4 16-11 16s-11-8-11-16Z'}/>
      </g>
      {weights && (
        <g fill="#8f3926" stroke="#8f3926" strokeLinecap="round" strokeLinejoin="round">
          <path d={isKritios ? 'M57 61v80' : 'M40 85v56m20-56v56'} strokeWidth={isKritios ? 4 : 2.5} strokeDasharray="4 5"/>
          <path d={isKritios ? 'm51 141 6 9 6-9Z' : 'm36 139 4 7 4-7Zm20 0 4 7 4-7Z'}/>
          {isKritios && <path d="M31 103v30m-3-2 3 5 3-5" fill="none" strokeWidth="1.5" strokeDasharray="2 3"/>}
        </g>
      )}
    </svg>
  )
}

export function Sculpture() {
  const [weights, setWeights] = useState(false)

  return (
    <>
      <div className="exhibit-heading"><h3>조각상의 자세 비교</h3><span>PDF 43쪽</span></div>
      <p>아르카이크기의 정면 자세와 고전기의 콘트라포스토를 나란히 관찰해 보세요.</p>
      <div className="statue-grid">
        {statues.map(statue => (
          <figure key={statue.id}>
            <StatueDrawing statue={statue.id} weights={weights}/>
            <figcaption><strong>{statue.name}</strong><small>{statue.period}</small></figcaption>
          </figure>
        ))}
      </div>
      <p className="diagram-note">설명용 도식 · 정면 기준</p>
      <button type="button" className="outline weight-toggle" aria-pressed={weights} aria-controls="weight-explanation" onClick={() => setWeights(value => !value)}>무게중심 보기</button>
      <div id="weight-explanation" hidden={!weights} className="exhibit-detail">
        <p>쿠로스와 코레는 몸통이 정면을 향하고 체중이 양쪽 다리에 고르게 실린 듯한 자세입니다.</p>
        <p>크리티오스 소년은 자신의 왼쪽 다리(화면 오른쪽)로 체중을 받치고, 오른쪽 무릎은 가볍게 굽혔습니다. 이렇게 한쪽 다리에 체중을 싣는 자세를 콘트라포스토라고 합니다.</p>
      </div>
    </>
  )
}
