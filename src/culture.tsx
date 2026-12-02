import { useState, type KeyboardEvent, type ReactNode } from 'react'
import { Architecture, Pottery, Sculpture } from './culture-art'
import { literature, type Author } from './culture-data'
import { warPaths } from './data/wars/timeline'
import './culture.css'

type Tab = { id: string; label: string; content: ReactNode }

function ExhibitRoom({ tabs, initialTab = 0 }: { tabs: readonly Tab[]; initialTab?: number }) {
  const [active, setActive] = useState(initialTab)

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % tabs.length; break
      case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break
      case 'Home': next = 0; break
      case 'End': next = tabs.length - 1; break
      default: return
    }
    event.preventDefault()
    setActive(next)
    event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus()
  }

  return (
    <section className="panel exhibit-room" aria-labelledby="culture-title">
      <div className="exhibit-tabs" role="tablist" aria-label="전시 주제">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={`exhibit-${tab.id}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => moveTab(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          id={`exhibit-${tab.id}`}
          className="exhibit-content"
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          tabIndex={0}
          hidden={active !== index}
        >
          {tab.content}
        </div>
      ))}
    </section>
  )
}

function Literature({ label, pages, intro, authors }: {
  label: string
  pages: string
  intro: string
  authors: readonly Author[]
}) {
  return (
    <>
      <div className="exhibit-heading"><h3>{label}</h3><span>PDF {pages}쪽</span></div>
      <p>{intro}</p>
      <div className="author-grid">
        {authors.map(author => (
          <article className="author-card" key={author.name}>
            <div className="author-heading">
              <h4>{author.name}</h4>
              <span>PDF {author.pages}쪽</span>
            </div>
            {author.context && <p className="author-context">{author.context}</p>}
            {author.works.map(work => (
              <details className="work-card" key={work.title}>
                <summary>
                  <span>《{work.title}》{work.subtitle && <small>{work.subtitle}</small>}</span>
                </summary>
                <p>{work.description}</p>
                {work.parts && (
                  <ol className="work-parts">
                    {work.parts.map(part => (
                      <li key={part.title}><strong>《{part.title}》</strong><p>{part.description}</p></li>
                    ))}
                  </ol>
                )}
              </details>
            ))}
          </article>
        ))}
      </div>
    </>
  )
}

const literatureTabs = [
  { id: 'epic', label: '서사시', content: <Literature label="서사시" {...literature.epic}/> },
  { id: 'history', label: '역사', content: <>
    <Literature label="역사" {...literature.history}/>
    <p><a className="exhibit-link" href={warPaths.persian}>헤로도토스가 기록한 페르시아 전쟁 보기 →</a></p>
    <p><a className="exhibit-link" href={warPaths.peloponnesian}>투키디데스가 기록한 펠로폰네소스 전쟁 보기 →</a></p>
  </> },
  { id: 'tragedy', label: '비극', content: <Literature label="비극" {...literature.tragedy}/> },
]

const artTabs = [
  { id: 'architecture', label: '건축', content: <Architecture/> },
  { id: 'pottery', label: '도기화', content: <Pottery/> },
  { id: 'sculpture', label: '조각상', content: <Sculpture/> },
]

export const culturePaths = {
  entrance: '#culture',
  lobby: '#culture/lobby',
  literature: '#culture/literature',
  history: '#culture/literature/history',
  art: '#culture/architecture',
} as const

const rooms = {
  [culturePaths.literature]: {
    heading: '문학·역사 전시관',
    description: '서사시, 역사서, 그리스 비극',
    tabs: literatureTabs,
  },
  [culturePaths.art]: {
    heading: '건축·미술 전시관',
    description: '신전, 도기화, 조각상',
    tabs: artTabs,
  },
}

export type CulturePath = typeof culturePaths[keyof typeof culturePaths]

export function Culture({ route }: { route: CulturePath }) {
  if (route === culturePaths.entrance) {
    return (
      <section className="museum-entrance" aria-labelledby="culture-title">
        <div className="museum-entrance-copy">
          <h1 id="culture-title" tabIndex={-1}>고대 그리스<br/>문화 박물관</h1>
          <a className="museum-entry-link" href={culturePaths.lobby}>박물관 입장하기 <span aria-hidden="true">→</span></a>
        </div>
      </section>
    )
  }

  if (route === culturePaths.lobby) {
    return (
      <section className="museum-lobby" aria-labelledby="culture-title">
        <a className="museum-back" href={culturePaths.entrance}><span aria-hidden="true">←</span> 박물관 입구</a>
        <p className="kicker">박물관 로비</p>
        <h1 id="culture-title" tabIndex={-1}>어느 전시관으로 가볼까요?</h1>
        <nav className="museum-doors" aria-label="전시관 선택">
          <a className="museum-door" href={culturePaths.literature}>
            <strong>{rooms[culturePaths.literature].heading}</strong>
            <span>{rooms[culturePaths.literature].description}</span>
            <span className="museum-door-arrow" aria-hidden="true">↖</span>
          </a>
          <a className="museum-door" href={culturePaths.art}>
            <strong>{rooms[culturePaths.art].heading}</strong>
            <span>{rooms[culturePaths.art].description}</span>
            <span className="museum-door-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="museum-door museum-war-door" href={warPaths.timeline}>
            <strong>전쟁과 동맹</strong>
            <span>페르시아 전쟁부터 델로스 동맹과 아테네의 패배까지</span>
            <span className="museum-door-arrow" aria-hidden="true">↗</span>
          </a>
        </nav>
      </section>
    )
  }

  const room = rooms[route === culturePaths.history ? culturePaths.literature : route]
  return (
    <>
      <div className="culture-hero">
        <a className="exhibit-link" href={culturePaths.lobby}><span aria-hidden="true">←</span> 로비로 돌아가기</a>
        <h1 id="culture-title" tabIndex={-1}>{room.heading}</h1>
      </div>
      <ExhibitRoom tabs={room.tabs} initialTab={route === culturePaths.history ? 1 : 0}/>
      <footer>
        <strong>강의안 출처</strong>
        <div>2주차 그리스 문명2 「전쟁+문화」 PDF 21–43쪽<br/>파르테논 건축 사업 · 그리스 문명1 「폴리스·민주정」 PDF 28쪽</div>
      </footer>
    </>
  )
}
