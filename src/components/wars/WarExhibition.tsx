import { culturePaths } from '../../culture'
import { sectionNames, warPaths, type WarPath, type WarSection } from '../../data/wars/timeline'
import { HistoryTimeline } from './HistoryTimeline'
import { PersianWars } from './PersianWars'
import { DelianLeague, PeloponnesianWars } from './LeagueAndPeloponnesian'
import { HistoryQuiz } from './HistoryQuiz'
import './wars.css'

const sectionKeys = Object.keys(warPaths) as WarSection[]
const pages: Record<WarSection, string> = {
  timeline: '2~18쪽',
  persian: '2~14쪽 · 헤로도토스 24~25쪽',
  delian: '18쪽',
  peloponnesian: '15~17쪽 · 투키디데스 26~27쪽',
  quiz: '2~18쪽 · 역사 기록 24~27쪽',
}
const contents = {
  timeline: HistoryTimeline,
  persian: PersianWars,
  delian: DelianLeague,
  peloponnesian: PeloponnesianWars,
  quiz: HistoryQuiz,
}

const nextExhibit = {
  timeline: { detail: '이오니아 반란이 페르시아의 원정으로 이어지는 과정을 살펴보세요.', destination: 'persian' },
  persian: { detail: '공동 방어 경험은 에게해를 지키기 위한 해상 동맹의 결성으로 이어졌습니다.', destination: 'delian' },
  delian: { detail: '아테네의 영향력 확대는 스파르타의 경계와 동맹국의 불만을 키웠습니다.', destination: 'peloponnesian' },
  peloponnesian: { detail: '외부 위협에 맞선 협력에서 아테네의 패배까지, 사건 사이의 연결을 복습해 보세요.', destination: 'quiz' },
} as const

function WarSources({ section }: { section: WarSection }) {
  return <footer className="war-sources">
    <strong>전시 출처</strong>
    <div>
      <p>2주차 강의안 「그리스 문명 2 – 전쟁과 문화」 PDF {pages[section]}</p>
      {(section === 'timeline' || section === 'persian' || section === 'quiz') &&
        <p><a href="https://classics.mit.edu/Herodotus/history.html">헤로도토스 《역사》 1권·5~9권</a></p>}
      {section === 'delian' &&
        <p><a href="https://classics.mit.edu/Thucydides/pelopwar.1.first.html">투키디데스 《역사》 1권 96~99장</a> · <a href="https://scriptura.si/works/plutarch-aristides/3/">플루타르코스 《아리스티데스》 23~24장</a></p>}
      {section !== 'persian' && section !== 'delian' && <>
        <p><a href="https://classics.mit.edu/Thucydides/pelopwar.html">투키디데스 《역사》 1·5~8권</a> · 초기 원인, 휴전 및 시칠리아 원정</p>
        <p><a href="https://adfonteslibrary.org/work-xenophon-hellenica">크세노폰 《헬레니카》 2권 1~2장</a> · 전쟁 말기와 아테네의 항복</p>
      </>}
      {(section === 'timeline' || section === 'persian') && <>
        <p>연도 표기 · 1차 원정은 마르도니오스가 출정한 기원전 492년을 기준으로 표시했습니다. 강의안 11쪽은 492~490년으로 표기합니다.</p>
        <p>강의안 10쪽의 크세르크세스 1세 연대는 다리우스 1세의 연대와 같게 기재돼 있습니다. 외부 연표는 크세르크세스의 재위를 기원전 486~465년으로 제시합니다. <a href="https://www.iranicaonline.org/articles/chronology-of-iranian-history-part-1/">이란사 연표</a></p>
      </>}
    </div>
  </footer>
}

export function WarExhibition({ route }: { route: WarPath }) {
  const section = sectionKeys.find(key => warPaths[key] === route) ?? 'timeline'
  const Content = contents[section]
  const record = section === 'persian' ? '헤로도토스' : '투키디데스'
  const next = section === 'quiz' ? undefined : nextExhibit[section]
  return <div className="war-exhibition">
    <div className="war-hero">
      <p className="kicker">그리스 역사 속 전쟁과 동맹</p>
      <h1 id="war-title" tabIndex={-1}>{section === 'timeline' ? '전쟁과 동맹 – 그리스의 흥망성쇠' : sectionNames[section]}</h1>
      {section === 'timeline' && <p className="war-subtitle">외부의 위협에 맞서 협력했던 그리스 폴리스들은 왜 서로 전쟁을 벌이게 되었을까?</p>}
    </div>
    <nav className="war-nav" aria-label="전쟁과 동맹 전시 선택">
      {sectionKeys.map(key => <a href={warPaths[key]} key={key} aria-current={section === key ? 'page' : undefined}>{sectionNames[key]}</a>)}
    </nav>
    <Content key={section}/>
    {(section === 'persian' || section === 'peloponnesian') && <section className="panel war-panel">
      <h2>역사가의 기록으로 읽기</h2>
      <p>{record}의 《역사》는 {sectionNames[section]}의 원인과 전개를 어떻게 기록했을까요?</p>
      <a className="exhibit-link" href={culturePaths.history}>문학 전시관에서 {record}의 《역사》 보기 →</a>
    </section>}
    {next && <section className="war-card war-next">
      <p>{next.detail}</p><a className="exhibit-link" href={warPaths[next.destination]}>{sectionNames[next.destination]} 전시로 이동 →</a>
    </section>}
    <WarSources section={section}/>
  </div>
}
