// 1. 피부 타입별 상세 데이터
const SKIN_DATA = {
  oily: {
    name: "지성 (Oily)",
    keyword: "과다 피지 · 모공 케어 · 산뜻한 수분감",
    description:
      "세안 후 1~2시간 내에 얼굴 전체에 유분기가 올라오고 T존 모공이 넓어 보이기 쉬운 타입입니다. 리치한 크림 대신 BHA·나이아신아마이드·수분 젤 위주로 유수분 밸런스를 맞춰야 합니다.",
    signs: [
      "오후가 되면 이마와 코 주변이 번들거리고 기름종이가 자주 필요하다.",
      "피지가 모공을 막아 블랙헤드나 화이트헤드가 쉽게 생긴다.",
      "무거운 로션이나 크림을 바르면 답답하고 좁쌀 트러블이 올라온다."
    ],
    products: [
      {
        step: "STEP 1 · 약산성/피지 클렌저",
        name: "라로슈포제 에빠끌라 퓨리파잉 포밍 젤",
        ingredient: "징크 PCA · 온천수",
        reason: "과잉 피지와 노폐물을 깔끔하게 세정하면서도 피부 장벽을 과도하게 벗겨내지 않습니다."
      },
      {
        step: "STEP 2 · 피지·진정 토너",
        name: "아누아 어성초 77 수딩 토너",
        ingredient: "어성초 추출물 · 판테놀",
        reason: "면도 후 달아오른 피부를 빠르게 진정시키고 번들거림 없이 수분만 공급합니다."
      },
      {
        step: "STEP 3 · 오일프리 수분 젤 크림",
        name: "닥터지 레드 블레미쉬 클리어 수딩 크림",
        ingredient: "10-시카 콤플렉스 · 나이아신아마이드",
        reason: "유분감이 거의 없는 젤 텍스처로 남성 지성 피부의 데일리 보습제로 활용도가 높습니다."
      }
    ]
  },

  dry: {
    name: "건성 (Dry)",
    keyword: "유수분 부족 · 각질 부각 · 장벽 보습",
    description:
      "피지 분비량이 적어 세안 직후 얼굴이 심하게 당기고, 입가나 볼 주변에 하얀 각질이 일어나기 쉬운 타입입니다. 세라마이드·판테놀 성분의 보습막을 탄탄하게 씌워야 합니다.",
    signs: [
      "세안 후 스킨케어를 바로 하지 않으면 피부가 찢어질 듯 당긴다.",
      "환절기나 겨울철에 코 옆, 입 주변 각질이 두드러진다.",
      "면도 후 피부가 쉽게 거칠어지고 잔주름이 눈에 띈다."
    ],
    products: [
      {
        step: "STEP 1 · 저자극 보습 클렌저",
        name: "라운드랩 1025 독도 클렌저",
        ingredient: "약산성 포뮬러 · 판테놀",
        reason: "세안 후에도 수분막을 남겨 건성 피부의 속당김을 최소화합니다."
      },
      {
        step: "STEP 2 · 고보습 장벽 에센스",
        name: "에스트라 아토베리어365 하이드로 에센스",
        ingredient: "천연보습인자(NMF) · 아미노산",
        reason: "메마른 각질층 깊숙이 수분을 채워 다음 단계 크림의 흡수력을 높입니다."
      },
      {
        step: "STEP 3 · 세라마이드 장벽 크림",
        name: "에스트라 아토베리어365 크림",
        ingredient: "고밀도 세라마이드 · 콜레스테롤 · 지방산",
        reason: "무너진 피부 지질 구조를 복구해 하루 종일 수분 증발을 막아줍니다."
      }
    ]
  },

  dehydrated: {
    name: "수부지 (수분 부족형 지성)",
    keyword: "겉번들 속당김 · 레이어링 보습 · 진정",
    description:
      "20~30대 남성에게 가장 흔한 타입으로, 피부 속 수분이 부족해 이를 보호하려고 피지가 과다 분비되는 상태입니다. 가벼운 수분 세럼을 여러 번 레이어링하는 것이 핵심입니다.",
    signs: [
      "겉은 기름이 도는데 세안 직후나 실내 히터/에어컨 아래에서는 속이 당긴다.",
      "유분기가 많은 크림을 바르면 트러블이 나고, 안 바르면 각질과 피지가 동시에 생긴다.",
      "수면 부족이나 음주 다음 날 피부 결이 급격히 푸석해진다."
    ],
    products: [
      {
        step: "STEP 1 · 수분 유지 약산성 폼",
        name: "토리든 다이브인 저분자 히알루론산 클렌징 폼",
        ingredient: "5D 복합 히알루론산 · 아미노산 계면활성제",
        reason: "노폐물만 부드럽게 제거해 세안 직후 발생하는 속건조를 줄여줍니다."
      },
      {
        step: "STEP 2 · 속수분 충전 세럼",
        name: "토리든 다이브인 저분자 히알루론산 세럼",
        ingredient: "저분자 히알루론산 · D-판테놀",
        reason: "끈적임 없이 피부 속까지 빠르게 흡수되어 수부지 피부의 수분 밀도를 높입니다."
      },
      {
        step: "STEP 3 · 산뜻한 수분 보호막 크림",
        name: "라운드랩 자작나무 수분 크림",
        ingredient: "자작나무 수액 · 비타 히알루론산",
        reason: "수분 캡슐이 터지면서 유분감 없이 촉촉한 보습막만 깔끔하게 남깁니다."
      }
    ]
  },

  combination: {
    name: "복합성 (Combination)",
    keyword: "T존 유분 · U존 건조 · 부위별 밸런싱",
    description:
      "이마와 코(T존)는 피지 분비가 활발해 번들거리지만, 양볼과 턱선(U존)은 건조하거나 당기는 이중적인 피부 타입입니다. 부위별로 바르는 양을 조절하는 전략이 필요합니다.",
    signs: [
      "코와 이마에는 블랙헤드와 유분이 많지만 볼은 당기거나 각질이 생긴다.",
      "계절에 따라 지성에 가까워졌다가 건성에 가까워지는 편차가 크다.",
      "T존에는 얇게, U존에는 한 번 더 덧바를 때 피부 컨디션이 가장 좋다."
    ],
    products: [
      {
        step: "STEP 1 · 밸런싱 젤 클렌저",
        name: "비플레인 녹두 약산성 클렌징 폼",
        ingredient: "녹두 추출물 · 녹차 파우더",
        reason: "T존의 모공 노폐물은 정돈하면서 U존의 수분은 지켜주는 균형 잡힌 세안제입니다."
      },
      {
        step: "STEP 2 · 결 정돈 수분 토너",
        name: "라운드랩 1025 독도 토너",
        ingredient: "울릉도 해양심층수 · 프로테아제",
        reason: "자극 없이 묵은 각질을 부드럽게 정돈해 부위별 유수분 편차를 줄여줍니다."
      },
      {
        step: "STEP 3 · 부위별 조절 로션",
        name: "피지오겔 DMT 데일리 모이스쳐 테라피 로션",
        ingredient: "바이오미믹 테크놀로지 · 스쿠알란",
        reason: "T존에는 소량, 건조한 볼에는 한 번 더 레이어링하기 좋은 가벼운 로션 제형입니다."
      }
    ]
  }
};

// 2. 핵심 화장품 성분 10선 & 대표 유명 제품 데이터
const INGREDIENTS_DATA = [
  {
    name: "BHA (바하 · 살리실산)",
    en: "Beta Hydroxy Acid",
    fit: "지성 · 블랙헤드 · 모공 피지 추천",
    desc: "지용성 각질 제거 성분으로 모공 속 피지와 기름을 녹여 블랙헤드, 화이트헤드, 좁쌀 트러블 예방에 탁월합니다.",
    tip: "주의: 매일 고함량 사용 시 건조해질 수 있으니 주 2~3회 저녁에 사용하고 보습제를 충분히 발라주세요.",
    famousProducts: [
      "폴라초이스 스킨 퍼펙팅 2% 바하 리퀴드 엑스폴리언트",
      "코스알엑스 원스텝 오리지널 클리어 패드",
      "라로슈포제 에빠끌라 듀오(+) 엠 크림"
    ]
  },
  {
    name: "PHA (파하 · 글루코노락톤)",
    en: "Poly Hydroxy Acid",
    fit: "민감성 · 수부지 · 데일리 각질 정돈 추천",
    desc: "BHA·AHA보다 분자 크기가 커 피부에 천천히 흡수되며, 수분을 끌어당기면서 묵은 각질만 순하게 녹여내는 차세대 필링 성분입니다.",
    tip: "팁: 면도 때문에 피부가 예민해 BHA가 따가운 남성에게 데일리 각질 토너로 가장 무난합니다.",
    famousProducts: [
      "라운드랩 1025 독도 토너 (프로테아제·저자극 각질 케어)",
      "토리든 밸런스풀 시카 토너 패드 (LHA·PHA 함유)",
      "썸바이미 아하 바하 파하 30데이즈 미라클 토너"
    ]
  },
  {
    name: "판테놀 (비타민 B5)",
    en: "Panthenol / D-Panthenol",
    fit: "수부지 · 건성 · 면도 자극 피부 추천",
    desc: "피부에 흡수되면 비타민 B5로 전환되어 수분을 끌어당기고 손상된 피부 장벽 회복을 돕는 대표적인 보습·진정 성분입니다.",
    tip: "팁: 자극이 거의 없어 어떤 성분과도 궁합이 좋으며, 면도 직후 진정 루틴에 특히 효과적입니다.",
    famousProducts: [
      "라로슈포제 시카플라스트 밤 B5+ (판테놀 5% 함유)",
      "토리든 다이브인 저분자 히알루론산 수딩 크림",
      "본셉 디판테놀 동결건조 더블샷 앰플 키트 (다이소)"
    ]
  },
  {
    name: "시카 (병풀추출물 · TECA)",
    en: "Centella Asiatica",
    fit: "민감성 · 붉은기 · 트러블 진정 추천",
    desc: "마데카소사이드·아시아티코사이드 등 병풀의 핵심 성분이 외부 자극으로 예민해진 피부의 붉은기를 가라앉히고 진정을 돕습니다.",
    tip: "팁: 운동 후 열감이 올랐을 때나 트러블이 올라오기 시작할 때 시카 젤·크림을 바르면 진정 속도가 빠릅니다.",
    famousProducts: [
      "닥터지 레드 블레미쉬 클리어 수딩 크림",
      "메디힐 마데카소사이드 흔적 리페어 세럼",
      "마데카21 테카 솔루션 수딩 크림 (다이소)"
    ]
  },
  {
    name: "레티놀 (비타민 A)",
    en: "Retinol",
    fit: "모공 탄력 · 피부 결 · 30대 안티에이징 추천",
    desc: "피부 턴오버 주기를 촉진하고 콜라겐 생성을 도와 넓어진 모공 탄력, 잔주름, 거친 피부 결을 개선하는 강력한 기능성 성분입니다.",
    tip: "주의: 빛과 열에 약하므로 밤에만 바르고, 다음 날 아침 선크림을 반드시 발라야 합니다. 저함량부터 격일로 적응하세요.",
    famousProducts: [
      "이니스프리 레티놀 시카 흔적 앰플",
      "아이오페 레티놀 슈퍼 바운스 세럼",
      "본셉 레티놀 2500 IU 링클샷 퍼펙터 (다이소)"
    ]
  },
  {
    name: "나이아신아마이드",
    en: "Niacinamide (Vitamin B3)",
    fit: "지성 · 피지 조절 · 잡티/칙칙함 추천",
    desc: "과도한 피지 분비를 조절해 번들거림을 줄여주고, 트러블이 지나간 자리의 칙칙한 색소 침착 완화와 미백 기능성에 도움을 줍니다.",
    tip: "팁: 레티놀이나 히알루론산과 함께 쓰면 자극은 줄이고 피지·톤 개선 시너지를 낼 수 있습니다.",
    famousProducts: [
      "디오디너리 나이아신아마이드 10% + 징크 1%",
      "넘버즈인 5번 글루타치온 씨 흔적 앰플",
      "아누아 나이아신아마이드 10% + TXA 4% 세럼"
    ]
  },
  {
    name: "저분자 히알루론산",
    en: "Low-Molecular Hyaluronic Acid",
    fit: "모든 피부 · 속건조(수부지) 필수",
    desc: "자기 무게의 수백 배에 달하는 수분을 끌어당기는 성분으로, 분자 크기를 작게 쪼개 피부 겉돌음 없이 속수분을 채워줍니다.",
    tip: "팁: 히알루론산 세럼을 바른 뒤 수분이 날아가지 않도록 마지막에 크림으로 덮어주어야 효과가 유지됩니다.",
    famousProducts: [
      "토리든 다이브인 저분자 히알루론산 세럼",
      "웰라쥬 리얼 히알루로닉 블루 100 앰플",
      "더랩 바이 블랑두 클리어 히알 물광 부스터 앰플 (다이소)"
    ]
  },
  {
    name: "세라마이드",
    en: "Ceramide NP / AP / EOP",
    fit: "건성 · 무너진 피부 장벽 · 각질 피부 추천",
    desc: "피부 각질층 세포 사이를 메우는 지질의 50% 이상을 차지하는 핵심 성분으로, 수분 증발을 막고 외부 유해 물질을 차단합니다.",
    tip: "팁: 찬 바람을 맞거나 세안 후 피부가 따가울 때 세라마이드·콜레스테롤·지방산 배합 크림을 바르면 장벽이 빠르게 회복됩니다.",
    famousProducts: [
      "에스트라 아토베리어365 크림",
      "일리윤 세라마이드 아토 집중 크림",
      "바이리얼베리어 세라베이스 모이스처라이징 크림 (다이소)"
    ]
  },
  {
    name: "비타민 C (순수 비타민 · 유도체)",
    en: "Ascorbic Acid / Vitamin C Derivatives",
    fit: "칙칙한 안색 · 자외선 손상 · 잡티 케어 추천",
    desc: "강력한 항산화 작용으로 자외선으로 인한 피부 산화를 막고, 멜라닌 생성을 억제해 맑고 균일한 피부 톤으로 가꿔줍니다.",
    tip: "주의: 고함량 순수 비타민 C는 각질 제거제(AHA/BHA)나 레티놀과 동시에 바르면 따가울 수 있으니 아침·저녁으로 나누어 쓰세요.",
    famousProducts: [
      "구달 청귤 비타C 잡티 케어 세럼",
      "미샤 비타씨플러스 잡티씨 탄력 앰플",
      "본셉 비타씨 동결건조 더블샷 앰플 키트 (다이소)"
    ]
  },
  {
    name: "PDRN (소듐디엔에이)",
    en: "Polydeoxyribonucleotide",
    fit: "피부 재생 · 푸석한 결 · 탄력 저하 추천",
    desc: "연어 또는 산삼·식물 유래 DNA 조각 성분으로, 지치고 손상된 피부의 컨디션 회복과 탄력·광채 개선을 돕는 최신 트렌드 성분입니다.",
    tip: "팁: 미세 스피큘(리들샷)이나 보습 크림과 함께 사용하면 피부 결 정돈과 속광 케어 체감이 높습니다.",
    famousProducts: [
      "리쥬란 힐러 턴오버 앰플",
      "아누아 피디알엔 히알루론산 캡슐 100 세럼",
      "VT PDRN 광채 토너 · 크림 (다이소)"
    ]
  }
];

// 3. 다이소 입문자용 피부 고민별 3단계 가성비 코스 (총 15,000원 이내 구성)
const DAISO_COURSES = [
  {
    tag: "COURSE 01 · 수부지·속건조",
    budget: "총 15,000원 구성",
    title: "겉번들 속당김 해결 수분 레이어링 코스",
    desc: "유분기는 줄이고 저분자 히알루론산과 시카 수분막으로 속수분만 꽉 채우는 입문 조합입니다.",
    steps: [
      { step: "STEP 1 · 토너", name: "VT PDRN 광채 토너 (200ml · 5,000원)" },
      { step: "STEP 2 · 앰플", name: "더랩 바이 블랑두 클리어 히알 물광 부스터 앰플 (5,000원)" },
      { step: "STEP 3 · 수분크림", name: "더랩 바이 블랑두 클리어 히알 물광 크림 (5,000원)" }
    ]
  },
  {
    tag: "COURSE 02 · 트러블·면도 진정",
    budget: "총 13,000원 구성",
    title: "붉은기·예민 피부 진정 장벽 코스",
    desc: "면도 자극이나 잦은 트러블로 달아오른 피부를 병풀(TECA)·티트리·판테놀로 빠르게 진정시킵니다.",
    steps: [
      { step: "STEP 1 · 미스트 토너", name: "마데카21 테카 솔루션 수딩 미스트 토너 (3,000원)" },
      { step: "STEP 2 · 스팟 세럼", name: "어퓨 티트리 스팟 세럼 (5,000원)" },
      { step: "STEP 3 · 진정크림", name: "마데카21 테카 솔루션 수딩 크림 (5,000원)" }
    ]
  },
  {
    tag: "COURSE 03 · 모공·피부결 케어",
    budget: "총 13,000원 구성",
    title: "넓어진 모공·거친 피부결 나이트 집중 코스",
    desc: "모공 탄력과 피부 결 정돈에 특화된 그린토마토·리들샷·저함량 레티놀을 부담 없이 입문하는 저녁 루틴입니다.",
    steps: [
      { step: "STEP 1 · 부스터", name: "VT 리들샷 100 페이셜 부스팅 퍼스트 앰플 6개입 (3,000원)" },
      { step: "STEP 2 · 모공 앰플", name: "성분에디터 그린토마토 포어 앰플 (5,000원)" },
      { step: "STEP 3 · 나이트 크림", name: "본셉 레티놀 2500 IU 링클샷 퍼펙터 (5,000원)" }
    ]
  }
];

// 4. 카테고리별 다이소 인기 스킨케어 10선 (총 40개)
const DAISO_BY_CATEGORY = {
  toner: [
    { rank: "01", name: "VT PDRN 광채 토너 (200ml)", price: "5,000원", desc: "식물성 산삼 유래 PDRN과 나이아신아마이드를 담은 대용량 토너로 푸석한 피부 결 정돈과 윤기 케어에 인기가 높습니다.", fit: "추천: 모든 피부 · 칙칙한 피부 결" },
    { rank: "02", name: "마데카21 테카 솔루션 수딩 미스트 토너", price: "3,000원", desc: "병풀 핵심 성분을 담아 세안 직후나 면도 후 뿌려서 빠르게 열감을 식히기 좋은 가성비 미스트 토너입니다.", fit: "추천: 민감성 · 면도 후 진정" },
    { rank: "03", name: "닥터오라클 큐어소나 리커버링 밸런싱 토너", price: "5,000원", desc: "무너진 피부 유수분 밸런스와 약산성 pH 회복을 돕는 저자극 워터 토너로 닦토·흡토 모두 무난합니다.", fit: "추천: 수부지 · 복합성 피부" },
    { rank: "04", name: "마미케어 바다포도 스킨팩 (80매)", price: "5,000원", desc: "냉장 보관 후 아침이나 운동 후 양볼과 이마에 3분간 얹어 피부 온도를 낮추고 모공 수렴을 돕는 대용량 스킨팩입니다.", fit: "추천: 열감 많은 지성 · 모공 고민" },
    { rank: "05", name: "미모 바이 마몽드 로즈 하이드레이팅 토너", price: "3,000원", desc: "다마스크 장미수 성분이 산뜻하게 수분을 채워주어 끈적임 없이 가벼운 데일리 토너를 찾는 분에게 적합합니다.", fit: "추천: 가벼운 수분감을 원하는 입문자" },
    { rank: "06", name: "메디필 물톡스 광채 보습 패드", price: "3,000원", desc: "에센스가 듬뿍 적셔진 패드로 세안 후 잔여 노폐물과 들뜬 각질을 부드럽게 정돈해 줍니다.", fit: "추천: 각질 부각 · 거친 피부 결" },
    { rank: "07", name: "VT 리들샷 에센스 패드 (8매)", price: "2,000원", desc: "휴대용 파우치 형태로 여행이나 헬스장 운동 후 각질 정돈과 유효 성분 흡수 부스팅을 한 번에 해결할 수 있습니다.", fit: "추천: 헬스장·여행용 간편 케어" },
    { rank: "08", name: "어퓨 더퓨어 티트리 토너", price: "3,000원", desc: "티트리 잎 추출물이 과잉 피지를 산뜻하게 정돈해 번들거림이 심한 지성 피부의 첫 단계로 알맞습니다.", fit: "추천: 지성 · T존 유분 과다" },
    { rank: "09", name: "바이리얼베리어 세라베이스 토너", price: "3,000원", desc: "세라마이드와 판테놀이 배합되어 세안 직후 찢어질 듯 당기는 건성 피부에 보습막의 기초를 세워줍니다.", fit: "추천: 건성 · 환절기 속당김" },
    { rank: "10", name: "식물나라 제주 탄산수 모공 토너", price: "3,000원", desc: "청량한 사용감으로 피지와 모공 노폐물을 깔끔하게 닦아내 여름철이나 땀 흘린 뒤 사용하기 좋습니다.", fit: "추천: 산뜻한 닦토 선호 지성" }
  ],

  serum: [
    { rank: "01", name: "VT 리들샷 100 페이셜 부스팅 퍼스트 앰플 (6개입)", price: "3,000원", desc: "다이소 뷰티 대표 히트템으로, 미세 시카 스피큘이 다음 단계 보습제의 흡수율을 높이고 거친 피부 결을 매끄럽게 정돈합니다.", fit: "추천: 피부 결 정돈 · 흡수 부스터" },
    { rank: "02", name: "더랩 바이 블랑두 클리어 히알 물광 부스터 앰플", price: "5,000원", desc: "저분자 히알루론산 중심의 깔끔한 수분 앰플로 주의 성분 없이 속건조만 산뜻하게 채워줍니다.", fit: "추천: 수부지 · 순한 수분 앰플 입문" },
    { rank: "03", name: "성분에디터 그린토마토 포어 앰플", price: "5,000원", desc: "피지 과다로 늘어진 가로 모공과 탄력 저하로 처진 세로 모공을 동시에 케어하는 모공 집중 앰플입니다.", fit: "추천: 넓어진 모공 · 피지 고민" },
    { rank: "04", name: "어퓨 티트리 스팟 세럼", price: "5,000원", desc: "국소 부위 트러블과 과잉 피지를 빠르게 진정시키는 산뜻한 세럼으로 턱선·이마 트러블 관리에 유용합니다.", fit: "추천: 트러블성 · 잦은 뾰루지" },
    { rank: "05", name: "본셉 비타씨 동결건조 더블샷 앰플 키트", price: "5,000원", desc: "사용 직전 동결건조 비타민 C 캡슐을 섞어 쓰는 신선한 브라이트닝 키트로 칙칙한 피부 톤 개선에 도움을 줍니다.", fit: "추천: 칙칙한 안색 · 잡티 흔적" },
    { rank: "06", name: "본셉 디판테놀 동결건조 더블샷 앰플 키트", price: "5,000원", desc: "고순도 D-판테놀 캡슐을 녹여 쓰는 진정·장벽 앰플로 면도나 외부 자극으로 무너진 피부 컨디션을 빠르게 복구합니다.", fit: "추천: 손상 장벽 · 면도 자극 피부" },
    { rank: "07", name: "VT 리들샷 300 페이셜 부스팅 퍼스트 앰플 (6개입)", price: "3,000원", desc: "리들샷 100에 적응한 뒤 3일에 한 번 저녁에 사용하는 고강도 부스터로 집중적인 모공·결 케어를 돕습니다.", fit: "추천: 리들샷 적응자 · 집중 결 케어" },
    { rank: "08", name: "클리덤 저분자 콜라겐 팔자 앰플", price: "5,000원", desc: "일체형 어플리케이터로 입가와 눈가 등 탄력이 떨어지기 쉬운 부위에 톡톡 두드려 바르기 편한 탄력 앰플입니다.", fit: "추천: 20대 후반~30대 탄력 입문" },
    { rank: "09", name: "닥터지피유+(Dr.CPU+) 그린 카밍 앰플 키트", price: "5,000원", desc: "시카와 판테놀을 주사기형 용기에 담아 위생적으로 덜어 쓰며 예민해진 피부를 순하게 잠재워 줍니다.", fit: "추천: 민감성 · 위생적인 소분 사용" },
    { rank: "10", name: "본셉 레티놀 500 IU 세럼", price: "5,000원", desc: "낮은 함량의 레티놀로 얼굴 전체에 얇게 펴 바르며 모공 탄력과 피부 턴오버 적응을 시작하기 좋은 세럼입니다.", fit: "추천: 레티놀 초심자 · 전체 결 케어" }
  ],

  moisture: [
    { rank: "01", name: "더랩 바이 블랑두 클리어 히알 물광 크림", price: "5,000원", desc: "유분감이 적고 수분감이 풍부한 젤-크림 제형으로 지성과 수부지 남성이 사계절 부담 없이 바르기 좋습니다.", fit: "추천: 지성 · 수부지 데일리 수분크림" },
    { rank: "02", name: "동아제약 파티온 후시덤 배리어 리페어 크림", price: "5,000원", desc: "판테놀 3%와 발효 성분을 배합해 세안 후 건조하고 푸석해진 피부 장벽의 보습력을 탄탄하게 높여줍니다.", fit: "추천: 건성 · 장벽 손상 피부" },
    { rank: "03", name: "바이리얼베리어 세라베이스 모이스처라이징 크림", price: "5,000원", desc: "피부 지질 유사 세라마이드 성분이 찬 바람과 실내 난방에도 수분이 날아가지 않도록 보호막을 씌워줍니다.", fit: "추천: 건성 · 환절기 각질 부각" },
    { rank: "04", name: "VT PDRN 광채 크림 (50ml)", price: "5,000원", desc: "식물성 PDRN이 거칠어진 피부에 건강한 윤기와 보습을 채워주어 밤사이 피부가 푸석해지는 것을 막아줍니다.", fit: "추천: 푸석한 피부 · 윤기 보습" },
    { rank: "05", name: "닥터오라클 큐어소나 리커버링 릴렉싱 크림", price: "5,000원", desc: "적당한 유수분 밸런스를 갖춘 장벽 크림으로 저녁 스킨케어 마지막 단계에서 수분 잠금용으로 평가가 좋습니다.", fit: "추천: 복합성 · 나이트 수분 잠금" },
    { rank: "06", name: "본셉 비타씨 크림", price: "5,000원", desc: "비타민 C 유도체와 보습 성분을 함께 담아 보습과 톤 개선을 한 번에 챙기고 싶은 입문자에게 적합합니다.", fit: "추천: 보습 + 톤업 동시 케어" },
    { rank: "07", name: "미모 바이 마몽드 로즈 수분 젤 크림", price: "3,000원", desc: "시원한 수분 젤 제형이 피부 온도를 낮춰주며 아침 면도 후 로션 대용으로 가볍게 바르기 좋습니다.", fit: "추천: 산뜻한 젤 타입 선호 남성" },
    { rank: "08", name: "바세린 모이스처라이징 워터 크림", price: "3,000원", desc: "전통 보습 브랜드 바세린의 수분 라인으로 건조한 볼과 턱선에 넉넉히 발라 수분 증발을 차단해 줍니다.", fit: "추천: 가성비 고보습 · 건성" },
    { rank: "09", name: "植物나라 히알루론산 수분 충전 크림", price: "3,000원", desc: "끈적임 없이 빠르게 흡수되는 기본 수분 크림으로 스킨케어 단계를 최소화하고 싶은 입문자에게 알맞습니다.", fit: "추천: 스킨케어 초보자 · 기본 보습" },
    { rank: "10", name: "셀더마데일리 콜라겐 탄력 보습 크림", price: "5,000원", desc: "저분자 콜라겐과 보습 성분이 건조함으로 인한 잔주름과 탄력 저하 부위를 촉촉하게 감싸줍니다.", fit: "추천: 30대 건성 · 탄력 보습" }
  ],

  soothing: [
    { rank: "01", name: "마데카21 테카 솔루션 수딩 크림 (50ml)", price: "5,000원", desc: "동국제약 병풀 핵심 성분(TECA)을 담은 다이소 대표 진정 크림으로 붉어진 피부와 면도 후 자극 완화에 효과적입니다.", fit: "추천: 모든 피부 · 데일리 진정크림" },
    { rank: "02", name: "본셉 레티놀 2500 IU 링클샷 퍼펙터 (15ml)", price: "5,000원", desc: "고함량 순수 레티놀을 소용량 튜브에 담아 저녁에 모공·요철·주름 고민 부위만 소량 집중 케어하는 인기템입니다.", fit: "추천: 나이트 모공·요철 집중 케어" },
    { rank: "03", name: "VT 시카 슬리핑 마스크 (스틱형)", price: "3,000원", desc: "개별 스틱 포장으로 위생적이며, 잠들기 전 듬뿍 바르고 자면 밤사이 예민해진 피부를 진정시켜 줍니다.", fit: "추천: 수면 부족 · 밤사이 집중 진정" },
    { rank: "04", name: "마데카21 테카 솔루션 스팟 젤", price: "3,000원", desc: "갑자기 올라온 국소 부위 트러블 위에 콕 찍어 바르는 투명 젤 타입으로 붉은기를 빠르게 잠재웁니다.", fit: "추천: 국소 뾰루지 · 트러블 스팟" },
    { rank: "05", name: "메디필 기미 스팟 젤 크림", price: "5,000원", desc: "트러블이 가라앉은 뒤 남은 거뭇한 흔적과 잡티 부위를 집중 관리해 주는 국소 브라이트닝 크림입니다.", fit: "추천: 여드름 흔적 · 색소 침착" },
    { rank: "06", name: "어퓨 더퓨어 티트리 시카 진정 크림", price: "3,000원", desc: "티트리와 병풀 성분이 결합되어 유분기가 많으면서 붉은 트러블이 자주 올라오는 피부에 산뜻하게 맞습니다.", fit: "추천: 지성 트러블 · 피지 진정" },
    { rank: "07", name: "셀더마데일리 아줄렌 카밍 젤 크림", price: "3,000원", desc: "캐모마일 유래 아줄렌 성분이 야외 활동이나 운동 후 열이 오른 피부를 시원하게 진정시켜 줍니다.", fit: "추천: 운동 후 열감 · 자외선 자극" },
    { rank: "08", name: "VT PDRN 광채 리프팅 마스크팩 (1매)", price: "2,000원", desc: "턱선까지 감싸는 시트와 고농축 에센스가 결합되어 중요한 약속 전날 컨디션을 끌어올리기 좋습니다.", fit: "추천: 중요한 날 전날 스페셜 케어" },
    { rank: "09", name: "닥터오라클 큐어소나 시카 스팟 연고 크림", price: "5,000원", desc: "면도날에 긁히거나 각질이 일어난 예민 부위에 보호막을 형성해 외부 자극을 막아주는 진정 연고 제형입니다.", fit: "추천: 면도 상처 · 국소 예민 부위" },
    { rank: "10", name: "500원 캡슐 워시오프 팩 (어성초 / 화산송이)", price: "500원", desc: "1회용 소용량 워시오프 팩으로, 피지가 많은 날은 화산송이·진정이 필요한 날은 어성초로 골라 쓸 수 있습니다.", fit: "추천: 주 1~2회 모공·진정 딥클렌징" }
  ]
};

// 5. 피부관리에 도움이 되는 핵심 행동 6가지
const HABITS_DATA = [
  {
    num: "HABIT 01",
    title: "미온수 세안 & 60초 이내 보습",
    desc: "뜨거운 물은 피부 보호막을 무너뜨려 피지 반동을 유발합니다. 미온수로 세안한 뒤 물기가 완전히 마르기 전 1분 안에 토너와 보습제를 바르세요."
  },
  {
    num: "HABIT 02",
    title: "사계절 자외선 차단제(선크림) 습관화",
    desc: "피부 노화와 색소 침착, 모공 탄력 저하의 80% 이상은 자외선 때문입니다. 실내 창가나 흐린 날에도 외출 시 선크림은 필수입니다."
  },
  {
    num: "HABIT 03",
    title: "습식 면도 후 진정 케어 & 면도날 교체",
    desc: "면도는 피부 각질층을 함께 깎아내는 과정입니다. 쉐이빙 폼을 충분히 사용하고, 알코올 애프터쉐이브 대신 판테놀·시카 보습제로 진정하세요."
  },
  {
    num: "HABIT 04",
    title: "베개 커버 주 1회 세탁 & 손 접촉 줄이기",
    desc: "턱선과 볼에 반복되는 트러블은 스마트폰 액정과 베개 커버의 세균 번식이 원인인 경우가 많습니다. 무의식적으로 얼굴을 만지는 습관을 줄이세요."
  },
  {
    num: "HABIT 05",
    title: "취침 전 과잉 유분 정리 (기름종이 활용)",
    desc: "밤사이 산화되는 과잉 피지는 모공 확장과 트러블을 유발합니다. 잠들기 전 유분이 많이 올라온 부위만 기름종이로 가볍게 눌러 정리해 주세요."
  },
  {
    num: "HABIT 06",
    title: "당류·유제품 줄이기 & 분할 수분 섭취",
    desc: "혈당을 급격히 올리는 단 음료와 야식은 피지선을 자극합니다. 하루 권장량의 물을 한 번에 몰아 마시기보다 1~2시간 간격으로 나누어 마시세요."
  }
];

// 6. 기본 데일리 루틴 체크리스트
const DEFAULT_ROUTINES = [
  { id: "am-1", group: "아침 루틴 (출근·등교 전)", text: "미온수 가벼운 세안 후 토너 + 보습 크림 바르기" },
  { id: "am-2", group: "아침 루틴 (출근·등교 전)", text: "외출 15분 전 선크림 정량 바르기" },
  { id: "pm-1", group: "저녁 루틴 (귀가·운동 후)", text: "약산성 폼클렌징으로 선크림·피지 꼼꼼히 세안하기" },
  { id: "pm-2", group: "저녁 루틴 (귀가·운동 후)", text: "진정 토너 · 수분 세럼 · 보습 크림 레이어링" },
  { id: "night-1", group: "취침 전 유분·환경 관리", text: "취침 전 T존 과잉 유분 기름종이로 가볍게 정리하기" }
];

// 상태 관리
let state = {
  selectedType: localStorage.getItem("derma_selected_type") || "dehydrated",
  selectedDaisoCat: "toner",
  checkedIds: JSON.parse(localStorage.getItem("derma_checked_ids") || "[]"),
  logs: JSON.parse(localStorage.getItem("derma_logs") || "[]")
};

// DOM 참조
const diagnosisForm = document.getElementById("diagnosis-form");
const diagnosisResultEl = document.getElementById("diagnosis-result");

const tabButtons = document.querySelectorAll(".tab-btn");
const skinDetailContainer = document.getElementById("skin-detail-container");

const ingredientsGrid = document.getElementById("ingredients-grid");
const daisoCoursesGrid = document.getElementById("daiso-courses-grid");
const daisoFilterButtons = document.querySelectorAll("#daiso-course .filter-btn");
const daisoItemsGrid = document.getElementById("daiso-items-grid");

const habitsGrid = document.getElementById("habits-grid");
const routineListEl = document.getElementById("routine-list");
const resetRoutineBtn = document.getElementById("reset-routine-btn");

const heroSelectedType = document.getElementById("hero-selected-type");
const heroTypeSummary = document.getElementById("hero-type-summary");
const heroProgressText = document.getElementById("hero-progress-text");
const heroProgressBar = document.getElementById("hero-progress-bar");
const heroProgressFill = document.getElementById("hero-progress-fill");

const memoForm = document.getElementById("memo-form");
const conditionSelect = document.getElementById("condition-select");
const memoInput = document.getElementById("memo-input");
const logListEl = document.getElementById("log-list");
const saveStatusEl = document.getElementById("save-status");

// 자가진단 계산 및 결과 렌더링
function evaluateDiagnosis() {
  const freqScore = Number(diagnosisForm.querySelector('input[name="cleanserFreq"]:checked')?.value || 0);
  const typeScore = Number(diagnosisForm.querySelector('input[name="cleanserType"]:checked')?.value || 0);
  const sunScore = Number(diagnosisForm.querySelector('input[name="sunscreen"]:checked')?.value || 0);

  const selectedAfter = Array.from(
    diagnosisForm.querySelectorAll('input[name="afterProducts"]:checked')
  ).map((el) => el.value);

  let afterScore = 0;
  if (selectedAfter.includes("toner")) afterScore += 8;
  if (selectedAfter.includes("serum")) afterScore += 7;
  if (selectedAfter.includes("cream")) afterScore += 10;
  if (selectedAfter.includes("allinone") && selectedAfter.length === 1) afterScore = 15;
  afterScore = Math.min(25, afterScore);

  const totalScore = freqScore + typeScore + afterScore + sunScore;

  let level = "";
  let summary = "";
  const tips = [];

  if (totalScore >= 80) {
    level = "PRO CARE · 상위 10% 프로 관리러";
    summary = "세안부터 보습, 자외선 차단까지 기본기가 탄탄하게 잡혀 있습니다. 계절 변화와 피부 컨디션에 맞춘 기능성 성분(레티놀·나이아신아마이드 등)만 더하면 완벽합니다.";
  } else if (totalScore >= 50) {
    level = "ROUTINE BUILDER · 기본 루틴 정착기";
    summary = "기본적인 관리는 하고 있지만, 세안제 선택이나 자외선 차단·수분 레이어링 중 한두 가지 빈틈이 보입니다. 아래 항목만 보완해도 피부 결이 눈에 띄게 달라집니다.";
  } else {
    level = "STARTER · 스킨케어 입문 단계";
    summary = "피부 장벽이 외부 자극과 유수분 불균형에 그대로 노출되어 있습니다. 복잡한 제품보다 약산성 폼클렌저 + 수분크림 + 선크림 3가지만 먼저 시작해 보세요.";
  }

  if (freqScore === 0) {
    tips.push("물세안만 하면 산화 피지와 미세먼지가 남아 모공을 막습니다. 최소 저녁에는 폼클렌징을 사용하세요.");
  } else if (freqScore === 10) {
    tips.push("하루 3회 이상 잦은 세안은 피부 보호막을 벗겨내 오히려 피지 분비를 늘립니다. 아침·저녁 2회가 적당합니다.");
  }

  if (typeScore <= 15) {
    tips.push("세안 후 얼굴이 뽀득거리고 당긴다면 세정력이 너무 강한 제품입니다. 약산성 클렌저로 바꾸면 속당김과 트러블이 크게 줄어듭니다.");
  }

  if (selectedAfter.length === 0) {
    tips.push("세안 후 아무것도 바르지 않으면 수분이 급격히 증발합니다. 토너와 수분크림을 1분 이내에 발라주세요.");
  } else if (selectedAfter.includes("allinone") && selectedAfter.length === 1) {
    tips.push("올인원 제품도 간편하지만, 건조하거나 유분이 많은 부위에는 수분크림이나 세럼을 한 겹 더해 밸런스를 맞춰보세요.");
  } else if (!selectedAfter.includes("cream")) {
    tips.push("토너나 세럼만 바르면 수분이 금방 날아갑니다. 마지막 단계에 로션이나 수분크림으로 보호막을 씌워주세요.");
  }

  if (sunScore < 25) {
    tips.push("피부 노화와 모공 확장의 가장 큰 원인은 자외선입니다. 흐린 날이나 실내 창가에서도 데일리 선크림을 바르는 습관을 들이세요.");
  }

  if (tips.length === 0) {
    tips.push("현재 루틴 밸런스가 매우 훌륭합니다. 하단 데일리 트래커로 매일 컨디션 변화만 꾸준히 기록해 보세요.");
  }

  diagnosisResultEl.innerHTML = `
    <div class="score-header">
      <span class="score-badge">${level}</span>
      <span style="font-size:0.8rem; color:var(--text-muted-dark);">DIAGNOSIS REPORT</span>
    </div>
    <div class="score-number">${totalScore}<span> / 100점</span></div>
    <p class="result-summary">${summary}</p>
    <div class="feedback-box">
      <h4>맞춤 개선 포인트</h4>
      <ul class="feedback-list">
        ${tips.map((t) => `<li>${t}</li>`).join("")}
      </ul>
    </div>
  `;
}

// 피부 타입 섹션 렌더링
function renderSkinType() {
  const current = SKIN_DATA[state.selectedType];

  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.type === state.selectedType;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  heroSelectedType.textContent = `선택된 타입: ${current.name}`;
  heroTypeSummary.textContent = current.description;

  const signsHtml = current.signs.map((sign) => `<li>${sign}</li>`).join("");
  const productsHtml = current.products
    .map(
      (item) => `
      <article class="product-card">
        <div>
          <div class="product-step">${item.step}</div>
          <h4>${item.name}</h4>
          <span class="product-ingredient">${item.ingredient}</span>
        </div>
        <p>${item.reason}</p>
      </article>
    `
    )
    .join("");

  skinDetailContainer.innerHTML = `
    <div class="detail-top-grid">
      <div>
        <div class="type-title-row">
          <h3>${current.name}</h3>
          <span class="keyword-pill">${current.keyword}</span>
        </div>
        <p>${current.description}</p>
      </div>
      <div class="checklist-mini">
        <h4>자가 진단 체크포인트</h4>
        <ul>${signsHtml}</ul>
      </div>
    </div>
    <h4 class="product-section-title">${current.name} 추천 스킨케어 라인업</h4>
    <div class="product-grid">${productsHtml}</div>
  `;
}

// 핵심 성분 가이드 & 성분별 대표 제품 렌더링
function renderIngredients() {
  ingredientsGrid.innerHTML = INGREDIENTS_DATA.map(
    (ing) => `
    <article class="ingredient-card">
      <div>
        <div class="ingredient-header">
          <h3>${ing.name}</h3>
          <span class="ingredient-en">${ing.en}</span>
        </div>
        <span class="skin-fit-badge">${ing.fit}</span>
        <p>${ing.desc}</p>
        <div class="ingredient-tip">${ing.tip}</div>
      </div>
      <div class="famous-products-box">
        <div class="famous-products-title">이 성분으로 유명한 대표 제품</div>
        <ul class="famous-products-list">
          ${ing.famousProducts.map((prod) => `<li>${prod}</li>`).join("")}
        </ul>
      </div>
    </article>
  `
  ).join("");
}

// 다이소 입문자용 3단계 코스 렌더링
function renderDaisoCourses() {
  daisoCoursesGrid.innerHTML = DAISO_COURSES.map(
    (course) => `
    <article class="course-card">
      <div>
        <div class="course-top">
          <span class="course-tag">${course.tag}</span>
          <span class="course-budget">${course.budget}</span>
        </div>
        <h3>${course.title}</h3>
        <p class="course-desc">${course.desc}</p>
      </div>
      <ul class="course-steps">
        ${course.steps
          .map(
            (s) => `
          <li>
            <strong>${s.step}</strong>
            <span>${s.name}</span>
          </li>
        `
          )
          .join("")}
      </ul>
    </article>
  `
  ).join("");
}

// 카테고리별 다이소 인기 10선 렌더링
function renderDaisoItems() {
  const items = DAISO_BY_CATEGORY[state.selectedDaisoCat] || [];
  daisoItemsGrid.innerHTML = items
    .map(
      (item) => `
      <article class="daiso-item-card">
        <div>
          <div class="daiso-item-top">
            <span class="daiso-rank">BEST ${item.rank}</span>
            <span class="daiso-price">${item.price}</span>
          </div>
          <h4 style="margin-top:8px; margin-bottom:6px;">${item.name}</h4>
          <p>${item.desc}</p>
        </div>
        <div class="daiso-fit">${item.fit}</div>
      </article>
    `
    )
    .join("");
}

// 핵심 습관 렌더링
function renderHabits() {
  habitsGrid.innerHTML = HABITS_DATA.map(
    (habit) => `
    <article class="habit-card">
      <span class="habit-num">${habit.num}</span>
      <h3>${habit.title}</h3>
      <p>${habit.desc}</p>
    </article>
  `
  ).join("");
}

// 루틴 체크리스트 렌더링
function renderRoutines() {
  const groups = [...new Set(DEFAULT_ROUTINES.map((r) => r.group))];

  routineListEl.innerHTML = groups
    .map((groupName) => {
      const items = DEFAULT_ROUTINES.filter((r) => r.group === groupName);
      const itemsHtml = items
        .map((item) => {
          const isChecked = state.checkedIds.includes(item.id);
          return `
            <label class="routine-item ${isChecked ? "done" : ""}">
              <input type="checkbox" data-id="${item.id}" ${isChecked ? "checked" : ""} />
              <span>${item.text}</span>
            </label>
          `;
        })
        .join("");

      return `
        <div class="routine-group">
          <div class="routine-group-title">${groupName}</div>
          ${itemsHtml}
        </div>
      `;
    })
    .join("");

  const percent = Math.round((state.checkedIds.length / DEFAULT_ROUTINES.length) * 100);
  heroProgressText.textContent = `${percent}%`;
  heroProgressFill.style.width = `${percent}%`;
  heroProgressBar.setAttribute("aria-valuenow", String(percent));
}

// 피부 컨디션 로그 렌더링
function renderLogs() {
  if (state.logs.length === 0) {
    logListEl.innerHTML = `<li>아직 기록된 메모가 없습니다. 오늘의 피부 상태를 남겨보세요.</li>`;
    return;
  }

  logListEl.innerHTML = state.logs
    .map(
      (log) => `
      <li>
        <div class="log-meta">
          <strong>${log.condition}</strong>
          <span>${log.date}</span>
        </div>
        <div>${log.note}</div>
      </li>
    `
    )
    .join("");
}

// 이벤트 바인딩
diagnosisForm.addEventListener("submit", (e) => {
  e.preventDefault();
  evaluateDiagnosis();
});

diagnosisForm.addEventListener("change", () => {
  evaluateDiagnosis();
});

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.selectedType = btn.dataset.type;
    localStorage.setItem("derma_selected_type", state.selectedType);
    renderSkinType();
  });
});

daisoFilterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.selectedDaisoCat = btn.dataset.cat;
    daisoFilterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderDaisoItems();
  });
});

routineListEl.addEventListener("change", (e) => {
  if (e.target.matches('input[type="checkbox"]')) {
    const id = e.target.dataset.id;
    if (e.target.checked) {
      if (!state.checkedIds.includes(id)) state.checkedIds.push(id);
    } else {
      state.checkedIds = state.checkedIds.filter((item) => item !== id);
    }
    localStorage.setItem("derma_checked_ids", JSON.stringify(state.checkedIds));
    renderRoutines();
  }
});

resetRoutineBtn.addEventListener("click", () => {
  state.checkedIds = [];
  localStorage.setItem("derma_checked_ids", JSON.stringify(state.checkedIds));
  renderRoutines();
});

memoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const note = memoInput.value.trim();
  if (!note) {
    memoInput.focus();
    return;
  }

  const now = new Date();
  const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(
    now.getDate()
  ).padStart(2, "0")}`;

  state.logs.unshift({
    condition: conditionSelect.value,
    note,
    date: dateStr
  });

  state.logs = state.logs.slice(0, 10);
  localStorage.setItem("derma_logs", JSON.stringify(state.logs));

  memoInput.value = "";
  saveStatusEl.textContent = "방금 저장됨 ✓";
  renderLogs();
});

// 초기 실행
evaluateDiagnosis();
renderSkinType();
renderIngredients();
renderDaisoCourses();
renderDaisoItems();
renderHabits();
renderRoutines();
renderLogs();
