type Work = {
  title: string
  description: string
  subtitle?: string
  parts?: readonly Work[]
}

type Author = {
  name: string
  pages: string
  works: readonly Work[]
  context?: string
}

export const literature = {
  epic: {
    pages: '21–22',
    intro: '트로이 전쟁과 귀환 이야기에서 신들의 계보와 농사짓는 일상의 교훈까지, 서사시가 다룬 세계를 살펴보세요.',
    authors: [
      {
        name: '호메로스', pages: '21', works: [
          { title: '일리아스', subtitle: '트로이 전쟁 중', description: '그리스 원정군이 트로이를 포위한 10년째의 약 50일을 다룹니다. 트로이 전쟁에 관한 구전 전승을 담은 서사시입니다.' },
          { title: '오디세이아', subtitle: '트로이 전쟁 이후', description: '트로이 전쟁이 끝난 뒤 오디세우스가 고향으로 돌아가는 여정을 다룹니다.' },
        ],
      },
      {
        name: '헤시오도스', pages: '22', works: [
          { title: '신통기', subtitle: '신들의 계보', description: '신들의 탄생과 계보, 신들이 지닌 성격과 힘에 관한 전승을 모아 엮은 작품입니다.' },
          { title: '일과 나날', subtitle: '노동과 나날들', description: '판도라와 인간의 불행에 관한 이야기와 함께 농사철, 노동, 일상생활에 관한 교훈을 전합니다.' },
        ],
      },
    ],
  },
  history: {
    pages: '24–27',
    intro: '두 권의 《역사》는 제목이 같지만 다루는 전쟁이 다릅니다. 저자와 전쟁을 함께 살펴보세요.',
    authors: [
      {
        name: '헤로도토스', context: '페르시아 전쟁', pages: '24–25', works: [
          { title: '역사', description: '그리스인과 페르시아인이 왜 전쟁을 벌였는지 탐구합니다. 직접 방문해 얻은 자료와 여러 지역의 전승을 함께 살펴 서술했습니다.' },
        ],
      },
      {
        name: '투키디데스', context: '펠로폰네소스 전쟁', pages: '26–27', works: [
          { title: '역사', description: '아테네와 펠로폰네소스 세력 사이에 벌어진 전쟁의 전개를 기록합니다. 직접적인 계기와 아테네의 세력 확대를 두려워한 스파르타의 근본적인 동기를 구분합니다.' },
        ],
      },
      {
        name: '크세노폰', pages: '24', works: [
          { title: '아나바시스', description: '고대 그리스의 장군이자 작가인 크세노폰이 쓴 전 7권의 역사·군사 기록물로, 페르시아 내전에 참전했다가 적진에 고립된 그리스 용병 1만 명의 생환 여정을 다룹니다' },
        ],
      },
    ],
  },
  tragedy: {
    pages: '28–31',
    intro: '입에서 입으로 전해지던 신화가 연극의 소재가 되었습니다. 아테네에서는 축제의 연극 경연을 중심으로 극문학이 발달했습니다.',
    authors: [
      {
        name: '아이스킬로스', pages: '29', works: [
          { title: '페르시아인들', description: '살라미스 해전의 패배 소식이 페르시아 왕실에 전해지고, 왕실과 합창대가 전쟁의 희생을 애도합니다.' },
          {
            title: '오레스테이아', subtitle: '3부작', description: '아가멤논의 귀환에서 시작된 가족의 복수가 오레스테스의 재판으로 이어집니다.',
            parts: [
              { title: '아가멤논', description: '미케네의 왕 아가멤논이 트로이 전쟁에서 돌아온 뒤 아내 클리타임네스트라에게 살해됩니다.' },
              { title: '제주를 바치는 여인들', description: '아가멤논의 아들 오레스테스가 아버지의 원수를 갚기 위해 어머니 클리타임네스트라를 죽이고 고뇌합니다.' },
              { title: '자비로운 여신들', description: '복수의 여신 에리니에스가 오레스테스를 쫓고, 그의 행위는 재판에 부쳐집니다.' },
            ],
          },
        ],
      },
      {
        name: '소포클레스', pages: '30', works: [
          { title: '안티고네', description: '안티고네는 크레온의 명령을 어기고 오빠의 장례를 치르려 합니다. 왕의 명령과 죽은 가족에 대한 의무가 충돌합니다.' },
          { title: '오이디푸스 티라노스', description: '테베의 왕 오이디푸스가 도시에 닥친 재앙의 원인을 추적하다가 자신의 출생과 과거에 얽힌 진실을 알게 됩니다.' },
          { title: '콜로노스의 오이디푸스', description: '테베를 떠난 오이디푸스가 콜로노스에 이르러 비극적인 생애의 마지막을 맞습니다.' },
        ],
      },
      {
        name: '에우리피데스', pages: '31', works: [
          { title: '메데이아', description: '이아손에게 버림받은 메데이아가 복수를 결심합니다. 배신을 겪은 인물의 심리와 선택을 중심에 둔 비극입니다.' },
          { title: '트로이의 여인들', description: '트로이가 함락된 뒤 헤카베를 비롯한 트로이 여성들이 포로가 됩니다. 패전이 그들의 삶에 남긴 고통을 그립니다.' },
          { title: '아울리스의 이피게네이아', description: '그리스군이 트로이로 떠나려는 때, 아가멤논의 딸 이피게네이아가 출항을 위한 제물로 바쳐질 위기에 놓입니다.' },
          { title: '타우리케의 이피게네이아', description: '타우리케에서 남동생 오레스테스와 다시 만난 이피게네이아가 그와 함께 그곳을 탈출합니다.' },
        ],
      },
    ],
  },
} satisfies Record<string, { pages: string; intro: string; authors: readonly Author[] }>

export type { Author, Work }

export const columnOrders = [
  { id: 'doric', name: '도리아', temple: '파르테논 신전', pages: '35–36', feature: '평평한 판과 둥글게 퍼지는 받침이 어우러진 간결한 기둥 머리입니다.' },
  { id: 'ionic', name: '이오니아', temple: '에레크테이온 신전', pages: '37–38', feature: '기둥 머리 양쪽에서 안쪽으로 말려 들어가는 소용돌이 장식이 보입니다.' },
  { id: 'corinthian', name: '코린트', temple: '올림피아 제우스 신전', pages: '39', feature: '기둥 머리를 겹겹의 잎사귀로 장식했습니다. 강의안의 예시는 아테네의 올림피에이온입니다.' },
] as const

export type ColumnOrder = typeof columnOrders[number]['id']
