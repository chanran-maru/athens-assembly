export const leagueHistory = [
  { title: '결성 목적', text: '기원전 478/477년, 아리스티데스가 중심이 되어 결성을 이끌었다. 소아시아 연안과 에게해의 폴리스들은 페르시아의 재침입을 대비하고, 페르시아 지배 아래 있는 그리스 도시들의 독립과 공동 방어를 추진했다.' },
  { title: '초기 운영', text: '아테네가 해상 동맹을 이끌었고 회원국은 함선이나 자금을 제공했다. 초기에는 회원국들이 동등한 투표권으로 공동 결정에 참여했다. 동맹의 본부와 공동 금고는 델로스섬에 있었다.' },
  { title: '아테네 중심으로 변화', text: '기원전 454년 공동 금고와 운영의 중심이 아테네로 옮겨갔다. 아테네가 동맹 자원과 결정에 행사하는 힘이 커지면서 회원국의 자율성은 약해지고 불만이 늘었다.' },
  { title: '동맹 해산', text: '스파르타는 동맹을 기반으로 한 아테네의 세력 확대를 견제했다. 펠로폰네소스 전쟁 끝에 아테네가 기원전 404년 항복하며 델로스 동맹은 해산됐다.' },
]

export const leagueComparison = [
  ['기원전 478/477년 · 결성 초기', '페르시아에 맞선 공동 방어', '동맹국 간 협력', '동맹국의 평등한 투표권', '델로스섬의 공동 금고'],
  ['기원전 454년 이후 · 아테네 중심', '아테네 중심의 운영', '아테네의 정치적 영향력 확대', '동맹국의 자율성 약화', '아테네로 이전된 공동 금고'],
]

export const metricNames = {
  influence: '아테네의 영향력',
  trust: '동맹국의 신뢰도',
  defense: '공동 방어 능력',
  autonomy: '동맹국의 자율성',
}

export type Metric = keyof typeof metricNames
export type Metrics = Record<Metric, number>
export type AllianceChoice = { label: string; gain: string; cost: string; delta: Metrics }

export const allianceSteps: readonly { title: string; choices: readonly [AllianceChoice, AllianceChoice] }[] = [
  { title: '동맹의 의사결정 방식', choices: [
    { label: '모든 동맹국에 평등한 투표권을 부여한다.', gain: '공동 결정에 대한 신뢰와 자율성이 높아진다.', cost: '아테네가 단독으로 결정을 추진하기 어렵다.', delta: { influence: -5, trust: 14, defense: 4, autonomy: 14 } },
    { label: '아테네가 주요 의사결정을 주도한다.', gain: '아테네가 결정을 빠르게 조율할 수 있다.', cost: '동맹국의 신뢰와 자율성이 줄어든다.', delta: { influence: 14, trust: -10, defense: 7, autonomy: -12 } },
  ]},
  { title: '동맹국의 기여 방식', choices: [
    { label: '각 동맹국이 함선 또는 자금 중 기여 방식을 선택한다.', gain: '회원국이 각자의 여건에 맞게 기여할 수 있다.', cost: '여러 함대의 운용을 함께 조정해야 한다.', delta: { influence: 0, trust: 9, defense: 8, autonomy: 12 } },
    { label: '아테네를 중심으로 자금 제공과 해군 운영을 집중시킨다.', gain: '함대의 운영과 자원 투입을 빠르게 조정할 수 있다.', cost: '회원국이 해상 방어를 아테네에 더 많이 의존하게 된다.', delta: { influence: 13, trust: -7, defense: 14, autonomy: -12 } },
  ]},
  { title: '공동 금고의 위치', choices: [
    { label: '델로스섬에 공동 금고를 유지한다.', gain: '공동 재정에 대한 회원국의 신뢰가 높아진다.', cost: '아테네가 재정 결정을 단독으로 집행하기 어렵다.', delta: { influence: -4, trust: 11, defense: 0, autonomy: 8 } },
    { label: '아테네로 공동 금고를 이전한다.', gain: '아테네에서 재정과 함대 운용을 함께 관리할 수 있다.', cost: '회원국이 공동 재정에 영향력을 행사하기 어려워진다.', delta: { influence: 17, trust: -15, defense: 5, autonomy: -14 } },
  ]},
  { title: '동맹에 대한 불만 발생', choices: [
    { label: '동맹국들과 협상하여 운영 방식을 조정한다.', gain: '회원국들이 운영에 참여할 여지가 커진다.', cost: '합의에 시간과 양보가 따를 수 있다.', delta: { influence: -6, trust: 14, defense: 4, autonomy: 10 } },
    { label: '아테네 중심의 동맹 운영을 유지한다.', gain: '아테네가 기존 정책을 일관되게 실행할 수 있다.', cost: '불만이 누적되면 공동 방어에 대한 협력도 약해질 수 있다.', delta: { influence: 13, trust: -18, defense: -5, autonomy: -13 } },
  ]},
]
