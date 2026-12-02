export const persianTopics = [
  { title: '이오니아 반란', summary: '기원전 499~494년 · 전쟁의 발단', detail: '페르시아의 지배를 받던 밀레토스의 아리스타고라스가 반란을 주도했다. 아테네와 에레트리아가 지원했으나 페르시아가 반란을 진압했다. 그 과정에서 그리스 본토의 폴리스들과 페르시아의 갈등이 커졌다.' },
  { title: '페르시아 제국', summary: '키루스 2세 · 다리우스 1세 · 크세르크세스 1세', detail: '키루스 2세가 기틀을 닦은 아케메네스 왕조는 소아시아까지 세력을 넓혔다. 이오니아의 그리스 도시들은 페르시아 지배 아래 들어갔다. 다리우스 1세 시기에 반란과 두 차례 원정이 있었고, 뒤를 이은 크세르크세스 1세가 새 원정을 이끌었다.' },
  { title: '1차 원정', summary: '기원전 492년 · 트라키아', detail: '다리우스 1세 치하에 마르도니오스가 트라키아 일대를 원정했다. 페르시아는 북부에서 영향력을 넓혔으나 함대가 폭풍으로 피해를 입었다.' },
  { title: '2차 원정', summary: '기원전 490년 · 마라톤', detail: '페르시아가 에레트리아를 함락하고 마라톤에 상륙했다. 아테네와 플라타이아이 측이 페르시아군을 물리쳤다.' },
  { title: '3차 원정', summary: '기원전 480~479년 · 그리스의 공동 방어', detail: '크세르크세스 1세의 침공에 맞서 여러 폴리스가 연합했다. 테르모필레와 아르테미시움에서 시작된 공동 방어는 살라미스를 거쳐 플라타이아이와 미칼레에서의 승리로 이어졌다.' },
]

type Place = {
  name: string
  lng: number
  lat: number
  kind: 'polis' | 'persia' | 'battle'
  description: string
  battle?: { year: string; sides: string; result: string; meaning: string }
}

export const mapPlaces: readonly Place[] = [
  { name: '아테네', lng: 23.73, lat: 37.98, kind: 'polis', description: '이오니아 반란을 지원했다. 마라톤 전투 이후 함선을 늘려 그리스 연합 함대의 주요 전력이 되었다.' },
  { name: '스파르타', lng: 22.43, lat: 37.08, kind: 'polis', description: '그리스 연합의 육상 방어를 이끌었다. 스파르타 왕 레오니다스가 테르모필레 전투에 참여했다.' },
  { name: '밀레토스', lng: 27.28, lat: 37.53, kind: 'persia', description: '이오니아의 그리스 도시. 페르시아 지배 아래 있던 밀레토스의 아리스타고라스가 기원전 499년 반란을 주도했다.' },
  { name: '이오니아 지방', lng: 27.08, lat: 38.23, kind: 'persia', description: '지점은 소아시아 서부의 이오니아 연안을 가리킨다. 이 지역의 그리스 도시들은 페르시아 지배에 저항했다.' },
  { name: '에레트리아', lng: 23.80, lat: 38.39, kind: 'polis', description: '아테네와 함께 이오니아 반란을 지원했다. 기원전 490년에 페르시아군에 함락되었다.' },
  { name: '마라톤', lng: 23.98, lat: 38.12, kind: 'battle', description: '아테네 북동쪽 해안의 평원.', battle: { year: '490', sides: '아테네·플라타이아이 대 페르시아', result: '아테네 측 승리', meaning: '다리우스 치하의 원정에서 아테네에 대한 침공을 막았다.' } },
  { name: '테르모필레', lng: 22.54, lat: 38.80, kind: 'battle', description: '그리스 중부로 통하는 좁은 육상 통로.', battle: { year: '480', sides: '레오니다스와 그리스 연합군 대 페르시아', result: '페르시아가 통로 장악', meaning: '남진을 막던 육상 전선이 무너지며 연합 함대도 철수했다.' } },
  { name: '아르테미시움', lng: 23.32, lat: 39.06, kind: 'battle', description: '에우보이아섬 북단의 해역.', battle: { year: '480', sides: '그리스 연합 함대 대 페르시아 함대', result: '여러 차례 교전 후 그리스 함대 철수', meaning: '테르모필레와 연계된 해상 방어였으며 함대는 이후 살라미스에 모였다.' } },
  { name: '살라미스', lng: 23.56, lat: 37.96, kind: 'battle', description: '아테네 서쪽 살라미스섬과 본토 사이의 해협.', battle: { year: '480', sides: '아테네 함선이 참여한 그리스 연합 함대 대 페르시아 함대', result: '그리스 연합 함대 승리', meaning: '아테네가 미리 키운 해군력이 연합군의 승리에 기여했다.' } },
  { name: '플라타이아이', lng: 23.28, lat: 38.22, kind: 'battle', description: '아테네 북서쪽 보이오티아의 도시.', battle: { year: '479', sides: '스파르타 등이 참여한 그리스 연합군 대 페르시아군', result: '그리스 연합군 승리', meaning: '그리스 본토에서 페르시아의 육상 침공을 막았다.' } },
  { name: '미칼레', lng: 27.12, lat: 37.66, kind: 'battle', description: '사모스섬 맞은편 소아시아 연안.', battle: { year: '479', sides: '그리스 연합군 대 페르시아군', result: '그리스 연합군 승리', meaning: '소아시아 그리스 도시들이 페르시아의 지배에서 벗어나는 계기가 되었다.' } },
]

export const citizenChoices = [
  { label: '은광 수익을 활용하여 삼단노선을 건조한다.', gain: '공동 방어에 사용할 해상 전력을 미리 확보할 수 있다.', cost: '건조와 유지에 자원이 들고, 수익을 바로 나눌 수 없다.' },
  { label: '은광 수익을 시민들에게 분배한다.', gain: '시민들이 수익을 당장 생활에 쓸 수 있다.', cost: '함선 건조에 쓸 공동 재원이 줄어든다.' },
  { label: '향후 위기에 대비하여 자금을 보관한다.', gain: '위기의 성격을 파악한 뒤 자금을 배분할 여지가 생긴다.', cost: '침공이 임박한 뒤에는 함선을 건조하고 인력을 준비할 시간이 부족할 수 있다.' },
]
