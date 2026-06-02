import { MenuItem, Order, SystemActivity } from './types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // --- COFFEE CATEGORY ---
  {
    id: 'item-usd-1',
    name: 'Signature Black Latte',
    nameKo: '시그니처 블랙 라떼',
    category: 'Coffee',
    price: 7.50,
    currency: 'USD',
    status: 'ACTIVE',
    description: 'Activated charcoal infusion with oat milk and honey-processed espresso beans from Jeju.',
    descriptionKo: '제주산 꿀 숙성 원두로 내린 에스프레소에 유기농 오트밀크와 활성탄 분말을 더해 여백의 시각적 극치를 구현한 음료.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWf3MNvmUPDQxGQ22qV8U6O1i_9cSTgWuTmE1nfj6Yxgeln1B6-5mQCqarRYW2nzYElnk6C57rgCRjIj_1BcvLCIytjYkuX7OZtSLhZiMD5NebLPYpfHigxA6CYiMsKm6tiw9NVXyl-S6ZKVvm6GSvGgBbAIGUkHSHmd5RFc5ulvb9NVWr9hWNEsIfvEcsHseKh_OENfVmO1Ylc_6DnQz-Sr-AsyXM_Kk4CHxAgz1hzbvf7yuSlmUkE9rOURxKj8PkdgZlcnFCpU0'
  },
  {
    id: 'item-1',
    name: 'Signature Iced Latte',
    nameKo: '시그니처 아이스 라떼',
    category: 'Coffee',
    price: 6500,
    currency: 'KRW',
    status: 'ACTIVE',
    description: 'A layered iced latte crafted with modern Korean aesthetic, using rich espresso and organic cream.',
    descriptionKo: '부드러운 유기농 유크림과 진한 하우스 블렌드 에스프레소를 미니멀한 레이어로 표현해 낸 아이스 라떼.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDA9Rdv__8kU8_FQDGzxCkB-cUlPwOILJY3bDXvc0z56Is_S9_JLAycz5F7rKAAtLTglt328u11H1XmB9-hYs3p0xQepXa3FugrbN6JI8CowWxGxly-_NjNA7dP3_NhP4-aDSbnkvnqd49XxiSeshSdqIiZA1sHZuKpjUinbr3oKNz24xqEa47HinCCebZCtCE7WMUwQRqhdtEjdsifQsrZr1x-ZMtvocK2q-ghok5VomrWy-iMxL3lIBd63a6BAMSORf3-Dlz7ma4'
  },
  {
    id: 'item-usd-2',
    name: 'Silent Cold Brew',
    nameKo: '침묵의 콜드브루',
    category: 'Coffee',
    price: 6.00,
    currency: 'USD',
    status: 'ACTIVE',
    description: '12-hour slow drip extraction yielding notes of dark chocolate and stone fruit.',
    descriptionKo: '차가운 이슬 물방울로 12시간 동안 한 방울씩 고요하게 모아 다크 초콜릿의 산미와 과일 향을 극대화한 콜드브루.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsqoSr-4GPA9sNFOE2-qF6-NjFJHTrCaOnh0ZoyVFOD_cC122uLpVsAfViVEBC_AnM3z5OtxlT5ev-C1aR0DQkCDQaE3ItWxRdgUjX7-rHzwIp2lDbrdyg4jD6xE5J6D6IeD3vqQi1YDPbvuF7I0iv_XkVybSZLOZU9Zs0jFkvmoIkg00n5h5swAql_5HP3qldt-FtSPOueQ-sbt7S09eFn_c1fKyjuCm9LbZd1wA3dWPp0b9qEcS7I5RI6ddbhifI2HWEZ_FJycw'
  },
  {
    id: 'item-usd-3',
    name: 'Canvas Flat White',
    nameKo: '도화지 플렛 화이트',
    category: 'Coffee',
    price: 5.50,
    currency: 'USD',
    status: 'ACTIVE',
    description: 'A concentrated double shot blended with silk-textured steamed milk.',
    descriptionKo: '도화지 위에 하얀 수묵화가 번지듯 스팀 밀크 위에 짙은 에스프레소 리스트레토 투샷이 우아하게 내려진 플랫 화이트.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkxsQdTxgsW6iZSx3k66OGop_UHIfTURu6ReKmKP3qgB1teKpMZ5iROYJjlJGo7X4Oc14dyA6oLFh_kZaM6bVPcXr_PkxCN6-tQ0mD6LFcm4plWPL-2go-LCeUUo-OYFmml8fBOP49ppIyT7BvCeKorRX3Wv9-Ux--llo_vZ8LJHKu4r1P3bCNChSLCXW0zVWcH6wo4lZZK_3WWzuFtB5o8qUy0iPsG9mhQfdSFlekNx77005NPfhedqth_8e7pTuavPSo9OsvTBU'
  },
  {
    id: 'item-usd-6',
    name: 'Ritual Pour Over',
    nameKo: '의식의 필터 커피',
    category: 'Coffee',
    price: 9.00,
    currency: 'USD',
    status: 'ACTIVE',
    description: 'Single origin beans selected weekly. Ask our barista for today\'s profile.',
    descriptionKo: '매주 가장 빼어난 상태를 자랑하는 단일 농장 원두를 선별하여 가마식 세라믹 드리퍼로 가닥가닥 투명하게 드립한 커피.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDspGkFL6lfY-rH-wB6V2opWo2Hci8xAPfGDd1cM6IhjrvVzqcAz8oTXVVcEYRCrD0alrvuwHBJ_4kTFSNdPng8Juszmdf4cuoJjNOmuvh0PJQJvFx6l09YOtZ3pPAtxIo-wGSIP3di7-ot3-w6lujabDkCneCwz9_reTTk4GYd7dou5vgYvfr5uLg7VgsL5SWGO4kLoctNAuHRwE4x8LjjZdU-GUEjx8WE-MR-FZJxTiVWEsib1ZHxgRJ_ITGzqaWSlklrXe2PRvw'
  },

  // --- TEA CATEGORY ---
  {
    id: 'item-tea-1',
    name: 'Matcha Layered Shot',
    nameKo: '안개 말차 라떼',
    category: 'Tea',
    price: 8.00,
    currency: 'USD',
    status: 'ACTIVE',
    description: 'Ceremonial grade matcha from Uji combined with our house cold espresso blend.',
    descriptionKo: '의식용 천연 우지 말차의 가벼운 떫은맛과 달콤한 오트밀크가 안개처럼 서서히 레이어로 레이아웃을 그리는 차.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkyi_6d53Eq_nsz4XthVX3Y1VawyroJL8jITwr6yqW9ro7ZVvm0fu3wPxbqY4JOJ87ryEk0CZC5YocJPg6l3U4z7oETDeWeY1uAHR9AFA0Xus6cxPGPK5dyR5bZPQffecu3yjlg1PgVqkLq1BLhPtYWgpH81t7p8oh85k2FZ5E9u1gMLMU8_Ia_dFz_wMatdxdc_hYUAZTllsY4_reZBwjOmuWBvAwrx9SgiNbIEilJEM71xUr3PQKHcrZpuigE7mn7vt83Fyu4gA'
  },
  {
    id: 'item-tea-2',
    name: 'Charcoal Hojicha Milk',
    nameKo: '참숯 볶음 호지차 밀크',
    category: 'Tea',
    price: 6.50,
    currency: 'USD',
    status: 'ACTIVE',
    description: 'Deep roasted green tea over binchotan charcoal for an earthy, smoky and comforting milk beverage.',
    descriptionKo: '최고급 비장탄 참숯으로 깊게 타지 않게 볶은 호지차의 연기와 흙 내음이 가미된, 마음 깊이 스며드는 따뜻한 밀크 티.',
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'item-tea-krw-1',
    name: 'Moonlight Pear & Ginger',
    nameKo: '달빛 배 생강 차',
    category: 'Tea',
    price: 7000,
    currency: 'KRW',
    status: 'ACTIVE',
    description: 'Curated herbal blend with Korean dried pear, honeyed young ginger, and organic chrysanthemum flowers.',
    descriptionKo: '달빛이 내린 밤처럼 따뜻하게 즐길 수 있도록 한 국산 달콤한 마른 배와 벌꿀에 재운 아기 생강, 유기농 국화 이슬의 만남.',
    imageUrl: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=600&auto=format&fit=crop'
  },

  // --- DESSERT CATEGORY ---
  {
    id: 'item-dessert-1',
    name: 'Charcoal Sesame Terrine',
    nameKo: '숯 검정 흑임자 테린느',
    category: 'Dessert',
    price: 8.50,
    currency: 'USD',
    status: 'ACTIVE',
    description: 'An obsidian-dark, incredibly dense and rich chocolate terrine layered with deep black sesame paste.',
    descriptionKo: '흑임자의 묵직한 고소함과 짙은 최고급 프랑스식 카카오 빈을 조합하여, 마치 묵직한 검정 현무암 돌처럼 조각해 낸 꾸덕한 디저트.',
    imageUrl: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'item-dessert-krw-1',
    name: 'Moon White Rice Mousse',
    nameKo: '보름달 백설 쌀무스',
    category: 'Dessert',
    price: 7500,
    currency: 'KRW',
    status: 'ACTIVE',
    description: 'A delicate white sphere containing organic rice custard, mugwort gelée, and a crunchy toasted grain base.',
    descriptionKo: '조선백자 백호와 달을 연상시키는 순백의 구체 케이크. 국산 쌀로 만든 커스터드, 은은한 쑥 젤리, 고소한 오곡 누룽지 시트의 매력.',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop'
  },

  // --- BAKERY CATEGORY ---
  {
    id: 'item-bakery-1',
    name: 'Dark Chocolate Croissant',
    nameKo: '초코 기와 크로와상',
    category: 'Bakery',
    price: 4800,
    currency: 'KRW',
    status: 'ACTIVE',
    description: 'Flaky golden-brown croissant layered with dark artisanal chocolate and baked to perfection.',
    descriptionKo: '한국의 진한 기와 무늬를 닮은 겉바속촉 크로와상. 다크 아티장 벨기에 초콜릿 칩이 부드러운 결마다 겹쳐져 있는 명품 빵.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAR6HpaVYxBDkaTN7SEHNcBICCVga88e2_Y2-c_2IyTQcfMUtbxMkRE0tj5AcyJW6bUtMoWNNfBRsN5VVcnvm2_s4xi6F6t1Lq9tIf5BCpu3B7OzTg1a8ekLMORkXtPBUynLG6RyDL7clUfNJs0J7pwxtMDbGG7-KEMnq3pnM8mjjKidDdCIwLKFgt6hA5GxQAPs7EsQ8rwt6EA-hh8ZCTQDWR-4uvRXJg23cpGRgncjs4-f0ssU09bXexjeR5RVvOMlmB-Iy8wYaU'
  },
  {
    id: 'item-bakery-2',
    name: 'Salted Butter Sourdough',
    nameKo: '소금 버터 사워도우',
    category: 'Bakery',
    price: 5.00,
    currency: 'USD',
    status: 'ACTIVE',
    description: 'Naturally fermented sourdough baked on stone slabs, brushed with aged Korean sea-salt butter.',
    descriptionKo: '돌가마에서 천연 발효해 바삭한 겉껍질을 가진 호밀 빵. 지리산 옹기에서 가공하고 볶은 전통 구운 소금과 유기농 버터를 마감 칠.',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop'
  },

  // --- SEASONAL SPECIALS CATEGORY ---
  {
    id: 'item-seasonal-1',
    name: 'Persimmon Chestnut Cream Latte',
    nameKo: '가을 단감 공주밤 크림 라떼',
    category: 'Seasonal Specials',
    price: 8.50,
    currency: 'USD',
    status: 'ACTIVE',
    description: 'Lush visual layer of hand-whipped sweet chestnut pureé, fresh espresso, and golden persimmon compote.',
    descriptionKo: '충남 공주의 고소한 찐 밤을 정성껏 내린 밤 크림, 묵직하고 밀도 높은 에스프레소, 그리고 황금빛 단감 홍시 베이스가 선사하는 계절감.',
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'item-seasonal-2',
    name: 'Jeju Green Tangerine & Thyme Tonic',
    nameKo: '제주 청귤 타임 에이드',
    category: 'Seasonal Specials',
    price: 8.00,
    currency: 'USD',
    status: 'ACTIVE',
    description: 'Vibrant cold-pressed green tangerine syrup from Hallasan slopes, fizzy deep-spring mineral water, and clean wild thyme herbs.',
    descriptionKo: '제주 한라산 비탈에서 구슬땀을 흘리며 농사지은 어린 청귤 청에 깨끗한 광천수 한 잔, 야생 유기농 타임 허브를 장식하여 고요한 활력을 주는 기조 음료.',
    imageUrl: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=600&auto=format&fit=crop'
  },

  // --- GOODS CATEGORY ---
  {
    id: 'item-goods-1',
    name: 'Signature Oak Roast',
    nameKo: '여백 참나무 하우스 원두',
    category: 'Goods',
    price: 24000,
    currency: 'KRW',
    status: 'ACTIVE',
    description: '250g premium coffee beans roasted with a warm oak profile, perfect for contemplative mornings.',
    descriptionKo: '250g 스페셜티 하우스 원두. 전통 참나무 숯가마 열기로 가마 안에서 저온 로스팅 하여 아늑한 모닥불과 깊은 짙은 신사적인 오크 향의 끝 마루.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQM9xryIe9Nif6l-psCJqShEO0dmV51hh7_dTzlsOA7yKhYDQgL48B4MpTjzcao1P9djETePnCRVkHe6rbSmkPRKcFxyYfgwt-t1-jS0jXsyi_Ej_rRTlq3_UfVsxXNBAQlzFLdr_BG12345nDsMagqrslXSM9Lfn2NhTMCQdCS6kiClYzm33yEVO9v3liXW2J0E4wuZHSKfFyuDMQgqPqlX3fCZwck8qZd-4PAsuDFMVdMKsiRtMK4Ziht7EI42uYbZ1Xs04mJRk'
  },
  {
    id: 'item-goods-2',
    name: 'Moon Ceramic Mug',
    nameKo: '여백 달항아리 머그컵',
    category: 'Goods',
    price: 38000,
    currency: 'KRW',
    status: 'ACTIVE',
    description: 'Hand-glazed warm white ceramic mug showcasing perfect natural warmth and organic textures.',
    descriptionKo: '달항아리의 순백한 곡선을 재해석하여 도예가가 한 점씩 직접 빗질 성형하여 구운 수공예 따뜻한 질감의 소장용 도자기 세라믹 머그 잔.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVwOkdNOIW75jN7aJCsVIqIeRiobynUxBLtsz4ARhFBZ5VFh1rGnhQvz9fjY-kg7Cdskz4M9khEB_YhHSlVKN03kbW5eNvqwf90l83iSwfna5O0gAhp72WQIURQ0-WEpg-XguO7QLrpPAl1tl_vLNzRLlJFN7MECky6D9Y3EVcyy4KLIqioKLNJchJczOjBf2gSmeXsV-_IOyK4_zcJqogh7BklF5pHANTgTyFFRrksZpdAf63-UUP9bWi0LLcwKqf1cJhS-jgQj4'
  },
  {
    id: 'item-3',
    name: 'Seasonal Origin: Ethiopia',
    nameKo: '시즌 싱글 오리진 에티오피아',
    category: 'Coffee',
    price: 8000,
    currency: 'KRW',
    status: 'SOLD_OUT',
    description: 'Single-origin filter coffee with vivid notes of floral jasmine and stone fruit.',
    descriptionKo: '재스민 꽃내음과 산뜻한 살구 같은 과실의 아기자기한 이슬 향을 극대화한 싱글오리진 필터 커피 (조기 전량 매진).',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCz8AeuPXHQhCE7dSKeKIrbbNTyrhV2WfWa2oD1S1AutBhSPwUdDvSgGZEolt9mqokHa8E4iTROC6UfE6c548ATDz7_ExWPDeg8X1mFM62e09ODmrycVPLjA_-dGMclhBEuixFFL_tTujjE5tyqUU3ZhGsmzbtu3tTN5jvnacslaH2TismzAyhXy1n-MZ6lScM8pT1rYa1uBPsfUIgihmtbjh3_Rn47_cavbN_OJ_6RGsu2kOPjijPKXKCoQ5y6o22N4TXGoyDvLdI'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '#ORD-2841',
    customerName: 'Lee Ji-won',
    phoneNumber: '+82 010 3345 8892',
    pickupTime: '10:30 AM - 11:30 AM',
    items: [
      {
        menuItem: INITIAL_MENU_ITEMS.find(item => item.id === 'item-1') || INITIAL_MENU_ITEMS[1],
        quantity: 1
      },
      {
        menuItem: INITIAL_MENU_ITEMS.find(item => item.id === 'item-bakery-1') || INITIAL_MENU_ITEMS[10],
        quantity: 1
      }
    ],
    subtotal: 11300,
    shipping: 0,
    tax: 0,
    total: 11300,
    currency: 'KRW',
    status: 'COMPLETED',
    createdAt: '10 minutes ago'
  },
  {
    id: '#ORD-2842',
    customerName: 'Kim Min-seo',
    phoneNumber: '+82 010 9924 1152',
    pickupTime: '11:00 AM - 12:00 PM',
    items: [
      {
        menuItem: INITIAL_MENU_ITEMS.find(item => item.id === 'item-1') || INITIAL_MENU_ITEMS[1],
        quantity: 1
      }
    ],
    subtotal: 6500,
    shipping: 0,
    tax: 0,
    total: 6500,
    currency: 'KRW',
    status: 'PENDING',
    createdAt: '1 hour ago'
  }
];

export const INITIAL_ACTIVITIES: SystemActivity[] = [
  {
    id: 'act-1',
    text: 'Inventory Sync Completed',
    timestamp: '10 minutes ago',
    type: 'SYNC'
  },
  {
    id: 'act-2',
    text: 'New item "Jeju Green Tangerine" added to draft',
    timestamp: '2 hours ago',
    type: 'ADD'
  },
  {
    id: 'act-3',
    text: 'Menu visibility updated for "Seasonal Specials"',
    timestamp: 'Yesterday, 14:20',
    type: 'UPDATE'
  }
];
