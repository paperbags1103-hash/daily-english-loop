/* Daily Lingo — kiwi.js (v2.2.0)
 * 유튜브 '영어 키위새(@eng_kiwi)' 학습법을 앱 구조에 맞게 옮긴 데이터
 *
 * ① KIWI_BUILDUP  : 문장 빌드업(뼈대 확장) 13세트 × 4단계 = 52단계
 * ② KIWI_NUANCE   : 이미지로 이해하는 구동사·뉘앙스 카드 12장
 * ③ KIWI_SELFTALK : 혼자 한국어 하듯 영어로 말하기(1분 혼잣말) 가이드
 * ④ KIWI72_THEMES : '교과서엔 없는데 원어민은 매일 쓰는 영어 72문장' 영상의
 *                   실제 문장 73개(영상 챕터 1~73) + 주고받는 대화 상대 대사
 *
 * 개인 식별 정보 없음 · 정적 데이터만 담당
 */
(function (global) {
  "use strict";

  /* =========================================================
   * ① 문장 빌드업
   *   steps[].en    : 그 단계에서 말하는 완성 문장
   *   steps[].add   : 이번에 새로 붙는 덩어리(문장 안에 그대로 들어 있는 문자열)
   *   steps[].image : 한국어 번역이 아닌 '상황 그림' 한 줄
   *   steps[].note  : 왜 이 표현인지, 왜 이 자리인지 뉘앙스 한 줄
   * ======================================================= */
  const BUILDUP = [
    {
      id: "b1",
      emoji: "☕",
      title: "다니던 카페가 문 닫았어",
      scene: "금요일마다 들르던 동네 카페 앞. 셔터가 내려져 있다.",
      steps: [
        {
          en: "The cafe closed down.",
          add: "",
          ko: "그 카페 문 닫았어.",
          image: "셔터 내려간 가게 앞에 멈춰 서 있다",
          note: "먼저 무엇이 어떻게 했는지 뼈대만 세워요. close down은 문을 닫고 영업을 끝낸다는 그림이에요.",
        },
        {
          en: "The cafe I used to stop by closed down.",
          add: "I used to stop by",
          ko: "내가 다니던 카페가 문 닫았어.",
          image: "익숙한 간판을 지날 때마다 발이 멈추던 기억",
          note: "used to는 지금은 아니지만 전에는 그랬다는 표시. stop by는 잠깐 들르는 가벼운 방문이라 visit보다 부담이 없어요.",
        },
        {
          en: "The cafe I used to stop by every Friday closed down.",
          add: "every Friday",
          ko: "금요일마다 다니던 카페가 문 닫았어.",
          image: "한 주의 끝, 금요일 오후의 그 자리",
          note: "영어는 언제 했는지를 동사 뒤쪽에 붙여요. every Friday처럼 습관을 나타내는 말은 문장 끝자락에 자리합니다.",
        },
        {
          en: "The cafe I used to stop by every Friday, which was my day off, closed down.",
          add: "which was my day off",
          ko: "내 휴무일이던 금요일마다 다니던 카페가 문 닫았어.",
          image: "달력의 금요일 칸에 동그라미가 쳐져 있다",
          note: "설명은 뒤로! 내 휴무일인을 앞에 두지 않고 which로 Friday 뒤에 붙여요. which는 바로 앞 명사를 꼬리표처럼 설명합니다.",
        },
      ],
    },
    {
      id: "b2",
      emoji: "🎉",
      title: "대학 때처럼 밤새 놀고 싶어",
      scene: "금요일 밤, 친구 단톡방에 불이 들어온다.",
      steps: [
        {
          en: "I wanna hang out.",
          add: "",
          ko: "놀고 싶어.",
          image: "주말을 기다리며 소파에 몸을 던진다",
          note: "hang out은 매달리다가 아니라 편하게 어울려 시간을 보내는 그림이에요. let's play는 아이들이나 운동 경기에 씁니다.",
        },
        {
          en: "I wanna hang out with my friends.",
          add: "with my friends",
          ko: "친구들이랑 놀고 싶어.",
          image: "익숙한 얼굴들이 둘러앉은 소파",
          note: "함께하는 상대는 with로 붙여요. 누구와인지가 먼저 떠오르면 문장이 저절로 길어집니다.",
        },
        {
          en: "I wanna hang out with my friends all night.",
          add: "all night",
          ko: "친구들이랑 밤새 놀고 싶어.",
          image: "새벽까지 꺼지지 않는 거실 불",
          note: "all night는 밤새 내내라는 한 덩어리. 시간 폭을 나타내는 말은 문장 끝에 붙여요.",
        },
        {
          en: "I wanna hang out with my friends all night, like I used to back in college.",
          add: "like I used to back in college",
          ko: "대학 다닐 때처럼 친구들이랑 밤새 놀고 싶어.",
          image: "졸업사진 속 그때의 우리",
          note: "like I used to는 예전에 그랬던 것처럼. back in college는 그 시절이라는 배경을 뒤에 얹은 말이에요.",
        },
      ],
    },
    {
      id: "b3",
      emoji: "🧺",
      title: "언니 오기 전에 빨래부터",
      scene: "세탁 바구니가 넘치려 한다. 이번 주말에 언니가 온다.",
      steps: [
        {
          en: "I should do the laundry.",
          add: "",
          ko: "빨래를 해야겠어.",
          image: "바구니 위로 솟은 수건 더미",
          note: "should는 스스로에게 거는 가벼운 채찍. must보다 부드러워서 혼잣말에 잘 어울려요.",
        },
        {
          en: "I should do the laundry before my sister comes over.",
          add: "before my sister comes over",
          ko: "언니가 오기 전에 빨래를 해야겠어.",
          image: "현관 초인종이 울리기 전의 그 몇 시간",
          note: "come over는 우리 집으로 건너오다. before 절을 뒤에 붙이면 때가 저절로 정해져요.",
        },
        {
          en: "I should do the laundry before my sister comes over this weekend.",
          add: "this weekend",
          ko: "이번 주말에 언니가 오기 전에 빨래를 해야겠어.",
          image: "달력의 토요일 칸",
          note: "영어는 큰 시간보다 구체적인 때를 뒤에 붙입니다. 주말이라는 말이 맨 끝에 오는 게 자연스러워요.",
        },
        {
          en: "I should do the laundry before my sister comes over this weekend, or she'll think I'm a mess.",
          add: "or she'll think I'm a mess",
          ko: "이번 주말에 언니가 오기 전에 빨래를 해야겠어. 안 그러면 내가 엉망으로 사는 줄 알 거야.",
          image: "문 열자마자 집 안을 훑는 언니의 눈",
          note: "or로 이으면 안 그러면 이라는 결과가 붙어요. a mess는 엉망인 상태라는 그림입니다.",
        },
      ],
    },
    {
      id: "b4",
      emoji: "🌧",
      title: "비 온다니 우산 챙겨야지",
      scene: "아침, 창밖이 어둡다. 현관문 손잡이를 잡는 순간.",
      steps: [
        {
          en: "It's going to rain.",
          add: "",
          ko: "비 올 거야.",
          image: "창밖 낮은 구름",
          note: "be going to는 이미 다가오고 있는 일. 날씨 예보에 딱 맞는 표현이에요.",
        },
        {
          en: "It's going to rain all afternoon.",
          add: "all afternoon",
          ko: "오후 내내 비가 올 거야.",
          image: "오후 내내 젖은 골목",
          note: "내내라는 시간 폭은 문장 끝에 붙여요. all afternoon, all day, all week가 같은 방식입니다.",
        },
        {
          en: "It's going to rain all afternoon, so I should take an umbrella.",
          add: "so I should take an umbrella",
          ko: "오후 내내 비가 온다니 우산을 챙겨야겠어.",
          image: "우산 꽂이에서 손이 우산으로 간다",
          note: "이유 다음에 결과를 말할 때 so를 씁니다. 영어는 결론을 뒤로 미루는 걸 좋아해요.",
        },
        {
          en: "It's going to rain all afternoon, so I should take an umbrella before I leave.",
          add: "before I leave",
          ko: "오후 내내 비가 온다니 나가기 전에 우산을 챙겨야겠어.",
          image: "문고리를 잡은 손과 우산",
          note: "문장이 길어져도 before I leave처럼 때를 알려 주는 덩어리를 끝에 붙이면 무너지지 않아요.",
        },
      ],
    },
    {
      id: "b5",
      emoji: "🍳",
      title: "오늘은 대충 해 먹자",
      scene: "퇴근하고 돌아온 부엌. 냉장고 문을 연다.",
      steps: [
        {
          en: "I'm making dinner.",
          add: "",
          ko: "저녁 만들고 있어.",
          image: "가스레인지 위 냄비",
          note: "지금 하는 일은 be 동사에 -ing. 혼잣말의 기본 뼈대예요.",
        },
        {
          en: "I'm making something simple for dinner.",
          add: "something simple",
          ko: "저녁은 간단하게 만들고 있어.",
          image: "계란 하나와 밥공기",
          note: "something 같은 말은 형용사가 뒤에 붙어요. simple something이 아니라 something simple입니다.",
        },
        {
          en: "I'm making something simple for dinner tonight.",
          add: "tonight",
          ko: "오늘 저녁은 간단하게 만들고 있어.",
          image: "늘어진 저녁 시간",
          note: "때를 나타내는 말은 문장 끝. tonight 하나로 오늘 저녁이라는 정보가 붙어요.",
        },
        {
          en: "I'm making something simple for dinner tonight because I'm too tired to cook properly.",
          add: "because I'm too tired to cook properly",
          ko: "오늘 저녁은 간단하게 만들 거야. 제대로 요리하기엔 너무 피곤하거든.",
          image: "소파에 앉아 잠시 눈을 감는 장면",
          note: "too + 형용사 + to + 동사는 하기엔 너무 하다는 한 덩어리. 피곤함의 정도를 한 번에 말해 줍니다.",
        },
      ],
    },
    {
      id: "b6",
      emoji: "📱",
      title: "일 끝나면 연락할게",
      scene: "회의가 길어지는 오후. 친구에게서 문자가 와 있다.",
      steps: [
        {
          en: "I'll hit you up.",
          add: "",
          ko: "내가 연락할게.",
          image: "회의실 책상 위에 엎어 둔 휴대폰",
          note: "hit up은 연락하다의 캐주얼한 그림. 메시지든 전화든 편하게 던지는 말이에요.",
        },
        {
          en: "I'll hit you up after work.",
          add: "after work",
          ko: "일 끝나고 연락할게.",
          image: "저녁 무렵 사무실을 나서는 사람들",
          note: "after work는 퇴근 후라는 한 덩어리. 약속을 미룰 때 가장 많이 쓰는 말이에요.",
        },
        {
          en: "I'll hit you up after work when I'm done with this meeting.",
          add: "when I'm done with this meeting",
          ko: "이 회의 끝나고 퇴근하면 연락할게.",
          image: "회의실 문이 반쯤 열려 있다",
          note: "be done with는 그것이 끝나다. when 절을 뒤에 붙이면 정확한 시점이 생겨요.",
        },
        {
          en: "I'll hit you up after work when I'm done with this meeting, so save me a seat if you get there first.",
          add: "so save me a seat if you get there first",
          ko: "이 회의 끝나고 퇴근하면 연락할게. 먼저 도착하면 자리 하나 맡아 줘.",
          image: "카페 창가의 빈 의자 하나",
          note: "so 뒤에 부탁을 붙이면 문장 하나로 약속과 부탁을 같이 해요. if you get there first는 조건입니다.",
        },
      ],
    },
    {
      id: "b7",
      emoji: "🛌",
      title: "한 편만 더 보다가 결국",
      scene: "침대에 누워 리모컨을 든 채. 시계는 이미 열두 시.",
      steps: [
        {
          en: "I stayed up late.",
          add: "",
          ko: "늦게까지 깨어 있었어.",
          image: "어두운 방, 침대 옆 스탠드 불빛",
          note: "stay up은 잠을 미루고 깨어 있는 그림. late를 붙이면 늦게까지가 돼요.",
        },
        {
          en: "I stayed up late watching a drama.",
          add: "watching a drama",
          ko: "드라마 보느라 늦게까지 깨어 있었어.",
          image: "화면 속 다음 화 예고",
          note: "-ing를 뒤에 붙이면 그 일을 하면서였다는 동시 동작이 돼요. and I watched보다 훨씬 자연스럽습니다.",
        },
        {
          en: "I ended up staying up late watching a drama.",
          add: "ended up",
          ko: "결국 드라마 보느라 늦게까지 깼어.",
          image: "예고편을 넘기지 못하는 손가락",
          note: "end up은 결국 그렇게 되다. 동사 앞에 끼워 넣어 계획과 달라진 결말을 표시해요.",
        },
        {
          en: "I ended up staying up late watching a drama, even though I told myself to go to bed early.",
          add: "even though I told myself to go to bed early",
          ko: "일찍 자야지 하고 다짐했는데 결국 드라마 보느라 늦게까지 깼어.",
          image: "머리맡에 붙은 내일 일찍 자기 메모",
          note: "even though는 인데도. 다짐과 실제가 어긋날 때 뒤에 붙이면 사람 사는 이야기가 됩니다.",
        },
      ],
    },
    {
      id: "b8",
      emoji: "🏃",
      title: "주 3회 운동, 생각보다 어렵다",
      scene: "운동화는 현관에, 계획표는 냉장고에 붙어 있다.",
      steps: [
        {
          en: "I'm trying to work out.",
          add: "",
          ko: "운동하려고 해.",
          image: "잠깐 신고 벗은 운동화",
          note: "try to는 해 보려고 노력 중이라는 진행의 그림. work out은 몸을 쓰는 운동이에요.",
        },
        {
          en: "I'm trying to work out three times a week.",
          add: "three times a week",
          ko: "일주일에 세 번 운동하려고 해.",
          image: "냉장고에 붙은 체크리스트",
          note: "횟수는 times. 일주일에 세 번처럼 빈도를 말할 때 이 덩어리를 통째로 씁니다.",
        },
        {
          en: "I'm trying to work out three times a week, but it's harder than I thought.",
          add: "but it's harder than I thought",
          ko: "일주일에 세 번 운동하려는데 생각보다 힘들어.",
          image: "체크리스트의 빈칸 두 개",
          note: "than I thought는 내가 생각했던 것보다. 비교는 형용사에 -er를 붙이고 than으로 이어요.",
        },
        {
          en: "I'm trying to work out three times a week, but it's harder than I thought, so I'm starting with twice a week.",
          add: "so I'm starting with twice a week",
          ko: "일주일에 세 번 운동하려는데 생각보다 힘들어서 일단 두 번부터 시작하려고.",
          image: "체크리스트를 두 칸짜리로 다시 그린다",
          note: "start with는 그것부터 시작하다. 목표를 낮춰 다시 잡는 말까지 한 문장에 담았어요.",
        },
      ],
    },
    {
      id: "b9",
      emoji: "🛍",
      title: "우연히 들어간 가게에서",
      scene: "집에 가는 길, 늘 지나치던 골목에 작은 가게가 보인다.",
      steps: [
        {
          en: "I came across a small shop.",
          add: "",
          ko: "작은 가게를 우연히 발견했어.",
          image: "골목 끝에 반짝이는 작은 간판",
          note: "come across는 가로질러 오다라는 그림. 찾으려 한 게 아니라 우연히 마주친 발견이에요.",
        },
        {
          en: "I came across a small shop on my way home.",
          add: "on my way home",
          ko: "집에 오는 길에 작은 가게를 발견했어.",
          image: "이어폰을 낀 채 걷던 익숙한 길",
          note: "on my way home은 집으로 오는 길에. 이동 중이라는 배경을 뒤에 붙여요.",
        },
        {
          en: "I came across a small shop on my way home and ended up buying a scarf.",
          add: "and ended up buying a scarf",
          ko: "집에 오는 길에 작은 가게를 발견해서 결국 스카프를 샀어.",
          image: "손에 들려 있는 종이 쇼핑백",
          note: "and로 두 동작을 잇고 end up buying으로 결국 사 버렸다는 결과를 붙입니다.",
        },
        {
          en: "I came across a small shop on my way home and ended up buying a scarf I don't really need.",
          add: "I don't really need",
          ko: "집에 오는 길에 작은 가게를 발견해서, 사실 필요 없는 스카프를 사 버렸어.",
          image: "옷장에 겹겹이 쌓인 스카프",
          note: "관계대명사 that이 사라진 자리예요. 내가 필요 없는이라는 설명이 명사 뒤에 붙습니다.",
        },
      ],
    },
    {
      id: "b10",
      emoji: "💬",
      title: "길에서 옛 친구를 만나면",
      scene: "횡단보도 앞. 낯익은 얼굴이 고개를 든다.",
      steps: [
        {
          en: "I ran into an old friend.",
          add: "",
          ko: "옛 친구를 우연히 만났어.",
          image: "신호가 바뀌는 횡단보도",
          note: "run into는 달려가 부딪치다에서 온 말. 사람과 우연히 마주칠 때 씁니다.",
        },
        {
          en: "I ran into an old friend on the street.",
          add: "on the street",
          ko: "길에서 옛 친구를 우연히 만났어.",
          image: "사람들 사이로 마주 보는 두 얼굴",
          note: "장소는 on the street. 거리 위라는 그림이라 on을 써요.",
        },
        {
          en: "I ran into an old friend on the street and we ended up talking for an hour.",
          add: "and we ended up talking for an hour",
          ko: "길에서 옛 친구를 만나서 결국 한 시간이나 이야기했어.",
          image: "가로등 아래 마주 선 두 사람",
          note: "end up talking은 결국 이야기하게 됐다. 시간이 얼마나 흘렀는지가 결말로 붙어요.",
        },
        {
          en: "I ran into an old friend on the street and we ended up talking for an hour, standing right there on the corner.",
          add: "standing right there on the corner",
          ko: "길에서 옛 친구를 만나서, 그 모퉁이에 그대로 서서 한 시간이나 이야기했어.",
          image: "모퉁이에 서서 손짓하는 두 사람",
          note: "-ing를 문장 끝에 붙이면 어떻게 하고 있었는지가 그림처럼 얹혀요. 두 문장을 하나로 묶는 방법입니다.",
        },
      ],
    },
    {
      id: "b11",
      emoji: "🚌",
      title: "늦을 것 같다고 미리 말하기",
      scene: "버스 안. 창밖은 차가 꽉 막혀 있다.",
      steps: [
        {
          en: "I'm on my way.",
          add: "",
          ko: "지금 가고 있어.",
          image: "손잡이를 잡은 채 서 있는 버스 안",
          note: "be on my way는 이동 중이라는 그림. 지금 출발한다는 말보다 폭이 넓어요.",
        },
        {
          en: "I'm on my way, but the traffic is bad.",
          add: "but the traffic is bad",
          ko: "지금 가고 있는데 차가 막혀.",
          image: "앞차 브레이크등이 줄지어 켜져 있다",
          note: "교통 상황은 traffic. bad를 붙이면 막힌다는 뜻이 돼요.",
        },
        {
          en: "I'm on my way, but the traffic is so bad that I might be late.",
          add: "so bad that I might be late",
          ko: "지금 가는데 차가 너무 막혀서 늦을 것 같아.",
          image: "시계를 확인하는 손",
          note: "so 형용사 that은 너무 해서 결국 그렇다. 정도와 결과를 한 덩어리로 말해요.",
        },
        {
          en: "I'm on my way, but the traffic is so bad that I might be a little late, so please go ahead without me.",
          add: "so please go ahead without me",
          ko: "지금 가는데 차가 너무 막혀서 조금 늦을 것 같아. 나 없이 먼저 가 있어 줘.",
          image: "카페 창가에서 기다리는 친구",
          note: "go ahead는 먼저 가다. without me로 나 없이라는 조건을 붙이면 배려가 담긴 문장이 됩니다.",
        },
      ],
    },
    {
      id: "b12",
      emoji: "🎁",
      title: "엄마 선물 뭐가 좋을까",
      scene: "백화점 1층. 향수 병들이 늘어선 진열대 앞.",
      steps: [
        {
          en: "I'm looking for a gift.",
          add: "",
          ko: "선물을 찾고 있어.",
          image: "유리 진열장 앞에 선 손",
          note: "look for는 눈으로 찾는 중이라는 그림. 회화에서 가장 자주 쓰는 뼈대 중 하나예요.",
        },
        {
          en: "I'm looking for a gift for my mom.",
          add: "for my mom",
          ko: "엄마 선물을 찾고 있어.",
          image: "향수 병 라벨을 읽는 손",
          note: "누구를 위한 것인지는 for로 붙여요. gift for my mom처럼 뒤에 두면 자연스럽습니다.",
        },
        {
          en: "I'm looking for a gift for my mom, but I'm not sure what to get.",
          add: "but I'm not sure what to get",
          ko: "엄마 선물을 찾고 있는데 뭘 사야 할지 모르겠어.",
          image: "두 손에 든 서로 다른 향수",
          note: "what to get은 무엇을 사야 할지. 의문사에 to를 붙이면 한 덩어리로 굳어요.",
        },
        {
          en: "I'm looking for a gift for my mom, but I'm not sure what to get, so I'll ask my sister for ideas.",
          add: "so I'll ask my sister for ideas",
          ko: "엄마 선물을 찾는데 뭘 사야 할지 모르겠어서 언니한테 아이디어를 물어보려고.",
          image: "휴대폰을 꺼내 언니에게 메시지를 쓰는 중",
          note: "ask someone for something은 사람에게 무엇을 묻다. 도움을 청하는 가장 기본 구조예요.",
        },
      ],
    },
    {
      id: "b13",
      emoji: "☎️",
      title: "나중에 전화해 달라고 하기",
      scene: "회의 중에 걸려온 전화. 지금은 받을 수가 없다.",
      steps: [
        {
          en: "Please call me back.",
          add: "",
          ko: "다시 전화해 주세요.",
          image: "회의실 밖 진동하는 휴대폰",
          note: "call back은 다시 걸다. please를 앞에 두면 바로 정중해져요.",
        },
        {
          en: "Please call me back after six.",
          add: "after six",
          ko: "여섯 시 이후에 다시 전화해 주세요.",
          image: "회의실 벽시계의 여섯 시",
          note: "때를 뒤에 붙이는 것만으로 부탁이 훨씬 구체적인 약속이 됩니다.",
        },
        {
          en: "Please call me back after six, when the meeting is over.",
          add: "when the meeting is over",
          ko: "회의가 끝나는 여섯 시 이후에 다시 전화해 주세요.",
          image: "회의 자료가 흩어진 긴 탁자",
          note: "when 절을 덧붙이면 그 시간이 어떤 순간인지 상대가 바로 그려요.",
        },
        {
          en: "I was wondering if you could call me back after six, when the meeting is over, because I can't talk right now.",
          add: "I was wondering if you could",
          ko: "지금은 통화가 어려워서, 회의가 끝나는 여섯 시 이후에 다시 전화해 주실 수 있을까요?",
          image: "문 밖으로 나가 낮은 목소리로 거는 전화",
          note: "I was wondering if you could는 부탁을 한 겹 천으로 감싸는 표현. would, could와 같은 공손함의 결이에요.",
        },
      ],
    },
  ];

  /* =========================================================
   * ② 뉘앙스 카드 (암기가 아니라 그림으로)
   * ======================================================= */
  const NUANCE = [
    {
      id: "n1",
      emoji: "🎮",
      title: "놀자, 어느 쪽?",
      a: {
        en: "Let's play.",
        ko: "게임이나 운동을 하자",
        image: "보드게임을 펼치고 공을 들고 나서는 장면",
        note: "play는 규칙이 있는 놀이와 경기에 써요. 그래서 아이들이나 스포츠 앞에 자연스럽습니다.",
      },
      b: {
        en: "Let's hang out.",
        ko: "편하게 어울려 놀자",
        image: "소파에 뒹굴며 수다 떠는 장면",
        note: "정해진 활동 없이 함께 시간을 보낸다는 그림. 수다, 영화, 밥 모두 여기에 들어가요.",
      },
      tip: "친구를 부를 때는 hang out, 아이들이나 경기는 play.",
    },
    {
      id: "n2",
      emoji: "🚪",
      title: "잠깐 들르다",
      a: {
        en: "I'll stop by your place later.",
        ko: "이따 네 집에 잠깐 들를게",
        image: "가는 길에 문 앞에 잠깐 발을 들여놓는 그림",
        note: "짧게 들렀다 가는 가벼운 방문. 앉지 않고 서서 이야기하는 장면이 떠오르면 맞아요.",
      },
      b: {
        en: "I visited my grandma in the hospital.",
        ko: "할머니 병문안을 갔어",
        image: "꽃다발을 들고 병실 문을 여는 그림",
        note: "visit은 목적을 두고 정식으로 찾아가는 말이라 격식과 거리감이 있어요.",
      },
      tip: "편한 사이에는 stop by, swing by. 격식이 필요할 때 visit.",
    },
    {
      id: "n3",
      emoji: "👀",
      title: "우연히 마주치다",
      a: {
        en: "I came across an old photo.",
        ko: "옛날 사진을 우연히 발견했어",
        image: "책장을 넘기다 사진 한 장이 툭 떨어지는 그림",
        note: "across는 가로질러. 흘깃 보던 중 물건과 마주친 발견에 씁니다.",
      },
      b: {
        en: "I ran into my old teacher.",
        ko: "옛 선생님을 우연히 만났어",
        image: "달려가다 부딪히듯 사람과 마주 서는 그림",
        note: "사람에게는 run into. 몸이 부딪히는 그림이라 사람에게만 어울려요.",
      },
      tip: "사람은 run into, 물건과 장소는 come across.",
    },
    {
      id: "n4",
      emoji: "🔚",
      title: "결국 하게 됐어",
      a: {
        en: "We ended up eating at home.",
        ko: "결국 집에서 먹게 됐어",
        image: "문이 닫힌 식당 앞에서 발길을 돌리는 그림",
        note: "end up 뒤에는 -ing. 계획이 꼬여 도착한 예상 밖의 결말을 담아요.",
      },
      b: {
        en: "We finished eating at home.",
        ko: "집에서 식사를 끝냈어",
        image: "비운 접시를 개는 그림",
        note: "finish는 그냥 끝냈다는 사실. end up처럼 어긋남의 뉘앙스가 없어요.",
      },
      tip: "예상과 달라진 결말은 end up ~ing 하나로 충분해요.",
    },
    {
      id: "n5",
      emoji: "🛡",
      title: "공손함은 would로",
      a: {
        en: "I want a coffee.",
        ko: "커피 하나 줘",
        image: "손을 뻗어 바로 요구하는 그림",
        note: "문법은 맞지만 주문에서는 퉁명스럽게 들려요.",
      },
      b: {
        en: "I would like a coffee, please.",
        ko: "커피 한 잔 주시겠어요",
        image: "한 겹 부드러운 천을 씌운 요구",
        note: "would가 요구의 각을 둥글게 만들어요. 주문과 부탁의 기본값입니다.",
      },
      tip: "주문에는 I would like, 부탁에는 Would you, Could you.",
    },
    {
      id: "n6",
      emoji: "🙅",
      title: "그런 게 아니야",
      a: {
        en: "It's not like I hate books.",
        ko: "내가 책이 싫은 건 아니야",
        image: "오해를 풀려고 손사래 치는 장면",
        note: "상대가 잘못 짚은 것을 정면으로 피해 가는 표현. 뒤에 진짜 속마음이 이어져요.",
      },
      b: {
        en: "I don't hate books.",
        ko: "책이 싫지는 않아",
        image: "담담하게 말하는 장면",
        note: "사실만 말해요. 억울함과 해명의 결은 not like 쪽이 살아 있어요.",
      },
      tip: "오해를 풀 때는 It's not like ~. 뒤에 하고 싶은 말을 붙이세요.",
    },
    {
      id: "n7",
      emoji: "🎨",
      title: "대략 그쯤은 ish",
      a: {
        en: "How about two-ish?",
        ko: "두 시쯤 어때?",
        image: "시계 바늘이 두 시를 살짝 지난 그림",
        note: "숫자 뒤에 ish를 붙이면 딱 그 시간이 아니라 그 근처라는 흐림이 생겨요.",
      },
      b: {
        en: "It's kind of fallish today.",
        ko: "오늘 좀 가을 같네",
        image: "코트 자락이 바람에 흔들리는 그림",
        note: "색, 계절, 느낌 뒤에도 붙어요. brownish, fallish처럼 아주 편하게 만들어 씁니다.",
      },
      tip: "정확하지 않아도 될 때 ish 하나로 문장이 부드러워져요.",
    },
    {
      id: "n8",
      emoji: "🚨",
      title: "울리다, 터지다",
      a: {
        en: "The alarm went off at six.",
        ko: "알람이 여섯 시에 울렸어",
        image: "침대 옆 알람이 갑자기 터지는 그림",
        note: "off는 떨어져 나가다. 경보, 알람, 폭발이 터질 때 go off를 씁니다.",
      },
      b: {
        en: "My phone rang at six.",
        ko: "여섯 시에 전화가 왔어",
        image: "책상 위에서 진동하는 휴대폰",
        note: "전화벨은 ring. 알람은 go off, 전화는 ring이라고 짝을 지어 기억하세요.",
      },
      tip: "알람이 울리면 go off, 전화가 울리면 ring.",
    },
    {
      id: "n9",
      emoji: "✅",
      title: "확인해 보다",
      a: {
        en: "Check this out!",
        ko: "이것 좀 봐",
        image: "손가락으로 화면을 가리키는 그림",
        note: "보라고 가리키는 몸짓. 관심을 끌 때 가장 짧고 강한 말이에요.",
      },
      b: {
        en: "I checked out the new cafe.",
        ko: "새로 생긴 카페에 가 봤어",
        image: "문을 열고 안을 둘러보는 그림",
        note: "가서 확인해 보다. 계산하고 나오다는 뜻도 있어서 문맥이 갈라져요.",
      },
      tip: "check out은 확인, 구경, 그리고 계산하고 나오기까지.",
    },
    {
      id: "n10",
      emoji: "🧩",
      title: "get it done",
      a: {
        en: "Get it done.",
        ko: "그거 끝내",
        image: "일이 완료된 상태로 옮겨 가는 그림",
        note: "get은 목적어를 어떤 상태로 만들다. do it은 그냥 하라는 말이에요.",
      },
      b: {
        en: "I got my hair cut.",
        ko: "머리 잘랐어",
        image: "남이 해 준 결과를 내가 입고 나오는 그림",
        note: "get + 목적어 + 과거분사는 남에게 시켜 그 상태가 된 것. 한국어 어순으로 뒤에서 번역하면 안 되는 구조예요.",
      },
      tip: "get은 하다가 아니라 되어 가다. 상태의 이동으로 이해하세요.",
    },
    {
      id: "n11",
      emoji: "🙃",
      title: "부정은 앞으로",
      a: {
        en: "I think I was not good.",
        ko: "내가 잘 못한 것 같아",
        image: "한국어 어순을 그대로 옮긴 문장",
        note: "문법적으로 틀리진 않지만 원어민은 거의 이렇게 말하지 않아요.",
      },
      b: {
        en: "I didn't think I was good.",
        ko: "내가 잘했다고 생각하지 않았어",
        image: "아니다를 동사 앞으로 당겨 놓은 문장",
        note: "영어는 결론인 부정을 동사 자리로 끌어와요. think의 부정은 think 앞에 붙입니다.",
      },
      tip: "I think not보다 I don't think. 부정을 앞으로.",
    },
    {
      id: "n12",
      emoji: "🌱",
      title: "things 하나로 되는 말",
      a: {
        en: "Things went well.",
        ko: "일이 잘 풀렸어",
        image: "흩어져 있던 일들이 제자리로 돌아가는 그림",
        note: "things는 일과 상황 전체를 뭉뚱그리는 주어. 무엇이 잘됐는지 하나씩 말하지 않아도 돼요.",
      },
      b: {
        en: "Things will work out.",
        ko: "모든 게 잘 될 거야",
        image: "구름 사이로 길이 열리는 그림",
        note: "work out은 풀려 나가다. 아직 안 됐지만 결국 괜찮아질 거라는 위로가 담겨요.",
      },
      tip: "거창한 주어 대신 things. 잘 풀렸다, 잘 될 거다의 기본형이에요.",
    },
  ];

  /* =========================================================
   * ③ 혼잣말 가이드 (혼자 한국어 하듯 영어로)
   * ======================================================= */
  const SELFTALK = {
    rules: [
      "지금 눈앞의 일을 그대로 말해요. 주제를 고민할 필요가 없어요.",
      "1분 동안 멈추지 않는 게 목표. 틀려도 고치지 말고 계속 말해요.",
      "한국어가 튀어나오면 그 자리에서 영어로 바꿔 한 번 더 말해요.",
      "하루 한 번은 소리 내어. 사람 많은 곳에서는 입 모양만 움직여도 돼요.",
      "끝나고 30초만 녹음해 들어 보세요. 고칠 점은 딱 하나만 고릅니다.",
    ],
    steps: [
      {
        id: "st1",
        emoji: "🌅",
        when: "아침 준비",
        frame: "I'm + -ing",
        ex: "I'm making coffee.",
        ko: "커피 내리는 중이야.",
        tip: "손이 움직이는 대로 말해요. brushing my teeth, putting on my jacket.",
      },
      {
        id: "st2",
        emoji: "🚌",
        when: "이동 중",
        frame: "I'm going to + 동사",
        ex: "I'm going to check my email first.",
        ko: "메일부터 확인해야지.",
        tip: "곧 할 일을 미래로 던져요. 속으로 말해도 충분합니다.",
      },
      {
        id: "st3",
        emoji: "💻",
        when: "일하는 중",
        frame: "Let me + 동사",
        ex: "Let me start with the easy one.",
        ko: "쉬운 것부터 하자.",
        tip: "스스로에게 지시를 내리는 말. what should I do로 묻고 답해도 좋아요.",
      },
      {
        id: "st4",
        emoji: "🍲",
        when: "집안일",
        frame: "I should + 동사",
        ex: "I should do the dishes before bed.",
        ko: "자기 전에 설거지를 해야겠어.",
        tip: "해야 할 일을 하나씩. 순서를 말하면 1분이 금방 채워져요.",
      },
      {
        id: "st5",
        emoji: "🌙",
        when: "잠들기 전",
        frame: "Today I + 과거형",
        ex: "Today I finished a lot. Tomorrow I'll start earlier.",
        ko: "오늘은 많이 끝냈어. 내일은 더 일찍 시작해야지.",
        tip: "오늘 한 일 두 문장, 내일 할 일 한 문장. 과거와 미래가 같이 연습돼요.",
      },
    ],
  };

  /* =========================================================
   * ④ 원어민이 매일 쓰는 영어 72문장 (영상 챕터 1~73)
   *   en   : 영상에서 소개한 문장 그대로
   *   ko   : 영상 설명란의 한국어 뜻
   *   time : 영상에서 그 문장이 나오는 위치
   *   tip  : 그림과 뉘앙스 한 줄
   *   them : 그 문장이 대답이 되도록 상대가 먼저 건네는 말 (핑퐁 대화용)
   * ======================================================= */
  const KIWI72_THEMES = [
    {
      id: "k1",
      emoji: "🙋",
      title: "나를 소개하는 말",
      desc: "외동, 막내, 집순이, 야행성까지 한 단어로 나를 규정하는 문장",
      items: [
        { n: 1, en: "I got the ick.", ko: "정이 뚝 떨어졌어", time: "0:00", tip: "ick은 역겹다는 감각. 누군가의 행동에 호감이 한순간에 꺼질 때 씁니다.", them: { en: "You were into him last week. What happened?", ko: "지난주엔 그 사람 좋아했잖아. 무슨 일이야?" } },
        { n: 2, en: "I'm iffy on it.", ko: "애매한데, 미심쩍은데", time: "0:42", tip: "if는 만약이 아니라 확신이 없다는 흔들림. 긍정도 부정도 아닌 상태예요.", them: { en: "Do you wanna go to that restaurant?", ko: "그 식당 갈래?" } },
        { n: 3, en: "I'm a shopper.", ko: "나 쇼핑 진짜 좋아해", time: "1:08", tip: "I'm a ~로 사람을 한 단어로 규정하는 패턴. 좋아하는 것과 성격을 이렇게 말해요.", them: { en: "Did you buy another bag?", ko: "또 가방 샀어?" } },
        { n: 4, en: "I'm an only child.", ko: "나는 외동이야", time: "1:31", tip: "only child는 하나뿐인 아이. 통째로 굳은 덩어리예요.", them: { en: "Do you have any siblings?", ko: "형제 있어?" } },
        { n: 5, en: "I'm the oldest.", ko: "나는 첫째야", time: "1:57", tip: "형제 중 가장 위. the를 꼭 붙여 자리를 가리켜요.", them: { en: "Are you the oldest in your family?", ko: "너 집에서 첫째야?" } },
        { n: 6, en: "I'm the middle child.", ko: "나는 둘째야", time: "2:19", tip: "중간에 낀 아이. 셋 이상일 때 쓰는 말이에요.", them: { en: "Are you the oldest or the youngest?", ko: "너 첫째야, 막내야?" } },
        { n: 7, en: "I'm the youngest.", ko: "나는 막내야", time: "2:30", tip: "youngest는 가장 어린. 막내라는 자리 자체를 가리켜요.", them: { en: "Are you the baby of the family?", ko: "너네 집 막내야?" } },
        { n: 8, en: "I take after my mom.", ko: "난 엄마 닮았어", time: "2:40", tip: "take after는 뒤를 따라가다. 생김새와 성격이 부모를 닮은 그림이에요.", them: { en: "You look just like your mom.", ko: "너 완전 엄마 닮았다." } },
        { n: 9, en: "I'm a homebody.", ko: "난 집순이야", time: "3:06", tip: "home과 body. 집에 몸을 두고 사는 사람이라는 이미지예요.", them: { en: "We're all going out tonight. Are you in?", ko: "오늘 밤 다 같이 나가는데, 너도 갈래?" } },
        { n: 10, en: "I'm an introvert.", ko: "나는 내향적이야", time: "3:37", tip: "intro는 안, vert는 돌다. 안으로 향하는 사람이에요.", them: { en: "Do you like big parties?", ko: "큰 파티 좋아해?" } },
        { n: 11, en: "I'm an extrovert.", ko: "난 외향적이야", time: "4:01", tip: "extro는 밖. 밖으로 향해 기운이 뻗는 사람입니다.", them: { en: "You seem to know everyone here.", ko: "여기 사람들 다 아는 것 같다." } },
        { n: 12, en: "I'm a night owl.", ko: "나는 야행성이야", time: "4:27", tip: "밤에 눈 뜬 올빼미 그림. 밤형 인간을 한 단어로 말해요.", them: { en: "You're still up? It's three in the morning.", ko: "아직 안 자? 새벽 세 시야." } },
        { n: 13, en: "I'm a morning person.", ko: "난 아침형 인간이야", time: "4:51", tip: "person을 붙이면 아침형 사람. night person도 같은 방식이에요.", them: { en: "You wake up at five?", ko: "너 다섯 시에 일어나?" } },
        { n: 14, en: "I'm a picky eater.", ko: "난 입맛이 까다로워", time: "5:16", tip: "picky는 콕콕 집어 고르는 그림. 먹는 것에 까다로운 사람이에요.", them: { en: "You're not eating the veggies?", ko: "야채는 안 먹어?" } },
      ],
    },
    {
      id: "k2",
      emoji: "🤝",
      title: "약속하고 만날 때",
      desc: "뻔한 말, 취향, 초대에 답하고 약속을 잡는 문장",
      items: [
        { n: 15, en: "Typical.", ko: "뻔하지 뭐, 늘 그래", time: "5:41", tip: "한 단어로 늘 그렇지를 끝내는 말. 못마땅함과 체념이 함께 있어요.", them: { en: "He's late again.", ko: "또 늦네." } },
        { n: 16, en: "I had a run-in with my boss.", ko: "나 내 상사랑 한바탕 했어", time: "5:56", tip: "run-in은 부딪힘. 말다툼과 충돌을 명사 하나로 담아요.", them: { en: "What happened yesterday?", ko: "어제 무슨 일 있었어?" } },
        { n: 17, en: "Take it easy on her.", ko: "너무 몰아붙이지 마", time: "6:28", tip: "take it easy는 힘 빼고 해. on 다음에 사람을 두면 그 사람에게 느슨하게 대하라는 말이에요.", them: { en: "She messed everything up. I'm going to tell her.", ko: "걔가 다 망쳤어. 가서 말할 거야." } },
        { n: 18, en: "It gives me the ick.", ko: "그런 거 완전 정 떨어져", time: "6:53", tip: "give 사람 the ick. 어떤 행동이 나에게 그 감각을 준다는 구조예요.", them: { en: "He's good-looking, but he chews so loudly.", ko: "잘생겼는데 씹는 소리가 너무 커." } },
        { n: 19, en: "Hands down.", ko: "두말할 것 없이 최고지", time: "7:13", tip: "경마에서 손을 내려놓는 그림. 이견 없이 확실하다는 뜻이에요.", them: { en: "Is Tony's really the best pizza place?", ko: "토니가 진짜 최고의 피자집이야?" } },
        { n: 20, en: "Not really my thing.", ko: "내 취향은 아니야", time: "7:48", tip: "thing은 취향과 관심사. not really로 부드럽게 선을 그어요.", them: { en: "Do you wanna watch a horror movie?", ko: "공포 영화 볼래?" } },
        { n: 21, en: "Give it a try.", ko: "한번 시도해 봐", time: "8:14", tip: "give it a try. 시도를 선물처럼 건네는 구조예요.", them: { en: "I don't think I can do this.", ko: "나 이거 못 할 것 같아." } },
        { n: 22, en: "Count me in.", ko: "나도 껴줘", time: "8:37", tip: "명단에 나를 세어 달라는 그림. 초대에 바로 답할 때 씁니다.", them: { en: "We're going hiking on Saturday.", ko: "토요일에 등산 가." } },
        { n: 23, en: "It's up to you.", ko: "네가 정해, 너한테 맡길게", time: "8:52", tip: "up to는 에게 달려 있다. 결정의 공이 상대에게 넘어가요.", them: { en: "Where should we meet?", ko: "어디서 만날까?" } },
        { n: 24, en: "You didn't show up.", ko: "너 안 나타났잖아", time: "9:23", tip: "show up은 모습을 드러내다. 약속 장소에 나타나는 그림이에요.", them: { en: "Are you mad at me?", ko: "나한테 화났어?" } },
        { n: 25, en: "I swear.", ko: "맹세해, 진짜야 정말이라니까", time: "9:45", tip: "짧은 한마디로 진심을 보증해요. 문장 끝에 붙여 강조하기도 합니다.", them: { en: "Did you eat the last piece of cake?", ko: "마지막 케이크 네가 먹었지?" } },
        { n: 26, en: "I'm down.", ko: "콜이지, 나도 좋아", time: "10:11", tip: "down은 기꺼이 얹히는 이미지. 제안에 즉답하는 캐주얼한 승낙이에요.", them: { en: "Pizza tonight?", ko: "오늘 피자 어때?" } },
        { n: 27, en: "That works for me.", ko: "난 괜찮아", time: "10:32", tip: "works는 나에게 맞는다. 일정과 제안이 나에게 맞는지 따지는 말이에요.", them: { en: "Let's meet at six.", ko: "여섯 시에 만나자." } },
        { n: 28, en: "I'll hit you up.", ko: "내가 연락할게", time: "10:54", tip: "hit up은 가볍게 연락하는 그림. 메시지와 전화 모두에 써요.", them: { en: "Let me know the details later.", ko: "자세한 건 나중에 알려 줘." } },
        { n: 29, en: "Something smells fishy.", ko: "뭔가 수상한데?", time: "11:10", tip: "fishy는 비린내. 코로 느끼는 의심을 이렇게 말해요.", them: { en: "He says he'll pay me back next week.", ko: "그 사람 다음 주에 갚는대." } },
        { n: 30, en: "You made it!", ko: "어, 너 왔구나", time: "11:42", tip: "make it은 도착하다, 해내다. 와 줘서 반갑다는 뉘앙스까지 담겨요.", them: { en: "Hey! Sorry I'm so late.", ko: "야, 늦어서 미안." } },
      ],
    },
    {
      id: "k3",
      emoji: "🍽",
      title: "식당에서 계산할 때",
      desc: "쏘기, 나눠 내기, 서비스, 초대와 배웅까지",
      items: [
        { n: 31, en: "It's on me.", ko: "이거 내가 쏠게", time: "12:08", tip: "값이 나에게 얹혀 있다는 그림. on 다음에 사람을 두면 그 사람 부담이 돼요.", them: { en: "How much do I owe you?", ko: "얼마 내야 해?" } },
        { n: 32, en: "Let's put it on my card.", ko: "내 카드로 하자", time: "12:17", tip: "put it on ~은 비용을 어디에 얹을지 정하는 말이에요.", them: { en: "Should we split the bill?", ko: "나눠 낼까?" } },
        { n: 33, en: "Let's go Dutch.", ko: "우리 이거 1/N로 나눠서 내자", time: "12:25", tip: "Dutch는 각자의 관용 표현. 계산을 나누는 그림이에요.", them: { en: "I'll pay for everything.", ko: "내가 다 낼게." } },
        { n: 34, en: "It's on the house.", ko: "이건 가게에서 서비스로 드리는 거예요", time: "12:31", tip: "house는 가게. 가게가 부담한다는 말이 서비스가 됩니다.", them: { en: "We didn't order this one.", ko: "이거 주문 안 했는데요." } },
        { n: 35, en: "Let's dig in.", ko: "이제 먹자", time: "13:10", tip: "dig in은 파묻히다. 접시에 파고들어 먹기 시작하는 그림이에요.", them: { en: "Wow, this looks so good.", ko: "와, 진짜 맛있어 보인다." } },
        { n: 36, en: "Let me walk you out.", ko: "내가 배웅해 줄게", time: "13:23", tip: "walk someone out은 문 밖까지 함께 걸어 나가는 그림이에요.", them: { en: "I should get going.", ko: "나 이제 가 봐야겠다." } },
        { n: 37, en: "Thank you for having me over.", ko: "초대해 줘서 고마워", time: "13:53", tip: "have someone over는 집에 불러 대접하다. 초대받아 다녀온 뒤의 인사예요.", them: { en: "I'm so glad you came.", ko: "와 줘서 정말 기뻐." } },
        { n: 38, en: "The dishes can wait.", ko: "설거지는 나중에 해도 돼", time: "14:14", tip: "사물이 주어일 때 can wait은 기다릴 수 있다, 지금 안 해도 된다는 말이에요.", them: { en: "Let's clean up first.", ko: "우리 일단 치우자." } },
      ],
    },
    {
      id: "k4",
      emoji: "🛒",
      title: "물건 고르고 설명할 때",
      desc: "설명하기, 안목, 취향, 어울림을 말하는 문장",
      items: [
        { n: 39, en: "Let me break this down for you.", ko: "내가 하나씩 자세히 설명해 줄게", time: "14:44", tip: "break down은 덩어리로 쪼개다. 복잡한 것을 나눠 설명하는 그림이에요.", them: { en: "I don't know how to start.", ko: "어떻게 시작해야 할지 모르겠어." } },
        { n: 40, en: "I'm not green.", ko: "나 완전 초보는 아니야", time: "15:11", tip: "green은 풋내기. 미숙함을 색으로 말합니다.", them: { en: "Can you really do this?", ko: "너 이거 할 수 있어?" } },
        { n: 41, en: "You have a great eye.", ko: "너 안목 있다", time: "15:36", tip: "eye는 보는 힘. 고르는 감각을 칭찬할 때 쓰는 말이에요.", them: { en: "Look, I picked this one.", ko: "봐, 내가 이거 골랐어." } },
        { n: 42, en: "Is it any good?", ko: "그거 괜찮아? 쓸만해?", time: "15:54", tip: "any good은 쓸 만한가. 기대 없이 가볍게 물어보는 질문이에요.", them: { en: "I just started this new show.", ko: "나 이번에 새 드라마 보기 시작했어." } },
        { n: 43, en: "It goes with everything.", ko: "이거 뭐랑 해도 다 잘 어울려", time: "16:22", tip: "go with는 함께 가다. 색과 옷이 서로 어울리는 그림입니다.", them: { en: "Why do you wear that jacket so much?", ko: "그 자켓 왜 이렇게 자주 입어?" } },
        { n: 44, en: "You can't go wrong with this.", ko: "이거 선택하면 절대 후회 안 한다", time: "16:44", tip: "go wrong은 잘못되다. 실패할 수 없다는 뜻으로 안심을 건네요.", them: { en: "Do you think she'll like this necklace?", ko: "이 목걸이 그녀가 좋아할까?" } },
        { n: 45, en: "It goes well with the wine.", ko: "이거 와인이랑 잘 어울린다", time: "17:24", tip: "go well with. 음식과 술의 페어링에도 그대로 쓰는 표현이에요.", them: { en: "How's the cheese?", ko: "치즈 어때?" } },
      ],
    },
    {
      id: "k5",
      emoji: "💗",
      title: "감정과 관계",
      desc: "오해 풀기, 서운함, 당황, 위로가 오가는 문장",
      items: [
        { n: 46, en: "Don't get me wrong.", ko: "오해하지 마", time: "17:41", tip: "get은 이해하다. 나를 잘못 이해하지 말라는 구조예요.", them: { en: "You don't like him, do you?", ko: "너 그 사람 싫어하지?" } },
        { n: 47, en: "Come over for dinner.", ko: "저녁 먹으러 와", time: "18:05", tip: "come over는 건너와서 우리 집에 오다. 집으로 초대하는 말이에요.", them: { en: "I'll be near your place tonight.", ko: "오늘 밤 너네 집 근처에 갈 거야." } },
        { n: 48, en: "No offense.", ko: "기분 나쁘게는 듣지 마", time: "18:29", tip: "공격할 의도가 없다고 미리 붙이는 안전장치예요.", them: { en: "Tell me what you really think of this color.", ko: "이 색 어떻게 생각하는지 솔직히 말해 봐." } },
        { n: 49, en: "I don't know what came over me.", ko: "내가 왜 그랬는지 모르겠어, 뭐에 씌었었나 봐", time: "18:56", tip: "come over someone은 기분이 덮쳐 오다. 내가 아닌 무언가가 나를 덮쳤다는 그림이에요.", them: { en: "Why were you so upset yesterday?", ko: "어제 왜 그렇게 화났어?" } },
        { n: 50, en: "What brought you here?", ko: "여긴 어쩐 일이야?", time: "19:32", tip: "brought는 데려오다. 어떤 일이 너를 여기로 데려왔느냐고 묻는 구조입니다.", them: { en: "Surprise! I'm in your neighborhood this week.", ko: "깜짝이야! 나 이번 주 너네 동네 왔어." } },
        { n: 51, en: "No hard feelings.", ko: "나 서운한 감정 없어, 괜찮아", time: "20:01", tip: "hard feelings는 앙금. 마음에 남기지 말라는 뜻이에요.", them: { en: "Sorry, I picked someone else for the team.", ko: "미안, 팀에 다른 사람 뽑았어." } },
        { n: 52, en: "Why are you coming at me?", ko: "너 왜 나한테 시비야?", time: "20:18", tip: "come at someone은 달려들다. 공격이 나를 향한다는 그림이에요.", them: { en: "You never listen to me.", ko: "넌 내 말을 절대 안 들어." } },
        { n: 53, en: "I'm freaking out.", ko: "나 완전 멘붕이고 너무 무섭고 소름 돋아", time: "20:51", tip: "freak out은 통제를 잃고 요동치다. 무서움과 당황을 함께 담아요.", them: { en: "There's a cockroach in the kitchen!", ko: "부엌에 바퀴벌레 있어!" } },
        { n: 54, en: "I'm all ears.", ko: "나 네 말 듣고 있어", time: "21:18", tip: "온몸이 귀. 완전히 집중해 듣겠다는 몸짓이에요.", them: { en: "Can I tell you something?", ko: "내가 할 말 좀 들어 줄래?" } },
        { n: 55, en: "Pull yourself together.", ko: "정신 차려, 침착해", time: "21:35", tip: "흩어진 자신을 다시 모으라는 그림. 위로 반, 채찍 반이에요.", them: { en: "I can't do this. I'm freaking out.", ko: "나 못 하겠어. 완전 멘붕이야." } },
      ],
    },
    {
      id: "k6",
      emoji: "🥤",
      title: "주문과 일상 계획",
      desc: "주문할 때 쓰는 한마디와 가벼운 계획 세우기",
      items: [
        { n: 56, en: "Easy on the ice.", ko: "얼음 조금만 주세요", time: "22:07", tip: "easy on ~은 ~을 적게. 주문에서 양을 조절하는 만능 표현이에요.", them: { en: "What can I get for you?", ko: "뭘 드릴까요?" } },
        { n: 57, en: "Hold the mayo.", ko: "마요네즈는 빼주세요", time: "22:33", tip: "hold는 붙잡아 두다. 넣지 말고 빼 달라는 주방 용어예요.", them: { en: "One burger. Anything to change?", ko: "버거 하나요. 바꾸실 거 있나요?" } },
        { n: 58, en: "Sauce on the side.", ko: "소스는 따로 주세요", time: "23:01", tip: "on the side는 옆에 따로. 소스와 샐러드에 자주 붙는 말이에요.", them: { en: "Anything else for you?", ko: "더 필요하신 거 있나요?" } },
        { n: 59, en: "Does this combo come with a drink?", ko: "이 세트 메뉴 음료랑 함께 나오나요?", time: "23:22", tip: "come with는 함께 딸려 오다. 세트 구성과 옵션을 물을 때 씁니다.", them: { en: "The chicken combo is nine dollars.", ko: "치킨 세트는 아홉 달러예요." } },
        { n: 60, en: "I picture myself living abroad.", ko: "난 해외에서 사는 내 모습을 그려 봐", time: "23:51", tip: "picture oneself ~ing는 나를 그 장면에 넣어 그려 보다. 상상의 기본 구조예요.", them: { en: "Where do you see yourself in ten years?", ko: "십 년 뒤에 뭐 하고 있을 것 같아?" } },
        { n: 61, en: "Let's pencil it in for Friday.", ko: "일단 금요일에 일정 잡아두자", time: "24:12", tip: "pencil in은 연필로 써 두다. 확정이 아닌 잠정 일정을 말해요.", them: { en: "Does this Friday work for you?", ko: "이번 금요일 괜찮아?" } },
      ],
    },
    {
      id: "k7",
      emoji: "🌟",
      title: "응원과 위로",
      desc: "군것질, 응원, 마음잡기, 그리고 마지막 위로까지",
      items: [
        { n: 62, en: "I've got the munchies.", ko: "입이 심심한데 군것질이 땡기네", time: "24:50", tip: "munchies는 자꾸 뭘 씹고 싶은 상태. 복수형으로 굳었어요.", them: { en: "Why are you looking in the fridge?", ko: "냉장고는 왜 뒤져?" } },
        { n: 63, en: "I'm craving pizza.", ko: "나 지금 피자가 땡긴다", time: "25:15", tip: "crave는 몸이 원한다는 강한 갈망. 음식과 습관에 잘 어울려요.", them: { en: "What do you want for dinner?", ko: "저녁 뭐 먹을래?" } },
        { n: 64, en: "I'm rooting for you.", ko: "난 널 응원해, 네가 잘 되길 바라", time: "25:36", tip: "root for는 응원하다. 경기장 응원에서 온 말이에요.", them: { en: "My job interview is tomorrow. I'm so nervous.", ko: "내일 면접이야. 너무 긴장돼." } },
        { n: 65, en: "I need to buckle down.", ko: "나 마음 잡고 진짜 본격적으로 시작해야 돼", time: "26:06", tip: "buckle은 버클을 채우다. 몸을 묶고 집중하는 그림이에요.", them: { en: "The exam is in a week.", ko: "시험 일주일 남았어." } },
        { n: 66, en: "It turned out he was right.", ko: "알고 보니 그 사람이 옳았대", time: "26:26", tip: "turn out은 결과가 드러나다. 나중에 밝혀진 사실을 말해요.", them: { en: "I didn't believe him at first.", ko: "처음엔 그 사람 말을 안 믿었어." } },
        { n: 67, en: "You deserve it.", ko: "너 그럴 자격이 있어", time: "27:03", tip: "deserve는 받을 만하다. 칭찬에도 쓴소리에도 쓰는 말이에요.", them: { en: "I finally got the promotion!", ko: "나 드디어 승진했어!" } },
        { n: 68, en: "He's just chumming it up.", ko: "걔 그냥 친한 척 하는 거야", time: "27:19", tip: "chum은 친구. 친구인 척 어울리는 모습을 그립니다.", them: { en: "Why is he being so nice to the boss?", ko: "걔는 왜 상사한테 그렇게 잘해?" } },
        { n: 69, en: "We cannot get along.", ko: "우린 잘 지낼 수가 없어", time: "27:47", tip: "get along은 함께 잘 굴러가다. 사람 사이의 궁합을 말해요.", them: { en: "What happened between you two?", ko: "너희 둘 사이에 무슨 일 있었어?" } },
        { n: 70, en: "He ghosted me.", ko: "그 사람 잠수 탔어, 내 연락은 다 씹어", time: "28:24", tip: "ghost는 유령. 흔적도 없이 사라지는 그림이에요.", them: { en: "Did you get a text from him?", ko: "그 사람한테 문자 왔어?" } },
        { n: 71, en: "Things went well.", ko: "일이 완전 잘 풀렸어, 일이 잘 됐어", time: "28:43", tip: "things는 일과 상황 전체. 주어를 뭉뚱그릴 때 아주 유용해요.", them: { en: "How did the meeting turn out?", ko: "회의 어떻게 됐어?" } },
        { n: 72, en: "Time went by so fast.", ko: "시간 진짜 빨리 갔다", time: "29:09", tip: "go by는 지나가다. 시간이 흘러가는 그림입니다.", them: { en: "It's already the end of the year.", ko: "벌써 연말이야." } },
        { n: 73, en: "Things will work out.", ko: "모든 게 잘 될 거야", time: "29:37", tip: "work out은 풀려 나가다. 아직 안 됐지만 결국 괜찮아질 거라는 위로예요.", them: { en: "I'm worried about my future.", ko: "내 미래가 걱정돼." } },
      ],
    },
  ];

  global.DL_KIWI_BUILDUP = BUILDUP;
  global.DL_KIWI_NUANCE = NUANCE;
  global.DL_KIWI_SELFTALK = SELFTALK;
  global.DL_KIWI72_THEMES = KIWI72_THEMES;
})(window);
