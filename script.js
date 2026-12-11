// 1. 피부 타입별 상세 데이터 및 맞춤 화장품 큐레이션
const SKIN_DATA = {
  oily: {
    name: "지성 (Oily)",
    keyword: "과다 피지 · 모공 케어 · 산뜻한 수분감",
    description:
      "세안 후 1~2시간 내에 얼굴 전체에 유분기가 올라오고 T존 모공이 넓어 보이기 쉬운 타입입니다. 유분기가 많은 리치한 크림 대신 BHA(살리실산)·나이아신아마이드·수분 젤 위주로 유수분 밸런스를 맞춰야 합니다.",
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
        step: "STEP 2 · 피지·각질 정돈 토너",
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
      "피지 분비량이 적어 세안 직후 얼굴이 심하게 당기고, 입가나 볼 주변에 하얀 각질이 일어나기 쉬운 타입입니다. 수분 공급만으로는 금방 증발하므로 세라마이드·판테놀 성분의 보습막을 탄탄하게 씌워야 합니다.",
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
        step: "STEP 2 · 고보습 장벽 토너/로션",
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
      "20~30대 남성에게 가장 흔한 타입으로, 피부 속 수분이 부족해 이를 보호하려고 피지가 과다 분비되는 상태입니다. 유분을 무조건 닦아내기보다 가벼운 수분 세럼을 여러 번 레이어링하는 것이 핵심입니다.",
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
      "이마와 코(T존)는 피지 분비가 활발해 번들거리지만, 양볼과 턱선(U존)은 건조하거나 당기는 이중적인 피부 타입입니다. 얼굴 전체에 똑같은 양을 바르기보다 부위별로 양을 조절해 바르는 전략이 필요합니다.",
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
        step: "STEP 3 · 부위별 조절 로션/크림",
        name: "피지오겔 DMT 데일리 모이스쳐 테라피 페이셜 로션",
        ingredient: "바이오미믹 테크놀로지 · 스쿠알란",
        reason: "T존에는 소량, 건조한 볼에는 한 번 더 레이어링하기 좋은 가벼운 로션 제형입니다."
      }
    ]
  }
};

// 2. 피부관리에 도움이 되는 핵심 행동 6가지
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

// 3. 기본 데일리 루틴 체크리스트 데이터
const DEFAULT_ROUTINES = [
  { id: "am-1", group: "아침 루틴 (출근·등교 전)", text: "미온수 가벼운 세안 후 토너 + 보습 크림 바르기" },
  { id: "am-2", group: "아침 루틴 (출근·등교 전)", text: "외출 15분 전 선크림 정량 바르기" },
  { id: "pm-1", group: "저녁 루틴 (귀가·운동 후)", text: "약산성 폼클렌징으로 선크림·피지 꼼꼼히 세안하기" },
  { id: "pm-2", group: "저녁 루틴 (귀가·운동 후)", text: "진정 토너 · 수분 세럼 · 보습 크림 레이어링" },
  { id: "night-1", group: "취침 전 유분·환경 관리", text: "취침 전 T존 과잉 유분 기름종이로 가볍게 정리하기" }
];

// 상태 관리 객체
let state = {
  selectedType: localStorage.getItem("derma_selected_type") || "dehydrated",
  checkedIds: JSON.parse(localStorage.getItem("derma_checked_ids") || "[]"),
  logs: JSON.parse(localStorage.getItem("derma_logs") || "[]")
};

// DOM 요소 참조
const tabButtons = document.querySelectorAll(".tab-btn");
const skinDetailContainer = document.getElementById("skin-detail-container");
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

// 피부 타입 섹션 렌더링
function renderSkinType() {
  const current = SKIN_DATA[state.selectedType];

  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.type === state.selectedType;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  // 히어로 요약 카드 동기화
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

// 핵심 습관 카드 렌더링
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

// 루틴 체크리스트 & 달성률 렌더링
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

  // 달성률 계산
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
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.selectedType = btn.dataset.type;
    localStorage.setItem("derma_selected_type", state.selectedType);
    renderSkinType();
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

  // 최근 10개까지만 유지
  state.logs = state.logs.slice(0, 10);
  localStorage.setItem("derma_logs", JSON.stringify(state.logs));

  memoInput.value = "";
  saveStatusEl.textContent = "방금 저장됨 ✓";
  renderLogs();
});

// 초기 실행
renderSkinType();
renderHabits();
renderRoutines();
renderLogs();
