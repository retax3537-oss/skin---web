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

// 2. 올리브영 & 다이소 인기 제품 큐레이션 데이터
const STORE_PICKS = [
  {
    store: "oliveyoung",
    storeLabel: "올리브영",
    category: "수분 세럼 1위권",
    name: "토리든 다이브인 저분자 히알루론산 세럼",
    desc: "분자 크기가 다른 5종 히알루론산과 판테놀이 피부 속까지 빠르게 스며들어 번들거림 없이 속건조를 잡아줍니다.",
    target: "추천 대상: 끈적임을 싫어하는 수부지·지성 남성"
  },
  {
    store: "oliveyoung",
    storeLabel: "올리브영",
    category: "진정 수분크림",
    name: "닥터지 레드 블레미쉬 클리어 수딩 크림",
    desc: "10가지 시카 성분과 나이아신아마이드를 담은 젤 크림으로, 면도 후 붉어진 피부 진정과 밤사이 수분 팩 대용으로 인기가 높습니다.",
    target: "추천 대상: 열감이 많고 트러블이 잦은 지성·복합성"
  },
  {
    store: "oliveyoung",
    storeLabel: "올리브영",
    category: "데일리 선케어",
    name: "라운드랩 자작나무 수분 선크림",
    desc: "백탁 현상이나 눈 시림이 적고 수분 로션처럼 발려 선크림 특유의 답답함 때문에 바르기를 꺼리는 남성에게 입문용으로 적합합니다.",
    target: "추천 대상: 가볍고 촉촉한 데일리 선크림을 찾는 분"
  },
  {
    store: "daiso",
    storeLabel: "다이소 뷰티",
    category: "모공·흡수 부스터",
    name: "VT 리들샷 100 / 300 페이셜 부스팅 퍼스트 앰플",
    desc: "모공보다 얇은 미세 시카 리들 성분이 다음 단계 스킨케어의 유효 성분 흡수율을 높이고 거친 피부 결을 매끄럽게 정돈합니다.",
    target: "추천 대상: 칙칙한 피부 결 개선 & 모공 탄력이 고민인 분"
  },
  {
    store: "daiso",
    storeLabel: "다이소 뷰티",
    category: "탄력·모공 나이트 케어",
    name: "본셉 레티놀 2500 IU 링클샷 퍼펙터",
    desc: "고함량 순수 레티놀을 소용량 튜브에 담아 입문자도 저녁 국소 부위(눈가·팔자·모공 부위) 탄력과 요철 관리를 가성비 있게 시작할 수 있습니다.",
    target: "추천 대상: 20대 후반~30대 초기 노화·모공 관리 입문자"
  },
  {
    store: "daiso",
    storeLabel: "다이소 뷰티",
    category: "장벽·진정 보습",
    name: "마데카21 테카솔루션 수딩 크림",
    desc: "동국제약의 병풀 핵심 성분(TECA)을 함유해 외부 자극과 면도로 예민해진 피부 장벽을 부담 없는 가격으로 데일리 케어할 수 있습니다.",
    target: "추천 대상: 가성비 좋은 데일리 진정 보습 크림을 찾는 분"
  }
];

// 3. 핵심 화장품 성분 백과 데이터
const INGREDIENTS_DATA = [
  {
    name: "BHA (바하 · 살리실산)",
    en: "Beta Hydroxy Acid",
    fit: "지성 · 블랙헤드 · 트러블 피부 추천",
    desc: "지용성 각질 제거 성분으로 모공 속 피지와 기름을 녹여 블랙헤드, 화이트헤드, 좁쌀 트러블 예방에 탁월합니다.",
    tip: "주의: 매일 고함량 사용 시 건조해질 수 있으니 주 2~3회 저녁에 사용하고 보습제를 충분히 발라주세요."
  },
  {
    name: "판테놀 (비타민 B5)",
    en: "Panthenol / D-Panthenol",
    fit: "수부지 · 건성 · 면도 자극 피부 추천",
    desc: "피부에 흡수되면 비타민 B5로 전환되어 수분을 끌어당기고 손상된 피부 장벽 회복을 돕는 대표적인 보습·진정 성분입니다.",
    tip: "팁: 자극이 거의 없어 어떤 성분과도 궁합이 좋으며, 면도 직후 진정 루틴에 특히 효과적입니다."
  },
  {
    name: "시카 (병풀추출물)",
    en: "Centella Asiatica / TECA",
    fit: "민감성 · 붉은기 · 트러블 진정 추천",
    desc: "마데카소사이드·아시아티코사이드 등 병풀의 핵심 성분이 외부 자극으로 예민해진 피부의 붉은기를 가라앉히고 진정을 돕습니다.",
    tip: "팁: 운동 후 열감이 올랐을 때나 트러블이 올라오기 시작할 때 시카 젤·토너를 사용하면 진정 속도가 빠릅니다."
  },
  {
    name: "레티놀 (비타민 A)",
    en: "Retinol",
    fit: "모공 탄력 · 피부 결 · 30대 안티에이징 추천",
    desc: "피부 턴오버 주기를 촉진하고 콜라겐 생성을 도와 넓어진 모공 탄력, 잔주름, 거친 피부 결을 개선하는 강력한 기능성 성분입니다.",
    tip: "주의: 빛과 열에 약하므로 밤에만 바르고, 다음 날 아침 선크림을 반드시 발라야 합니다. 저함량부터 적응하세요."
  },
  {
    name: "나이아신아마이드",
    en: "Niacinamide (Vitamin B3)",
    fit: "지성 · 모공 피지 조절 · 칙칙한 피부톤 추천",
    desc: "과도한 피지 분비를 조절해 번들거림을 줄여주고, 트러블이 지나간 자리의 칙칙한 색소 침착 완화에 도움을 줍니다.",
    tip: "팁: 레티놀이나 히알루론산과 함께 쓰면 자극은 줄이고 피지·톤 개선 시너지를 낼 수 있습니다."
  },
  {
    name: "저분자 히알루론산",
    en: "Low-Molecular Hyaluronic Acid",
    fit: "모든 피부 · 속건조(수부지) 필수",
    desc: "자기 무게의 수백 배에 달하는 수분을 끌어당기는 성분으로, 분자 크기를 작게 쪼개 피부 겉돌음 없이 속수분을 채워줍니다.",
    tip: "팁: 히알루론산 세럼을 바른 뒤 수분이 날아가지 않도록 마지막에 크림으로 덮어주어야 효과가 유지됩니다."
  }
];

// 4. 피부관리에 도움이 되는 핵심 행동 6가지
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

// 5. 기본 데일리 루틴 체크리스트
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
  selectedStore: "all",
  checkedIds: JSON.parse(localStorage.getItem("derma_checked_ids") || "[]"),
  logs: JSON.parse(localStorage.getItem("derma_logs") || "[]")
};

// DOM 참조
const diagnosisForm = document.getElementById("diagnosis-form");
const diagnosisResultEl = document.getElementById("diagnosis-result");

const tabButtons = document.querySelectorAll(".tab-btn");
const skinDetailContainer = document.getElementById("skin-detail-container");

const filterButtons = document.querySelectorAll(".filter-btn");
const storePicksGrid = document.getElementById("store-picks-grid");
const ingredientsGrid = document.getElementById("ingredients-grid");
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

  // 기초 화장품 점수 계산 (최대 25점)
  let afterScore = 0;
  if (selectedAfter.includes("toner")) afterScore += 8;
  if (selectedAfter.includes("serum")) afterScore += 7;
  if (selectedAfter.includes("cream")) afterScore += 10;
  if (selectedAfter.includes("allinone") && selectedAfter.length === 1) afterScore = 15;
  afterScore = Math.min(25, afterScore);

  const totalScore = freqScore + typeScore + afterScore + sunScore;

  // 등급 및 피드백 생성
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

// 올리브영 & 다이소 인기 제품 렌더링
function renderStorePicks() {
  const filtered =
    state.selectedStore === "all"
      ? STORE_PICKS
      : STORE_PICKS.filter((item) => item.store === state.selectedStore);

  storePicksGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="store-card">
        <div>
          <div class="store-badge-row">
            <span class="store-tag ${item.store}">${item.storeLabel}</span>
            <span class="store-category">${item.category}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="store-target">${item.target}</div>
      </article>
    `
    )
    .join("");
}

// 핵심 성분 가이드 렌더링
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
      </div>
      <div class="ingredient-tip">${ing.tip}</div>
    </article>
  `
  ).join("");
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

// 설문 항목 변경 시에도 실시간으로 결과 갱신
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

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.selectedStore = btn.dataset.store;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderStorePicks();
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
renderStorePicks();
renderIngredients();
renderHabits();
renderRoutines();
renderLogs();

