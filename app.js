/* ==========================================================================
   MealMate App JavaScript - Core Logic & Data
   ========================================================================== */

// 1. Curated Food Dataset (50 Items)
const FOOD_DATASET = [
    // --- KOREAN (한식) ---
    {
        id: "ko_1", name: "제육볶음", category: "korean", spicy: 1, budget: 10000,
        times: ["lunch", "dinner"],
        reason: "매콤달콤한 소스에 볶아진 돼지고기로 밥 한 그릇을 뚝딱 비울 수 있는 한국인의 소울 푸드입니다. 든든하게 한 끼 채우고 싶을 때 추천합니다.",
        image: "https://images.unsplash.com/photo-1617470703128-26a0fc9af10f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_2", name: "김치찌개", category: "korean", spicy: 1, budget: 9000,
        times: ["lunch", "dinner"],
        reason: "푹 익은 김치와 부드러운 돼지고기, 혹은 참치가 어우러진 뜨끈한 국물은 어떤 반찬보다 훌륭한 조화를 자랑합니다.",
        image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_3", name: "된장찌개", category: "korean", spicy: 0, budget: 8500,
        times: ["breakfast", "lunch", "dinner"],
        reason: "구수하고 깊은 된장 베이스에 두부와 신선한 채소들이 가득 들어가 속을 편안하게 풀어주는 웰빙 식사입니다.",
        image: "https://images.unsplash.com/photo-1547928576-a4a3323dce9d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_4", name: "비빔밥", category: "korean", spicy: 1, budget: 10000,
        times: ["breakfast", "lunch", "dinner"],
        reason: "여러 가지 신선한 나물과 계란 프라이, 고소한 참기름과 매콤한 고추장이 조화를 이루는 영양 만점 한 그릇 요리입니다.",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_5", name: "부대찌개", category: "korean", spicy: 1, budget: 11000,
        times: ["lunch", "dinner"],
        reason: "다양한 햄과 소시지, 김치, 그리고 라면 사리까지 곁들여 먹는 칼칼하고 푸짐한 전골 요리로 한 끼 식사는 물론 든든한 반주 메뉴로도 손색없습니다.",
        image: "https://images.unsplash.com/photo-1608797178974-15b35a61d121?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_6", name: "순두부찌개", category: "korean", spicy: 1, budget: 9000,
        times: ["breakfast", "lunch", "dinner"],
        reason: "부드럽고 몽글몽글한 순두부에 얼큰한 고추기름 국물이 스며들어, 계란을 톡 깨트려 밥에 비벼 먹기 안성맞춤입니다.",
        image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_7", name: "삼겹살", category: "korean", spicy: 0, budget: 18000,
        times: ["dinner", "snack"],
        reason: "노릇노릇하게 구운 쫄깃한 삼겹살에 쌈장과 구운 마늘을 얹어 쌈을 싸 먹으면 오늘 하루의 피로가 모두 날아갑니다.",
        image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_8", name: "설렁탕", category: "korean", spicy: 0, budget: 11000,
        times: ["breakfast", "lunch", "dinner"],
        reason: "뽀얗고 진하게 우려낸 소고기 뼈 국물에 소면과 얇게 썬 고기가 들어가, 시원한 깍두기를 얹어 밥을 말아 먹는 해장 및 보양식입니다.",
        image: "https://images.unsplash.com/photo-1547928576-a4a3323dce9d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_9", name: "치킨", category: "korean", spicy: 0, budget: 22000,
        times: ["dinner", "snack"],
        reason: "바삭바삭한 튀김옷과 촉촉한 닭고기 육즙, 양념치킨이나 후라이드치킨 모두 야식과 모임에 절대 빠질 수 없는 대한민국 넘버원 간식입니다.",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_10", name: "떡볶이", category: "korean", spicy: 1, budget: 7000,
        times: ["lunch", "dinner", "snack"],
        reason: "매콤하고 쫄깃한 밀떡 또는 쌀떡에 달달한 어묵과 국물이 조화를 이루는 영원한 1등 분식 메뉴입니다. 튀김이나 순대와 함께 드시면 더욱 좋습니다.",
        image: "https://images.unsplash.com/photo-1620360262594-e3c3b0a232f0?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_11", name: "냉면", category: "korean", spicy: 0, budget: 10000,
        times: ["lunch", "dinner"],
        reason: "얼음이 둥둥 뜬 시원하고 새콤한 동치미 육수의 물냉면이나 매콤한 비빔냉면은 더운 여름이나 갈비 구이 후에 최고의 선택입니다.",
        image: "https://images.unsplash.com/photo-1622728994781-ca41d7d0a273?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ko_12", name: "불고기", category: "korean", spicy: 0, budget: 12000,
        times: ["lunch", "dinner"],
        reason: "달콤 짭조름한 비법 간장 소스에 얇게 썬 소고기를 양념해 버섯, 파와 함께 자작하게 끓여내는 남녀노소 누구나 좋아하는 대중적인 고기 요리입니다.",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&q=80"
    },

    // --- JAPANESE (일식) ---
    {
        id: "jp_1", name: "돈까스", category: "japanese", spicy: 0, budget: 11000,
        times: ["lunch", "dinner"],
        reason: "바삭바삭한 일식 튀김옷과 두툼하고 부드러운 안심 또는 등심 돈육이 조화를 이루어 겉바속촉의 식감을 제대로 살린 정갈한 일식 대표 메뉴입니다.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "jp_2", name: "초밥 (스시)", category: "japanese", spicy: 0, budget: 18000,
        times: ["lunch", "dinner"],
        reason: "초대리로 맛을 낸 고슬고슬한 밥 위에 신선하고 부드러운 제철 생선회를 얹어 깔끔하고 고급스러운 한 끼를 선사합니다.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "jp_3", name: "라멘", category: "japanese", spicy: 0, budget: 10000,
        times: ["lunch", "dinner", "snack"],
        reason: "돼지뼈를 오랜 시간 푹 우려내 진하고 묵직한 돈코츠 육수에 차슈와 반숙란을 올려 면과 함께 즐기는 깊은 감칠맛의 일본식 국수입니다.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "jp_4", name: "규동 (소고기 덮밥)", category: "japanese", spicy: 0, budget: 9000,
        times: ["breakfast", "lunch", "dinner"],
        reason: "간장과 미림 소스로 졸여낸 얇은 우삼겹과 양파를 흰쌀밥 위에 올려 초생강과 날달걀 노른자를 얹어 슥슥 비벼 먹는 간편하고 맛있는 덮밥입니다.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "jp_5", name: "우동", category: "japanese", spicy: 0, budget: 8000,
        times: ["breakfast", "lunch", "dinner"],
        reason: "가쓰오부시를 우려낸 맑고 깊은 국물에 통통하고 쫄깃쫄깃한 면발, 고소한 튀김가루(텐카츠)가 어우러져 따뜻하고 든든하게 속을 채워줍니다.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "jp_6", name: "사케동 (연어 덮밥)", category: "japanese", spicy: 0, budget: 14000,
        times: ["lunch", "dinner"],
        reason: "단맛이 도는 특제 간장을 뿌린 밥 위에 주황빛의 두툼하고 기름진 생연어를 둘러 와사비와 무순을 곁들여 먹는 트렌디하고 건강한 메뉴입니다.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "jp_7", name: "카레라이스", category: "japanese", spicy: 1, budget: 9500,
        times: ["lunch", "dinner"],
        reason: "오랜 시간 볶은 양파의 단맛과 진한 카레 향이 어우러져 마늘 후레이크나 대파를 얹고, 돈까스나 새우튀김을 토핑해 먹기 아주 좋습니다.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
    },

    // --- CHINESE (중식) ---
    {
        id: "ch_1", name: "짜장면", category: "chinese", spicy: 0, budget: 7500,
        times: ["lunch", "dinner"],
        reason: "춘장을 기름에 볶아 달달하고 고소하게 완성한 검은 소스에 쫄깃한 수타 면발을 비벼 먹는 대한민국 대표 배달 및 중식 인기 메뉴입니다.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ch_2", name: "짬뽕", category: "chinese", spicy: 1, budget: 8500,
        times: ["lunch", "dinner", "snack"],
        reason: "센 불에 채소와 해산물을 빠르게 볶아내 불맛이 가득 느껴지는 칼칼하고 매콤한 붉은 국물 요리로 스트레스 해소나 해장에 좋습니다.",
        image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ch_3", name: "탕수육", category: "chinese", spicy: 0, budget: 16000,
        times: ["lunch", "dinner", "snack"],
        reason: "바삭하게 튀겨낸 돼지고기 튀김에 새콤달콤한 소스를 부어 먹거나 찍어 먹는 중식당 대표 요리 메뉴입니다.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ch_4", name: "마라탕", category: "chinese", spicy: 2, budget: 12000,
        times: ["lunch", "dinner", "snack"],
        reason: "혀끝이 얼얼해지는 초피(화자오)와 매콤한 고추기름 소스에 야채, 고기, 중국당면 등을 직접 골라 끓여 먹는 중독성 강한 마니아 푸드입니다.",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ch_5", name: "꿔바로우", category: "chinese", spicy: 0, budget: 17000,
        times: ["dinner", "snack"],
        reason: "감자전분으로 반죽을 입혀 더욱 쫄깃하게 튀겨낸 돼지고기에 새콤한 향이 코를 찌르는 특제 소스를 코팅하듯 버무린 고급 북경식 탕수육입니다.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ch_6", name: "볶음밥", category: "chinese", spicy: 0, budget: 8000,
        times: ["breakfast", "lunch", "dinner"],
        reason: "고슬고슬하게 볶아낸 계란야채 볶음밥에 진한 짜장 소스를 곁들여 먹는 중식 기본 식사 메뉴로 호불호가 갈리지 않습니다.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
    },

    // --- WESTERN (양식) ---
    {
        id: "we_1", name: "토마토 파스타", category: "western", spicy: 0, budget: 13000,
        times: ["lunch", "dinner"],
        reason: "상큼한 이탈리아산 토마토를 뭉근히 끓여낸 소스에 알단테로 익힌 파스타 면을 버무려 치즈가루를 올려 맛을 낸 깔끔한 정통 양식 요리입니다.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "we_2", name: "크림 파스타 (까르보나라)", category: "western", spicy: 0, budget: 14000,
        times: ["lunch", "dinner"],
        reason: "부드럽고 묵직한 생크림에 고소한 베이컨과 버섯을 볶아 풍미를 최대화한 파스타로, 고소하고 든든한 식사를 원하시는 분께 권합니다.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "we_3", name: "피자", category: "western", spicy: 0, budget: 18000,
        times: ["lunch", "dinner", "snack"],
        reason: "쫄깃한 도우 위에 짭조름한 페퍼로니와 쭉쭉 늘어나는 고소한 모짜렐라 치즈가 잔뜩 얹어져 다 같이 나누어 먹기 가장 좋은 행복한 음식입니다.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "we_4", name: "스테이크", category: "western", spicy: 0, budget: 35000,
        times: ["dinner"],
        reason: "두툼한 안심이나 등심 소고기 겉면을 시어링해 육즙을 가두고 시그니처 가니쉬를 곁들인 파인다이닝 대표 양식으로, 나를 대접하고 싶은 특별한 날 딱입니다.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "we_5", name: "수제버거", category: "western", spicy: 0, budget: 11000,
        times: ["lunch", "dinner"],
        reason: "매일 직접 구워내는 육즙 팡팡 터지는 소고기 패티에 신선한 토마토, 상추, 치즈를 번 사이에 차곡차곡 쌓아 올린 미국 정통 캐주얼 푸드입니다.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "we_6", name: "샌드위치", category: "western", spicy: 0, budget: 7500,
        times: ["breakfast", "lunch"],
        reason: "신선한 로메인 상추와 햄, 체다치즈, 그리고 향긋한 소스가 어우러져 아침이나 바쁜 점심시간에 간단하고 건강하게 먹기 최적의 요리입니다.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "we_7", name: "샐러드", category: "western", spicy: 0, budget: 9000,
        times: ["breakfast", "lunch", "dinner"],
        reason: "신선하고 아삭한 양상추, 라디치오 등 다양한 채소 베이스에 단백질 가득한 닭가슴살이나 아보카도를 올린 식단 조절과 건강을 위한 최고의 헬시푸드입니다.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
    },

    // --- ASIAN / ELSE (아시안/기타) ---
    {
        id: "as_1", name: "쌀국수 (포)", category: "asian", spicy: 0, budget: 10000,
        times: ["breakfast", "lunch", "dinner"],
        reason: "소고기 뼈와 다양한 향신료를 넣고 푹 우려내 맑고 깊은 육수에 가벼운 쌀면과 생숙주, 소고기를 얹어 먹는 아시안 대표 해장 및 힐링 메뉴입니다.",
        image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "as_2", name: "팟타이", category: "asian", spicy: 1, budget: 11500,
        times: ["lunch", "dinner"],
        reason: "새콤달콤 짭조름한 타마린드 소스에 쌀국수 면과 통통한 새우, 두부, 계란을 볶아 으깬 땅콩가루를 뿌려 먹는 태국의 대표적인 볶음면 요리입니다.",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "as_3", name: "나시고랭", category: "asian", spicy: 1, budget: 10500,
        times: ["lunch", "dinner"],
        reason: "달콤한 삼발 소스에 닭고기, 새우, 밥을 볶은 인도네시아식 볶음밥으로, 반숙 계란 프라이와 알새우칩(크루푹)을 곁들여 감칠맛이 폭발합니다.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "as_4", name: "분짜", category: "asian", spicy: 0, budget: 13000,
        times: ["lunch", "dinner"],
        reason: "새콤달콤하고 시원한 느억맘 소스 국물에 숯불 돼지고기와 가느다란 쌀소면, 향긋한 야채를 푹 적셔 먹는 입맛을 돋우는 베트남 대표 요리입니다.",
        image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "as_5", name: "탄두리 치킨", category: "asian", spicy: 1, budget: 17000,
        times: ["dinner", "snack"],
        reason: "요거트와 다양한 인도 향신료에 하룻밤 재워둔 닭고기를 진흙 화덕(탄두르)에 구워내 기름기가 쏙 빠진 단백하고 스파이시한 인도 대표 요리입니다.",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "as_6", name: "타코", category: "asian", spicy: 1, budget: 9000,
        times: ["lunch", "dinner", "snack"],
        reason: "옥수수나 밀 토르티야 위에 숯불에 구운 고기와 다진 양파, 고수, 그리고 매콤 새콤한 살사 소스를 얹어 가볍고 신선하게 즐기는 멕시칸 국민 스낵입니다.",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80"
    }
];

// Fun Loading screen quotes to rotate
const LOADING_QUOTES = [
    "AI가 오늘의 영양 균형을 계산하고 있어요...",
    "근처 식당들의 영업 상태를 필터링 중입니다...",
    "당신의 숨겨진 입맛을 저격할 궁극의 메뉴 분석 중...",
    "주변 1km 내 최고의 평점 식당들을 검색하고 있습니다...",
    "지도의 GPS 신호를 보정하며 맛집 정보를 매핑 중입니다...",
    "음식 칼로리와 식사 분위기 가중치를 대조하고 있어요..."
];

// App State Management
const state = {
    currentScreen: 'screen-landing',
    wizardStep: 1,
    preferences: {
        lat: 37.4979,       // Default Seoul Gangnam Station
        lng: 127.0276,
        locationSet: false,
        time: 'breakfast',
        category: 'korean',
        spicy: '0',
        budget: 15000
    },
    recommendedMenu: null,
    restaurants: [],
    sortBy: 'distance', // 'distance' or 'rating'
    favorites: {
        menus: [],
        restaurants: []
    },
    mapInstance: null,
    markersGroup: null,
    selectedRestaurantId: null
};

// ==========================================================================
// Initialization & Event Listeners
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Load favorites from local storage
    loadFavoritesFromStorage();
    updateFavoritesBadge();

    // DOM Elements Cache
    const btnStart = document.getElementById("btn-start");
    const btnHome = document.getElementById("btn-home");
    const btnWizardPrev = document.getElementById("btn-wizard-prev");
    const btnWizardNext = document.getElementById("btn-wizard-next");
    const btnWizardSubmit = document.getElementById("btn-wizard-submit");
    const btnReroll = document.getElementById("btn-reroll");
    const btnSaveMenu = document.getElementById("btn-save-menu");
    const btnBackToInput = document.getElementById("btn-back-to-input");
    
    const btnFavoritesToggle = document.getElementById("btn-favorites-toggle");
    const btnFavoritesClose = document.getElementById("btn-favorites-close");
    const drawerOverlay = document.getElementById("drawer-overlay");
    const btnGetLocation = document.getElementById("btn-get-location");
    
    const tabFavMenus = document.getElementById("tab-fav-menus");
    const tabFavRestaurants = document.getElementById("tab-fav-restaurants");
    
    const sortDistance = document.getElementById("sort-distance");
    const sortRating = document.getElementById("sort-rating");
    const budgetRange = document.getElementById("budget-range");

    // Landing Screen Action
    btnStart.addEventListener("click", () => {
        switchScreen("screen-wizard");
        setWizardStep(1);
    });

    // Home Logo Action
    btnHome.addEventListener("click", () => {
        switchScreen("screen-landing");
    });

    // Multi-Step Wizard Flow
    btnWizardPrev.addEventListener("click", () => {
        if (state.wizardStep > 1) {
            setWizardStep(state.wizardStep - 1);
        }
    });

    btnWizardNext.addEventListener("click", () => {
        if (state.wizardStep < 3) {
            setWizardStep(state.wizardStep + 1);
        }
    });

    btnWizardSubmit.addEventListener("click", () => {
        processRecommendation();
    });

    // Reroll action
    btnReroll.addEventListener("click", () => {
        processRecommendation(true);
    });

    // Save menu to favorites
    btnSaveMenu.addEventListener("click", () => {
        toggleFavoriteMenu(state.recommendedMenu);
    });

    // Back to wizard inputs
    btnBackToInput.addEventListener("click", () => {
        switchScreen("screen-wizard");
        setWizardStep(3);
    });

    // Geolocation Request
    btnGetLocation.addEventListener("click", requestGeolocation);

    // Budget range UI binder
    budgetRange.addEventListener("input", (e) => {
        const value = parseInt(e.target.value);
        state.preferences.budget = value;
        
        let labelText = value.toLocaleString() + "원";
        if (value >= 50000) {
            labelText = "50,000원+ (제한 없음)";
        }
        document.getElementById("budget-display").textContent = labelText;
    });

    // Pills Selector binding
    bindPillContainer("time-pills", "time");
    bindPillContainer("category-pills", "category");
    bindPillContainer("spicy-pills", "spicy");

    // Drawer toggles
    btnFavoritesToggle.addEventListener("click", openFavoritesDrawer);
    btnFavoritesClose.addEventListener("click", closeFavoritesDrawer);
    drawerOverlay.addEventListener("click", closeFavoritesDrawer);

    tabFavMenus.addEventListener("click", () => switchDrawerTab("menus"));
    tabFavRestaurants.addEventListener("click", () => switchDrawerTab("restaurants"));

    // Map sorting toggles
    sortDistance.addEventListener("click", () => {
        if (state.sortBy !== 'distance') {
            state.sortBy = 'distance';
            sortDistance.classList.add("active");
            sortRating.classList.remove("active");
            renderRestaurants();
        }
    });

    sortRating.addEventListener("click", () => {
        if (state.sortBy !== 'rating') {
            state.sortBy = 'rating';
            sortRating.classList.add("active");
            sortDistance.classList.remove("active");
            renderRestaurants();
        }
    });
});

// ==========================================================================
// Screen Navigation & Stepper Wizard
// ==========================================================================
function switchScreen(screenId) {
    const screens = document.querySelectorAll(".screen");
    screens.forEach(s => {
        s.classList.remove("active");
    });
    
    const target = document.getElementById(screenId);
    target.classList.add("active");
    state.currentScreen = screenId;
    
    // Smooth scroll to top of main area
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setWizardStep(step) {
    state.wizardStep = step;
    
    // Hide/show steps
    const steps = document.querySelectorAll(".wizard-step");
    steps.forEach(s => {
        s.classList.remove("active");
        if (parseInt(s.dataset.step) === step) {
            s.classList.add("active");
        }
    });

    // Update progress bar width
    const progress = document.getElementById("wizard-progress");
    const percent = (step / 3) * 100;
    progress.style.width = `${percent}%`;

    // Manage buttons visibility
    const btnPrev = document.getElementById("btn-wizard-prev");
    const btnNext = document.getElementById("btn-wizard-next");
    const btnSubmit = document.getElementById("btn-wizard-submit");

    if (step === 1) {
        btnPrev.classList.add("hidden");
        btnNext.classList.remove("hidden");
        btnSubmit.classList.add("hidden");
    } else if (step === 2) {
        btnPrev.classList.remove("hidden");
        btnNext.classList.remove("hidden");
        btnSubmit.classList.add("hidden");
    } else if (step === 3) {
        btnPrev.classList.remove("hidden");
        btnNext.classList.add("hidden");
        btnSubmit.classList.remove("hidden");
    }
}

// Bind pill elements to state variables
function bindPillContainer(containerId, stateKey) {
    const container = document.getElementById(containerId);
    container.addEventListener("click", (e) => {
        const pill = e.target.closest(".pill");
        if (!pill) return;

        container.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        
        state.preferences[stateKey] = pill.dataset.value;
    });
}

// ==========================================================================
// Geolocation Handling
// ==========================================================================
function requestGeolocation() {
    const locIcon = document.getElementById("loc-icon");
    const locText = document.getElementById("loc-text");
    const btnGet = document.getElementById("btn-get-location");

    locIcon.className = "fa-solid fa-spinner loading text-primary";
    locText.textContent = "위치 정보를 요청 중입니다...";
    btnGet.disabled = true;

    if (!navigator.geolocation) {
        handleGeolocationError("지원하지 않는 브라우저");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            state.preferences.lat = position.coords.latitude;
            state.preferences.lng = position.coords.longitude;
            state.preferences.locationSet = true;
            
            locIcon.className = "fa-solid fa-circle-check text-success";
            locText.textContent = `위치 획득 성공 (위도: ${state.preferences.lat.toFixed(4)}, 경도: ${state.preferences.lng.toFixed(4)})`;
            btnGet.disabled = false;
            btnGet.innerHTML = `<i class="fa-solid fa-arrows-rotate"></i> 다시 받기`;
        },
        (error) => {
            console.warn("Geolocation error code: " + error.code + " - " + error.message);
            let reason = "권한 거부 또는 신호 없음";
            if (error.code === error.PERMISSION_DENIED) {
                reason = "사용자가 위치 권한을 거부했습니다.";
            }
            handleGeolocationError(reason);
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
}

function handleGeolocationError(reason) {
    const locIcon = document.getElementById("loc-icon");
    const locText = document.getElementById("loc-text");
    const btnGet = document.getElementById("btn-get-location");

    // Reset to fallback (Gangnam Station)
    state.preferences.lat = 37.4979;
    state.preferences.lng = 127.0276;
    state.preferences.locationSet = false;

    locIcon.className = "fa-solid fa-triangle-exclamation text-danger";
    locText.textContent = `기본 위치로 설정됨 (${reason})`;
    btnGet.disabled = false;
    btnGet.innerHTML = `<i class="fa-solid fa-gps"></i> 위치 가져오기`;
}

// ==========================================================================
// AI Recommendation Engine
// ==========================================================================
function processRecommendation(isReroll = false) {
    switchScreen("screen-loading");

    // Rotate tips during loading
    let quoteIndex = 0;
    const tipEl = document.getElementById("loading-tip");
    tipEl.textContent = `"${LOADING_QUOTES[0]}"`;
    
    const quoteInterval = setInterval(() => {
        quoteIndex = (quoteIndex + 1) % LOADING_QUOTES.length;
        tipEl.textContent = `"${LOADING_QUOTES[quoteIndex]}"`;
    }, 600);

    setTimeout(() => {
        clearInterval(quoteInterval);
        
        // Execute recommendation filtering logic
        const matches = filterMenus();
        
        if (matches.length === 0) {
            // Fallback if no matching menus at all
            // Pick a random food item from the entire dataset
            const randomIndex = Math.floor(Math.random() * FOOD_DATASET.length);
            state.recommendedMenu = FOOD_DATASET[randomIndex];
        } else {
            // Pick a random matching item (Random element)
            const randomIndex = Math.floor(Math.random() * matches.length);
            state.recommendedMenu = matches[randomIndex];
        }

        // Generate mock restaurant search around user coordinates
        state.restaurants = generateMockRestaurants(state.recommendedMenu.name, state.preferences.lat, state.preferences.lng);
        
        // Render Result Page UI
        renderRecommendationResult();
        
        switchScreen("screen-result");

        // Initialize Map
        setTimeout(() => {
            initMap(state.preferences.lat, state.preferences.lng);
        }, 100);

    }, 2000); // Simulated delay to build expectation & AI feel
}

function filterMenus() {
    const prefs = state.preferences;
    
    return FOOD_DATASET.filter(food => {
        // 1. Time filter
        if (!food.times.includes(prefs.time)) return false;

        // 2. Category filter
        if (prefs.category !== 'any' && food.category !== prefs.category) return false;

        // 3. Spiciness filter
        if (prefs.spicy !== 'any' && food.spicy.toString() !== prefs.spicy) return false;

        // 4. Budget filter (with minor overflow tolerance of 2,000 KRW for flexible matches)
        if (food.budget > prefs.budget + 2000) return false;

        return true;
    });
}

function renderRecommendationResult() {
    const menu = state.recommendedMenu;
    const nameEl = document.getElementById("recommended-menu-name");
    const tagsEl = document.getElementById("recommended-menu-tags");
    const imageEl = document.getElementById("recommended-menu-image");
    const placeholderEl = document.getElementById("menu-image-placeholder");
    const reasonEl = document.getElementById("recommended-menu-reason");
    const saveBtn = document.getElementById("btn-save-menu");

    // Menu Name
    nameEl.textContent = menu.name;

    // Tags
    tagsEl.innerHTML = "";
    
    // Category mapping text
    const categoryKorean = {
        korean: "한식", japanese: "일식", chinese: "중식", western: "양식", asian: "아시안"
    };
    const spicyKorean = ["안 매움", "보통 매운맛", "아주 매운맛"];

    const catTag = document.createElement("span");
    catTag.className = "tag tag-category";
    catTag.textContent = categoryKorean[menu.category] || "기타";
    tagsEl.appendChild(catTag);

    const spicyTag = document.createElement("span");
    spicyTag.className = "tag tag-spicy";
    spicyTag.textContent = spicyKorean[menu.spicy] || "맵기 보통";
    tagsEl.appendChild(spicyTag);

    const budgetTag = document.createElement("span");
    budgetTag.className = "tag tag-budget";
    budgetTag.textContent = `~ ${menu.budget.toLocaleString()}원`;
    tagsEl.appendChild(budgetTag);

    // Image loading with animation
    imageEl.classList.add("hidden");
    placeholderEl.classList.remove("hidden");
    placeholderEl.innerHTML = `<i class="fa-solid fa-spinner loading text-primary"></i>`;
    
    const tempImage = new Image();
    tempImage.onload = () => {
        imageEl.src = menu.image;
        imageEl.classList.remove("hidden");
        placeholderEl.classList.add("hidden");
    };
    tempImage.onerror = () => {
        // Fallback icon based on category
        placeholderEl.classList.remove("hidden");
        imageEl.classList.add("hidden");
        placeholderEl.innerHTML = `<i class="fa-solid fa-utensils"></i>`;
    };
    tempImage.src = menu.image;

    // Reason typing effect
    typeText(reasonEl, menu.reason);

    // Check if this menu is already favorited
    const isFav = state.favorites.menus.some(m => m.id === menu.id);
    if (isFav) {
        saveBtn.className = "btn btn-secondary btn-grow active";
        saveBtn.innerHTML = `<i class="fa-solid fa-star text-warning"></i> <span>메뉴 보관됨</span>`;
    } else {
        saveBtn.className = "btn btn-secondary btn-grow";
        saveBtn.innerHTML = `<i class="fa-regular fa-star"></i> <span>메뉴 저장</span>`;
    }
}

// Simulates a futuristic AI typing explanation
function typeText(element, text) {
    element.textContent = "";
    let i = 0;
    const speed = 25; // ms per char

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ==========================================================================
// Mock Restaurant Generator & Map Integration
// ==========================================================================
function generateMockRestaurants(menuName, centerLat, centerLng) {
    const prefixes = ["원조 ", "마스터 ", "동네 ", "수제 ", "인생 ", "행복한 ", "소문난 ", "최가네 ", "명품 ", "정가네 "];
    const suffixes = ["전문점", " 본점", " 식당", " 푸드", " 맛집", " 키친", " 테이블", " 식탁", " 공방", " 비스트로"];
    const count = 5 + Math.floor(Math.random() * 4); // 5 to 8 restaurants
    const list = [];

    for (let i = 0; i < count; i++) {
        // Random relative offsets (within ~800m)
        // 0.008 Lat is ~900m, 0.01 Lng is ~900m in Korea
        const latOffset = (Math.random() - 0.5) * 0.014;
        const lngOffset = (Math.random() - 0.5) * 0.016;
        
        const rLat = centerLat + latOffset;
        const rLng = centerLng + lngOffset;

        const namePrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        const nameSuffix = suffixes[Math.floor(Math.random() * suffixes.length)];
        const name = `${namePrefix}${menuName} ${nameSuffix}`;

        const rating = (Math.random() * 0.8 + 4.1).toFixed(1); // 4.1 to 4.9 rating
        const distance = calculateHaversineDistance(centerLat, centerLng, rLat, rLng); // in meters
        const isOpen = Math.random() > 0.15; // 85% open rate

        list.push({
            id: `rest_${Date.now()}_${i}`,
            name: name,
            lat: rLat,
            lng: rLng,
            rating: parseFloat(rating),
            distance: Math.round(distance),
            isOpen: isOpen
        });
    }

    return list;
}

// Haversine formula to compute exact distance between coordinates
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // metres
    const phi1 = lat1 * Math.PI/180;
    const phi2 = lat2 * Math.PI/180;
    const deltaPhi = (lat2-lat1) * Math.PI/180;
    const deltaLambda = (lon2-lon1) * Math.PI/180;

    const a = Math.sin(deltaPhi/2) * Math.sin(deltaPhi/2) +
              Math.cos(phi1) * Math.cos(phi2) *
              Math.sin(deltaLambda/2) * Math.sin(deltaLambda/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c; // in meters
}

function initMap(centerLat, centerLng) {
    // Destroy previous instance
    if (state.mapInstance) {
        state.mapInstance.remove();
        state.mapInstance = null;
    }

    // Create Map Instance (Leaflet)
    state.mapInstance = L.map('map', {
        zoomControl: true,
        attributionControl: false
    }).setView([centerLat, centerLng], 15);

    // Premium dark thematic tiles (CartoDB Dark Matter)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
    }).addTo(state.mapInstance);

    state.markersGroup = L.layerGroup().addTo(state.mapInstance);

    // Current user location pin
    const homeIcon = L.divIcon({
        className: 'user-location-marker',
        html: `<div class="user-pulse"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });
    L.marker([centerLat, centerLng], { icon: homeIcon }).addTo(state.mapInstance)
     .bindPopup('<h4>나의 현재 위치</h4>');

    // Populate restaurant items
    renderRestaurants();
}

function renderRestaurants() {
    const container = document.getElementById("restaurant-list");
    const countEl = document.getElementById("restaurant-count");
    
    // Sort array based on selected state
    if (state.sortBy === 'distance') {
        state.restaurants.sort((a, b) => a.distance - b.distance);
    } else {
        state.restaurants.sort((a, b) => b.rating - a.rating);
    }

    countEl.textContent = state.restaurants.length;
    container.innerHTML = "";

    // Clear previous markers
    if (state.markersGroup) {
        state.markersGroup.clearLayers();
    }

    state.restaurants.forEach(rest => {
        // 1. Create UI card
        const card = document.createElement("div");
        card.className = `restaurant-card ${state.selectedRestaurantId === rest.id ? 'selected' : ''}`;
        card.id = `card-${rest.id}`;
        
        const isFav = state.favorites.restaurants.some(r => r.name === rest.name);

        card.innerHTML = `
            <div class="rest-info">
                <div class="rest-name">${rest.name}</div>
                <div class="rest-meta">
                    <span class="rest-rating"><i class="fa-solid fa-star"></i> ${rest.rating}</span>
                    <span>${rest.distance >= 1000 ? (rest.distance/1000).toFixed(1) + 'km' : rest.distance + 'm'}</span>
                    <span class="rest-status ${rest.isOpen ? 'status-open' : 'status-closed'}">
                        ${rest.isOpen ? '영업중' : '영업종료'}
                    </span>
                </div>
            </div>
            <div class="rest-actions-wrap">
                <button class="btn-icon ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavoriteRestaurant('${rest.id}')" title="식당 즐겨찾기">
                    <i class="fa-${isFav ? 'solid' : 'regular'} fa-star"></i>
                </button>
                <a href="https://map.kakao.com/link/search/${encodeURIComponent(rest.name)}" target="_blank" rel="noopener noreferrer" class="rest-dir-link" title="카카오맵으로 길찾기" onclick="event.stopPropagation();">
                    <i class="fa-solid fa-diamond-turn-right"></i>
                </a>
            </div>
        `;

        // Card click centers map and opens popup
        card.addEventListener("click", () => {
            focusOnRestaurant(rest);
        });

        container.appendChild(card);

        // 2. Put Marker on Map
        const customIcon = L.divIcon({
            className: `restaurant-pin ${state.selectedRestaurantId === rest.id ? 'selected' : ''}`,
            html: `<div class="pin-inner"><i class="fa-solid fa-utensils"></i></div>`,
            iconSize: [36, 36],
            iconAnchor: [18, 36],
            popupAnchor: [0, -32]
        });

        const marker = L.marker([rest.lat, rest.lng], { icon: customIcon });
        
        // Popup layout
        const popupContent = `
            <div class="popup-details">
                <h4>${rest.name}</h4>
                <p>평점: ⭐ ${rest.rating} / 거리: ${rest.distance}m</p>
                <p>상태: ${rest.isOpen ? '🟢 영업 중' : '🔴 영업 종료'}</p>
                <a href="https://map.kakao.com/link/search/${encodeURIComponent(rest.name)}" target="_blank" class="popup-link">
                    <i class="fa-solid fa-diamond-turn-right"></i> 카카오맵 길찾기
                </a>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        
        // Store marker reference in restaurant object to trigger it programmatically
        rest.markerRef = marker;

        marker.on('click', () => {
            highlightCard(rest.id);
        });

        if (state.markersGroup) {
            marker.addTo(state.markersGroup);
        }
    });
}

function focusOnRestaurant(rest) {
    state.selectedRestaurantId = rest.id;
    
    // Highlight list card
    document.querySelectorAll(".restaurant-card").forEach(c => c.classList.remove("selected"));
    const selectedCard = document.getElementById(`card-${rest.id}`);
    if (selectedCard) {
        selectedCard.classList.add("selected");
        selectedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Redraw markers to update active class
    renderRestaurants();

    // Move Map camera
    if (state.mapInstance) {
        state.mapInstance.panTo([rest.lat, rest.lng]);
        
        // Find newly rendered marker in layer group to trigger popup
        state.markersGroup.eachLayer(layer => {
            if (layer.getLatLng().lat === rest.lat && layer.getLatLng().lng === rest.lng) {
                layer.openPopup();
            }
        });
    }
}

function highlightCard(restId) {
    state.selectedRestaurantId = restId;
    document.querySelectorAll(".restaurant-card").forEach(c => c.classList.remove("selected"));
    const selectedCard = document.getElementById(`card-${restId}`);
    if (selectedCard) {
        selectedCard.classList.add("selected");
        selectedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ==========================================================================
// Favorites (즐겨찾기) Management
// ==========================================================================
function openFavoritesDrawer() {
    document.getElementById("favorites-drawer").classList.add("open");
    document.getElementById("drawer-overlay").classList.add("active");
    renderFavoritesList();
}

function closeFavoritesDrawer() {
    document.getElementById("favorites-drawer").classList.remove("open");
    document.getElementById("drawer-overlay").classList.remove("active");
}

function switchDrawerTab(tabName) {
    const tabs = document.querySelectorAll(".drawer-tab");
    const lists = document.querySelectorAll(".fav-list");

    tabs.forEach(t => t.classList.remove("active"));
    lists.forEach(l => l.classList.remove("active"));

    if (tabName === 'menus') {
        document.getElementById("tab-fav-menus").classList.add("active");
        document.getElementById("fav-menus-list").classList.add("active");
    } else {
        document.getElementById("tab-fav-restaurants").classList.add("active");
        document.getElementById("fav-restaurants-list").classList.add("active");
    }
}

// Toggle Favorite: Recommended Menu
function toggleFavoriteMenu(menu) {
    const index = state.favorites.menus.findIndex(m => m.id === menu.id);
    const saveBtn = document.getElementById("btn-save-menu");
    
    if (index > -1) {
        // Remove
        state.favorites.menus.splice(index, 1);
        saveBtn.className = "btn btn-secondary btn-grow";
        saveBtn.innerHTML = `<i class="fa-regular fa-star"></i> <span>메뉴 저장</span>`;
        showToast(`'${menu.name}'(이)가 저장 목록에서 제거되었습니다.`);
    } else {
        // Add
        state.favorites.menus.push({
            id: menu.id,
            name: menu.name,
            category: menu.category,
            spicy: menu.spicy,
            image: menu.image
        });
        saveBtn.className = "btn btn-secondary btn-grow active";
        saveBtn.innerHTML = `<i class="fa-solid fa-star text-warning"></i> <span>메뉴 보관됨</span>`;
        showToast(`'${menu.name}'(이)가 보관함에 저장되었습니다!`);
    }

    saveFavoritesToStorage();
    updateFavoritesBadge();
}

// Toggle Favorite: Restaurant
function toggleFavoriteRestaurant(restId) {
    const rest = state.restaurants.find(r => r.id === restId);
    if (!rest) return;

    const index = state.favorites.restaurants.findIndex(r => r.name === rest.name);
    
    if (index > -1) {
        state.favorites.restaurants.splice(index, 1);
        showToast(`'${rest.name}'(이)가 저장된 식당 목록에서 제거되었습니다.`);
    } else {
        state.favorites.restaurants.push({
            id: rest.id,
            name: rest.name,
            rating: rest.rating,
            distance: rest.distance,
            lat: rest.lat,
            lng: rest.lng
        });
        showToast(`'${rest.name}'(이)가 저장된 식당 목록에 등록되었습니다!`);
    }

    saveFavoritesToStorage();
    updateFavoritesBadge();
    renderRestaurants(); // Redraw cards to reflect star status
}

function renderFavoritesList() {
    const menusContainer = document.getElementById("fav-menus-list");
    const restsContainer = document.getElementById("fav-restaurants-list");

    document.getElementById("fav-menu-count").textContent = state.favorites.menus.length;
    document.getElementById("fav-rest-count").textContent = state.favorites.restaurants.length;

    // Render Saved Menus
    if (state.favorites.menus.length === 0) {
        menusContainer.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-folder-open"></i>
                <p>저장된 추천 메뉴가 없습니다.</p>
            </div>
        `;
    } else {
        menusContainer.innerHTML = "";
        state.favorites.menus.forEach(menu => {
            const item = document.createElement("div");
            item.className = "fav-item";
            item.innerHTML = `
                <div class="fav-item-info">
                    <div class="fav-item-name">${menu.name}</div>
                    <div class="fav-item-sub">${menu.category.toUpperCase()} | 🌶️ ${menu.spicy === 0 ? '안매움' : menu.spicy === 1 ? '보통' : '매움'}</div>
                </div>
                <button class="btn-delete" onclick="removeFavoriteMenu('${menu.id}')" title="삭제">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            `;
            menusContainer.appendChild(item);
        });
    }

    // Render Saved Restaurants
    if (state.favorites.restaurants.length === 0) {
        restsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-map-location-dot"></i>
                <p>저장된 식당이 없습니다.</p>
            </div>
        `;
    } else {
        restsContainer.innerHTML = "";
        state.favorites.restaurants.forEach(rest => {
            const item = document.createElement("div");
            item.className = "fav-item";
            item.innerHTML = `
                <div class="fav-item-info" style="cursor:pointer;" onclick="focusSavedRestaurant(${rest.lat}, ${rest.lng}, '${escapeHtml(rest.name)}')">
                    <div class="fav-item-name">${rest.name}</div>
                    <div class="fav-item-sub">⭐ ${rest.rating} | ${rest.distance}m 인근</div>
                </div>
                <div style="display:flex; gap: 8px; align-items:center;">
                    <a href="https://map.kakao.com/link/search/${encodeURIComponent(rest.name)}" target="_blank" class="rest-dir-link" style="width:30px; height:30px; border-radius:6px; font-size:12px;">
                        <i class="fa-solid fa-diamond-turn-right"></i>
                    </a>
                    <button class="btn-delete" onclick="removeFavoriteRestaurant('${rest.id}')" title="삭제">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
            restsContainer.appendChild(item);
        });
    }
}

// Global removal handles (called from onclick inline strings)
window.removeFavoriteMenu = function(menuId) {
    const index = state.favorites.menus.findIndex(m => m.id === menuId);
    if (index > -1) {
        const name = state.favorites.menus[index].name;
        state.favorites.menus.splice(index, 1);
        saveFavoritesToStorage();
        updateFavoritesBadge();
        renderFavoritesList();
        showToast(`'${name}'(이)가 보관함에서 삭제되었습니다.`);

        // Also check if we should reset the Save Menu button status on the result page
        if (state.recommendedMenu && state.recommendedMenu.id === menuId) {
            const saveBtn = document.getElementById("btn-save-menu");
            if (saveBtn) {
                saveBtn.className = "btn btn-secondary btn-grow";
                saveBtn.innerHTML = `<i class="fa-regular fa-star"></i> <span>메뉴 저장</span>`;
            }
        }
    }
};

window.removeFavoriteRestaurant = function(restId) {
    const index = state.favorites.restaurants.findIndex(r => r.id === restId);
    if (index > -1) {
        const name = state.favorites.restaurants[index].name;
        state.favorites.restaurants.splice(index, 1);
        saveFavoritesToStorage();
        updateFavoritesBadge();
        renderFavoritesList();
        showToast(`'${name}'(이)가 저장 목록에서 삭제되었습니다.`);
        renderRestaurants(); // update icons if result map screen is open
    }
};

window.focusSavedRestaurant = function(lat, lng, name) {
    // If the map screen is currently active, center the map there
    if (state.currentScreen === 'screen-result' && state.mapInstance) {
        closeFavoritesDrawer();
        state.mapInstance.setView([lat, lng], 16);
        
        // Find existing restaurant instance to trigger focus
        const found = state.restaurants.find(r => r.name === name);
        if (found) {
            focusOnRestaurant(found);
        } else {
            // Temporary popup if not in the current search list
            L.popup()
                .setLatLng([lat, lng])
                .setContent(`<h4>${name}</h4><p>저장된 즐겨찾기 맛집</p><a href="https://map.kakao.com/link/search/${encodeURIComponent(name)}" target="_blank" class="popup-link"><i class="fa-solid fa-diamond-turn-right"></i> 바로가기</a>`)
                .openOn(state.mapInstance);
        }
    } else {
        showToast(`결과 화면의 지도를 통해 '${name}' 위치를 확인하실 수 있습니다.`);
    }
};

function updateFavoritesBadge() {
    const badge = document.getElementById("fav-count-badge");
    const count = state.favorites.menus.length + state.favorites.restaurants.length;
    badge.textContent = count;
}

// Local Storage helpers
function saveFavoritesToStorage() {
    localStorage.setItem("mealmate_favorites", JSON.stringify(state.favorites));
}

function loadFavoritesFromStorage() {
    const data = localStorage.getItem("mealmate_favorites");
    if (data) {
        try {
            state.favorites = JSON.parse(data);
            if (!state.favorites.menus) state.favorites.menus = [];
            if (!state.favorites.restaurants) state.favorites.restaurants = [];
        } catch (e) {
            console.error("Error reading localStorage", e);
        }
    }
}

// Helper: Custom Toast Notification
function showToast(message) {
    // Check if toast already exists
    let toast = document.querySelector(".toast-notification");
    if (toast) {
        toast.remove();
    }

    toast = document.createElement("div");
    toast.className = "toast-notification";
    toast.innerHTML = `<i class="fa-solid fa-circle-info"></i> ${message}`;
    document.body.appendChild(toast);

    // Toast styles injected dynamically if not present
    if (!document.getElementById("toast-styles")) {
        const styles = document.createElement("style");
        styles.id = "toast-styles";
        styles.textContent = `
            .toast-notification {
                position: fixed;
                bottom: 30px;
                left: 50%;
                transform: translateX(-50%) translateY(20px);
                background: rgba(18, 22, 38, 0.95);
                backdrop-filter: blur(10px);
                border: 1px solid var(--border-glass-active);
                color: #fff;
                padding: 12px 24px;
                border-radius: 12px;
                font-size: 14px;
                font-weight: 500;
                box-shadow: var(--shadow-premium);
                z-index: 10000;
                display: flex;
                align-items: center;
                gap: 8px;
                opacity: 0;
                animation: toastEnter 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
            }
            @keyframes toastEnter {
                to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
        `;
        document.head.appendChild(styles);
    }

    // Auto remove toast
    setTimeout(() => {
        toast.style.animation = "toastLeave 0.3s ease forwards";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Dynamic CSS styles for map marker animations (injected once)
(function injectMarkerStyles() {
    const styles = document.createElement("style");
    styles.textContent = `
        /* User location pulse pin */
        .user-location-marker {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .user-pulse {
            width: 14px;
            height: 14px;
            background: #3b82f6;
            border: 3px solid #fff;
            border-radius: 50%;
            box-shadow: 0 0 10px rgba(59, 130, 246, 0.8);
            position: relative;
        }
        .user-pulse::after {
            content: '';
            position: absolute;
            top: -6px;
            left: -6px;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            border: 2px solid #3b82f6;
            opacity: 0.8;
            animation: ripple 1.6s ease-out infinite;
        }
        @keyframes ripple {
            0% { transform: scale(0.6); opacity: 1; }
            100% { transform: scale(1.8); opacity: 0; }
        }

        /* Restaurant pin */
        .restaurant-pin {
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
        }
        .pin-inner {
            width: 30px;
            height: 30px;
            background: var(--primary);
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            border: 2px solid #fff;
            transition: all 0.2s ease;
        }
        .pin-inner i {
            transform: rotate(45deg);
            color: #fff;
            font-size: 13px;
        }
        /* Active selected state for map pin */
        .restaurant-pin.selected .pin-inner {
            background: var(--success);
            transform: rotate(-45deg) scale(1.25);
            box-shadow: 0 0 15px rgba(34, 197, 94, 0.6);
        }
        
        @keyframes toastLeave {
            to { opacity: 0; transform: translateX(-50%) translateY(20px); }
        }
    `;
    document.head.appendChild(styles);
})();

// Helper to escape HTML tags in strings
function escapeHtml(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}
