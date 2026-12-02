const SCHEDULES = {
  thu: {
    title: "목요일 — 에어로케이 RF0324 (18:05 나리타 T3 도착) → 닛포리 → 히가시카나가와",
    summary: "18:05 나리타 T3 도착 → 공항제2빌딩역(18:50~19:20) 게이세이 본선 특급 → 닛포리 → JR 게이힌도호쿠 → 히가시카나가와(조나단) → 신요코하마 숙소",
    mapUrl: "https://www.google.com/maps/dir/成田空港第3ターミナル/空港第２ビル駅/日暮里駅/東神奈川駅/ジョナサン+反町店/Shin-Yokohama+Fuji+View+Hotel",
    flow: ["✈️ 나리타 T3(18:05)", "🚶15분", "🚉 공항제2빌딩역", "🚆 게이세이특급 ~75m", "🚉 닛포리", "🚆 JR게이힌도호쿠 ~48m", "🍽️ 조나단 탄마치", "🚆 8m", "🏨 신요코하마 숙소"],
    steps: [
      {
        time: "18:05~19:00",
        title: "✈️ 에어로케이 RF0324 나리타 T3 도착 → 공항제2빌딩역 이동",
        type: "spot",
        desc: "청주 15:50 출발 → 나리타 T3 18:05 도착. 입국수속 후 연결통로(도보 12~15분 또는 무료셔틀)로 공항제2빌딩역 이동.",
        query: "空港第２ビル駅"
      },
      {
        time: "19:00~20:15",
        title: "게이세이 본선 특급(우에노행) → 닛포리역",
        type: "spot",
        desc: "공항제2빌딩역(19시대 20~40분 간격 운행, 약 70~75분 소요). *빠른 스카이라이너(36분)도 같은 승강장. 아래 '위치 보기'에서 당일 분단위 시간표 확인!",
        query: "https://www.google.com/maps/dir/空港第２ビル駅/日暮里駅/data=!4m2!4m1!3e3"
      },
      {
        time: "20:15~21:05",
        title: "닛포리 → 히가시카나가와 (JR 게이힌도호쿠선 직통)",
        type: "spot",
        desc: "닛포리역에서 JR 게이힌도호쿠선(요코하마·오후나 방면) 환승 → 히가시카나가와역 도착 (약 45~50분).",
        query: "東神奈川駅"
      },
      {
        time: "21:10~22:10",
        title: "[저녁] 조나단 탄마치점 (히가시카나가와 도보 7분)",
        type: "food",
        desc: "늦은 저녁 식사 후 JR 요코하마선(8분)으로 신요코하마 숙소 이동.",
        query: "ジョナサン 反町店"
      },
      {
        time: "22:25~",
        title: "Shin-Yokohama Fuji View Hotel 체크인 & MEGA 돈키호테(새벽 4시까지)",
        type: "shop",
        desc: "숙소 체크인 후 여유 있으면 MEGA 돈키호테 신요코하마점(09:00~익일 04:00) 들르기!",
        query: "MEGAドン・キホーテ 新横浜店"
      }
    ]
  },
  fri: {
    title: "금요일 — 츠지한 포장 + 긴자 문구·시계·선물 + 오모테산도 빈티지·티 + 시부야 d47 저녁",
    summary: "11:00 츠지한 포장 → 긴자 문구·시계·센비키야·도지마롤 → 오모테산도 ether·티세레모니 → 시부야 히카리에 d47 식당·스토어",
    mapUrl: "https://www.google.com/maps/dir/つじ半+日本橋本店/銀座+伊東屋/東京鳩居堂+銀座本店/銀座三越/ファイアーキッズ+銀座ナイン店/ether+南青山/櫻井焙茶研究所/d47食堂+渋谷ヒカリエ",
    flow: ["🍱 츠지한 포장(11:00)", "10분", "✏️ 긴자 문구·센비키야·도지마롤(11:45)", "15분", "🛍️ ether·티세레모니(15:30)", "도보12분", "🍽️ 시부야 d47 식당(18:30)"],
    steps: [
      {
        time: "11:00~11:45",
        title: "[점심] 츠지한 포장 (니혼바시 본점 또는 아크 힐즈점)",
        type: "food",
        desc: "오가와 오픈런 대신 츠지한 테이크아웃으로 웨이팅 없이 바로 픽업! (니혼바시 본점은 긴자 도보 12분, 아크 힐즈점은 긴자↔오모테산도 중간. 생선회 덮밥이라 픽업 후 바로 드시는 걸 추천)",
        query: "つじ半 日本橋本店"
      },
      {
        time: "12:40~15:25",
        title: "긴자·니혼바시 (문구 3대장 · 시계 · 센비키야 · 도지마롤)",
        type: "shop",
        desc: "✏️ 이토야·큐쿄도·로프트 → ⌚ 파이어키즈 긴자 나인 → 2nd ST/RAGTAG → 🎁 센비키야(선물) & 🍰 긴자 미츠코시(도지마롤·프레데릭 카쎌).",
        query: "銀座三越"
      },
      {
        time: "긴자 내 추가",
        title: "🍵 [긴자 찻잎·다구] 차노하 (유튜버 1픽) & 센차도 도쿄",
        type: "shop",
        desc: "• 차노하(茶の葉, 마쓰야 긴자 B1F): 긴자 이토야 바로 건너편! 유튜버 1픽 정통 단일품종 찻잎·티룸\n• 센차도 도쿄(煎茶堂東京, 긴자 5-10-10): 긴자 미츠코시 바로 뒤, 싱글 오리진 센차 캔 & '투명 급수(다구)' 구매 추천",
        query: "煎茶堂東京 銀座"
      },
      {
        time: "15:40~17:00",
        title: "오모테산도 · 미나미아오야마 (빈티지 · 그릇 · 모자)",
        type: "shop",
        desc: "긴자선 15분. 🛍️ ether(13:00~20:00) → 🍽️ 스파이럴 마켓(그릇) → 🧢 OVERRIDE 진구마에(모자) → kagamirock → (선택) ✏️ THINK OF THINGS.",
        query: "ether 南青山"
      },
      {
        time: "17:00~18:10",
        title: "[티 세레모니 · 다구 쇼핑] 사쿠라이 재패니즈 티 익스피리언스",
        type: "shop",
        desc: "ether 바로 근처 미나미아오야마! 로스팅 일본차·말차 티 코스 시음과 함께 다기·찻잔·다구 쇼핑 및 구경.",
        query: "櫻井焙茶研究所"
      },
      {
        time: "18:30~20:30",
        title: "[저녁 & 쇼핑] 시부야 히카리에 8F d47 식당 · 스토어",
        type: "food",
        desc: "일본 47개 현의 제철 정식(d47 SHOKUDO) 저녁 식사 + d47 design travel store·뮤지엄 구경! 시부야역 직결이라 도큐 신요코하마선 타고 숙소 복귀도 바로 됩니다.",
        query: "d47食堂 渋谷ヒカリエ"
      },
      {
        time: "덤 · 선택",
        title: "🍵 [덤] 쵸케이쿄 (聴景居 · 다이칸야마 티 바)",
        type: "food",
        desc: "시부야에서 도큐 도요코선 1정거장(다이칸야마 힐사이드 테라스 F동 B1F)! 유튜버 추천 8석 규모 프리미엄 일본차·티 칵테일 바. (테이블체크 사전 예약 권장, 수요일 휴무)",
        query: "聴景居 代官山"
      }
    ]
  },
  sat: {
    title: "토요일 — 키치조지(지브리·문구·파칭코) → 롯폰기(국립신미술관·야경)",
    summary: "13:00 지브리 → 15:20 문구(36 사브로·페이퍼메시지) → 16:00 파칭코 체험 → 17:20 국립신미술관(카페·저녁) → 19:15 롯폰기 야경",
    mapUrl: "https://www.google.com/maps/dir/トニーズピザ+吉祥寺/山田文具店+三鷹/三鷹の森ジブリ美術館/36+サブロ/PAPER+MESSAGE+吉祥寺店/吉祥寺駅/国立新美術館/ルイ・ヴィトン+六本木ヒルズ店/1-chōme-3+Higashiazabu/麻布台ヒルズ",
    flow: ["🍕 토니스피자(11:00)", "15분", "✏️ 야마다 문구점(12:10)", "10분", "🌲 지브리(13:00)", "18분", "✏️ 36 사브로·페이퍼(15:20)", "도보3분", "🎰 파칭코(16:00)", "33분", "🏛️ 국립신미술관(17:20)", "19분", "✨ 롯폰기 야경(19:15)"],
    steps: [
      {
        time: "11:00~12:00",
        title: "[아점] 토니스피자 (키치조지)",
        type: "food",
        desc: "아침 겸 점심 식사 후 미타카 방면 이동.",
        query: "トニーズピザ 吉祥寺"
      },
      {
        time: "12:15~12:45",
        title: "✏️ 야마다 문구점 (미타카)",
        type: "shop",
        desc: "지브리 박물관 가기 전 레트로 감성 문구점 구경 후 도보 12~15분 지브리 이동.",
        query: "山田文具店 三鷹"
      },
      {
        time: "13:00~15:00",
        title: "미타카의 숲 지브리 박물관 (예약 고정 2시간)",
        type: "spot",
        desc: "13:00 입장 → 15:00 퇴장. 키치조지 역 방면 도보 18분.",
        query: "三鷹の森ジブリ美術館"
      },
      {
        time: "15:20~16:00",
        title: "✏️ 36 사브로 & 페이퍼메시지 (키치조지)",
        type: "shop",
        desc: "문구·종이 소품 쇼핑.",
        query: "36 サブロ 吉祥寺"
      },
      {
        time: "16:00~16:45",
        title: "🎰 파칭코 체험 (키치조지 역 앞)",
        type: "spot",
        desc: "시트 토요일 일정! 키치조지 역 앞 대형 파칭코 홀(라쿠엔/메가가이아 등)에서 가볍게 40분 체험 후 16:45 전철 33분 이동.",
        query: "パチンコ 吉祥寺駅"
      },
      {
        time: "17:20~19:00",
        title: "[카페/저녁] 국립신미술관 (토 20:00 마감)",
        type: "food",
        desc: "17:20 도착 시 2F 살롱 드 테 론드(18:00 마감) 및 3F 브라스리 폴 보퀴즈(21:00 마감) 저녁 식사·굿즈샵 모두 이용 가능!",
        query: "国立新美術館"
      },
      {
        time: "19:15~21:15",
        title: "롯폰기 일루미네이션 · 도쿄타워 · 아자부다이 힐즈",
        type: "spot",
        desc: "루이비통 케야키자카 육교(19분) → 세븐일레븐 5-2-1(9분) → 히가시아자부 1-3(15분) → 아자부다이 힐즈 트리. (아자부주반 '아마노야' 감미도코로 도보권)",
        query: "麻布台ヒルズ"
      },
      {
        time: "덤 · 20시 전",
        title: "🍵 [찻잎 쇼핑] 사보에 도쿄 (SABOE TOKYO · 아자부다이 힐즈)",
        type: "shop",
        desc: "아자부다이 힐즈 가든 플라자 C 1F! 오가타 신이치로 디렉팅 일본차 브랜드. 10가지 블렌딩 찻잎(T., Collection) 시향·구매 및 다구 구경.",
        query: "SABOE TOKYO 麻布台ヒルズ"
      }
    ]
  },
  "sun-fuji": {
    title: "일요일 (기본) — 시즈오카(천국의계단·시라이토·야키소바) + 가와구치코 + 다이코쿠 PA",
    summary: "07:00 신요코하마 → 08:40 천국의계단(후지시) → 후지노미야(센겐타이샤·야키소바/사와야카) → 시라이토폭포·타누키코 → 오이시공원·아라쿠라야마 → 다이코쿠 PA",
    mapUrl: "https://www.google.com/maps/dir/Shin-Yokohama+Fuji+View+Hotel/富士山夢の大橋/富士山本宮浅間大社/白糸の滝/田貫湖/大石公園/新倉山浅間公園/大黒パーキングエリア",
    flow: ["🚗 신요코하마(07:00)", "1h40m", "🪜 천국의 계단(08:40)", "20m", "⛩️ 후지노미야·야키소바(09:20)", "20m", "💦 시라이토폭포·타누키코(10:40)", "45m", "🗻 오이시·아라쿠라야마(13:00)", "2h", "🏎️ 다이코쿠 PA(18:00~)"],
    steps: [
      {
        time: "07:00~08:40",
        title: "🚗 [시즈오카 1] 신요코하마 출발 → 후지산 천국의 계단 (유메노 오하시)",
        type: "spot",
        desc: "도메이 고속도로 후지IC 경유 약 1시간 40분. 전용 무료 주차장(약 25대) 만차 전 오전 도착 추천! (※스노우타이어·ETC 필수)",
        query: "富士山夢の大橋"
      },
      {
        time: "09:15~10:30",
        title: "🍜 [시즈오카 2] 후지노미야 센겐타이샤 · 야키소바(니지야미미/오미야 요코초)",
        type: "food",
        desc: "차로 20분. 후지산 홍구 센겐타이샤 산책 & 유저 북마크 '니지야미미'(또는 오미야 요코초 후지노미야 야키소바, 사와야카 햄버그) 이른 점심/간식!",
        query: "富士山本宮浅間大社"
      },
      {
        time: "10:45~12:15",
        title: "💦 [시즈오카 3] 시라이토 폭포 & 타누키코 (역후지)",
        type: "spot",
        desc: "차로 15~20분. 후지산 눈 녹은 물이 쏟아지는 명승 시라이토 폭포 + 호수에 후지산이 비치는 타누키코 드라이브.",
        query: "白糸の滝 富士宮"
      },
      {
        time: "13:00~14:30",
        title: "🗻 [야마나시 1] 가와구치코 오이시 공원 · 로손 (또는 호우토우 후도)",
        type: "spot",
        desc: "국도 139호 북상 약 45분. 오이시 공원 호반 산책 & 로손 가와구치코 인증샷.",
        query: "大石公園 河口湖"
      },
      {
        time: "14:45~15:45",
        title: "⛩️ [야마나시 2] 아라쿠라야마 센겐 공원 (추레이토) · (선택) 후지큐 하이랜드",
        type: "spot",
        desc: "차로 15분. 397개 계단 위 오층탑+후지산 촬영 후 시간 여유 시 바로 옆 후지큐 하이랜드(외관/1~2개) 들르고 도메이 고속도로 복귀!",
        query: "富士急ハイランド"
      },
      {
        time: "16:00~20:00",
        title: "🏎️ 요코하마 다이코쿠 PA (자동차쇼·카밋) → 숙소 복귀",
        type: "spot",
        desc: "상행 정체 감안 약 2시간~2시간 30분 이동 → 18:00~19:30 다이코쿠 PA(20시 전 진입 권장) 구경 후 숙소 20분 복귀!",
        query: "大黒パーキングエリア"
      }
    ]
  },
  "sun-yokohama": {
    title: "일요일 (예비1) — 요코하마 나폴리탄 발상지 · 항구 풀코스",
    summary: "10:30 컵라면 박물관 → 12:30 호텔 뉴 그랜드(점심) → 14:30 야마시타·바샤미치 주반칸(카페) → 17:00 오산바시 노을",
    mapUrl: "https://www.google.com/maps/dir/カップヌードルミュージアム+横浜/横浜赤レンガ倉庫2号館/ホテルニューグランド/山下公園/横浜港大さん橋国際客船ターミナル",
    flow: ["🍜 컵라면 박물관(10:30)", "10분", "🍝 호텔 뉴 그랜드 점심(12:30)", "바로 앞", "🌊 야마시타 공원(14:00)", "10분", "☕ 주반칸·아카렌가(15:00)", "8분", "🌅 오산바시 노을(17:00)"],
    steps: [
      {
        time: "10:30~12:15",
        title: "컵라면 박물관 (마이 컵누들 만들기 체험)",
        type: "spot",
        desc: "미나토미라이역/사쿠라기초역 도보권. 나만의 컵라면 제작 체험.",
        query: "カップヌードルミュージアム 横浜"
      },
      {
        time: "12:30~13:50",
        title: "[점심] 호텔 뉴 그랜드 '더 카페' (나폴리탄 발상지)",
        type: "food",
        desc: "타베로그 고평점! 스파게티 나폴리탄·씨푸드 도리아·푸딩 아 라 모드 원조.",
        query: "ホテルニューグランド ザ・カフェ"
      },
      {
        time: "14:00~16:40",
        title: "[카페·산책] 야마시타 공원 · 바샤미치 주반칸 · 아카렌가",
        type: "food",
        desc: "야마시타 공원 산책 후 클래식 킷사텐 바샤미치 주반칸(10:00~20:30) 또는 아카렌가 창고·I'm donut? 해머헤드.",
        query: "馬車道十番館"
      },
      {
        time: "17:00~19:00",
        title: "오산바시 부두 노을 & 저녁(차이나타운 / 우천 시 랜드마크)",
        type: "spot",
        desc: "해 질 녘 360도 야경 감상 후 차이나타운 저녁 식사. 비 오면 랜드마크 플라자 실내로 이동.",
        query: "横浜港大さん橋国際客船ターミナル"
      }
    ]
  },
  "sun-tokyo": {
    title: "일요일 (예비2) — 도쿄 1주 오에도 마켓 · 스시 · 리가 로얄/킷사텐",
    summary: "09:30 오에도 골동품 시장 → 11:30 긴자 스시(점심) → 14:00 킷사텐/리가 로얄 라운지 → 17:30 가조엔·저녁",
    mapUrl: "https://www.google.com/maps/dir/東京国際フォーラム/梅丘寿司の美登利+銀座店/カフェ・ド・ランブル/リーガロイヤルホテル東京/ホテル雅叙園東京",
    flow: ["🏺 오에도 마켓(09:30)", "10분", "🍣 긴자 스시 점심(11:30)", "5분", "☕ 카페 드 람브르(13:30)", "32분", "🌿 리가 로얄 가든라운지(15:30)", "33분", "🏨 가조엔·저녁(17:30)"],
    steps: [
      {
        time: "09:30~11:15",
        title: "오에도 골동품 시장 (도쿄 국제포럼)",
        type: "shop",
        desc: "매월 1·3주 일요일 09:00~16:00! 첫째 주 일요일이라 딱 열립니다.",
        query: "東京国際フォーラム 大江戸骨董市"
      },
      {
        time: "11:30~13:15",
        title: "[점심] 일요일 스시 (스시노미도리·미코스시·츠지한·네무로 하나마루)",
        type: "food",
        desc: "모두 일요일 영업! 웨이팅 길면 스시잔마이 본점(24h) 또는 스시로/하마스시로 전환.",
        query: "梅丘寿司の美登利 銀座店"
      },
      {
        time: "13:30~16:45",
        title: "[카페] 카페 드 람브르 / 킷사 유 / 리가 로얄 가든 라운지",
        type: "food",
        desc: "긴자 카페 드 람브르(11:00~18:00) 후 와세다 리가 로얄 호텔 가든 라운지(주말 ~18:30)에서 정원 뷰 티타임!",
        query: "リーガロイヤルホテル東京"
      },
      {
        time: "17:30~20:00",
        title: "[저녁·실내] 호텔 가조엔 도쿄 또는 시부야 차테이 하토우",
        type: "spot",
        desc: "우천 시 가조엔 실내 건축 구경, 밤까지 여는 킷사텐 차테이 하토우(23:00 마감) 추천.",
        query: "茶亭 羽當"
      }
    ]
  },
  mon: {
    title: "월요일 — 에어로케이 RF0391 (10:35 나리타 T3 출발) 귀국",
    summary: "06:45 신요코하마 숙소 출발 → 요코하마역(N'EX) 또는 닛포리(게이세이) → 08:30 나리타 T3 도착 → 10:35 청주행 출발",
    mapUrl: "https://www.google.com/maps/dir/Shin-Yokohama+Fuji+View+Hotel/横浜駅/空港第２ビル駅/成田空港第3ターミナル",
    flow: ["🏨 신요코하마(06:45)", "🚆 ~10m", "🚉 요코하마역", "🚆 N'EX ~90m", "✈️ 나리타 T3(08:30)", "🛫 10:35 출발"],
    steps: [
      {
        time: "06:45~08:30",
        title: "신요코하마 숙소 → 나리타 제2·3터미널역 이동",
        type: "spot",
        desc: "요코하마역에서 나리타 익스프레스(N'EX, 약 90분) 또는 JR+게이세이 이용. ※귀국 공항이 나리타라 보석함 캔은 금요일 우에노/이세탄에서 꼭 미리 구매!",
        query: "成田空港第3ターミナル"
      },
      {
        time: "10:35~13:05",
        title: "✈️ 에어로케이 RF0391 나리타(NRT) → 청주(CJJ)",
        type: "spot",
        desc: "10:35 나리타 출발 → 13:05 청주 도착 (2시간 30분 소요).",
        query: "成田空港第3ターミナル"
      }
    ]
  }
};

const ILLUM_SPOTS = [
  {
    name: "🎄 마루노우치 · KITTE (해리포터 테마 트리)",
    hours: "16:00 ~ 24:00 (12월 · ~2/14)",
    tip: "도쿄역 앞 1.2km 샴페인 골드 가로수길 + 해리포터 콜라보 트리 & KITTE 실내 대형 트리.",
    img: "https://img.rurubu.jp/img_srw/andmore/images/0000686018/Cgct6cRF62X8I2ppqXqROy9mhrX1XF0kKFcwZ0a7.jpg",
    query: "丸の内仲通り イルミネーション",
    photoQuery: "丸の内 クリスマスツリー イルミネーション"
  },
  {
    name: "🎄 아자부다이 힐즈 (까르띠에 대형 트리)",
    hours: "11:00 ~ 23:00 (~12/25)",
    tip: "중앙 광장(센트럴 그린) 대형 크리스마스 트리와 마켓. 잔디 경사 위에서 구도 잡기 추천.",
    img: "https://www.hakuten.co.jp/wp-content/uploads/2024/06/3-.jpg",
    query: "麻布台ヒルズ",
    photoQuery: "麻布台ヒルズ クリスマスツリー イルミネーション"
  },
  {
    name: "🎄 도쿄 미드타운 롯폰기 (진짜 전나무 트리)",
    hours: "17:00 ~ 23:00 (~12/25)",
    tip: "롯폰기 힐즈에서 도보 10분! 비눗방울·빛·음악 연출과 진짜 전나무 대형 트리.",
    img: "https://www.green-display.co.jp/wp/wp-content/uploads/2021/12/a760ab8c3c8b97972433ac4c885e1c3c-scaled.jpg",
    query: "東京ミッドタウン 六本木",
    photoQuery: "東京ミッドタウン クリスマスツリー イルミネーション"
  },
  {
    name: "✨ 롯폰기 힐즈 케야키자카 (루이비통 육교)",
    hours: "17:00 ~ 23:00 (~12/25)",
    tip: "Snow & Blue 조명 터널 정중앙에 도쿄타워가 들어오는 대표 스팟. 폰 2~3배 줌 촬영 추천.",
    img: "https://img.nightscape.tokyo/uploads/2023/01/ropponngi-keyaki-street-01.jpg",
    query: "ルイ・ヴィトン 六本木ヒルズ店",
    photoQuery: "六本木 けやき坂 イルミネーション 東京タワー"
  },
  {
    name: "✨ 세븐일레븐 롯폰기 5초메 & 히가시아자부 1-3 골목",
    hours: "상시 (야간 추천)",
    tip: "케야키자카 육교→도보 9분 세븐일레븐(5-2-1)→도보 15분 Tower Front Kamiyacho 도쿄타워 골목.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Zojo-ji_temple_and_Tokyo_Tower_in_New_Years_eve_2012.JPG?width=800",
    query: "1 Chome-3 Higashiazabu, Minato City, Tokyo",
    photoQuery: "東麻布 東京タワー 路地 スポット"
  },
  {
    name: "🎄 에비스 가든 플레이스 (바카라 샹들리에 & 트리)",
    hours: "16:00 ~ 23:00 (~2/28)",
    tip: "8,500개 크리스털 바카라 샹들리에와 클래식 대형 트리. 유리 반사를 피해 비스듬히 촬영.",
    img: "https://www.fashion-press.net/img/news/110167/6Hs.jpg",
    query: "恵比寿ガーデンプレイス",
    photoQuery: "恵比寿ガーデンプレイス クリスマスツリー バカラ"
  },
  {
    name: "🗼 시바공원 지하주차장 계단 (아카바네바시)",
    hours: "상시 (이른 아침·야간 추천)",
    tip: "아카바네바시역 도보 3분(이키이키 플라자 인근). 콘크리트 계단 벽 사이로 도쿄타워가 대칭으로 들어오는 인생샷 명소.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tokyo_Tower_seen_from_Shiba_Park.jpg?width=800",
    query: "芝公園4丁目 地下駐車場 階段 東京タワー",
    photoQuery: "東京タワー 地下駐車場 階段 スポット"
  },
  {
    name: "🗼 아카바네바시역 교차로 (아카바네바시구치)",
    hours: "상시 (일몰~야간 점등)",
    tip: "도에이 오에도선 아카바네바시역 출구 바로 앞 횡단보도. 도심 도로 정면에 도쿄타워가 압도적으로 꽉 차는 스트리트 구도.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tokyo_Tower_from_Akabanebashi.jpg?width=800",
    query: "赤羽橋駅 赤羽橋口",
    photoQuery: "赤羽橋駅 東京タワー 撮影スポット"
  },
  {
    name: "🗼 프린스 시바 공원 (잔디 광장)",
    hours: "상시 (주간·노을·야간)",
    tip: "더 프린스 파크 타워 도쿄 앞 넓은 잔디밭. 대기 줄 없이 여유롭게 로우앵글로 도쿄타워 전신을 담기 좋은 공원 스팟.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tokyo_Tower_seen_from_Shiba_Park.jpg?width=800",
    query: "プリンス芝公園",
    photoQuery: "プリンス芝公園 東京タワー"
  },
  {
    name: "🗼 조조지(증상사) 본당 · 산몬",
    hours: "09:00~17:00 (경내 상시)",
    tip: "전통 목조 사찰 지붕 뒤로 붉은 도쿄타워가 솟아오르는 '전통과 현대' 대비 대표 구도. 시바공원 산책 연계.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Z%C5%8Dj%C5%8D-ji_and_Tokyo_Tower.jpg?width=800",
    query: "増上寺",
    photoQuery: "増上寺 東京タワー"
  },
  {
    name: "🌉 오다이바 해변공원 (레인보우 브릿지 + 도쿄타워)",
    hours: "상시 (일몰·블루아워 추천)",
    tip: "자유의 여신상~아쿠아시티 앞 산책로에서 줌(2~3배)으로 찍으면 레인보우 브릿지 다리 아치 정중앙 뒤로 도쿄타워가 들어오는 대표 뷰.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Rainbow_colored_Rainbow_Bridge_at_night.jpg?width=800",
    query: "お台場海浜公園 自由の女神像",
    photoQuery: "お台場 レインボーブリッジ 東京タワー 夜景"
  },
  {
    name: "🌉 레인보우 브릿지 산책로 (다리 위 도쿄타워 뷰)",
    hours: "09:00~21:00 (동절기 18:00 / 셋째 월 휴무)",
    tip: "시바우라 부두 쪽 북쪽 루트(North Route) 보행로를 걸으며 운하와 빌딩숲 너머 도쿄타워를 바라보는 다리 위 뷰.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Rainbow_bridge_from_odaiba.jpg?width=800",
    query: "レインボーブリッジ 遊歩道 芝浦",
    photoQuery: "レインボーブリッジ 遊歩道 東京タワー"
  }
];

const RECOMMENDATIONS = [
  {
    cat: "shopping",
    badge: "디자인·문구·식사",
    title: "d47 (시부야 히카리에 8F)",
    desc: "d47 뮤지엄, 로컬 공예품 스토어, 47개 현 향토 정식(d47 쇼쿠도)까지 한 층에 모인 공간.",
    query: "d47 MUSEUM 渋谷ヒカリエ"
  },
  {
    cat: "shopping",
    badge: "주말 1·3주 일요일",
    title: "오에도 골동품 시장 (도쿄 국제포럼)",
    desc: "12월 첫째 주 일요일 09:00~16:00 오픈! 유라쿠초역 앞 일본 최대 야외 빈티지·골동품 마켓.",
    query: "東京国際フォーラム 大江戸骨董市"
  },
  {
    cat: "shopping",
    badge: "시트 문구 북마크",
    title: "파피에르 라보 (센다가야) & 사브로36 (키치조지)",
    desc: "Papier Labo.(활판인쇄·종이)는 오모테산도/신주쿠 권역, Sublo는 토요일 키치조지 동선과 연계 가능.",
    query: "パピエラボ 千駄ヶ谷"
  },
  {
    cat: "food",
    badge: "시트 티 바",
    title: "사쿠라이 재패니즈 티 익스피리언스",
    desc: "오모테산도(미나미아오야마) 위치. 금요일 ether 쇼핑 후 차 한잔하기 좋은 모던 일본차 바.",
    query: "櫻井焙茶研究所"
  },
  {
    cat: "shopping",
    badge: "🍵 찻잎 쇼핑 · 아자부다이 힐즈",
    title: "사보에 도쿄 (SABOE TOKYO)",
    desc: "아자부다이 힐즈 가든 플라자 C 1F. 10종 블렌딩 일본 찻잎(T., Collection) 시향·구매 및 다구·히가시야 과자.",
    query: "SABOE TOKYO 麻布台ヒルズ"
  },
  {
    cat: "shopping",
    badge: "🍵 유튜버 1픽 · 긴자 찻잎·다구",
    title: "차노하 (茶の葉) & 센차도 도쿄 (煎茶堂東京)",
    desc: "• 차노하(마쓰야 긴자 B1F): 유튜버 1픽 단일품종 녹차·화과자 티룸\n• 센차도 도쿄(긴자 5-10-10): 싱글 오리진 센차 캔 & 투명 급수(다구) 인기",
    query: "煎茶堂東京 銀座"
  },
  {
    cat: "food",
    badge: "시트 식당 · 야키토리",
    title: "마담토키 (다이칸야마) & 시부야 토리타케",
    desc: "마담토키(프렌치, 다이칸야마 T-SITE 인근), 토리타케(시부야 역 앞 가성비 야키토리 노포).",
    query: "マダム・トキ 代官山"
  },
  {
    cat: "food",
    badge: "보석함 캔 · 선물 · 도지마롤",
    title: "보석함 캔 4대 판매처 + 센비키야 + 도지마롤",
    desc: "• 보석함 캔: HANAGATAYA 에큐트 우에노 / 더 가든 우에노 / ISETAN Seed / 로손 하네다 제2터미널 (※세타가야 영업소 판매 종료)\n• 센비키야(선물) & 도지마롤: 긴자 미츠코시 B2F·이세탄 신주쿠 B1F·니혼바시",
    query: "HANAGATAYA エキュート上野店"
  },
  {
    cat: "shopping",
    badge: "추가 추천 · 문구/라이프",
    title: "나카메구로 트래블러스 팩토리 & 카구라자카 라카구(AKOMEYA)",
    desc: "문구 여행기 취향이라면 나카메구로 '트래블러스 팩토리', 그릇·식료품 선물은 구마 겐고 설계 'AKOMEYA TOKYO in la kagu' 강력 추천!",
    query: "トラベラーズファクトリー 中目黒"
  },
  {
    cat: "culture",
    badge: "🎷 재즈 킷사 · 바이닐 카페",
    title: "도쿄 재즈 카페 3선 (시부야 JBS · 요츠야 이글 · 신주쿠 피트인)",
    desc: "• 시부야 JBS: 도겐자카 2층, LP 1만여 장이 벽을 채운 아담한 바이닐 재즈 바\n• 요츠야 이글(EAGLE): 1967년 노포(낮 대화 금지·집중 감상, 밤엔 가볍게 한잔)\n• 신주쿠 피트인(PIT INN): 1965년 개업 일본 모던 재즈 라이브 성지",
    query: "JBS 渋谷 道玄坂"
  },
  {
    cat: "food",
    badge: "추가 추천 · 말차/고급스시",
    title: "아사쿠사 스즈키엔(말차 1~7단계) & 긴자 미코스시",
    desc: "세계에서 가장 진한 말차 젤라토 7단계(스즈키엔)와 유저 북마크 1위 우니 오마카세(긴자 미코스시).",
    query: "壽々喜園 浅草本店"
  },
  {
    cat: "food",
    badge: "데파치카 미션",
    title: "도지마롤 & 신칸센 에키벤",
    desc: "긴자 미츠코시/이세탄 신주쿠 지하(데파치카)에서 도지마롤·오뎅 구경, 도쿄역 '에키벤야 마츠리' 도시락.",
    query: "銀座三越"
  },
  {
    cat: "shopping",
    badge: "🔗 체인 · 빈티지(긴자/하라주쿠)",
    title: "2nd STREET · RAGTAG",
    desc: "금요일 오후 긴자(2nd ST·RAGTAG 긴자)와 오모테산도·하라주쿠(RAGTAG 하라주쿠) 동선에 포함된 대형 빈티지 체인.",
    query: "RAGTAG 原宿店"
  },
  {
    cat: "shopping",
    badge: "🔗 체인 · 시부야/신주쿠 빈티지",
    title: "KINDAL · BRING (디자이너·아카이브 체인)",
    desc: "꼼데가르송·요지·명품·스트릿 세컨핸드 체인! KINDAL(시부야·하라주쿠), BRING(시부야·신주쿠).",
    query: "Kindal 渋谷店"
  },
  {
    cat: "shopping",
    badge: "단독샵 · 하라주쿠 빈티지",
    title: "kagamirock · BerBerJin · Pigsty · Santa Monica",
    desc: "• kagamirock: 꼼데·디자이너 아카이브(유저 북마크)\n• BerBerJin(데님) · Pigsty(캣스트리트 US구제) · Santa Monica(클래식 빈티지)",
    query: "BerBerJin 原宿"
  },
  {
    cat: "shopping",
    badge: "✏️ 나의 문구 여행기 (6곳)",
    title: "야마다 문구점 · 36 사브로 · THINK OF THINGS · 큐쿄도 · 이토야 · 로프트",
    desc: "• 미타카 야마다 문구점 & 키치조지 36 사브로(토요일 지브리 동선)\n• 센다가야 THINK OF THINGS(고쿠요) & 파피에르 라보\n• 긴자 이토야 · 큐쿄도 긴자 본점 · 긴자 로프트(금요일 긴자 동선)",
    query: "THINK OF THINGS 千駄ヶ谷"
  },
  {
    cat: "shopping",
    badge: "✏️ 문구 · 미타카",
    title: "야마다 문구점 (山田文具店)",
    desc: "미타카역 남쪽 출구 도보권. 토요일 지브리 박물관 전후로 들르기 좋은 레트로 감성 문구점.",
    query: "山田文具店 三鷹"
  },
  {
    cat: "shopping",
    badge: "✏️ 문구 · 센다가야",
    title: "THINK OF THINGS (고쿠요 직영)",
    desc: "고쿠요(KOKUYO)가 만든 라이프스타일 문구점 & 카페. 파피에르 라보와 같은 센다가야 동선.",
    query: "THINK OF THINGS 千駄ヶ谷"
  },
  {
    cat: "shopping",
    badge: "✏️ 문구 · 긴자 3대장",
    title: "이토야 · 큐쿄도 긴자점 · 긴자 로프트",
    desc: "금요일 긴자 쇼핑 데이에 도보로 한 번에 묶어 볼 수 있는 도쿄 핵심 문구 코스.",
    query: "東京鳩居堂 銀座本店"
  },
  {
    cat: "shopping",
    badge: "그릇 · 리빙",
    title: "갓파바시 도구거리 & 아오야마 스파이럴 마켓",
    desc: "전통 도자기·식기는 갓파바시(니이미·가마아사·토쇼가마), 현대 작가의 감각적인 그릇은 오모테산도 스파이럴 마켓 2F 추천!",
    query: "Spiral Market 青山"
  },
  {
    cat: "culture",
    badge: "티 세레모니 · 체험",
    title: "말차 다도 클래스 & 컵라면·플라네타리움",
    desc: "시부야/신주쿠 프라이빗 말차 다도(티 세레모니) 체험, 요코하마 마이 컵누들 만들기, 유라쿠초 플라네타리움, 후지큐 하이랜드.",
    query: "コニカミノルタプラネタリアTOKYO"
  },
  {
    cat: "culture",
    badge: "도쿄 사우나",
    title: "시부야 SAUNAS & 아카사카 사우나 도쿄",
    desc: "시트 '도쿄 사우나' 버킷리스트 추천. 쇼핑·도보 이동 후 피로 풀기 최고.",
    query: "渋谷SAUNAS"
  },
  {
    cat: "culture",
    badge: "클럽 · 영화 투어",
    title: "VENT Tokyo (오모테산도) & 퍼펙트 데이즈",
    desc: "금요일 밤 오모테산도 사운드 클럽 VENT, 영화 '퍼펙트 데이즈' 스미다구·아사쿠사 도보 투어.",
    query: "VENT 表参道"
  },
  {
    cat: "backup",
    badge: "웨이팅·휴무 대처",
    title: "오가와/스시집 줄이 너무 길 때",
    desc: "상단 원클릭 검색바에서 스시로·하마스시·코메다커피·요시노야 또는 스시잔마이 본점(24h)으로 즉시 전환.",
    query: "築地 すしざんまい 本店"
  },
  {
    cat: "backup",
    badge: "우천·강풍 대처",
    title: "실내 100% 대피 루트",
    desc: "요코하마는 랜드마크 플라자, 도쿄는 시부야 히카리에(d47)·KITTE 마루노우치·긴자 백화점·가조엔 도쿄로 이동.",
    query: "KITTE 丸の内"
  }
];

const CHECKLIST_ITEMS = [
  { label: "니베아 크림 케어 바디워시 w농후 보습 (649엔)", jp: "ニベア クリームケア ボディウォッシュ W濃厚保湿", query: "ニベア クリームケア ボディウォッシュ W濃厚保湿" },
  { label: "엄마 감기약 — 용각산 다이렉트 스틱 피치 16포", jp: "龍角散ダイレクト スティック ピーチ 16包", img: "images/item_ryukakusan.jpg", query: "龍角散ダイレクト スティック ピーチ 16包" },
  { label: "우루리스 헤어오일 (검은색 × 1)", jp: "ululis (ウルリス) ウォーターコンク ヘアオイル ブラック", img: "images/item_donki_5.jpg", query: "ウルリス ウォーターコンク ヘアオイル 黒" },
  { label: "비오레 더 바디 젖은 피부용 바디로션", jp: "ビオレu ザ ボディ ぬれた肌に使うボディ乳液", query: "ビオレu ザ ボディ ぬれた肌に使うボディ乳液" },
  { label: "코세 메이크업 킵 미스트", jp: "コーセー メイク キープ ミスト EX", query: "コーセー メイク キープ ミスト EX" },
  { label: "멘소래담 립 퐁듀 로제 핑크", jp: "メンソレータム リップフォンデュ ロゼピンク", query: "メンソレータム リップフォンデュ ロゼピンク" },
  { label: "니베아 크림", jp: "ニベアクリーム (青缶)", query: "ニベアクリーム 青缶" },
  { label: "도지마롤 (백화점 지하)", jp: "パティスリー モンシェール 堂島ロール", query: "モンシェール 堂島ロール" },
  { label: "기차역 에키벤 도시락", jp: "東京駅 駅弁屋 祭", query: "東京駅 駅弁屋 祭" },
  { label: "[로프트·명지] 치이카와 틴케이스", jp: "ちいかわ スクエア缶ケース", img: "images/item_loft_1.jpg", query: "ちいかわ 缶ケース ロフト" },
  { label: "[로프트·명지] 강아지 모눈 노트 (1,485엔)", jp: "お菓子などうぶつ工房 × isshoni. ナンバー A6 方眼ノート 17", img: "images/item_loft_2.jpg", query: "お菓子などうぶつ工房 isshoni A6 方眼" },
  { label: "[로프트·명지] 점착 메모지 (660엔 · 20-547)", jp: "C IS FOR CAT ・ THE GOOD DOGS 付箋 (20-547)", img: "images/item_loft_3.jpg", query: "C IS FOR CAT THE GOOD DOGS 付箋" },
  { label: "[로프트·명지] 파스텔 귀엽띠띠 메모 패드", jp: "パステルデザイン メモパッド", img: "images/item_loft_4.jpg", query: "ロフト パステル メモパッド" },
  { label: "[로프트·명지] 손수건 (얇은 천 재질 · 귀여운 디자인)", jp: "ガーゼハンカチ (かわいい柄・薄手)", img: "images/item_loft_5.jpg", query: "ロフト ガーゼ ハンカチ かわいい" },
  { label: "[로프트·명지] 치이카와 쿠리만쥬 굿즈 × 1", jp: "ちいかわ くりまんじゅう グッズ", img: "images/item_loft_6.jpg", query: "ちいかわ くりまんじゅう グッズ" },
  { label: "[돈키/드럭·명지] 고릴라 발가락 압박 수면양말 × 1", jp: "ゴリラのひとつかみ / 着圧ソックス", img: "images/item_donki_1.jpg", query: "ゴリラ 着圧 ソックス" },
  { label: "[돈키/드럭·명지] 비오레 딥클레이 세안젤 × 1개", jp: "ビオレ おうちdeエステ 肌をなめらかにする マッサージ洗顔ジェル 炭", img: "images/item_donki_2.jpg", query: "ビオレ おうちdeエステ 炭 洗顔ジェル" },
  { label: "[돈키/드럭·명지] 코세 메이크업 픽서 쿨 × 1", jp: "コーセー メイク キープ ミスト EX COOL (クール)", img: "images/item_donki_3.jpg", query: "コーセー メイク キープ ミスト クール" },
  { label: "[돈키/드럭·명지] 고바야시 브레스 케어 민트 (초록) × 1", jp: "小林製薬 ブレスケア ミント (緑)", img: "images/item_donki_6.jpg", query: "小林製薬 ブレスケア ミント 緑" },
  { label: "[돈키/드럭·명지] 고바야시 브레스 케어 피치 (핑크) × 1", jp: "小林製薬 ブレスケア ピーチ (ピンク)", img: "images/item_donki_7.jpg", query: "小林製薬 ブレスケア ピーチ" },
  { label: "[돈키/드럭·명지] 술지게미 팩 × 1", jp: "ワフードメイド 酒粕パック", img: "images/item_donki_8.jpg", query: "ワフードメイド 酒粕パック" },
  { label: "[돈키/드럭·명지] 아누아 아젤릭 마스크팩 × 7", jp: "Anua (アヌア) アゼライン酸15 マスクパック", img: "images/item_donki_9.jpg", query: "Anua アゼライン酸 パック" },
  { label: "[돈키/드럭·명지] 브루봉 알포트 미니 초콜릿 × 1", jp: "ブルボン アルフォート ミニチョコレート", img: "images/item_donki_10.jpg", query: "ブルボン アルフォート ミニチョコレート" }
];

const DAY_PINS = {
  thu: {
    color: "#1d4ed8",
    points: [
      { name: "나리타공항", lat: 35.7647, lng: 140.3863, query: "成田空港駅" },
      { name: "닛포리역(환승)", lat: 35.7281, lng: 139.7706, query: "日暮里駅" },
      { name: "히가시카나가와역", lat: 35.4780, lng: 139.6333, query: "東神奈川駅" },
      { name: "조나단 탄마치점", lat: 35.4753, lng: 139.6269, query: "ジョナサン 反町店" },
      { name: "신요코하마 숙소", lat: 35.5076, lng: 139.6176, query: "Shin-Yokohama Fuji View Hotel" },
      { name: "MEGA돈키 신요코하마", lat: 35.5125, lng: 139.6277, query: "MEGAドン・キホーテ 新横浜店" }
    ]
  },
  fri: {
    color: "#7e22ce",
    points: [
      { name: "츠지한(니혼바시 포장)", lat: 35.6805, lng: 139.7737, query: "つじ半 日本橋本店" },
      { name: "긴자 이토야", lat: 35.6736, lng: 139.7675, query: "銀座 伊東屋" },
      { name: "큐쿄도 긴자", lat: 35.6713, lng: 139.7647, query: "東京鳩居堂 銀座本店" },
      { name: "센비키야·도지마롤", lat: 35.6713, lng: 139.7652, query: "銀座三越" },
      { name: "🍵 차노하(마쓰야 긴자)", lat: 35.6725, lng: 139.7666, query: "茶の葉 松屋銀座" },
      { name: "🍵 센차도 도쿄(긴자)", lat: 35.6703, lng: 139.7654, query: "煎茶堂東京 銀座" },
      { name: "2nd ST·RAGTAG 긴자", lat: 35.6738, lng: 139.7654, query: "2nd STREET GINZA" },
      { name: "파이어키즈 긴자", lat: 35.6679, lng: 139.7611, query: "ファイアーキッズ 銀座ナイン店" },
      { name: "ether(남아오야마)", lat: 35.6675, lng: 139.7172, query: "ether 南青山" },
      { name: "사쿠라이 티세레모니", lat: 35.6645, lng: 139.7126, query: "櫻井焙茶研究所" },
      { name: "하라주쿠 빈티지존(RAGTAG·킨달)", lat: 35.6672, lng: 139.7073, query: "RAGTAG 原宿店" },
      { name: "시부야 d47 식당", lat: 35.6590, lng: 139.7035, query: "d47食堂 渋谷ヒカリエ" },
      { name: "🍵 [덤] 쵸케이쿄(다이칸야마)", lat: 35.6496, lng: 139.6997, query: "聴景居 代官山" }
    ]
  },
  sat: {
    color: "#0f9d58",
    points: [
      { name: "🍕 토니스피자 (키치조지)", lat: 35.7014, lng: 139.5811, query: "トニーズピザ 吉祥寺" },
      { name: "✏️ 야마다 문구점 (미타카)", lat: 35.7011, lng: 139.5615, query: "山田文具店 三鷹" },
      { name: "🌲 지브리 박물관", lat: 35.6962, lng: 139.5704, query: "三鷹の森ジブリ美術館" },
      { name: "36 사브로", lat: 35.7043, lng: 139.5776, query: "36 サブロ 吉祥寺" },
      { name: "페이퍼메시지", lat: 35.7050, lng: 139.5738, query: "PAPER MESSAGE 吉祥寺店" },
      { name: "파칭코(키치조지)", lat: 35.7031, lng: 139.5798, query: "パチンコ 吉祥寺駅" },
      { name: "국립신미술관", lat: 35.6653, lng: 139.7264, query: "国立新美術館" },
      { name: "✨ 루이비통 케야키자카 육교", lat: 35.6590, lng: 139.7302, query: "ルイ・ヴィトン 六本木ヒルズ店" },
      { name: "🗼 히가시아자부 1-3 골목", lat: 35.6583, lng: 139.7437, query: "1 Chome-3 Higashiazabu, Minato City, Tokyo" },
      { name: "✨ 아자부다이 힐즈", lat: 35.6615, lng: 139.7408, query: "麻布台ヒルズ" }
    ]
  },
  "sun-fuji": {
    color: "#dc2626",
    points: [
      { name: "신요코하마 숙소", lat: 35.5076, lng: 139.6176, query: "Shin-Yokohama Fuji View Hotel" },
      { name: "천국의 계단(후지시)", lat: 35.1514, lng: 138.6761, query: "富士山夢の大橋" },
      { name: "후지노미야·야키소바", lat: 35.2275, lng: 138.6103, query: "富士山本宮浅間大社" },
      { name: "시라이토 폭포", lat: 35.3129, lng: 138.5873, query: "白糸の滝 富士宮" },
      { name: "타누키코", lat: 35.3444, lng: 138.5625, query: "田貫湖" },
      { name: "오이시 공원", lat: 35.5228, lng: 138.7453, query: "大石公園 河口湖" },
      { name: "아라쿠라야마 센겐", lat: 35.5013, lng: 138.8014, query: "新倉山浅間公園" },
      { name: "후지큐 하이랜드(선택)", lat: 35.4872, lng: 138.7805, query: "富士急ハイランド" },
      { name: "다이코쿠 PA", lat: 35.4614, lng: 139.6805, query: "大黒パーキングエリア" }
    ]
  },
  "sun-yokohama": {
    color: "#0284c7",
    points: [
      { name: "🍜 컵라면 박물관", lat: 35.4555, lng: 139.6389, query: "カップヌードルミュージアム 横浜" },
      { name: "🧱 아카렌가 창고", lat: 35.4526, lng: 139.6428, query: "横浜赤レンガ倉庫2号館" },
      { name: "🍝 호텔 뉴 그랜드 (나폴리탄)", lat: 35.4446, lng: 139.6498, query: "ホテルニューグランド" },
      { name: "🌊 야마시타 공원", lat: 35.4459, lng: 139.6499, query: "山下公園" },
      { name: "🌅 오산바시 부두", lat: 35.4519, lng: 139.6476, query: "横浜港大さん橋国際客船ターミナル" }
    ]
  },
  "sun-tokyo": {
    color: "#b45309",
    points: [
      { name: "🏺 오에도 골동품 시장", lat: 35.6769, lng: 139.7640, query: "東京国際フォーラム" },
      { name: "🍣 스시노미도리 긴자", lat: 35.6694, lng: 139.7606, query: "梅丘寿司の美登利 銀座店" },
      { name: "☕ 카페 드 람브르", lat: 35.6687, lng: 139.7615, query: "カフェ・ド・ランブル" },
      { name: "🏨 호텔 가조엔 도쿄", lat: 35.6317, lng: 139.7136, query: "ホテル雅叙園東京" }
    ]
  },
  mon: {
    color: "#475569",
    points: [
      { name: "신요코하마 숙소", lat: 35.5076, lng: 139.6176, query: "Shin-Yokohama Fuji View Hotel" },
      { name: "요코하마역(N'EX)", lat: 35.4658, lng: 139.6223, query: "横浜駅" },
      { name: "나리타 T3(10:35)", lat: 35.7797, lng: 140.3886, query: "成田空港第3ターミナル" }
    ]
  }
};

let dayMapInstance = null;
let dayLayerGroup = null;
let showPinLabels = true;
let currentDayKey = "thu";

function getSpotPinShape(name) {
  const s = name || "";
  if (/츠지한|조나단|피자|스시|d47|나폴리탄|야키소바|식당|티세레모니|카페|람브르|디저트/.test(s)) return "food";
  if (/돈키|빈티지|로프트|센비키야|ether|스파이럴|마켓|아카렌가|문구|이토야|큐쿄도|사브로|페이퍼/.test(s)) return "shop";
  if (/육교|골목|힐즈|트리|천국|폭포|타누키|오이시|센겐|공원|부두|타워/.test(s)) return "photo";
  return "activity";
}

function renderDayMap(dayKey) {
  currentDayKey = dayKey;
  const mapEl = document.getElementById("day-map");
  const labelEl = document.getElementById("day-map-label");
  if (!mapEl || typeof L === "undefined") return;

  if (!dayMapInstance) {
    dayMapInstance = L.map("day-map", { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }).addTo(dayMapInstance);
    dayLayerGroup = L.layerGroup().addTo(dayMapInstance);
  }

  dayLayerGroup.clearLayers();
  const cfg = DAY_PINS[dayKey];
  if (!cfg || !cfg.points.length) return;
  if (labelEl) labelEl.textContent = SCHEDULES[dayKey].title.split("—")[0].trim() + " 동선";

  const latlngs = cfg.points.map((pt, i) => {
    const shape = getSpotPinShape(pt.name);
    const icon = L.divIcon({
      className: "",
      html: `<div class="day-pin day-pin-${shape}" style="background:${cfg.color}" title="${i + 1}. ${pt.name}"><span>${i + 1}</span></div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13]
    });
    const marker = L.marker([pt.lat, pt.lng], { icon })
      .bindPopup(
        `<strong>${i + 1}. ${pt.name}</strong><br/><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pt.query)}" target="_blank" rel="noopener noreferrer">구글 지도에서 보기</a>`
      );
    if (showPinLabels) {
      marker.bindTooltip(`${i + 1}. ${pt.name}`, {
        permanent: true,
        direction: "right",
        offset: [10, 0],
        className: "pin-label"
      });
    }
    marker.addTo(dayLayerGroup);
    return [pt.lat, pt.lng];
  });

  if (latlngs.length > 1) {
    L.polyline(latlngs, { color: cfg.color, weight: 4, opacity: 0.78, dashArray: "8 6" }).addTo(dayLayerGroup);
    dayMapInstance.fitBounds(latlngs, { padding: [36, 36] });
  } else {
    dayMapInstance.setView(latlngs[0], 14);
  }
}

function renderSchedule(dayKey) {
  const data = SCHEDULES[dayKey];
  const container = document.getElementById("schedule-content");
  const badgeLabels = { food: "음식·카페", shop: "쇼핑", spot: "관광·이동" };
  const defaultFlows = {
    thu: ["🚆 도쿄역", "24~27분", "🎡 코스모월드", "옆", "🍴 조나단", "쇼핑", "💊 돈키호테"],
    fri: ["🍴 오가와", "15분", "🛍️ 긴자 쇼핑", "15분", "🛍️ 오모테산도(ether)", "25분", "🍜 오리라멘"],
    sat: ["🍕 토니스피자", "20분", "🌲 지브리", "18분", "🛍️ 페이퍼메시지", "32분", "☕ 리가 로얄", "38분", "✨ 롯폰기 야경"],
    "sun-tokyo": ["🏺 오에도 마켓", "10분", "🍣 긴자 스시", "도보", "☕ 킷사텐", "33분", "🏨 가조엔(우천)"],
    mon: ["🍱 도쿄역 에키벤", "이동", "✈️ 공항 귀국"]
  };
  const flowItems = data.flow || defaultFlows[dayKey] || [];
  const flowHtml = flowItems.length
    ? `<div class="route-flow">${flowItems
        .map((item, idx) =>
          idx % 2 === 0
            ? `<span class="route-node">${item}</span>`
            : `<span class="route-arrow">─ ${item} →</span>`
        )
        .join("")}</div>`
    : "";

  container.innerHTML = `
    <div class="day-banner">
      <div>
        <h3>${data.title}</h3>
        <p>${data.summary}</p>
      </div>
      <a class="map-link" href="${data.mapUrl}" target="_blank" rel="noopener noreferrer">🗺️ 이 코스 구글 지도 길찾기</a>
    </div>
    ${flowHtml}
    <div class="timeline">
      ${data.steps
        .map(
          (step, idx) => `
        <div class="step-card">
          <div class="step-index">${idx + 1}</div>
          <div>
            <h4 class="step-title">
              ${step.title}
            </h4>
            <p class="step-desc"><span class="step-time">${step.time}</span> · ${badgeLabels[step.type]}<br/>${step.desc.replace(/\n/g, "<br/>")}</p>
          </div>
          <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(step.query)}" target="_blank" rel="noopener noreferrer">위치 보기</a>
        </div>
      `
        )
        .join("")}
    </div>
  `;
  renderDayMap(dayKey);
}

function renderIllum() {
  const grid = document.getElementById("illum-grid");
  grid.innerHTML = ILLUM_SPOTS.map(
    (s, idx) => `
    <article class="anime-card">
      <div class="anime-media">
        <img src="${s.img}" alt="${s.name}" loading="lazy" referrerpolicy="no-referrer" />
        <span class="anime-caption">${s.hours}</span>
      </div>
      <div class="anime-body">
        <div>
          <h3><span class="card-num">${idx + 1}</span>${s.name}</h3>
          <p>${s.tip}</p>
        </div>
        <div class="anime-links">
          <a class="map-link" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(s.photoQuery || s.name)}" target="_blank" rel="noopener noreferrer">사진 더보기</a>
          <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.query)}" target="_blank" rel="noopener noreferrer">구글 지도</a>
        </div>
      </div>
    </article>
  `
  ).join("");
}

function renderRecs(filter = "all") {
  const grid = document.getElementById("rec-grid");
  if (!grid) return;
  const base = RECOMMENDATIONS.filter((r) => r.cat !== "backup");
  const items = filter === "all" ? base : base.filter((r) => r.cat === filter);
  grid.innerHTML = items
    .map(
      (r, idx) => `
    <article class="info-card">
      <div>
        <span class="tag">${r.badge}</span>
        <h3 style="margin-top:8px;"><span class="card-num">${idx + 1}</span>${r.title}</h3>
        <p>${r.desc}</p>
      </div>
      <div class="info-meta">
        <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.query)}" target="_blank" rel="noopener noreferrer">구글 지도 검색</a>
      </div>
    </article>
  `
    )
    .join("");
}

function renderBackups() {
  const grid = document.getElementById("backup-grid");
  if (!grid) return;
  const items = RECOMMENDATIONS.filter((r) => r.cat === "backup");
  grid.innerHTML = items
    .map(
      (r, idx) => `
    <article class="info-card">
      <div>
        <span class="tag">${r.badge}</span>
        <h3 style="margin-top:8px;"><span class="card-num">${idx + 1}</span>${r.title}</h3>
        <p>${r.desc}</p>
      </div>
      <div class="info-meta">
        <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.query)}" target="_blank" rel="noopener noreferrer">구글 지도</a>
      </div>
    </article>
  `
    )
    .join("");
}

function initChecklist() {
  const ul = document.getElementById("checklist");
  const progText = document.getElementById("checklist-progress");
  const progFill = document.getElementById("progress-fill");
  const storageKey = "tokyo-trip-checklist-v1";
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch {
    saved = {};
  }

  function updateProgress() {
    const done = CHECKLIST_ITEMS.filter((_, idx) => Boolean(saved[idx])).length;
    const total = CHECKLIST_ITEMS.length;
    if (progText) progText.textContent = `${done} / ${total} 완료`;
    if (progFill) progFill.style.width = `${Math.round((done / total) * 100)}%`;
  }

  let segFilter = "all";

  function render() {
    const rows = CHECKLIST_ITEMS.map((item, idx) => ({ item, idx }))
      .filter(({ idx }) => segFilter === "all" || !saved[idx]);
    ul.innerHTML = rows.map(({ item, idx }) => {
      const checked = saved[idx] ? "checked" : "";
      const label = typeof item === "string" ? item : item.label;
      const jp = typeof item === "string" ? "" : (item.jp || "");
      const query = typeof item === "string" ? item : (item.query || item.label);
      const imgTag = item.img
        ? `<img class="check-thumb" src="${item.img}" alt="${label}" loading="lazy" data-staff="${idx}" />`
        : "";
      return `
        <li class="check-row">
          <label>
            <input type="checkbox" data-idx="${idx}" ${checked} />
            <span>${label}${jp ? `<small class="check-jp">${jp}</small>` : ""}</span>
          </label>
          <div class="check-actions">
            ${imgTag}
            <button class="mini-btn" type="button" data-staff="${idx}">직원용</button>
          </div>
        </li>
      `;
    }).join("");
    updateProgress();
  }

  const modal = document.getElementById("staff-modal");
  const modalImg = document.getElementById("staff-img");
  const modalJp = document.getElementById("staff-jp");
  const modalKo = document.getElementById("staff-ko");
  const modalSearch = document.getElementById("staff-search");

  function openStaffModal(idx) {
    const item = CHECKLIST_ITEMS[idx];
    if (!item || !modal) return;
    if (item.img) {
      modalImg.src = item.img;
      modalImg.classList.remove("hidden");
    } else {
      modalImg.src = "";
      modalImg.classList.add("hidden");
    }
    modalJp.textContent = item.jp || item.query || item.label;
    modalKo.textContent = item.label;
    modalSearch.href = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(item.query || item.label)}`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  ul.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-staff]");
    if (trigger) {
      openStaffModal(Number(trigger.dataset.staff));
    }
  });

  document.getElementById("staff-close")?.addEventListener("click", () => {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  });

  document.querySelectorAll("#checklist-segment .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#checklist-segment .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      segFilter = btn.dataset.seg || "all";
      render();
    });
  });

  ul.addEventListener("change", (e) => {
    if (e.target.matches('input[type="checkbox"]')) {
      saved[e.target.dataset.idx] = e.target.checked;
      localStorage.setItem(storageKey, JSON.stringify(saved));
      updateProgress();
    }
  });

  document.getElementById("reset-checklist").addEventListener("click", () => {
    saved = {};
    localStorage.removeItem(storageKey);
    render();
  });

  render();
}

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderSchedule(btn.dataset.day);
  });
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderRecs(btn.dataset.filter);
  });
});

const ANIME_SPOTS = [
  {
    title: "하이큐!! (Haikyuu!!)",
    place: "도쿄 체육관 (센다가야역 앞)",
    scenes: [
      "도쿄 체육관 정문 계단·곡선 지붕: 카라스노·네코마·이나리자키가 봄고 전국대회에 입장하던 컷",
      "내부 메인 아레나: '쓰레기장의 결전' 등 전국대회 공식 경기장 배경"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tokyo_Metropolitan_Gymnasium_201904a.jpg?width=800",
    mapQuery: "東京体育館 千駄ヶ谷",
    shotQuery: "하이큐 도쿄체육관 성지순례 비교"
  },
  {
    title: "4월은 너의 거짓말",
    place: "오이즈미가쿠엔역 & 샤쿠지이 공원",
    scenes: [
      "오이즈미가쿠엔 북쪽 벚꽃길: 코우세이와 카오리가 나란히 걷던 벚꽃 가로수길",
      "네리마 문화센터 앞 흰 돔·자판기: 1화에서 카오리를 처음 만나던 공원 광장",
      "파티스리 카미타니: 작품 속 케이크 가게 모델"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Oizumi-gakuen_station.jpg?width=800",
    mapQuery: "大泉学園駅",
    shotQuery: "4월은 너의 거짓말 오이즈미가쿠엔 성지순례 비교"
  },
  {
    title: "시간을 달리는 소녀",
    place: "나카이역 시계탑 · 테츠가쿠도 공원",
    scenes: [
      "나카이역 상점가 시계탑 아치: 마코토가 하교하며 지나가던 동네 아치 문",
      "테츠가쿠도 공원 야구장: 마코토·치아키·코스케가 캐치볼하던 언덕 공터"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Seibu-railway-Nakai-station-platform.jpg?width=800",
    mapQuery: "中井駅 東京",
    shotQuery: "시간을 달리는 소녀 나카이역 성지순례 비교"
  },
  {
    title: "시간을 달리는 소녀 (박물관)",
    place: "도쿄 국립박물관 (우에노)",
    scenes: [
      "본관 중앙 대계단·전시실: 마코토와 치아키가 복원된 그림을 보며 대화하던 박물관",
      "이모 마녀 아줌마가 일하던 복원실 배경"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tokyo_National_Museum,_Honkan_2010.jpg?width=800",
    mapQuery: "東京国立博物館 上野",
    shotQuery: "시간을 달리는 소녀 도쿄국립박물관"
  },
  {
    title: "🎬 퍼펙트 데이즈 (도쿄 화장실 영화)",
    place: "요요기 후카마치 소공원 · 하루노오가와 · 에비스 동쪽 공원",
    scenes: [
      "요요기 후카마치 소공원(시게루 반): 잠그면 불투명해지는 오렌지·핑크 투명 유리 화장실",
      "하루노오가와 커뮤니티 파크(시게루 반): 요요기공원역 인근 블루·그린 투명 화장실",
      "에비스 동쪽 공원(문어 공원, 마키 후미히코): 히라야마가 점심 샌드위치를 먹던 공원"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tokyo_Toilet_Project_01.jpg?width=800",
    mapQuery: "代々木深町小公園",
    shotQuery: "퍼펙트 데이즈 도쿄 화장실 로케이션"
  },
  {
    title: "날씨의 아이",
    place: "타바타역 남쪽 출구 · 아타고 신사 · 긴자 아사히이나리",
    scenes: [
      "타바타역 남쪽 출구 철길 옆 언덕: 비 갠 뒤 히나와 호다카가 걷던 경사길",
      "아타고 신사 돌계단: 도심 속 가파른 신사 계단 모티브",
      "긴자 아사히이나리 신사: 빌딩 옥상 작은 신사 모티브"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Atago-jinja_(Minato,_Tokyo)_Sando2.jpg?width=800",
    mapQuery: "田端駅 南口",
    shotQuery: "날씨의 아이 타바타역 성지순례 비교"
  },
  {
    title: "초속 5센티미터",
    place: "산구바시역 · 요요기하치만역 건널목",
    scenes: [
      "산구바시역 1번 건널목(오다큐선): 오프닝·엔딩에서 타카키와 아카리가 열차를 사이에 두고 스쳐 지나가던 곳",
      "요요기공원 앞 삼거리: 어릴 적 하굣길 벚꽃 컷"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Sangubashi_Station.JPG?width=800",
    mapQuery: "参宮橋駅",
    shotQuery: "초속 5센티미터 산구바시 건널목 성지순례 비교"
  },
  {
    title: "디지몬 어드벤처: 우리들의 워게임!",
    place: "오다이바 도쿄만 (타이치·코시로 집) · 아키하바라/신주쿠",
    scenes: [
      "오다이바 맨션 & 도쿄만: 타이치·코시로가 노트북으로 디아블로몬을 추적하던 거실과 마지막 미사일이 추락한 도쿄만",
      "전 세계 이메일 폭주·오메가몬 각성: 시계 초침이 멈추며 미사일 탄두가 바다에 불발로 떨어지는 클라이맥스"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Rainbow_bridge_from_odaiba.jpg?width=800",
    mapQuery: "お台場海浜公園 東京湾",
    shotQuery: "ぼくらのウォーゲーム お台場"
  },
  {
    title: "스즈메의 문단속",
    place: "오차노미즈역 히지리바시(성교)",
    scenes: [
      "히지리바시 다리 위(도쿄도립 오차노미즈 방면): 마루노우치선·추오선·소부선 3개 열차가 교차하는 강 위에서 거대 미미즈가 출현하던 장면"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Hijiribashi_Bridge.jpg?width=800",
    mapQuery: "聖橋 御茶ノ水",
    shotQuery: "스즈메의 문단속 오차노미즈 히지리바시 비교"
  },
  {
    title: "체인소맨 (레제편)",
    place: "간다 사루가쿠초 온나자카 · 간다 성당 · 트로와바그",
    scenes: [
      "간다 온나자카(女坂) 돌계단: 레제가 출근길에 걸어 올라가던 급경사 계단",
      "가톨릭 간다 성당 인근 공중전화 부스: 덴지와 레제가 비를 피하며 처음 만난 곳",
      "카페 트로와바그(진보초): 레제가 아르바이트하던 찻집 모티브"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Kanda_church_201904a.jpg?width=800",
    mapQuery: "神田教会 千代田区",
    shotQuery: "체인소맨 레제편 온나자카 성지순례 비교"
  },
  {
    title: "📖 노르웨이의 숲 (상실의 시대)",
    place: "요츠야역 외호(해자)길 → 이치가야 → 진보초 → 혼고",
    scenes: [
      "요츠야역~이치가야 해자(外濠) 산책로: 2장에서 와타나베와 나오코가 열차에서 내려 걷기 시작한 성곽 해자길",
      "진보초 교차로~오차노미즈~혼고(도쿄대): 두 사람이 약 4시간 동안 걸었던 대표 산책 루트",
      "요츠야 이글(EAGLE, 1967~): 소설 속 신주쿠 DUG(폐점) 감성을 그대로 느낄 수 있는 인근 정통 재즈 킷사"
    ],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Sotobori_Park-1.jpg?width=800",
    mapQuery: "四ツ谷駅 外濠公園",
    shotQuery: "ノルウェイの森 散歩 四ツ谷 市ヶ谷"
  }
];

const STATIONERY_SIX = [
  { name: "야마다 문구점 (山田文具店)", area: "미타카 · 토요일 지브리 동선", desc: "레트로 감성 문구·지브리 박물관 도보권", query: "山田文具店 三鷹" },
  { name: "36 사브로 (36 Sublo)", area: "키치조지 · 토요일 동선", desc: "아기자기한 스탬프·노트·문구 소품", query: "36 サブロ 吉祥寺" },
  { name: "THINK OF THINGS", area: "센다가야 · 금요일 동선", desc: "고쿠요(KOKUYO) 직영 라이프스타일 문구·카페", query: "THINK OF THINGS 千駄ヶ谷" },
  { name: "큐쿄도 긴자 본점 (鳩居堂)", area: "긴자 · 금요일 동선", desc: "전통 화지·향·필기구 노포", query: "東京鳩居堂 銀座本店" },
  { name: "긴자 이토야 (銀座 伊東屋)", area: "긴자 · 금요일 동선", desc: "12층 규모 도쿄 대표 문구 백화점", query: "銀座 伊東屋" },
  { name: "긴자 로프트 (銀座ロフト)", area: "긴자 · 금요일 동선", desc: "트렌디 문구·생활잡화·화장품", query: "銀座ロフト" }
];

const SAVED_GEMS = [
  { name: "사쿠라이 재패니즈 티 (티 세레모니·말차)", list: "26일본 · 추천하는 도쿄", desc: "미나미아오야마 북마크! 금요일 ether 쇼핑 후 바로 옆 티 코스(17:00)", query: "櫻井焙茶研究所" },
  { name: "Tohaku Cha-kan · 고소안 · 스즈키엔(말차)", list: "추천하는 도쿄 · 2025도쿄", desc: "우에노 박물관 다실(Tohaku), 가구라자카 전통 찻집(고소안), 아사쿠사 말차 1~7단계(스즈키엔)", query: "壽々喜園 浅草本店" },
  { name: "긴자 미코스시 (우니 오마카세)", list: "가고 싶은 장소 · 별표", desc: "메모: 초밥 타베로그 가성비 1위!", query: "銀座 みこ寿司" },
  { name: "올 시즌즈 커피 (신주쿠/요츠야)", list: "26일본 · 추천하는 도쿄", desc: "메모: 푸딩이 맛있다고 저장해 둔 카페", query: "ALL SEASONS COFFEE 新宿" },
  { name: "OVERRIDE 神宮前 (모자가게)", list: "26일본 · 별표", desc: "메모: 모자를 살 수 있다고 저장한 하라주쿠 샵", query: "OVERRIDE 神宮前" },
  { name: "kagamirock & kindal 하라주쿠", list: "26일본 · 별표", desc: "아카이브·빈티지 의류 쇼핑(하라주쿠/오모테산도)", query: "kagamirock 原宿" },
  { name: "I'm donut? (도쿄·요코하마 체인)", list: "26일본 · 체인", desc: "[체인] 나카메구로 본점·시부야·하라주쿠·오모테산도·요코하마 해머헤드 등 도쿄 대표 생도넛 체인", query: "I'm donut 渋谷" },
  { name: "토리코로루 본점 (긴자)", list: "추천하는 도쿄 · 별표", desc: "타베로그 킷사텐 백명점 · 회전문의 클래식 카페", query: "トリコロール 本店 銀座" },
  { name: "긴자 카가리 / 긴자 하치고", list: "가고 싶은 장소 · 추천", desc: "긴자 대표 미슐랭/타베로그 라멘 명점", query: "銀座 篝 本店" },
  { name: "타지마야 커피점 본점 & 네즈카페", list: "가고 싶은 장소 · 추천", desc: "신주쿠 노포 킷사텐 & 미나미아오야마 네즈미술관 카페", query: "但馬屋珈琲店 本店" }
];

const TABELOG_CAFES_50 = [
  { r: 1, n: "Cafe 1894", area: "ginza", loc: "마루노우치", note: "미쓰비시1호관 은행 복원 클래식 카페", pick: "금·일" },
  { r: 2, n: "カフェ・ド・ランブル (카페 드 람브르)", area: "ginza", loc: "긴자", note: "1948년 에이징 원두 킷사텐 백명점", pick: "금·일" },
  { r: 3, n: "トリコロール 本店 (토리코로루)", area: "ginza", loc: "긴자", note: "1936년 회전문 노포 킷사텐", pick: "금·일" },
  { r: 4, n: "喫茶YOU (킷사 유)", area: "ginza", loc: "히가시긴자", note: "폭신한 오므라이스·킷사텐", pick: "금·일" },
  { r: 5, n: "珈琲専門店 三十間 銀座本店", area: "ginza", loc: "긴자", note: "카페 EAST 백명점 2025" },
  { r: 6, n: "マーサーブランチ ギンザテラス", area: "ginza", loc: "긴자", note: "프렌치토스트 브런치 백명점" },
  { r: 7, n: "カフェ ボンボヌール", area: "ginza", loc: "긴자", note: "카페 EAST 백명점 2025" },
  { r: 8, n: "資生堂パーラー 銀座本店", area: "ginza", loc: "긴자", note: "시세이도 팔러 파르페·살롱" },
  { r: 9, n: "銀座ウエスト 本店 (긴자 웨스트)", area: "ginza", loc: "긴자", note: "클래식 리프파이·슈크림", pick: "금·일" },
  { r: 10, n: "BONGEN COFFEE", area: "ginza", loc: "긴자", note: "분재 인테리어 스페셜티 라떼", pick: "금·일" },
  { r: 11, n: "GLITCH COFFEE & ROASTERS", area: "ginza", loc: "진보초/긴자", note: "싱글오리진 라이트 로스팅 성지" },
  { r: 12, n: "ミカフェート 一ツ橋", area: "ginza", loc: "다케바시", note: "커피 헌터 호세 가와시마" },
  { r: 13, n: "千疋屋総本店 フルーツパーラー", area: "ginza", loc: "니혼바시", note: "최고급 과일 파르페", pick: "금·선물" },
  { r: 14, n: "茶亭 羽當 (차테이 하토우)", area: "shibuya", loc: "시부야", note: "킷사텐 백명점 · 수백 종 찻잔", pick: "금·일" },
  { r: 15, n: "喫茶サテラ (킷사 사테라)", area: "shibuya", loc: "시부야", note: "크림치즈 푸딩 & 핸드드립", pick: "금·일" },
  { r: 16, n: "Caffè Michelangelo", area: "shibuya", loc: "다이칸야마", note: "백명점 2025 · 클래식 테라스" },
  { r: 17, n: "crisscross (크리스크로스)", area: "shibuya", loc: "오모테산도", note: "백명점 브런치·팬케이크" },
  { r: 18, n: "KOFFEE MAMEYA", area: "shibuya", loc: "오모테산도", note: "1:1 맞춤형 커피 오마카세", pick: "금" },
  { r: 19, n: "櫻井焙茶研究所 (사쿠라이 티)", area: "shibuya", loc: "미나미아오야마", note: "모던 일본차·말차 바", pick: "금(티세레모니)" },
  { r: 20, n: "銀座ウエスト 青山ガーデン", area: "shibuya", loc: "아오야마", note: "두툼한 핫케이크·정원뷰", pick: "금" },
  { r: 21, n: "根津カフェ (네즈 카페)", area: "shibuya", loc: "미나미아오야마", note: "네즈 미술관 일본 정원 통창", pick: "금" },
  { r: 22, n: "Fuglen Tokyo (푸글렌)", area: "shibuya", loc: "요요기공원", note: "노르웨이 스페셜티·백명점 2025" },
  { r: 23, n: "ONIBUS COFFEE 中目黒", area: "shibuya", loc: "나카메구로", note: "전철뷰 목조 로스터리" },
  { r: 24, n: "Switch Coffee Tokyo", area: "shibuya", loc: "메구로", note: "스페셜티 로스터리" },
  { r: 25, n: "Little Nap COFFEE STAND", area: "shibuya", loc: "요요기공원", note: "바이닐·핸드드립 스탠드" },
  { r: 26, n: "CONNEL COFFEE", area: "shibuya", loc: "아오야마", note: "건축가 단게 겐조 빌딩 2층" },
  { r: 27, n: "ナンバーシュガー / 幸せのパンケーキ", area: "shibuya", loc: "오모테산도", note: "수제 카라멜 · 수플레 팬케이크" },
  { r: 28, n: "茶洒 金田中 (사샤 카네타나카)", area: "shibuya", loc: "오모테산도", note: "모던 일본정원·와라비모치" },
  { r: 29, n: "ALL SEASONS COFFEE", area: "shinjuku", loc: "신주쿠교엔", note: "클래식 푸딩·백명점 2025", pick: "일" },
  { r: 30, n: "AKHA AMA COFFEE", area: "shinjuku", loc: "카구라자카", note: "백명점 2025 · 태국 스페셜티" },
  { r: 31, n: "但馬屋珈琲店 本店 (타지마야)", area: "shinjuku", loc: "신주쿠", note: "1964년 넬드립 노포 킷사텐" },
  { r: 32, n: "珈琲西武 本店 (커피 세이부)", area: "shinjuku", loc: "신주쿠", note: "스테인드글라스 쇼와 킷사텐" },
  { r: 33, n: "カフェ・ラ・ボエム 新宿御苑", area: "shinjuku", loc: "신주쿠교엔", note: "너의 이름은 성지 카페·식당" },
  { r: 34, n: "Paddlers Coffee", area: "shinjuku", loc: "니시하라", note: "스텀프타운 원두·정원 테라스" },
  { r: 35, n: "BIEN-ETRE MAISON", area: "shinjuku", loc: "요요기우에하라", note: "계절 파르페 명소" },
  { r: 36, n: "リーガロイヤルホテル ガーデンラウンジ", area: "shinjuku", loc: "와세다", note: "1만평 대정원 통창 라운지", pick: "일" },
  { r: 37, n: "No.4", area: "shinjuku", loc: "이치가야", note: "타베로그 백명점 프렌치토스트" },
  { r: 38, n: "松庵文庫 (쇼안분코)", area: "shinjuku", loc: "니시오기쿠보", note: "고택 북카페·정원" },
  { r: 39, n: "くぐつ草 (쿠구츠소)", area: "shinjuku", loc: "키치조지", note: "동굴 인테리어 노포 킷사텐", pick: "토(키치조지)" },
  { r: 40, n: "PEPA CAFE FOREST", area: "shinjuku", loc: "이노카시라공원", note: "공원 숲속 타이·커피 카페", pick: "토(키치조지)" },
  { r: 41, n: "FEBRUARY CAFE", area: "east", loc: "아사쿠사", note: "백명점 2025 · 진한 카라멜 푸딩" },
  { r: 42, n: "HAGI CAFE", area: "east", loc: "야나카", note: "백명점 2025 · 복합문화 고택" },
  { r: 43, n: "すみだ珈琲 (스미다 커피)", area: "east", loc: "킨시초", note: "백명점 2025 · 에도 키리코 잔" },
  { r: 44, n: "LEAVES COFFEE ROASTERS", area: "east", loc: "쿠라마에", note: "도쿄 스페셜티 대표 로스터" },
  { r: 45, n: "DIXANS 水道橋 (디존)", area: "east", loc: "스이도바시", note: "백명점 2025 · 흑당 토스트" },
  { r: 46, n: "COFFEE VALLEY", area: "east", loc: "이케부쿠로", note: "백명점 2025 · 3PEAKS 커피" },
  { r: 47, n: "カヤバ珈琲 (카야바 커피)", area: "east", loc: "야나카", note: "1938년 목조 가옥 타마고산도" },
  { r: 48, n: "さぼうる (사보우루)", area: "east", loc: "진보초", note: "1955년 킷사텐 백명점" },
  { r: 49, n: "喫茶 トロワバグ", area: "east", loc: "진보초", note: "체인소맨 레제편 모델 찻집" },
  { r: 50, n: "珈琲 王城 (커피 오죠)", area: "east", loc: "우에노", note: "우에노 레트로 킷사텐 파르페", pick: "금(우에노)" }
];

const SHRINE_SPOTS = [
  {
    name: "⛩️ 고아미 신사 (小網神社 · 니혼바시)",
    hours: "금전운 · 강운 · 액운 막기",
    tip: "경내 샘물에 동전·지폐를 씻으면 재물운이 붙는 '제니아라이(銭洗い)'로 유명. 금요일 츠지한·긴자 동선 인근.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Koami_Jinja_(Tokyo)_20170108.jpg?width=800",
    query: "小網神社 日本橋"
  },
  {
    name: "⛩️ 아타고 신사 (愛宕神社 · 가미야초)",
    hours: "출세운 · 성공운",
    tip: "가파른 86개 '출세의 돌계단'으로 유명. 토요일 아자부다이 힐즈·도쿄타워 야경 동선 바로 옆.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Atago-jinja_(Minato,_Tokyo)_Sando2.jpg?width=800",
    query: "愛宕神社 港区"
  },
  {
    name: "⛩️ 메이지 진구 (明治神宮 · 하라주쿠)",
    hours: "가내평안 · 인연 · 도쿄 최대 신사",
    tip: "하라주쿠역 바로 옆 거대한 숲길과 대형 도리이. 금요일 오모테산도·하라주쿠 쇼핑 전후 산책 추천.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Meiji_Jingu_torii_2019.jpg?width=800",
    query: "明治神宮 原宿"
  },
  {
    name: "⛩️ 도쿄 다이진구 (東京大神宮 · 이다바시)",
    hours: "연애운 · 좋은 인연(縁結び) 1위",
    tip: "도쿄에서 인연/연애운으로 가장 유명한 신사. 귀여운 스즈란(은방울꽃) 오마모리가 시그니처.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Tokyo_Daijingu_2010.jpg?width=800",
    query: "東京大神宮 飯田橋"
  },
  {
    name: "⛩️ 간다 묘진 (神田明神 · 오차노미즈)",
    hours: "사업번창 · 승부운 · IT/애니 부적",
    tip: "전자기기 보호 부적과 애니 콜라보 에마로 유명. 스즈메(히지리바시)·체인소맨(온다자카) 성지 바로 옆.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Kanda_Myojin_-01.jpg?width=800",
    query: "神田明神 千代田区"
  },
  {
    name: "🍙 다카기 신사 (高木神社 · 오시아게)",
    hours: "인연 · 귀여운 주먹밥(오무스비) 오마모리",
    tip: "'무스비(인연 맺기)'와 주먹밥을 결합한 신사! 하얀 주먹밥 모양 '오무스비 오마모리'와 스카이트리 뷰로 인기.",
    img: "images/shrine_takagi_omusubi.jpg",
    query: "高木神社 墨田区"
  }
];

function renderShrines() {
  const grid = document.getElementById("shrines-grid");
  if (!grid) return;
  grid.innerHTML = SHRINE_SPOTS.map(
    (s, idx) => `
    <article class="anime-card">
      <div class="anime-media">
        <img src="${s.img}" alt="${s.name}" loading="lazy" referrerpolicy="no-referrer" />
        <span class="anime-caption">${s.hours}</span>
      </div>
      <div class="anime-body">
        <div>
          <h3><span class="card-num">${idx + 1}</span>${s.name}</h3>
          <p>${s.tip}</p>
        </div>
        <div class="anime-links">
          <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.query)}" target="_blank" rel="noopener noreferrer">구글 지도</a>
          <a class="map-link" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(s.query + " 御守")}" target="_blank" rel="noopener noreferrer">부적 사진</a>
        </div>
      </div>
    </article>`
  ).join("");
}

function renderStationery() {
  const grid = document.getElementById("stationery-grid");
  if (!grid) return;
  grid.innerHTML = STATIONERY_SIX.map(
    (s, idx) => `
    <article class="info-card">
      <div>
        <span class="tag">✏️ ${s.area}</span>
        <h3 style="margin-top:8px;"><span class="card-num">${idx + 1}</span>${s.name}</h3>
        <p>${s.desc}</p>
      </div>
      <div class="info-meta">
        <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.query)}" target="_blank" rel="noopener noreferrer">구글 지도</a>
      </div>
    </article>`
  ).join("");
}

function renderSavedGems() {
  const grid = document.getElementById("saved-grid");
  if (!grid) return;
  grid.innerHTML = SAVED_GEMS.map(
    (g, idx) => `
    <article class="info-card">
      <div>
        <span class="tag">📌 ${g.list}</span>
        <h3 style="margin-top:8px;"><span class="card-num">${idx + 1}</span>${g.name}</h3>
        <p>${g.desc}</p>
      </div>
      <div class="info-meta">
        <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(g.query)}" target="_blank" rel="noopener noreferrer">구글 지도</a>
      </div>
    </article>`
  ).join("");
}

function renderCafes(area = "all") {
  const grid = document.getElementById("cafe-grid");
  if (!grid) return;
  const list = area === "all" ? TABELOG_CAFES_50 : TABELOG_CAFES_50.filter((c) => c.area === area);
  grid.innerHTML = list
    .map(
      (c) => `
    <div class="cafe-item">
      <div>
        <h4>${c.r}. ${c.n}</h4>
        <p>📍 ${c.loc} · ${c.note}</p>
      </div>
      <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.n + " 東京")}" target="_blank" rel="noopener noreferrer">지도</a>
    </div>`
    )
    .join("");
}

const TABELOG_DESSERT_41 = [
  { r: 1, cat: "luxury", n: "보뉴", loc: "산구바시역 356m", type: "프렌치, 스테이크, 케이크", score: "4.26", rev: "373", price: "¥50,000~59,999", closed: "", url: "https://tabelog.com/kr/tokyo/A1304/A130401/13184186/" },
  { r: 2, cat: "luxury", n: "오카시야 웃치", loc: "기타산도역 250m", type: "케이크, 양과자", score: "4.19", rev: "751", price: "¥10,000~14,999", closed: "", url: "https://tabelog.com/kr/tokyo/A1309/A130901/13238644/" },
  { r: 3, cat: "luxury", n: "Yama", loc: "시로카네다이역 725m", type: "과자", score: "4.18", rev: "260", price: "¥20,000~29,999", closed: "화·수 휴무", url: "https://tabelog.com/kr/tokyo/A1316/A131602/13279936/" },
  { r: 4, cat: "luxury", n: "ESPRIT C. KEI GINZA", loc: "긴자역 332m", type: "프렌치, 과자", score: "4.02", rev: "154", price: "¥30,000~39,999", closed: "", url: "https://tabelog.com/kr/tokyo/A1301/A130101/13296199/" },
  { r: 5, cat: "luxury", n: "소우카", loc: "히로오역 702m", type: "과자", score: "3.98", rev: "137", price: "¥15,000~19,999", closed: "월·화·일 휴무", url: "https://tabelog.com/kr/tokyo/A1307/A130703/13297330/" },
  { r: 6, cat: "cake", n: "Tiffany Blue Box Café", loc: "긴자역 168m", type: "카페", score: "3.90", rev: "396", price: "¥10,000~14,999", closed: "", url: "https://tabelog.com/kr/tokyo/A1301/A130101/13310761/" },
  { r: 7, cat: "bakery", n: "라토리에 뒤 프레지르", loc: "소시가야오쿠라역 406m", type: "빵", score: "3.89", rev: "1,328", price: "¥999 이하", closed: "", url: "https://tabelog.com/kr/tokyo/A1318/A131814/13050412/" },
  { r: 8, cat: "cake", n: "파티스리 파리세베이유", loc: "지유가오카역 212m", type: "케이크, 카페, 빵", score: "3.88", rev: "3,277", price: "¥1,000~1,999", closed: "", url: "https://tabelog.com/kr/tokyo/A1317/A131703/13005198/" },
  { r: 9, cat: "cake", n: "에그르뒤스", loc: "메지로역 562m", type: "케이크, 마카롱", score: "3.88", rev: "2,591", price: "¥1,000~1,999", closed: "", url: "https://tabelog.com/kr/tokyo/A1305/A130502/13005641/" },
  { r: 10, cat: "cake", n: "프레데릭 카쎌 긴자 미츠코시점", loc: "긴자역 176m", type: "케이크, 과자, 초콜릿", score: "3.88", rev: "1,970", price: "¥2,000~2,999", closed: "", pick: "금·일", url: "https://tabelog.com/kr/tokyo/A1301/A130101/13116839/" },
  { r: 11, cat: "bakery", n: "시카타라무카나", loc: "우시고메카구라자카역 407m", type: "빵", score: "3.88", rev: "841", price: "¥999 이하", closed: "화·수 휴무", url: "https://tabelog.com/kr/tokyo/A1309/A130905/13287514/" },
  { r: 12, cat: "cake", n: "아테스웨이", loc: "니시오기쿠보역 992m", type: "케이크, 과자", score: "3.87", rev: "2,697", price: "¥999 이하", closed: "월·화 휴무", pick: "토(키치조지 옆)", url: "https://tabelog.com/kr/tokyo/A1320/A132001/13005853/" },
  { r: 13, cat: "cake", n: "파티스리 료코", loc: "다카나와다이역 423m", type: "케이크, 슈크림, 양과자", score: "3.87", rev: "1,383", price: "¥999 이하", closed: "월~목 휴무", url: "https://tabelog.com/kr/tokyo/A1316/A131603/13137010/" },
  { r: 14, cat: "cake", n: "료우라", loc: "요가역 290m", type: "케이크, 양과자", score: "3.87", rev: "1,022", price: "¥3,000~3,999", closed: "화·수 휴무", url: "https://tabelog.com/kr/tokyo/A1317/A131707/13188208/" },
  { r: 15, cat: "bakery", n: "시모다류우", loc: "신타카시마다이라역 346m", type: "빵", score: "3.87", rev: "562", price: "¥1,000~1,999", closed: "", url: "https://tabelog.com/kr/tokyo/A1322/A132205/13263179/" },
  { r: 16, cat: "cake", n: "쇼콜라티에 파레 도 오루 도쿄", loc: "니주바시마에역 351m", type: "초콜릿, 카페, 케이크", score: "3.86", rev: "2,190", price: "¥2,000~2,999", closed: "", pick: "금·일", url: "https://tabelog.com/kr/tokyo/A1302/A130201/13038473/" },
  { r: 17, cat: "cake", n: "아부란슈 게네", loc: "가스가역 30m", type: "케이크, 초콜릿", score: "3.86", rev: "1,500", price: "¥1,000~1,999", closed: "", url: "https://tabelog.com/kr/tokyo/A1310/A131004/13186450/" },
  { r: 18, cat: "wagashi", n: "잇코우안", loc: "묘가다니역 208m", type: "화과자", score: "3.86", rev: "949", price: "¥999 이하", closed: "월·화·일 휴무", url: "https://tabelog.com/kr/tokyo/A1323/A132302/13005076/" },
  { r: 19, cat: "bakery", n: "Think", loc: "우구이스다니역 643m", type: "빵, 양과자", score: "3.86", rev: "920", price: "¥1,000~1,999", closed: "월·화·수 휴무", url: "https://tabelog.com/kr/tokyo/A1311/A131105/13283557/" },
  { r: 20, cat: "bakery", n: "파티스리 유 사사게", loc: "지토세카라스야마역 273m", type: "케이크, 빵", score: "3.86", rev: "906", price: "¥999 이하", closed: "화·수 휴무", url: "https://tabelog.com/kr/tokyo/A1318/A131809/13155662/" },
  { r: 21, cat: "luxury", n: "라토리에 아 마 파송", loc: "가미노게역 63m", type: "과자, 카페", score: "3.86", rev: "645", price: "¥4,000~4,999", closed: "" },
  { r: 22, cat: "bakery", n: "VIRON 시부야점", loc: "시부야역 465m", type: "빵, 샌드위치, 케이크", score: "3.85", rev: "4,155", price: "¥999 이하", closed: "", pick: "금·일" },
  { r: 23, cat: "bakery", n: "VIRON 마루노우치점", loc: "도쿄역 320m", type: "빵, 케이크, 카페", score: "3.85", rev: "2,945", price: "¥1,000~1,999", closed: "", pick: "금·일" },
  { r: 24, cat: "luxury", n: "아스테리스쿠", loc: "요요기우에하라역 172m", type: "케이크", score: "3.85", rev: "1,879", price: "¥999 이하", closed: "월·화 휴무", pick: "금·토·일" },
  { r: 25, cat: "gelato", n: "아쿠오리나", loc: "유텐지역 45m", type: "젤라토, 아이스크림", score: "3.85", rev: "1,812", price: "¥999 이하", closed: "월·화 휴무" },
  { r: 26, cat: "luxury", n: "GAZTA", loc: "시로카네타카나와역 271m", type: "케이크", score: "3.85", rev: "1,471", price: "¥1,000~1,999", closed: "월 휴무" },
  { r: 27, cat: "luxury", n: "오봉 뷔탕 오야마다이점", loc: "오야마다이역 368m", type: "케이크, 델리, 카페", score: "3.85", rev: "1,463", price: "¥1,000~1,999", closed: "화·수 휴무" },
  { r: 28, cat: "gelato", n: "프레마르셰 제라테리아 나카메구로", loc: "나카메구로역 120m", type: "젤라토, 아이스크림", score: "3.85", rev: "1,016", price: "¥999 이하", closed: "목 휴무", pick: "금·토·일" },
  { r: 29, cat: "wagashi", n: "우사기야", loc: "유시마역 195m", type: "화과자, 도라야키", score: "3.84", rev: "4,072", price: "¥999 이하", closed: "수 휴무", pick: "금(우에노 옆)" },
  { r: 30, cat: "bakery", n: "센터루 더 베이커리", loc: "긴자잇초메역 154m", type: "빵, 샌드위치", score: "3.84", rev: "2,951", price: "¥1,000~1,999", closed: "", pick: "금·일" },
  { r: 31, cat: "bakery", n: "블랑제리 스도우", loc: "쇼인진자마에역 34m", type: "빵, 카페, 과자", score: "3.84", rev: "1,438", price: "¥999 이하", closed: "월~목 휴무" },
  { r: 32, cat: "cake", n: "라 메종 뒤 쇼콜라 마루노우치점", loc: "유라쿠초역 180m", type: "초콜릿, 케이크, 카페", score: "3.84", rev: "1,380", price: "¥3,000~3,999", closed: "", pick: "금·일" },
  { r: 33, cat: "wagashi", n: "아마노야", loc: "아자부주반역 364m", type: "다방, 감미도코로", score: "3.84", rev: "917", price: "점심 ¥1,000~1,999", closed: "화 휴무", pick: "토(아자부)" },
  { r: 34, cat: "cake", n: "시즈카 요우가시텐 긴자 5초메점", loc: "긴자역 122m", type: "양과자", score: "3.84", rev: "809", price: "¥5,000~5,999", closed: "" },
  { r: 35, cat: "luxury", n: "로톤누 나카노점", loc: "신에고타역 38m", type: "케이크, 카페, 빵", score: "3.84", rev: "697", price: "¥1,000~1,999", closed: "화 휴무" },
  { r: 36, cat: "luxury", n: "Haruka Murooka", loc: "노기자카역 155m", type: "과자", score: "3.84", rev: "164", price: "¥20,000~29,999", closed: "화~목 휴무" },
  { r: 37, cat: "wagashi", n: "쿠우야", loc: "긴자역 169m", type: "화과자", score: "3.83", rev: "2,318", price: "¥1,000~1,999", closed: "일·공휴일 휴무", pick: "금(예약추천)" },
  { r: 38, cat: "gelato", n: "Curry Spice Gelateria KALPASI", loc: "시모키타자와역 105m", type: "카레, 젤라토", score: "3.83", rev: "2,178", price: "¥1,000~1,999", closed: "목 휴무" },
  { r: 39, cat: "bakery", n: "나타 데 쿠리스치아노", loc: "요요기코엔역 185m", type: "과자, 빵, 케이크", score: "3.83", rev: "1,885", price: "¥999 이하", closed: "", pick: "금·토·일" },
  { r: 40, cat: "bakery", n: "빵 드 피로조프", loc: "가구라자카역 348m", type: "빵", score: "3.83", rev: "1,735", price: "¥999 이하", closed: "월 휴무" },
  { r: "추가", cat: "bistro", n: "Cafe 1894", loc: "니주바시마에역 244m", type: "카페, 비스트로, 다이닝 바", score: "3.63", rev: "1,987", price: "점심 ¥1,000~1,999", closed: "미쓰비시 1호관 내", pick: "금·일" }
];

function renderDesserts(cat = "all") {
  const grid = document.getElementById("dessert-grid");
  if (!grid) return;
  const list = cat === "all" ? TABELOG_DESSERT_41 : TABELOG_DESSERT_41.filter((d) => d.cat === cat);
  grid.innerHTML = list
    .map(
      (d) => `
    <div class="cafe-item">
      <div>
        <h4>${d.r === "추가" ? "★" : d.r + "."} ${d.n} <span style="color:#d97706;">★${d.score}</span></h4>
        <p>📍 ${d.loc} · ${d.type} (${d.price} / 리뷰 ${d.rev})</p>
        ${d.closed ? `<p style="color:#b91c1c;font-weight:700;">⚠️ ${d.closed}</p>` : ""}
      </div>
      <div style="display:flex;gap:5px;flex-shrink:0;">
        ${d.url ? `<a class="map-link" href="${d.url}" target="_blank" rel="noopener noreferrer">타베로그</a>` : ""}
        <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.n + " 東京")}" target="_blank" rel="noopener noreferrer">지도</a>
      </div>
    </div>`
    )
    .join("");
}

function renderAnime() {
  const grid = document.getElementById("anime-grid");
  grid.innerHTML = ANIME_SPOTS.map((a, idx) => `
      <article class="anime-card">
        <div class="anime-media">
          <img src="${a.img}" alt="${a.title} - ${a.place}" loading="lazy" referrerpolicy="no-referrer" />
          <span class="anime-caption">실제 성지 현장 사진</span>
        </div>
        <div class="anime-body">
          <div>
            <h3><span class="card-num">${idx + 1}</span>${a.title}</h3>
            <p class="anime-place">📍 ${a.place}</p>
            <ul class="scene-list">${a.scenes.map((sc) => `<li>${sc}</li>`).join("")}</ul>
          </div>
          <div class="anime-links">
            <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.mapQuery)}" target="_blank" rel="noopener noreferrer">구글 지도</a>
            <a class="map-link" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(a.shotQuery)}" target="_blank" rel="noopener noreferrer">애니 스샷 더보기</a>
          </div>
        </div>
      </article>
    `).join("");
}

const tabelogState = {
  dataset: "top41",
  filter: "pick",
  query: "",
  hideSundayClosed: false,
  limit: 15
};

const TABELOG_FILTERS = {
  top41: [
    { key: "pick", label: "⭐ 금·토·일 추천 (14)" },
    { key: "all", label: "전체 (41)" },
    { key: "luxury", label: "고급 디저트·파티스리" },
    { key: "cake", label: "케이크·초콜릿" },
    { key: "bakery", label: "베이커리·빵" },
    { key: "gelato", label: "젤라토" },
    { key: "wagashi", label: "화과자·전통" },
    { key: "bistro", label: "카페·비스트로" }
  ],
  cafe50: [
    { key: "pick", label: "⭐ 금·토·일 추천 (16)" },
    { key: "all", label: "전체 (50)" },
    { key: "ginza", label: "긴자·마루노우치·니혼바시" },
    { key: "shibuya", label: "시부야·오모테산도·다이칸야마" },
    { key: "shinjuku", label: "신주쿠·요요기·키치조지" },
    { key: "east", label: "아사쿠사·우에노·간다·기타" }
  ]
};

function renderTabelogFilters() {
  const bar = document.getElementById("tabelog-filters");
  if (!bar) return;
  const defs = TABELOG_FILTERS[tabelogState.dataset];
  bar.innerHTML = defs
    .map(
      (f) => `<button class="filter-btn ${tabelogState.filter === f.key ? "active" : ""}" data-tfilter="${f.key}" type="button">${f.label}</button>`
    )
    .join("");
}

function renderTabelogGrid() {
  const grid = document.getElementById("tabelog-grid");
  const moreWrap = document.getElementById("tabelog-more-wrap");
  const moreBtn = document.getElementById("tabelog-more-btn");
  if (!grid) return;

  const q = tabelogState.query.trim().toLowerCase();
  let items = [];

  if (tabelogState.dataset === "top41") {
    items = TABELOG_DESSERT_41.filter((d) => {
      if (tabelogState.filter === "pick" && !d.pick) return false;
      if (tabelogState.filter !== "all" && tabelogState.filter !== "pick" && d.cat !== tabelogState.filter) return false;
      if (tabelogState.hideSundayClosed && d.closed && d.closed.includes("일")) return false;
      if (q) {
        const hay = `${d.n} ${d.loc} ${d.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  } else {
    items = TABELOG_CAFES_50.filter((c) => {
      if (tabelogState.filter === "pick" && !c.pick) return false;
      if (tabelogState.filter !== "all" && tabelogState.filter !== "pick" && c.area !== tabelogState.filter) return false;
      if (q) {
        const hay = `${c.n} ${c.loc} ${c.note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  const visible = items.slice(0, tabelogState.limit);
  if (!visible.length) {
    grid.innerHTML = `<p class="muted">검색 조건에 맞는 매장이 없습니다.</p>`;
  } else if (tabelogState.dataset === "top41") {
    grid.innerHTML = visible
      .map(
        (d) => `
      <div class="cafe-item">
        <div>
          <h4>${d.r === "추가" ? "★" : d.r + "."} ${d.n} <span style="color:#d97706;">★${d.score}</span>${d.pick ? ` <span class="badge badge-spot">${d.pick} 추천</span>` : ""}</h4>
          <p>📍 ${d.loc} · ${d.type} (${d.price})</p>
          ${d.closed ? `<p style="color:#b91c1c;font-weight:700;">⚠️ ${d.closed}</p>` : ""}
        </div>
        <div style="display:flex;gap:5px;flex-shrink:0;">
          ${d.url ? `<a class="map-link" href="${d.url}" target="_blank" rel="noopener noreferrer">타베로그</a>` : ""}
          <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.n + " 東京")}" target="_blank" rel="noopener noreferrer">지도</a>
        </div>
      </div>`
      )
      .join("");
  } else {
    grid.innerHTML = visible
      .map(
        (c) => `
      <div class="cafe-item">
        <div>
          <h4>${c.r}. ${c.n}${c.pick ? ` <span class="badge badge-spot">${c.pick} 추천</span>` : ""}</h4>
          <p>📍 ${c.loc} · ${c.note}</p>
        </div>
        <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.n + " 東京")}" target="_blank" rel="noopener noreferrer">지도</a>
      </div>`
      )
      .join("");
  }

  if (moreWrap && moreBtn) {
    if (items.length > tabelogState.limit) {
      moreWrap.style.display = "block";
      moreBtn.textContent = `더 보기 (${visible.length} / ${items.length})`;
    } else {
      moreWrap.style.display = "none";
    }
  }
}

function switchView(viewName) {
  document.querySelectorAll(".view-panel").forEach((p) => p.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn, .dock-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });

  if (viewName === "schedule" && dayMapInstance) {
    setTimeout(() => dayMapInstance.invalidateSize(), 60);
  }
  if (viewName === "explore") {
    renderExploreMap(currentExploreSub);
    if (exploreMapInstance) setTimeout(() => exploreMapInstance.invalidateSize(), 80);
  }
}

const EXPLORE_MAP_PINS = {
  illum: {
    label: "✨ 트리·야경·도쿄타워 (12곳)",
    color: "#db2777",
    points: [
      { name: "🎄 마루노우치 · KITTE", lat: 35.6807, lng: 139.7640, query: "丸の内仲通り イルミネーション", shape: "photo" },
      { name: "🎄 아자부다이 힐즈", lat: 35.6615, lng: 139.7408, query: "麻布台ヒルズ", shape: "photo" },
      { name: "🎄 도쿄 미드타운 롯폰기", lat: 35.6657, lng: 139.7311, query: "東京ミッドタウン 六本木", shape: "photo" },
      { name: "✨ 케야키자카 루이비통 육교", lat: 35.6590, lng: 139.7302, query: "ルイ・ヴィトン 六本木ヒルズ店", shape: "photo" },
      { name: "✨ 히가시아자부 1-3 골목", lat: 35.6583, lng: 139.7437, query: "1 Chome-3 Higashiazabu, Minato City, Tokyo", shape: "photo" },
      { name: "🎄 에비스 가든 플레이스", lat: 35.6424, lng: 139.7132, query: "恵比寿ガーデンプレイス", shape: "photo" },
      { name: "🗼 시바공원 지하주차장 계단", lat: 35.6552, lng: 139.7484, query: "芝公園4丁目 地下駐車場 階段 東京タワー", shape: "photo" },
      { name: "🗼 아카바네바시역 교차로", lat: 35.6551, lng: 139.7439, query: "赤羽橋駅 赤羽橋口", shape: "photo" },
      { name: "🗼 프린스 시바 공원", lat: 35.6558, lng: 139.7495, query: "プリンス芝公園", shape: "photo" },
      { name: "🗼 조조지 본당·산몬", lat: 35.6574, lng: 139.7482, query: "増上寺", shape: "photo" },
      { name: "🌉 오다이바 해변공원(브릿지+타워)", lat: 35.6298, lng: 139.7720, query: "お台場海浜公園 自由の女神像", shape: "photo" },
      { name: "🌉 레인보우 브릿지 산책로", lat: 35.6383, lng: 139.7568, query: "レインボーブリッジ 遊歩道 芝浦", shape: "photo" }
    ]
  },
  anime: {
    label: "🎞️ 애니·영화 성지 (11곳)",
    color: "#7c3aed",
    points: [
      { name: "하이큐!! 도쿄체육관", lat: 35.6794, lng: 139.7124, query: "東京体育館 千駄ヶ谷", shape: "activity" },
      { name: "4월은 너의 거짓말 오이즈미", lat: 35.7496, lng: 139.5867, query: "大泉学園駅", shape: "activity" },
      { name: "시간을 달리는 소녀 나카이역", lat: 35.7149, lng: 139.6871, query: "中井駅 東京", shape: "activity" },
      { name: "시간을 달리는 소녀 도쿄국립박물관", lat: 35.7188, lng: 139.7765, query: "東京国立博物館 上野", shape: "activity" },
      { name: "🎬 퍼펙트 데이즈(요요기 후카마치)", lat: 35.6673, lng: 139.6904, query: "代々木深町小公園", shape: "photo" },
      { name: "날씨의 아이 타바타역", lat: 35.7380, lng: 139.7608, query: "田端駅 南口", shape: "photo" },
      { name: "초속 5cm 산구바시 건널목", lat: 35.6795, lng: 139.6939, query: "参宮橋駅", shape: "photo" },
      { name: "디지몬 우리들의 워게임(오다이바)", lat: 35.6298, lng: 139.7720, query: "お台場海浜公園 東京湾", shape: "activity" },
      { name: "스즈메 히지리바시", lat: 35.6993, lng: 139.7654, query: "聖橋 御茶ノ水", shape: "photo" },
      { name: "체인소맨 간다 온나자카", lat: 35.7016, lng: 139.7634, query: "神田明神 女坂", shape: "activity" },
      { name: "📖 노르웨이의 숲(요츠야 해자길)", lat: 35.6886, lng: 139.7322, query: "四ツ谷駅 外濠公園", shape: "photo" }
    ]
  },
  stationery: {
    label: "✏️ 나의 문구 여행기 (6곳)",
    color: "#2563eb",
    points: [
      { name: "야마다 문구점(미타카)", lat: 35.7011, lng: 139.5615, query: "山田文具店 三鷹", shape: "shop" },
      { name: "36 사브로(키치조지)", lat: 35.7043, lng: 139.5776, query: "36 サブロ 吉祥寺", shape: "shop" },
      { name: "THINK OF THINGS(센다가야)", lat: 35.6736, lng: 139.7085, query: "THINK OF THINGS 原宿", shape: "shop" },
      { name: "큐쿄도 긴자 본점", lat: 35.6716, lng: 139.7653, query: "鳩居堂 銀座本店", shape: "shop" },
      { name: "긴자 이토야", lat: 35.6736, lng: 139.7676, query: "銀座 伊東屋", shape: "shop" },
      { name: "긴자 로프트", lat: 35.6738, lng: 139.7655, query: "銀座ロフト", shape: "shop" }
    ]
  },
  shrines: {
    label: "⛩️ 도쿄 유명 신사 6선",
    color: "#dc2626",
    points: [
      { name: "고아미 신사(금전운)", lat: 35.6844, lng: 139.7803, query: "小網神社 日本橋", shape: "activity" },
      { name: "아타고 신사(출세운)", lat: 35.6646, lng: 139.7484, query: "愛宕神社 港区", shape: "activity" },
      { name: "메이지 진구(하라주쿠)", lat: 35.6764, lng: 139.6993, query: "明治神宮 原宿", shape: "activity" },
      { name: "도쿄 다이진구(연애운)", lat: 35.7002, lng: 139.7470, query: "東京大神宮 飯田橋", shape: "activity" },
      { name: "간다 묘진(사업·IT부적)", lat: 35.7020, lng: 139.7679, query: "神田明神 千代田区", shape: "activity" },
      { name: "🍙 다카기 신사(주먹밥 부적)", lat: 35.7155, lng: 139.8147, query: "高木神社 墨田区", shape: "activity" }
    ]
  },
  saved: {
    label: "📌 내 구글지도 북마크 스팟",
    color: "#059669",
    points: [
      { name: "kagamirock(하라주쿠)", lat: 35.6675, lng: 139.7073, query: "kagamirock 原宿", shape: "shop" },
      { name: "ether(아오야마)", lat: 35.6626, lng: 139.7133, query: "ether 南青山", shape: "shop" },
      { name: "사쿠라이 티 세레모니", lat: 35.6645, lng: 139.7126, query: "櫻井焙茶研究所", shape: "food" },
      { name: "파이어키즈(긴자 나인)", lat: 35.6683, lng: 139.7618, query: "ファイアーキッズ 銀座ナイン店", shape: "shop" },
      { name: "갓파바시 도구거리", lat: 35.7145, lng: 139.7888, query: "かっぱ橋道具街", shape: "shop" }
    ]
  },
  recs: {
    label: "🎁 추천 · 그릇 · 체험 스팟",
    color: "#d97706",
    points: [
      { name: "d47 시부야 히카리에", lat: 35.6590, lng: 139.7034, query: "d47 MUSEUM 渋谷ヒカリエ", shape: "food" },
      { name: "오에도 골동품 시장", lat: 35.6769, lng: 139.7640, query: "東京国際フォーラム 大江戸骨董市", shape: "shop" },
      { name: "센비키야 총본점", lat: 35.6869, lng: 139.7745, query: "千疋屋総本店 日本橋本店", shape: "shop" },
      { name: "스파이럴 마켓(아오야마)", lat: 35.6641, lng: 139.7122, query: "スパイラルマーケット 青山", shape: "shop" },
      { name: "보석함 캔(에큐트 우에노)", lat: 35.7138, lng: 139.7773, query: "HANAGATAYA エキュート上野", shape: "shop" }
    ]
  }
};

let exploreMapInstance = null;
let exploreLayerGroup = null;
let currentExploreSub = "illum";

function renderExploreMap(subKey) {
  currentExploreSub = subKey || "illum";
  const mapEl = document.getElementById("explore-map");
  const labelEl = document.getElementById("explore-map-label");
  if (!mapEl || typeof L === "undefined") return;

  if (!exploreMapInstance) {
    exploreMapInstance = L.map("explore-map", { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    }).addTo(exploreMapInstance);
    exploreLayerGroup = L.layerGroup().addTo(exploreMapInstance);
  }

  exploreLayerGroup.clearLayers();
  const cfg = EXPLORE_MAP_PINS[currentExploreSub];
  if (!cfg || !cfg.points.length) return;
  if (labelEl) labelEl.textContent = cfg.label;

  const latlngs = cfg.points.map((pt, i) => {
    const icon = L.divIcon({
      className: "",
      html: `<div class="day-pin day-pin-${pt.shape || "photo"}" style="background:${cfg.color}" title="${i + 1}. ${pt.name}"><span>${i + 1}</span></div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13]
    });
    const marker = L.marker([pt.lat, pt.lng], { icon })
      .bindPopup(`<strong>${i + 1}. ${pt.name}</strong><br/><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pt.query)}" target="_blank" rel="noopener noreferrer">구글 지도에서 보기</a>`);
    marker.bindTooltip(`${i + 1}. ${pt.name}`, {
      permanent: true,
      direction: "right",
      offset: [10, 0],
      className: "pin-label"
    });
    marker.addTo(exploreLayerGroup);
    return [pt.lat, pt.lng];
  });

  if (latlngs.length > 1) {
    exploreMapInstance.fitBounds(latlngs, { padding: [32, 32] });
  } else {
    exploreMapInstance.setView(latlngs[0], 14);
  }
}

document.querySelectorAll(".nav-btn, .dock-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.querySelectorAll(".subtab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".subtab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".subpanel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    const panel = document.getElementById(`sub-${btn.dataset.sub}`);
    if (panel) panel.classList.add("active");
    renderExploreMap(btn.dataset.sub);
    if (exploreMapInstance) setTimeout(() => exploreMapInstance.invalidateSize(), 60);
  });
});

document.querySelectorAll("#rec-filters .filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#rec-filters .filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderRecs(btn.dataset.filter);
  });
});

document.querySelectorAll(".ds-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".ds-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    tabelogState.dataset = btn.dataset.ds;
    tabelogState.filter = "pick";
    tabelogState.limit = 15;
    renderTabelogFilters();
    renderTabelogGrid();
  });
});

document.getElementById("tabelog-filters")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-tfilter]");
  if (!btn) return;
  tabelogState.filter = btn.dataset.tfilter;
  tabelogState.limit = 12;
  renderTabelogFilters();
  renderTabelogGrid();
});

document.getElementById("tabelog-search")?.addEventListener("input", (e) => {
  tabelogState.query = e.target.value;
  tabelogState.limit = 12;
  renderTabelogGrid();
});

document.getElementById("hide-closed-sun")?.addEventListener("change", (e) => {
  tabelogState.hideSundayClosed = e.target.checked;
  tabelogState.limit = 12;
  renderTabelogGrid();
});

document.getElementById("tabelog-more-btn")?.addEventListener("click", () => {
  tabelogState.limit += 15;
  renderTabelogGrid();
});

document.getElementById("toggle-labels")?.addEventListener("click", (e) => {
  showPinLabels = !showPinLabels;
  e.target.classList.toggle("active", showPinLabels);
  e.target.setAttribute("aria-pressed", String(showPinLabels));
  e.target.textContent = showPinLabels ? "라벨 ON" : "라벨 OFF";
  renderDayMap(currentDayKey);
});

renderSchedule("thu");
renderIllum();
renderAnime();
renderStationery();
renderShrines();
renderSavedGems();
renderRecs("all");
renderBackups();
renderTabelogFilters();
renderTabelogGrid();
initChecklist();
