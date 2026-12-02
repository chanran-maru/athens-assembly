import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import { Culture, culturePaths, type CulturePath } from './culture'
import { WarExhibition } from './components/wars/WarExhibition'
import { warPaths, type WarPath } from './data/wars/timeline'
import citizenPortrait from './role-citizen.webp'
import womanPortrait from './role-woman.webp'
import merchantPortrait from './role-merchant.webp'
import workerPortrait from './role-enslaved-person.webp'

const roles = [
  {
    name: '아테네의 성인 남성 시민',
    portrait: citizenPortrait,
    eligible: true,
    reason: '성인 남성 시민은 민회에 참석해 공공건물 건설 같은 공동의 일을 토론하고 직접 표결할 수 있었습니다.',
  },
  {
    name: '아테네 여성',
    portrait: womanPortrait,
    eligible: false,
    reason: '부모가 모두 아테네인이어도 여성에게는 참정권이 없었습니다. 민회에서 표결할 수 있는 사람은 성인 남성 시민이었습니다.',
  },
  {
    name: '아테네에 거주하는 외국인 상인',
    portrait: merchantPortrait,
    eligible: false,
    reason: '아테네에 거주하며 장사할 수 있었지만, 거류 외국인에게는 참정권이 없어 민회에서 표결할 수 없었습니다.',
  },
  {
    name: '노예로 살던 사람',
    portrait: workerPortrait,
    eligible: false,
    reason: '노예로 살던 사람들의 노동은 아테네 경제를 지탱했습니다. 이들에게는 참정권이 없어 민회에서 표결할 수 없었습니다.',
  },
]
type Role = typeof roles[number]
type Vote = '찬성' | '반대'
const status = (eligible: boolean) => eligible ? '표결 참여 가능' : '표결 참여 불가'
const ox = (eligible: boolean) => eligible ? 'O' : 'X'

function Temple() {
  return <div className="print" aria-hidden="true"><span className="sun"/><div className="temple"><div className="roof"/><div className="beam"/><div className="colonnade">{Array.from({length: 6}, (_, i) => <i key={i}/>)}</div><div className="steps"/></div></div>
}

const assemblyPath = '#assembly'

type Route = CulturePath | WarPath | typeof assemblyPath

function isWarRoute(route: Route): route is WarPath {
  return Object.values(warPaths).some(path => path === route)
}

function getRoute(): Route {
  const { hash } = window.location
  return [...Object.values(culturePaths), ...Object.values(warPaths)].find(path => path === hash) ?? assemblyPath
}

function App() {
  const [route, setRoute] = useState(getRoute)
  const previousRoute = useRef(route)
  const showWars = isWarRoute(route)
  const showCulture = route !== assemblyPath && !showWars

  useEffect(() => {
    function onHashChange() { setRoute(getRoute()) }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useLayoutEffect(() => {
    const target = isWarRoute(route) ? 'war-title' : route !== assemblyPath ? 'culture-title'
      : previousRoute.current !== route || window.location.hash === assemblyPath ? 'assembly-title' : null
    previousRoute.current = route
    if (target) {
      document.getElementById(target)?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [route])

  return <main>
    <header className="site-header">
      <strong><span aria-hidden="true">▥</span> 그리스 문명</strong>
      <nav aria-label="학습 주제" className="site-nav">
        <a href={assemblyPath} aria-current={route === assemblyPath ? 'page' : undefined}>아테네 민주정</a>
        <a href={culturePaths.entrance} aria-current={showCulture ? 'page' : undefined}>고대 그리스 문화</a>
        <a href={warPaths.timeline} aria-current={showWars ? 'page' : undefined}>전쟁과 동맹</a>
      </nav>
    </header>
    <div hidden={route !== assemblyPath}><Assembly/></div>
    {showCulture && <Culture key={route} route={route}/>}
    {showWars && <WarExhibition route={route}/>}
  </main>
}

function Assembly() {
  const [role, setRole] = useState<Role | null>(null)
  const [answer, setAnswer] = useState<boolean | null>(null)
  const [showBallot, setShowBallot] = useState(false)
  const [vote, setVote] = useState<Vote | null>(null)
  const [compare, setCompare] = useState(false)
  const title = useRef<HTMLHeadingElement>(null)
  const interacted = useRef(false)
  useLayoutEffect(() => { if (interacted.current) title.current?.focus() }, [role, answer, showBallot, vote, compare])
  const showQuestion = role !== null && answer === null
  const canVote = role?.eligible && showBallot && vote === null

  function chooseRole(selectedRole: Role) {
    interacted.current = true
    setRole(selectedRole)
  }

  function castVote(choice: Vote) {
    if (canVote) setVote(current => current ?? choice)
  }

  function reset() {
    setCompare(false)
    setVote(null)
    setShowBallot(false)
    setAnswer(null)
    setRole(null)
  }

  return <>
    <section className="hero">
      <div><p className="kicker">기원전 5세기 · 아테네</p><h1 id="assembly-title" tabIndex={-1}>나는 아테네에서<br/>투표할 수 있을까?</h1><p>민회에 안건이 올라왔습니다. 역할을 고르고<br className="wide"/> 민회 표결에 참여할 수 있는지 확인해 보세요.</p><small>역할 체험 퀴즈　·　약 1분</small></div>
      <Temple/>
    </section>
    <a className="exhibit-link" href={warPaths.timeline}>전쟁과 동맹 전시 둘러보기 <span aria-hidden="true">→</span></a>
    <section className="panel">
      <p className="kicker" id="assembly-step">{compare ? '역할 비교' : !role ? '역할 선택' : showQuestion ? role.name : canVote ? '민회에 오른 안건' : vote ? '나의 역할 카드' : 'OX 퀴즈 결과'}</p>
      <h2 tabIndex={-1} ref={title} aria-describedby={showQuestion ? 'assembly-step' : undefined}>
        {compare ? '누가 민회에서 표결할 수 있었을까?'
          : !role ? '어떤 역할을 체험할까요?'
          : showQuestion ? '이 역할로 민회 표결에 참여할 수 있을까요?'
          : canVote ? '아테네에 새 공공건물을 짓는 데 찬성하나요?'
          : vote ? role.name
          : answer === role.eligible ? '맞았어요!' : '틀렸어요!'}
      </h2>
      {!role ? <div className="role-options">
        {roles.map(option => (
          <button key={option.name} type="button" className="role-option outline" onClick={() => chooseRole(option)}>
            <img src={option.portrait} alt="" width={480} height={480}/>
            <span>{option.name}</span>
          </button>
        ))}
      </div> : showQuestion ? <div className="actions">
        <button className="outline" onClick={() => setAnswer(true)}>O · 참여할 수 있다</button>
        <button className="outline" onClick={() => setAnswer(false)}>X · 참여할 수 없다</button>
        <button className="outline" onClick={reset}>역할 다시 고르기</button>
      </div> : compare ? <>
        <ul>{roles.map(option => <li key={option.name}><div><h3>{option.name}</h3><b>{status(option.eligible)}</b></div><p>{option.reason}</p></li>)}</ul>
        <Conclusion/>
        <button onClick={reset}>처음부터 다시 하기</button>
      </> : canVote ? <>
        <p><strong>{role.name}</strong>으로 민회 표결에 참여할 수 있습니다.</p>
        <p className="note">공공건물 건설은 체험을 위한 가상 안건입니다.</p>
        <div className="actions">
          <button onClick={() => castVote('찬성')}>찬성</button>
          <button className="outline" onClick={() => castVote('반대')}>반대</button>
          <button className="outline" onClick={reset}>역할 다시 고르기</button>
        </div>
      </> : <>
        <div className="facts">
          {vote ? <>
            <div>내가 던진 표<strong>{vote}</strong></div>
            <div>역할에 따른 자격<strong>{status(role.eligible)}</strong></div>
          </> : answer !== null && <>
            <div>내 답<strong>{ox(answer)}</strong></div>
            <div>정답<strong>{ox(role.eligible)} · {status(role.eligible)}</strong></div>
          </>}
        </div>
        <p>{role.reason}</p>
        {role.eligible && !vote ? <div className="actions">
          <button onClick={() => setShowBallot(true)}>민회 표결하러 가기</button>
          <button className="outline" onClick={reset}>역할 다시 고르기</button>
        </div> : <>
          <Conclusion/>
          <a className="exhibit-link" href={culturePaths.art}>파르테논 살펴보기 <span aria-hidden="true">→</span></a>
          <div className="actions">
            <button onClick={() => setCompare(true)}>다른 역할 살펴보기</button>
            <button className="outline" onClick={reset}>처음부터 다시 하기</button>
          </div>
        </>}
      </>}
    </section>
    <footer><strong>강의안 출처</strong><div>2주차 그리스 문명1 「폴리스·민주정」<br/>PDF 28쪽 페리클레스 시기의 시민권 제한　·　31쪽 아테네 민주정의 특징과 한계<br/>안건과 인물 카드는 체험을 위해 구성했습니다.</div></footer>
  </>
}
function Conclusion() {
  return <aside>
    <h3>체험을 마치며</h3>
    <p>페리클레스 시기인 기원전 451년부터는 부모가 모두 아테네인이어야 시민권을 얻을 수 있었습니다.</p>
    <p>아테네의 직접 민주정에서 성인 남성 시민은 민회에서 안건을 토론하고 직접 표결했으며, 입법·사법·행정에 참여할 수 있었습니다. 일부 특수 관직을 제외하면 관직은 추첨으로 맡겼습니다. 여성·거류 외국인·노예에게는 참정권이 없었습니다.</p>
  </aside>
}
createRoot(document.getElementById('root')!).render(<App/>)
