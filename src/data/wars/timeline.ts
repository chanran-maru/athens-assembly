export const warPaths = {
  timeline: '#wars',
  persian: '#wars/persian',
  delian: '#wars/delian',
  peloponnesian: '#wars/peloponnesian',
  quiz: '#wars/quiz',
} as const

export type WarSection = keyof typeof warPaths
export type WarPath = typeof warPaths[WarSection]
export type Era = 'persian' | 'delian' | 'peloponnesian'

export const sectionNames: Record<WarSection, string> = {
  timeline: '역사 타임라인',
  persian: '페르시아 전쟁',
  delian: '델로스 동맹',
  peloponnesian: '펠로폰네소스 전쟁',
  quiz: '역사 지식 퀴즈',
}

type HistoryEvent = {
  year: string
  title: string
  era: Era
  background: string
  event: string
  result: string
  significance: string
}

export const timeline: readonly HistoryEvent[] = [
  { year: '499~494', title: '이오니아 반란', era: 'persian', background: '소아시아 연안의 이오니아 도시들이 페르시아의 지배를 받고 있었다.', event: '밀레토스의 아리스타고라스가 반란을 주도했고, 아테네와 에레트리아가 지원했다.', result: '페르시아는 반란을 진압했다.', significance: '반란에 가담한 그리스 본토의 폴리스들과 페르시아 사이의 갈등이 커졌다.' },
  { year: '492', title: '페르시아의 1차 원정', era: 'persian', background: '이오니아 반란 진압 뒤 다리우스 1세는 에게해 북부로 세력을 넓히려 했다.', event: '다리우스 1세 치하에서 마르도니오스가 트라키아 일대를 원정했다.', result: '북부 지역에서 페르시아의 영향력이 강화됐으나 함대는 폭풍으로 피해를 보았다.', significance: '페르시아는 기원전 490년 다시 에게해를 건너 원정했다.' },
  { year: '490', title: '2차 원정과 마라톤 전투', era: 'persian', background: '페르시아는 이오니아 반란을 지원한 에레트리아와 아테네를 겨냥했다.', event: '페르시아군이 에레트리아를 함락한 뒤 마라톤에 상륙했다.', result: '아테네와 플라타이아이 측이 페르시아군을 물리쳤다.', significance: '아테네는 첫 침공 위기를 넘겼지만, 다음 원정에 대비할 필요가 있었다.' },
  { year: '483/482', title: '테미스토클레스의 삼단노선 건조 추진', era: 'persian', background: '라우레이온 은광 수익의 사용처를 두고 아테네에서 논의가 벌어졌다.', event: '테미스토클레스가 수익을 함선 건조에 쓰자고 제안했다.', result: '아테네의 해군력이 커졌다.', significance: '이때 마련한 함선은 뒤에 살라미스에서 연합 함대의 중요한 전력이 되었다.' },
  { year: '480', title: '크세르크세스 1세의 원정', era: 'persian', background: '다리우스 1세의 뒤를 이은 크세르크세스 1세가 원정을 재개했다.', event: '페르시아 육군과 함대가 함께 그리스 본토로 진격했다.', result: '아테네와 스파르타 등 여러 폴리스가 공동 방어에 나섰다.', significance: '테르모필레 육전과 아르테미시움 해전이 연결된 방어 전선으로 형성되었다.' },
  { year: '480', title: '테르모필레 전투', era: 'persian', background: '그리스 방어군이 중부 그리스로 이어지는 통로를 지켰다.', event: '스파르타 왕 레오니다스와 그리스 연합군이 페르시아군에 맞섰다.', result: '페르시아가 통로를 장악해 남쪽으로 진격했다.', significance: '연합 함대도 아르테미시움에서 철수해 다음 방어에 나섰다.' },
  { year: '480', title: '아르테미시움 해전', era: 'persian', background: '그리스 연합 함대가 에우보이아 북단에서 육상 방어와 병행해 싸웠다.', event: '그리스 함대와 페르시아 함대가 여러 차례 교전했다.', result: '테르모필레 함락 소식 뒤 그리스 함대가 철수했다.', significance: '그리스 함대는 살라미스에서 다시 페르시아 함대와 맞섰다.' },
  { year: '480', title: '살라미스 해전', era: 'persian', background: '페르시아군이 아테네에 진입하자 그리스 연합 함대는 살라미스에 모였다.', event: '테미스토클레스가 살라미스 해협에서 맞서자고 주장했다.', result: '그리스 연합 함대가 승리했다.', significance: '페르시아 해군은 큰 타격을 입었고 그리스는 이듬해 전쟁의 주도권을 잡았다.' },
  { year: '479', title: '플라타이아이 전투와 미칼레 전투', era: 'persian', background: '살라미스 이후에도 페르시아 육군과 함대의 전력은 남아 있었다.', event: '그리스 연합군이 본토의 플라타이아이와 소아시아 연안의 미칼레에서 싸웠다.', result: '그리스 측이 두 전투에서 승리했다.', significance: '페르시아의 본토 침공을 막은 뒤 에게해와 소아시아 연안의 방어가 새 과제가 되었다.' },
  { year: '478/477', title: '델로스 동맹 결성', era: 'delian', background: '에게해와 소아시아 연안의 폴리스는 페르시아의 재침입에 대비할 필요가 있었다.', event: '아테네와 아리스티데스가 중심이 되어 해상 동맹을 결성했다.', result: '회원국은 함선이나 자금을 냈고 델로스에 공동 금고를 두었다.', significance: '공동 방어의 틀은 아테네가 에게해의 영향력을 확대하는 기반이 되었다.' },
  { year: '454', title: '델로스 동맹의 본부와 금고 이전', era: 'delian', background: '동맹 운영에서 아테네의 영향력이 커지고 있었다.', event: '델로스에 있던 공동 금고와 동맹 운영의 중심이 아테네로 옮겨갔다.', result: '아테네가 동맹 자원에 행사하는 영향력이 강해졌다.', significance: '금고 이전은 동맹국의 자율성이 약해지고 아테네의 지배가 강해지는 흐름을 보여준다.' },
  { year: '431', title: '펠로폰네소스 전쟁 발발', era: 'peloponnesian', background: '아테네의 성장에 스파르타가 경계심을 품었고, 케르키라 등을 둘러싼 갈등이 쌓였다.', event: '아테네와 스파르타를 중심으로 한 두 연합이 전쟁에 들어갔다.', result: '아르키다모스 전쟁이 약 10년간 이어졌다.', significance: '외부 위협에 함께 맞섰던 폴리스들이 세력 갈등으로 서로 싸우게 되었다.' },
  { year: '421', title: '니키아스 평화조약', era: 'peloponnesian', background: '양측은 장기간의 전쟁으로 소모가 컸다.', event: '아테네와 스파르타가 평화조약을 체결했다.', result: '첫 전쟁기는 끝났으나 동맹과 이해관계의 갈등은 계속됐다.', significance: '이 불안정한 휴전기에 아테네는 시칠리아로 원정을 떠났다.' },
  { year: '415~413', title: '아테네의 시칠리아 원정', era: 'peloponnesian', background: '니키아스 평화조약 이후에도 아테네와 스파르타 진영의 긴장은 남아 있었다.', event: '아테네가 시칠리아에 대규모 원정군을 보냈다.', result: '원정이 실패해 아테네가 함선과 병력을 크게 잃었다.', significance: '전쟁이 재개될 무렵 아테네의 전력이 크게 약해졌다.' },
  { year: '405', title: '아이고스포타미 해전', era: 'peloponnesian', background: '전쟁 말기에 양측은 해상 주도권을 두고 겨루었다.', event: '스파르타 측 함대와 아테네 함대가 헬레스폰토스에서 맞섰다.', result: '스파르타가 승리하고 아테네는 주력 함대를 잃었다.', significance: '해상 보급이 어려워진 아테네는 이듬해 항복했다.' },
  { year: '404', title: '아테네의 패배와 델로스 동맹 해산', era: 'peloponnesian', background: '아테네는 함대를 잃고 스파르타의 압박을 받았다.', event: '아테네가 스파르타에 항복했다.', result: '스파르타가 승리하고 델로스 동맹이 해산됐다.', significance: '장기전으로 여러 폴리스가 약화됐고 그리스 세계의 주도권은 스파르타 쪽으로 기울었다.' },
]

export const causalFlow = [
  '페르시아의 위협', '그리스 폴리스의 협력', '페르시아 전쟁에서의 승리', '델로스 동맹 결성',
  '아테네의 세력 확대', '스파르타의 견제와 동맹국의 불만', '펠로폰네소스 전쟁', '아테네의 패배',
]
