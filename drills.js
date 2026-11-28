/* Daily Lingo — drills data (v2.0.0)
 * ① 패턴 드릴: 핵심 뼈대 15종 × 6문장 (총 90문항, Step 1~3 태그)
 * ② 연음 듣기: 실제 회화 연음·축약 30문항
 * ③ 시나리오 핑퐁: 실전 상황 12종 × 3~5턴 대화 (내 대사 47턴)
 * 개인 식별 정보 없음 · 정적 데이터만 담당
 */
(function (global) {
  'use strict';

  /* =========================================================
   * ① 만능 패턴 교체 드릴
   * frame 안의 ___ 자리에 items[].slot 이 들어갑니다.
   * ======================================================= */
  const PATTERNS = [
    {
      id: 'p1',
      step: 1,
      emoji: '☕',
      frame: 'Can I get ___?',
      ko: '~을 주시겠어요?',
      use: '주문·요청',
      tip: 'Can I get ~?는 주문할 때 가장 많이 쓰는 뼈대예요. 끝에 please만 붙이면 훨씬 정중해져요.',
      items: [
        { slot: 'an iced americano', ko: '아이스 아메리카노 한 잔 주시겠어요?', note: "get an은 '게런'처럼 붙여 읽어요." },
        { slot: 'a large latte', ko: '라지 라떼 한 잔 주시겠어요?', note: 'large는 끝의 ge를 살짝 눌러 줘요.' },
        { slot: 'a glass of water', ko: '물 한 잔 주시겠어요?', note: "glass of는 '글래서브'처럼 이어져요." },
        { slot: 'the check', ko: '계산서 좀 주시겠어요?', note: '미국에서는 계산서를 check, 영국에서는 bill이라고 해요.' },
        { slot: 'a receipt', ko: '영수증 좀 주시겠어요?', note: "receipt의 p는 소리 내지 않아요('리싯')." },
        { slot: 'an extra napkin', ko: '냅킨 하나 더 주시겠어요?', note: "extra는 '엑스트라', napkin은 '냅킨'." },
      ],
    },
    {
      id: 'p2',
      step: 1,
      emoji: '🔍',
      frame: 'Do you have ___?',
      ko: '~ 있나요?',
      use: '물건·시설 확인',
      tip: 'Do you have ~?는 가게·호텔·식당에서 있는지 없는지 확인할 때 기본이에요. 끝을 살짝 올려 말해요.',
      items: [
        { slot: 'an English menu', ko: '영어 메뉴 있나요?', note: "Do you는 '듀'에 가깝게 붙어요." },
        { slot: 'a table for two', ko: '두 명 자리 있나요?', note: 'for two는 한 덩어리로 붙여 말해요.' },
        { slot: 'wifi here', ko: '여기 와이파이 있나요?', note: "wifi는 '와이파이'로 또박또박." },
        { slot: 'this in a smaller size', ko: '이거 더 작은 사이즈 있나요?', note: '옷가게에서 가장 많이 쓰는 문장이에요.' },
        { slot: 'a charger I can borrow', ko: '빌릴 수 있는 충전기 있나요?', note: 'borrow는 빌리다, lend는 빌려주다예요.' },
        { slot: 'a room for tonight', ko: '오늘 밤 묵을 방 있나요?', note: "for tonight은 '퍼투나잇'처럼 붙어요." },
      ],
    },
    {
      id: 'p3',
      step: 1,
      emoji: '🧭',
      frame: "I'm looking for ___.",
      ko: '~을 찾고 있어요.',
      use: '길·물건 찾기',
      tip: "I'm looking for ~는 길을 물을 때도, 물건을 찾을 때도 그대로 쓰는 만능 문장이에요.",
      items: [
        { slot: 'the nearest subway station', ko: '가장 가까운 지하철역을 찾고 있어요.', note: "nearest는 '니어리스트'로 짧게." },
        { slot: 'a pharmacy', ko: '약국을 찾고 있어요.', note: "pharmacy는 '파머시'예요." },
        { slot: 'my hotel', ko: '제 호텔을 찾고 있어요.', note: 'looking for는 for에 힘을 빼고 이어 말해요.' },
        { slot: 'a blue jacket', ko: '파란 재킷을 찾고 있어요.', note: '옷가게에서 색·종류를 붙여 말해 보세요.' },
        { slot: 'a gift for my mom', ko: '어머니 선물을 찾고 있어요.', note: 'for my는 "퍼마이"처럼 붙어요.' },
        { slot: 'the bus stop', ko: '버스 정류장을 찾고 있어요.', note: 'bus stop은 두 단어를 붙여 말해요.' },
      ],
    },
    {
      id: 'p4',
      step: 1,
      emoji: '🙏',
      frame: 'Could you ___, please?',
      ko: '~해 주시겠어요?',
      use: '정중한 부탁',
      tip: 'Could you ~?는 부탁의 기본형이에요. Can you보다 한 단계 부드러워서 낯선 사람에게도 편하게 쓸 수 있어요.',
      items: [
        { slot: 'say that again', ko: '다시 한 번 말해 주시겠어요?', note: "Could you는 '쿠쥬'처럼 붙어요." },
        { slot: 'speak more slowly', ko: '조금 더 천천히 말해 주시겠어요?', note: 'slowly의 끝 -ly를 살려 주세요.' },
        { slot: 'take a photo of us', ko: '저희 사진 좀 찍어 주시겠어요?', note: "photo of us는 '포토브어스'로 이어져요." },
        { slot: 'help me with this bag', ko: '이 가방 좀 도와주시겠어요?', note: 'help me는 "헬미"처럼 붙어요.' },
        { slot: 'turn down the music', ko: '음악 좀 줄여 주시겠어요?', note: 'turn down은 소리를 낮추라는 뜻이에요.' },
        { slot: 'write that down for me', ko: '제게 적어 주시겠어요?', note: "write that은 '라잇댓'처럼 t가 약해져요." },
      ],
    },
    {
      id: 'p5',
      step: 1,
      emoji: '🗒️',
      frame: "I'd like to ___.",
      ko: '~하고 싶어요.',
      use: '정중한 요청',
      tip: "I'd like to ~는 I want to ~보다 부드러운 표현이에요. 호텔·식당에서 요청할 때 특히 자연스러워요.",
      items: [
        { slot: 'check in', ko: '체크인하고 싶어요.', note: "I'd는 '아이드'로 짧게." },
        { slot: 'change my room', ko: '방을 바꾸고 싶어요.', note: 'change my는 "체인지마이"로 붙어요.' },
        { slot: 'pay by card', ko: '카드로 계산하고 싶어요.', note: 'by card는 "바이카드"로 붙여요.' },
        { slot: 'book a table', ko: '자리를 예약하고 싶어요.', note: "book a는 '부커'처럼 들려요." },
        { slot: 'return this', ko: '이거 반품하고 싶어요.', note: 'return은 "리턴"으로 또박또박.' },
        { slot: 'make a reservation', ko: '예약하고 싶어요.', note: "make a는 '메이커'처럼 붙어요." },
      ],
    },
    {
      id: 'p6',
      step: 1,
      emoji: '💳',
      frame: 'How much is ___?',
      ko: '~은 얼마예요?',
      use: '가격 묻기',
      tip: 'How much is ~?는 하나의 물건·서비스 가격을 물을 때 써요. 여러 개라면 How much are ~?로 바꿔요.',
      items: [
        { slot: 'this one', ko: '이거 하나는 얼마예요?', note: '가게에서 손가락으로 짚으며 가장 많이 쓰는 문장이에요.' },
        { slot: 'the room for one night', ko: '방 하룻밤에 얼마예요?', note: 'for one night는 한 덩어리로 말해요.' },
        { slot: 'a ticket to the city center', ko: '시내까지 표 한 장에 얼마예요?', note: 'to the는 "터더"처럼 붙어요.' },
        { slot: 'the set menu', ko: '세트 메뉴는 얼마예요?', note: 'set menu는 "셋메뉴"로 붙여요.' },
        { slot: 'shipping', ko: '배송비는 얼마예요?', note: 'shipping은 "쉬핑"이 아니라 "싱핑"에 가까워요.' },
        { slot: 'a day pass', ko: '1일권은 얼마예요?', note: 'day pass는 "데이패스"로 붙여요.' },
      ],
    },
    {
      id: 'p7',
      step: 1,
      emoji: '🔎',
      frame: 'Where is ___?',
      ko: '~은 어디예요?',
      use: '위치 묻기',
      tip: 'Where is ~?는 사람·장소의 위치를 물을 때 가장 빠른 문장이에요. is를 빠뜨리지 마세요.',
      items: [
        { slot: 'the nearest bank', ko: '가장 가까운 은행이 어디예요?', note: "nearest는 '니어리스트'로 짧게." },
        { slot: 'the restroom', ko: '화장실이 어디예요?', note: "restroom은 '레스트룸', 영국에서는 toilet." },
        { slot: 'the baggage claim', ko: '수하물 찾는 곳이 어디예요?', note: "baggage claim은 '배기지 클레임'." },
        { slot: 'platform three', ko: '3번 승강장이 어디예요?', note: "platform은 '플랫폼'." },
        { slot: 'the elevator', ko: '엘리베이터가 어디예요?', note: '미국은 elevator, 영국은 lift예요.' },
        { slot: 'the lost and found', ko: '분실물 보관소가 어디예요?', note: 'lost and found는 한 덩어리로 말해요.' },
      ],
    },
    {
      id: 'p8',
      step: 2,
      emoji: '🙋',
      frame: 'Is it okay if I ___?',
      ko: '~해도 괜찮을까요?',
      use: '허락 구하기',
      tip: 'Is it okay if I ~?는 상대의 허락을 구하는 부드러운 틀. 뒤에는 주어+동사 문장이 와요.',
      items: [
        { slot: 'open the window', ko: '창문 열어도 괜찮을까요?', note: "okay if I는 '오케이 이파이'로 붙어요." },
        { slot: 'sit here', ko: '여기 앉아도 괜찮을까요?', note: "sit here는 '싯 히어'." },
        { slot: 'bring my friend', ko: '친구를 데려와도 괜찮을까요?', note: "bring은 '브링'." },
        { slot: 'pay later', ko: '나중에 계산해도 괜찮을까요?', note: "pay later는 '페이 레이러'." },
        { slot: 'leave my bag here', ko: '가방을 여기 두고 가도 괜찮을까요?', note: "leave my는 '리브 마이'." },
        { slot: 'use your phone', ko: '휴대폰 좀 써도 괜찮을까요?', note: "use your는 '유저'처럼 붙어요." },
      ],
    },
    {
      id: 'p9',
      step: 2,
      emoji: '📅',
      frame: "I'm going to ___.",
      ko: '~할 거예요.',
      use: '미래 계획',
      tip: "I'm going to ~는 이미 정해 둔 계획을 말할 때 써요. 회화에서는 '아임 거너'로 뭉개져요.",
      items: [
        { slot: 'stay home this weekend', ko: '이번 주말엔 집에 있을 거예요.', note: "going to는 '거너'로 들려요." },
        { slot: 'start a new class next month', ko: '다음 달에 새 수업을 시작할 거예요.', note: "start a는 '스타러'." },
        { slot: 'visit my parents on Sunday', ko: '일요일에 부모님을 뵈러 갈 거예요.', note: "visit my는 '비짓 마이'." },
        { slot: 'look for a new apartment', ko: '새 아파트를 찾아볼 거예요.', note: "look for는 '루크퍼'." },
        { slot: 'take the early train', ko: '이른 기차를 탈 거예요.', note: "early train은 '얼리 트레인'." },
        { slot: 'cook dinner tonight', ko: '오늘 저녁은 요리할 거예요.', note: "cook dinner는 '쿡 디너'." },
      ],
    },
    {
      id: 'p10',
      step: 2,
      emoji: '🤒',
      frame: 'I have a ___.',
      ko: '~이 있어요 (증상)',
      use: '증상 말하기',
      tip: 'I have a ~는 증상·상태를 말하는 기본형이에요. 통증은 headache, 콧물은 runny nose처럼 써요.',
      items: [
        { slot: 'sore throat', ko: '목이 아파요.', note: "sore throat는 '소어 스로우트'." },
        { slot: 'bad headache', ko: '머리가 심하게 아파요.', note: "headache의 ch는 '헤드에익'." },
        { slot: 'runny nose', ko: '콧물이 나요.', note: "runny는 '러니'." },
        { slot: 'stomachache', ko: '배가 아파요.', note: "stomachache는 '스터머케익'." },
        { slot: 'slight fever', ko: '미열이 있어요.', note: "slight fever는 '슬라잇 피버'." },
        { slot: 'sore back', ko: '허리가 아파요.', note: "sore back은 '소어 백'." },
      ],
    },
    {
      id: 'p11',
      step: 3,
      emoji: '💭',
      frame: 'I think ___.',
      ko: '~라고 생각해요.',
      use: '의견 말하기',
      tip: 'I think ~는 의견의 기본이에요. 확신이 약하면 I think it might be ~처럼 might를 더해요.',
      items: [
        { slot: 'we should leave early', ko: '우리 일찍 출발해야 할 것 같아요.', note: "should는 '슈드'로 짧게." },
        { slot: 'that is a good idea', ko: '좋은 생각인 것 같아요.', note: "that is는 '댓이즈'." },
        { slot: 'this place is too loud', ko: '여기는 너무 시끄러운 것 같아요.', note: "too loud는 '투 라우드'." },
        { slot: 'he is right about it', ko: '그 사람 말이 맞는 것 같아요.', note: "right about은 '라잇어바웃'." },
        { slot: 'we need more time', ko: '시간이 더 필요한 것 같아요.', note: "need more는 '니드 모어'." },
        { slot: 'the price is fair', ko: '가격은 적당한 것 같아요.', note: "fair는 '페어'." },
      ],
    },
    {
      id: 'p12',
      step: 3,
      emoji: '🥤',
      frame: "I'd rather ___.",
      ko: '차라리 ~하겠어요.',
      use: '선호·대안',
      tip: "I'd rather + 동사원형은 '둘 중 이게 낫다'는 선택이에요. would rather 뒤에는 to를 쓰지 않아요.",
      items: [
        { slot: 'stay in tonight', ko: '오늘 밤엔 집에 있겠어요.', note: "I'd rather는 '아이드 래더'." },
        { slot: 'walk than wait', ko: '기다리느니 걸을래요.', note: 'rather A than B 구조예요.' },
        { slot: 'have tea instead', ko: '차라리 차를 마시겠어요.', note: "instead는 '인스테드'." },
        { slot: 'take a taxi home', ko: '집에 택시 타고 갈래요.', note: "taxi home은 '택시 홈'." },
        { slot: 'talk about it later', ko: '그건 나중에 얘기할래요.', note: "talk about은 '토커바웃'." },
        { slot: 'try the other one', ko: '다른 걸로 해 볼래요.', note: "the other one은 '디 아더 원'." },
      ],
    },
    {
      id: 'p13',
      step: 3,
      emoji: '🪟',
      frame: 'Would you mind ___?',
      ko: '~해 주시겠어요?',
      use: '정중한 부탁',
      tip: 'Would you mind ~ing?는 정중한 부탁이에요. 뒤에는 동사-ing가 오고, 수락할 때는 No, not at all로 답해요.',
      items: [
        { slot: 'closing the door', ko: '문 좀 닫아 주시겠어요?', note: "Would you는 '우쥬'." },
        { slot: 'waiting a moment', ko: '잠깐만 기다려 주시겠어요?', note: "waiting a는 '웨이팅어'." },
        { slot: 'turning down the music', ko: '음악 좀 줄여 주시겠어요?', note: "turning down은 '터닝 다운'." },
        { slot: 'checking it again', ko: '다시 확인해 주시겠어요?', note: "checking it은 '체킹잇'." },
        { slot: 'sending me the file', ko: '파일을 보내 주시겠어요?', note: "sending me는 '센딩미'." },
        { slot: 'explaining that again', ko: '그걸 다시 설명해 주시겠어요?', note: "explaining은 '익스플레이닝'." },
      ],
    },
    {
      id: 'p14',
      step: 3,
      emoji: '😅',
      frame: "I'm afraid ___.",
      ko: '유감이지만 ~해요.',
      use: '완곡한 거절·유감',
      tip: "I'm afraid ~는 '유감이지만'이라고 부드럽게 말을 꺼내는 틀이에요. 거절·나쁜 소식 앞에 붙여요.",
      items: [
        { slot: "I can't come that day", ko: '유감이지만 그날은 못 가요.', note: "I'm afraid는 '아임 어프레이드'." },
        { slot: 'the room is full', ko: '유감이지만 방이 다 찼어요.', note: "full은 '풀'." },
        { slot: "we're closed today", ko: '유감이지만 오늘은 문을 닫았어요.', note: "we're closed는 '위 클로즈드'." },
        { slot: 'I have to say no', ko: '유감이지만 거절해야겠어요.', note: "have to는 '해프투'." },
        { slot: "it's not possible", ko: '유감이지만 불가능해요.', note: "it's not은 '잇츠 낫'." },
        { slot: 'I already have plans', ko: '유감이지만 이미 약속이 있어요.', note: "already는 '올레디'." },
      ],
    },
    {
      id: 'p15',
      step: 3,
      emoji: '🔗',
      frame: "That's why ___.",
      ko: '그래서 ~했어요.',
      use: '이유 연결',
      tip: "That's why ~는 앞에서 말한 이유의 결과를 잇는 표현이에요. because와 방향이 반대예요.",
      items: [
        { slot: 'I left a message', ko: '그래서 메시지를 남겼어요.', note: "That's why는 '댓츠 와이'." },
        { slot: 'we left early', ko: '그래서 일찍 떠났어요.', note: "left early는 '레프트 얼리'." },
        { slot: 'I took a taxi', ko: '그래서 택시를 탔어요.', note: "took a는 '투커'." },
        { slot: 'I was worried', ko: '그래서 걱정했어요.', note: "worried는 '워리드'." },
        { slot: 'we changed the plan', ko: '그래서 계획을 바꿨어요.', note: "changed the는 '체인지더'." },
        { slot: 'I stayed home', ko: '그래서 집에 있었어요.', note: "stayed home은 '스테이드 홈'." },
      ],
    },
  ];

  /* =========================================================
   * ② 원어민 연음·축약 귀 뚫기
   * sentence(원문) 안의 written 구간이 spoken 처럼 들립니다.
   * ======================================================= */
  const LINKING = [
    {
      id: 'l1', written: 'going to', said: 'gonna',
      sentence: 'I am going to call you later.',
      spoken: "I'm gonna call you later.",
      ko: '나중에 전화할게요.',
      tip: 'going to는 실제 회화에서 ‘거너’로 뭉개져요. 표에서는 gonna로 적어요.',
    },
    {
      id: 'l2', written: 'want to', said: 'wanna',
      sentence: 'I want to ask you something.',
      spoken: 'I wanna ask you something.',
      ko: '물어볼 게 있어요.',
      tip: 'want to는 ‘워너’로 붙어요. t 소리가 거의 사라져요.',
    },
    {
      id: 'l3', written: 'What do you', said: 'Whaddaya',
      sentence: 'What do you want to drink?',
      spoken: 'Whaddaya wanna drink?',
      ko: '뭐 마실래요?',
      tip: 'What do you는 ‘와다야’로 붙고, 뒤의 want to까지 ‘워너’로 이어져요.',
    },
    {
      id: 'l4', written: 'Could you', said: 'Coujya',
      sentence: 'Could you open the window?',
      spoken: 'Coujya open the window?',
      ko: '창문 좀 열어 주시겠어요?',
      tip: 'could의 d와 you의 y가 붙어 ‘쿠쥬’처럼 들려요.',
    },
    {
      id: 'l5', written: 'Did you', said: 'Didja',
      sentence: 'Did you eat lunch yet?',
      spoken: 'Didja eat lunch yet?',
      ko: '점심 벌써 먹었어요?',
      tip: 'Did you는 ‘디쥬·디자’로 붙어요. d와 y가 만나 ㅈ 소리가 돼요.',
    },
    {
      id: 'l6', written: 'let me', said: 'lemme',
      sentence: 'Let me check it first.',
      spoken: 'Lemme check it first.',
      ko: '먼저 확인해 볼게요.',
      tip: 'let me는 ‘레미’로 붙어요. t가 사라지고 m으로 넘어가요.',
    },
    {
      id: 'l7', written: 'kind of', said: 'kinda',
      sentence: 'It is kind of expensive.',
      spoken: 'It is kinda expensive.',
      ko: '좀 비싸네요.',
      tip: 'kind of는 ‘카인다’로 붙고, ‘약간’이라는 뜻으로도 써요.',
    },
    {
      id: 'l8', written: 'a lot of', said: 'alotta',
      sentence: 'I have a lot of work today.',
      spoken: 'I have alotta work today.',
      ko: '오늘 일이 아주 많아요.',
      tip: 'a lot of는 ‘얼러러·알로타’처럼 한 덩어리로 들려요.',
    },
    {
      id: 'l9', written: 'give me', said: 'gimme',
      sentence: 'Give me a minute, please.',
      spoken: 'Gimme a minute, please.',
      ko: '잠깐만 시간을 주세요.',
      tip: 'give me는 ‘기미’로 붙어요. v 소리가 m에 먹혀요.',
    },
    {
      id: 'l10', written: 'have got to', said: 'gotta',
      sentence: 'We have got to hurry.',
      spoken: 'We gotta hurry.',
      ko: '서둘러야 해요.',
      tip: 'have got to는 ‘가러’로 줄어 ‘~해야 해’를 뜻해요.',
    },
    {
      id: 'l11', written: 'out of', said: 'outta',
      sentence: 'I am out of milk.',
      spoken: "I'm outta milk.",
      ko: '우유가 다 떨어졌어요.',
      tip: 'out of는 ‘아우라’로 붙어요. t가 부드러운 d 소리가 돼요.',
    },
    {
      id: 'l12', written: 'what are you', said: 'whatcha',
      sentence: 'What are you doing tonight?',
      spoken: 'Whatcha doing tonight?',
      ko: '오늘 밤에 뭐 해요?',
      tip: 'What are you는 ‘와차’로 붙어요. are you가 통째로 뭉개져요.',
    },
    {
      id: 'l13', written: 'should have', said: 'shoulda',
      sentence: 'I should have checked the time.',
      spoken: 'I shoulda checked the time.',
      ko: '시간을 확인했어야 했는데.',
      tip: 'should have는 ‘슈더’로 줄어요. ~했어야 했는데라는 후회를 말해요.',
    },
    {
      id: 'l14', written: 'could have', said: 'coulda',
      sentence: 'You could have told me earlier.',
      spoken: 'You coulda told me earlier.',
      ko: '더 일찍 말해 줄 수도 있었잖아요.',
      tip: 'could have는 ‘쿠더’로 붙어 ~할 수도 있었는데라는 아쉬움을 담아요.',
    },
    {
      id: 'l15', written: 'would have', said: 'woulda',
      sentence: 'I would have come if I knew.',
      spoken: 'I woulda come if I knew.',
      ko: '알았으면 갔을 거예요.',
      tip: 'would have는 ‘우더’로 줄고, 가정법 문장에서 자주 들려요.',
    },
    {
      id: 'l16', written: 'must have', said: 'musta',
      sentence: 'She must have missed the bus.',
      spoken: 'She musta missed the bus.',
      ko: '그녀는 버스를 놓쳤나 봐요.',
      tip: 'must have는 ‘머스터’로 붙어 ~했나 봐라는 추측을 나타내요.',
    },
    {
      id: 'l17', written: "don't you", said: 'doncha',
      sentence: "Don't you like coffee?",
      spoken: 'Doncha like coffee?',
      ko: '커피 안 좋아해요?',
      tip: "don't you는 t+y가 만나 ‘돈차’처럼 들려요.",
    },
    {
      id: 'l18', written: 'would you', said: 'woudja',
      sentence: 'Would you like some water?',
      spoken: 'Woudja like some water?',
      ko: '물 좀 드릴까요?',
      tip: 'would you는 d+y가 붙어 ‘우쥬’로 들려요.',
    },
    {
      id: 'l19', written: 'are you', said: 'arya',
      sentence: 'Are you ready to order?',
      spoken: 'Arya ready to order?',
      ko: '주문하시겠어요?',
      tip: 'are you는 ‘아야’처럼 한 덩어리로 뭉개져요.',
    },
    {
      id: 'l20', written: 'Where did you', said: 'Whereja',
      sentence: 'Where did you get that?',
      spoken: 'Whereja get that?',
      ko: '그거 어디서 났어요?',
      tip: 'Where did you는 ‘웨어자’로 붙어요. did you가 통째로 줄어요.',
    },
    {
      id: 'l21', written: 'Come on', said: "c'mon",
      sentence: "Come on, we are going to be late.",
      spoken: "C'mon, we're gonna be late.",
      ko: '빨리, 늦겠어요.',
      tip: "come on은 ‘커먼’으로 붙어요. 재촉할 때 가장 많이 쓰는 소리예요.",
    },
    {
      id: 'l22', written: "don't know", said: 'dunno',
      sentence: "I don't know yet.",
      spoken: 'I dunno yet.',
      ko: '아직 몰라요.',
      tip: "don't know는 ‘던노’로 줄어요. 듣기에서는 거의 한 단어처럼 들려요.",
    },
    {
      id: 'l23', written: 'sort of', said: 'sorta',
      sentence: 'It is sort of complicated.',
      spoken: "It's sorta complicated.",
      ko: '좀 복잡해요.',
      tip: 'sort of는 ‘소러’로 붙어 \'약간, 좀\'이라는 뜻으로 쓰여요.',
    },
    {
      id: 'l24', written: 'a couple of', said: 'coupla',
      sentence: 'I will be there in a couple of minutes.',
      spoken: "I'll be there in a coupla minutes.",
      ko: '몇 분 뒤에 갈게요.',
      tip: 'a couple of는 ‘커플러’로 뭉개져요. 몇 개라는 뜻이에요.',
    },
    {
      id: 'l25', written: 'next day', said: 'nexday',
      sentence: 'We met the next day.',
      spoken: 'We met the nexday.',
      ko: '우린 다음 날 만났어요.',
      tip: 'next의 t가 d 앞에서 사라져 ‘넥스데이’처럼 들려요.',
    },
    {
      id: 'l26', written: 'at all', said: 'atall',
      sentence: "I don't mind at all.",
      spoken: "I don't mind atall.",
      ko: '전혀 신경 안 써요.',
      tip: 'at all은 ‘어톨’처럼 한 덩어리로 붙어요.',
    },
    {
      id: 'l27', written: 'Hold on', said: "hol'on",
      sentence: 'Hold on a second.',
      spoken: "Hol'on a second.",
      ko: '잠깐만요.',
      tip: 'hold on의 d가 사라져 ‘홀온’처럼 들려요.',
    },
    {
      id: 'l28', written: 'get him', said: "get'im",
      sentence: 'I will get him for you.',
      spoken: "I'll get'im for you.",
      ko: '그 사람 불러 드릴게요.',
      tip: 'him의 h가 사라져 앞 동사에 붙어 ‘게림’처럼 들려요.',
    },
    {
      id: 'l29', written: 'used to', said: 'usta',
      sentence: 'I used to live in Busan.',
      spoken: 'I usta live in Busan.',
      ko: '예전에 부산에 살았어요.',
      tip: 'used to는 ‘유스터’로 줄어 ~하곤 했다는 뜻이 돼요.',
    },
    {
      id: 'l30', written: 'supposed to', said: 'sposta',
      sentence: 'We are supposed to meet at six.',
      spoken: "We're sposta meet at six.",
      ko: '6시에 만나기로 했어요.',
      tip: 'supposed to는 ‘스포스터’로 줄어 ~하기로 되어 있다는 뜻이에요.',
    },
  ];

  const REDUCTION_POOL = [
    'gonna', 'wanna', 'gotta', 'lemme', 'kinda', 'didja', 'whaddaya', 'gimme', 'outta', 'whatcha', 'alotta', 'coujya',
    'shoulda', 'coulda', 'woulda', 'musta', 'doncha', 'woudja', 'arya', 'whereja', "c'mon", 'dunno', 'sorta', 'coupla',
    'nexday', 'atall', "hol'on", "get'im", 'usta', 'sposta',
  ];

  /* =========================================================
   * ③ 3~4턴 시나리오 핑퐁
   * them = 상대 대사 / me = 내 차례(cue + 보기 3개)
   * ======================================================= */
  const SCENARIOS = [
    {
      id: 's1',
      title: '카페에서 주문',
      emoji: '☕',
      place: '카운터',
      partner: { name: '카운터 직원', emoji: '🧑‍🍳' },
      intro: '주문 → 포장 여부 → 계산',
      turns: [
        { who: 'them', en: 'Hi there! What can I get for you?', ko: '안녕하세요! 무엇을 드릴까요?' },
        {
          who: 'me', cue: '아이스 라떼 한 잔을 주문하세요.', options: [
            { en: 'Can I get an iced latte, please?', ok: true },
            { en: 'I am an iced latte.', ok: false, why: '내가 라떼라는 뜻이 돼요.' },
            { en: 'Do you iced latte?', ok: false, why: '동사가 빠져 문장이 되지 않아요.' },
          ],
        },
        { who: 'them', en: 'Sure. For here or to go?', ko: '네. 드시고 가시나요, 포장인가요?' },
        {
          who: 'me', cue: '포장한다고 답하세요.', options: [
            { en: 'To go, please.', ok: true },
            { en: 'Yes, please.', ok: false, why: '둘 중 무엇인지 답이 되지 않았어요.' },
            { en: 'I go here.', ok: false, why: '여기 간다는 뜻이에요.' },
          ],
        },
        { who: 'them', en: 'Okay, that will be four fifty.', ko: '네, 4달러 50센트입니다.' },
        {
          who: 'me', cue: '카드로 계산하겠다고 하세요.', options: [
            { en: 'Can I pay by card?', ok: true },
            { en: 'I am a card.', ok: false, why: '내가 카드라는 뜻이 돼요.' },
            { en: 'Card is you.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Of course. Here you go. Have a nice day!', ko: '물론이죠. 여기 있습니다. 좋은 하루 보내세요!' },
      ],
    },
    {
      id: 's2',
      title: '호텔 체크인',
      emoji: '🏨',
      place: '프런트',
      partner: { name: '프런트 직원', emoji: '🛎️' },
      intro: '체크인 → 여권 → 짐 보관',
      turns: [
        { who: 'them', en: 'Good evening. Welcome. Do you have a reservation?', ko: '안녕하세요. 예약하셨나요?' },
        {
          who: 'me', cue: '예약했다고 말하며 체크인하고 싶다고 하세요.', options: [
            { en: "Yes, I have a reservation. I'd like to check in.", ok: true },
            { en: 'Yes, I am reservation.', ok: false, why: 'reservation은 예약이라는 명사예요.' },
            { en: 'Do you check in me?', ok: false, why: '상대에게 체크인을 시키는 말이 돼요.' },
          ],
        },
        { who: 'them', en: 'May I see your passport, please?', ko: '여권을 보여 주시겠어요?' },
        {
          who: 'me', cue: '여권을 건네며 말하세요.', options: [
            { en: 'Here you are.', ok: true },
            { en: 'Here you is.', ok: false, why: 'you 뒤에는 are를 써요.' },
            { en: 'Give you passport.', ok: false, why: '여권을 달라는 뜻이 돼요.' },
          ],
        },
        { who: 'them', en: 'Thank you. Your room is on the fifth floor. Check-out is at eleven.', ko: '감사합니다. 방은 5층이고 체크아웃은 11시입니다.' },
        {
          who: 'me', cue: '체크아웃 뒤에 짐을 맡아 줄 수 있는지 물어보세요.', options: [
            { en: 'Could you keep my bag until noon?', ok: true },
            { en: 'Could you bag my noon?', ok: false, why: '뜻이 통하지 않아요.' },
            { en: 'Keep you my bag?', ok: false, why: '주어와 목적어가 뒤바뀌었어요.' },
          ],
        },
        { who: 'them', en: 'Of course. We can keep it at the front desk. Enjoy your stay!', ko: '물론이죠. 프런트에서 맡아 드릴게요. 즐거운 시간 보내세요!' },
      ],
    },
    {
      id: 's3',
      title: '길 묻기',
      emoji: '🧭',
      place: '거리',
      partner: { name: '지나가던 현지인', emoji: '🚶' },
      intro: '지하철역 묻기 → 거리 확인 → 인사',
      turns: [
        { who: 'them', en: 'Hi, you look a little lost. Can I help you?', ko: '안녕하세요, 길을 잃으신 것 같네요. 도와드릴까요?' },
        {
          who: 'me', cue: '지하철역을 찾고 있다고 말하세요.', options: [
            { en: "Yes, I'm looking for the subway station.", ok: true },
            { en: "Yes, I'm finding subway.", ok: false, why: 'find는 찾아낸다는 뜻이라 진행형이 어색해요.' },
            { en: 'Yes, subway is me.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Go straight for two blocks and turn left at the bank.', ko: '두 블록 직진해서 은행에서 왼쪽으로 도세요.' },
        {
          who: 'me', cue: '여기서 먼지 물어보세요.', options: [
            { en: 'Is it far from here?', ok: true },
            { en: 'Is it from here far away?', ok: false, why: '어순이 어색해요.' },
            { en: 'Do it far here?', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'No, it is about five minutes on foot.', ko: '아니요, 걸어서 5분쯤이에요.' },
        {
          who: 'me', cue: '고맙다고 인사하세요.', options: [
            { en: 'Thank you so much for your help.', ok: true },
            { en: 'Thank you for help me.', ok: false, why: '전치사 for 뒤에는 명사가 와요.' },
            { en: 'You thanks much.', ok: false, why: '주어와 동사가 뒤바뀌었어요.' },
          ],
        },
        { who: 'them', en: 'No problem. Have a good day!', ko: '별말씀을요. 좋은 하루 보내세요!' },
      ],
    },
    {
      id: 's4',
      title: '식당 주문·계산',
      emoji: '🍽️',
      place: '테이블',
      partner: { name: '서버', emoji: '🧑‍🍳' },
      intro: '주문 → 음료 → 계산서 요청 → 결제',
      turns: [
        { who: 'them', en: 'Good evening! Are you ready to order?', ko: '안녕하세요! 주문하시겠어요?' },
        {
          who: 'me', cue: '스테이크 하나를 주문하세요.', options: [
            { en: "I'd like the steak, please.", ok: true },
            { en: "I'd like to steak.", ok: false, why: 'to 뒤에는 동사가 와요.' },
            { en: 'I am steak please.', ok: false, why: '내가 스테이크라는 뜻이 돼요.' },
          ],
        },
        { who: 'them', en: 'Sure. Anything to drink?', ko: '네. 마실 것은요?' },
        {
          who: 'me', cue: '물만 달라고 하세요.', options: [
            { en: 'Just water, please.', ok: true },
            { en: 'Only water is drink.', ok: false, why: '어순이 어색해요.' },
            { en: 'Water do you?', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Here is your food. Enjoy your meal!', ko: '음식 나왔습니다. 맛있게 드세요!' },
        {
          who: 'me', cue: '계산서를 달라고 정중히 요청하세요.', options: [
            { en: 'Excuse me, can I get the check, please?', ok: true },
            { en: 'Excuse me, check you.', ok: false, why: '의미가 통하지 않아요.' },
            { en: 'Can I am check?', ok: false, why: '조동사 뒤에는 동사원형이 와요.' },
          ],
        },
        { who: 'them', en: 'Of course. Cash or card?', ko: '네. 현금인가요, 카드인가요?' },
        {
          who: 'me', cue: '카드로 계산한다고 하세요.', options: [
            { en: 'Card, please.', ok: true },
            { en: 'I am card.', ok: false, why: '내가 카드라는 뜻이 돼요.' },
            { en: 'Card do please.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Thank you. Here is your receipt.', ko: '감사합니다. 영수증 여기 있습니다.' },
      ],
    },
    {
      id: 's5',
      title: '공항 입국·수하물',
      emoji: '🛂',
      place: '입국장',
      partner: { name: '공항 직원', emoji: '🛂' },
      intro: '입국 심사 → 수하물 확인',
      turns: [
        { who: 'them', en: 'Next, please. Passport and arrival card, please.', ko: '다음 분, 여권과 입국 신고서 주세요.' },
        {
          who: 'me', cue: '여권을 건네며 휴가로 왔다고 말하세요.', options: [
            { en: "Here you go. I'm here on vacation.", ok: true },
            { en: 'Yes, I am a passport.', ok: false, why: '내가 여권이라는 뜻이 돼요.' },
            { en: 'Here you are vacation.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'How long are you staying?', ko: '얼마나 머무시나요?' },
        {
          who: 'me', cue: '일주일 머문다고 답하세요.', options: [
            { en: 'For a week.', ok: true },
            { en: 'A week ago.', ok: false, why: '\'일주일 전\'이라는 뜻이 돼요.' },
            { en: 'I stay week.', ok: false, why: '전치사와 관사가 빠져 어색해요.' },
          ],
        },
        { who: 'them', en: 'Where will you be staying?', ko: '어디에 묵으실 건가요?' },
        {
          who: 'me', cue: '시내에 있는 그랜드 호텔에 묵는다고 말하세요.', options: [
            { en: 'At the Grand Hotel downtown.', ok: true },
            { en: 'I stay Grand Hotel is.', ok: false, why: '어순이 무너졌어요.' },
            { en: 'The hotel stays me.', ok: false, why: '주어와 목적어가 뒤바뀌었어요.' },
          ],
        },
        { who: 'them', en: 'Enjoy your stay. Baggage claim is downstairs.', ko: '즐거운 여행 되세요. 수하물 찾는 곳은 아래층입니다.' },
        {
          who: 'me', cue: '수하물 찾는 곳이 어디인지 다시 물어보세요.', options: [
            { en: 'Sorry, where is the baggage claim?', ok: true },
            { en: 'Sorry, baggage claim is you?', ok: false, why: '의미가 통하지 않아요.' },
            { en: 'Where baggage?', ok: false, why: 'be동사와 관사가 빠졌어요.' },
          ],
        },
        { who: 'them', en: 'Go down the escalator. It is on your left. Is everything okay with your bags?', ko: '에스컬레이터로 내려가세요. 왼쪽에 있어요. 가방은 괜찮으세요?' },
        {
          who: 'me', cue: '가방이 나오지 않았다고 말하세요.', options: [
            { en: "My suitcase didn't come out.", ok: true },
            { en: 'My suitcase is not come.', ok: false, why: 'didn\'t come으로 말해야 해요.' },
            { en: 'I am a suitcase.', ok: false, why: '내가 가방이라는 뜻이 돼요.' },
          ],
        },
        { who: 'them', en: 'I am sorry to hear that. What does your bag look like?', ko: '안타깝네요. 가방이 어떻게 생겼나요?' },
        {
          who: 'me', cue: '검은색 가방에 노란 태그가 있다고 설명하세요.', options: [
            { en: "It's a black suitcase with a yellow tag.", ok: true },
            { en: 'It is black yellow tag suitcase with.', ok: false, why: '어순이 어색해요.' },
            { en: 'Yellow tag is me black.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Please check at the baggage service desk over there.', ko: '저쪽 수하물 서비스 데스크에서 확인해 주세요.' },
      ],
    },
    {
      id: 's6',
      title: '병원·약국',
      emoji: '🏥',
      place: '진료실',
      partner: { name: '의사', emoji: '👨‍⚕️' },
      intro: '증상 설명 → 진료 → 복용법 확인',
      turns: [
        { who: 'them', en: 'Good morning. What brings you in today?', ko: '안녕하세요. 어디가 불편해서 오셨나요?' },
        {
          who: 'me', cue: '목이 아프고 열이 난다고 말하세요.', options: [
            { en: 'I have a sore throat and a fever.', ok: true },
            { en: 'I am a sore throat.', ok: false, why: '내가 목이라는 뜻이 돼요.' },
            { en: 'My throat is fever.', ok: false, why: '목과 열이 뒤섞였어요.' },
          ],
        },
        { who: 'them', en: 'How long have you had these symptoms?', ko: '이 증상이 얼마나 지속됐나요?' },
        {
          who: 'me', cue: '사흘 정도라고 답하세요.', options: [
            { en: 'For about three days.', ok: true },
            { en: 'Since three days.', ok: false, why: 'since 뒤에는 요일·날짜 같은 시작 시점이 와요.' },
            { en: 'Three days ago I have.', ok: false, why: '시제와 어순이 어색해요.' },
          ],
        },
        { who: 'them', en: 'It looks like a mild cold. I will prescribe some medicine.', ko: '가벼운 감기인 것 같아요. 약을 처방해 드릴게요.' },
        {
          who: 'me', cue: '얼마나 자주 먹어야 하는지 물어보세요.', options: [
            { en: 'How often should I take it?', ok: true },
            { en: 'How much I take?', ok: false, why: '조동사가 빠져 의문문이 되지 않았어요.' },
            { en: 'How often you take?', ok: false, why: 'should가 빠져 어색해요.' },
          ],
        },
        { who: 'them', en: 'Three times a day after meals. Any questions?', ko: '하루 세 번 식후에 드세요. 질문 있으세요?' },
        {
          who: 'me', cue: '커피와 함께 먹어도 되는지 물어보세요.', options: [
            { en: 'Can I drink coffee with it?', ok: true },
            { en: 'Can I drink coffee is it?', ok: false, why: '문장이 겹쳐 의미가 통하지 않아요.' },
            { en: 'Coffee drink me?', ok: false, why: '주어와 목적어가 뒤바뀌었어요.' },
          ],
        },
        { who: 'them', en: 'Better to avoid coffee for a few days. Get some rest.', ko: '며칠은 커피를 피하는 게 좋아요. 푹 쉬세요.' },
      ],
    },
    {
      id: 's7',
      title: '옷가게 교환·환불',
      emoji: '👕',
      place: '옷가게',
      partner: { name: '점원', emoji: '🧑‍💼' },
      intro: '교환 요청 → 사이즈 확인 → 계산',
      turns: [
        { who: 'them', en: 'Hi, can I help you find something?', ko: '안녕하세요, 뭘 찾으세요?' },
        {
          who: 'me', cue: '이 재킷을 교환하고 싶다고 말하세요.', options: [
            { en: "I'd like to exchange this jacket.", ok: true },
            { en: "I'd like to change this jacket to.", ok: false, why: '교환은 exchange이고 to가 붙어 어색해요.' },
            { en: 'I exchange you jacket.', ok: false, why: '주어와 목적어가 뒤바뀌었어요.' },
          ],
        },
        { who: 'them', en: 'Sure. What is the problem with it?', ko: '네. 어떤 문제가 있나요?' },
        {
          who: 'me', cue: '너무 작아서 더 큰 사이즈가 있는지 물어보세요.', options: [
            { en: "It's too small. Do you have a larger size?", ok: true },
            { en: "It's too small size.", ok: false, why: 'small과 size가 겹쳐 어색해요.' },
            { en: 'Do you have larger it?', ok: false, why: '무엇이 더 큰지 빠졌어요.' },
          ],
        },
        { who: 'them', en: 'We have it in large. Would you like to try it on?', ko: '라지 사이즈가 있어요. 입어 보시겠어요?' },
        {
          who: 'me', cue: '입어 보겠다고 하고 탈의실 위치를 물어보세요.', options: [
            { en: 'Yes, please. Where is the fitting room?', ok: true },
            { en: 'Yes, I try on where?', ok: false, why: '의문문 어순이 아니에요.' },
            { en: 'Fitting room is try.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Over there. How was it?', ko: '저쪽이에요. 어떠셨어요?' },
        {
          who: 'me', cue: '잘 맞아서 이걸로 사겠다고 말하세요.', options: [
            { en: "It fits well. I'll take this one.", ok: true },
            { en: 'It fit good. I take it.', ok: false, why: '시제와 관사가 어색해요.' },
            { en: "I'll take well.", ok: false, why: '무엇을 사는지 빠졌어요.' },
          ],
        },
        { who: 'them', en: 'Great. Let me wrap it for you. Do you have the receipt?', ko: '좋아요. 포장해 드릴게요. 영수증 있으세요?' },
      ],
    },
    {
      id: 's8',
      title: '택시 타기',
      emoji: '🚕',
      place: '택시 안',
      partner: { name: '택시 기사', emoji: '🚕' },
      intro: '목적지 → 주소 → 요금·결제',
      turns: [
        { who: 'them', en: 'Where to?', ko: '어디로 가시나요?' },
        {
          who: 'me', cue: '그랜드 호텔로 가 달라고 하세요.', options: [
            { en: 'To the Grand Hotel, please.', ok: true },
            { en: 'The Grand Hotel is go.', ok: false, why: '어순이 무너졌어요.' },
            { en: 'I go you hotel.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Sure. Do you know the address?', ko: '네. 주소 아세요?' },
        {
          who: 'me', cue: '메인 스트리트, 역 근처라고 말하세요.', options: [
            { en: "It's on Main Street, near the station.", ok: true },
            { en: 'It is near station Main Street on.', ok: false, why: '어순이 어색해요.' },
            { en: 'Main Street is station.', ok: false, why: '의미가 뒤바뀌었어요.' },
          ],
        },
        { who: 'them', en: "Got it. It's about twenty minutes.", ko: '알겠습니다. 20분쯤 걸려요.' },
        {
          who: 'me', cue: '요금이 얼마인지 물어보세요.', options: [
            { en: 'How much will it be?', ok: true },
            { en: 'How much is cost?', ok: false, why: 'is와 cost가 겹쳤어요.' },
            { en: 'How many money?', ok: false, why: 'money는 셀 수 없어 how much를 써요.' },
          ],
        },
        { who: 'them', en: 'Around fifteen dollars.', ko: '15달러 정도예요.' },
        {
          who: 'me', cue: '카드도 받는지 물어보세요.', options: [
            { en: 'Do you take cards?', ok: true },
            { en: 'Can I pay with card is?', ok: false, why: '문장이 겹쳤어요.' },
            { en: 'Card pay me?', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Yes, the machine works. Here we are.', ko: '네, 단말기 됩니다. 다 왔습니다.' },
      ],
    },
    {
      id: 's9',
      title: '미용실 예약',
      emoji: '💇',
      place: '미용실',
      partner: { name: '미용사', emoji: '💇' },
      intro: '예약 확인 → 스타일 주문 → 마무리',
      turns: [
        { who: 'them', en: 'Hi! Do you have an appointment?', ko: '안녕하세요! 예약하셨나요?' },
        {
          who: 'me', cue: '3시에 예약했다고 말하세요.', options: [
            { en: "Yes, I booked for three o'clock.", ok: true },
            { en: "Yes, I am three o'clock.", ok: false, why: '내가 3시라는 뜻이 돼요.' },
            { en: 'Yes, appointment is me.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Great. What would you like today?', ko: '네. 오늘 어떻게 해 드릴까요?' },
        {
          who: 'me', cue: '다듬기만 해 달라고 하세요.', options: [
            { en: 'Just a trim, please.', ok: true },
            { en: 'Just cut a little please.', ok: false, why: '어순이 어색해요.' },
            { en: 'I want trim you.', ok: false, why: '목적어가 뒤바뀌었어요.' },
          ],
        },
        { who: 'them', en: 'How short do you want it?', ko: '얼마나 짧게 잘라 드릴까요?' },
        {
          who: 'me', cue: '2센티미터 정도로 잘라 달라고 하세요.', options: [
            { en: 'About two centimeters, please.', ok: true },
            { en: 'Two centimeters short please.', ok: false, why: '어색한 어순이에요.' },
            { en: 'I want short two.', ok: false, why: '의미가 불분명해요.' },
          ],
        },
        { who: 'them', en: 'Would you like it washed too?', ko: '감기도 해 드릴까요?' },
        {
          who: 'me', cue: '감지 말고 자르기만 해 달라고 하세요.', options: [
            { en: 'No, thanks. Just the cut.', ok: true },
            { en: "No, I don't wash you.", ok: false, why: '상대를 씻긴다는 뜻이 돼요.' },
            { en: 'Just cut no.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'All done. It looks great on you!', ko: '다 됐어요. 정말 잘 어울려요!' },
      ],
    },
    {
      id: 's10',
      title: '전화 예약 변경',
      emoji: '📞',
      place: '전화',
      partner: { name: '식당 직원', emoji: '☎️' },
      intro: '예약 확인 → 시간 변경 → 인원 확인',
      turns: [
        { who: 'them', en: 'Good evening, Bella Restaurant. How can I help you?', ko: '안녕하세요, 벨라 레스토랑입니다. 무엇을 도와드릴까요?' },
        {
          who: 'me', cue: '오늘 예약을 바꾸고 싶다고 말하세요.', options: [
            { en: 'Hi, I have a reservation for tonight. I need to change it.', ok: true },
            { en: 'Hi, I reservation tonight change.', ok: false, why: '동사가 빠져 문장이 되지 않아요.' },
            { en: 'I want change you reservation.', ok: false, why: '목적어가 뒤바뀌었어요.' },
          ],
        },
        { who: 'them', en: 'Sure. What name is it under?', ko: '네. 어떤 이름으로 예약하셨나요?' },
        {
          who: 'me', cue: '김 이름으로 7시 예약이라고 말하세요.', options: [
            { en: "It's under Kim, for seven o'clock.", ok: true },
            { en: 'It is Kim seven name.', ok: false, why: '의미가 통하지 않아요.' },
            { en: 'Kim is under seven.', ok: false, why: '전치사가 잘못 쓰였어요.' },
          ],
        },
        { who: 'them', en: 'I found it. What time would you like?', ko: '찾았습니다. 몇 시로 하시겠어요?' },
        {
          who: 'me', cue: '8시로 옮길 수 있는지 물어보세요.', options: [
            { en: 'Can I move it to eight?', ok: true },
            { en: 'Can I move to eight it?', ok: false, why: '목적어 위치가 어색해요.' },
            { en: 'Eight is move can?', ok: false, why: '어순이 무너졌어요.' },
          ],
        },
        { who: 'them', en: 'Eight is available. How many people?', ko: '8시는 가능합니다. 몇 분이세요?' },
        {
          who: 'me', cue: '전과 같이 두 명이라고 말하세요.', options: [
            { en: 'Two, please. Same as before.', ok: true },
            { en: 'Two people before same.', ok: false, why: '어순이 어색해요.' },
            { en: 'Same two is please.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'All set. See you at eight.', ko: '예약 완료했습니다. 8시에 뵙겠습니다.' },
      ],
    },
    {
      id: 's11',
      title: '친구 약속 조율',
      emoji: '🤝',
      place: '메시지',
      partner: { name: '친구', emoji: '🧑' },
      intro: '약속 확인 → 시간·장소 조율',
      turns: [
        { who: 'them', en: 'Hey! Are we still on for Saturday?', ko: '야! 토요일 약속 그대로지?' },
        {
          who: 'me', cue: '그렇다고 하고 몇 시가 좋은지 물어보세요.', options: [
            { en: 'I think so. What time works for you?', ok: true },
            { en: 'I think so. What time you work?', ok: false, why: '의문문에 조동사가 빠졌어요.' },
            { en: 'Yes, Saturday works me.', ok: false, why: '전치사 for가 빠졌어요.' },
          ],
        },
        { who: 'them', en: 'How about two in the afternoon?', ko: '오후 2시 어때?' },
        {
          who: 'me', cue: '2시는 조금 이르니 4시로 하자고 하세요.', options: [
            { en: 'Two is a bit early for me. Can we do four?', ok: true },
            { en: 'Two early. We do four is?', ok: false, why: '문장이 겹쳤어요.' },
            { en: 'Four is early two.', ok: false, why: '의미가 뒤바뀌었어요.' },
          ],
        },
        { who: 'them', en: 'Four works. Where should we meet?', ko: '4시 좋아. 어디서 만날까?' },
        {
          who: 'me', cue: '공원 근처 커피숍에서 만나자고 하세요.', options: [
            { en: "Let's meet at the coffee shop near the park.", ok: true },
            { en: "Let's meet the coffee shop park near.", ok: false, why: '전치사와 어순이 어색해요.' },
            { en: 'Coffee shop meets us park.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Sounds good. I will bring the tickets.', ko: '좋아. 내가 표 챙길게.' },
        {
          who: 'me', cue: '좋다고 하고 토요일에 보자고 하세요.', options: [
            { en: 'Great. See you on Saturday!', ok: true },
            { en: 'Great. See you Saturday on!', ok: false, why: '전치사 위치가 틀렸어요.' },
            { en: 'Great. You see me Saturday.', ok: false, why: '작별 인사가 되지 않아요.' },
          ],
        },
        { who: 'them', en: 'See you then!', ko: '그때 봐!' },
      ],
    },
    {
      id: 's12',
      title: '직장 스몰토크',
      emoji: '💼',
      place: '사무실 휴게실',
      partner: { name: '동료', emoji: '🧑‍💻' },
      intro: '주말 인사 → 근황 → 커피 제안',
      turns: [
        { who: 'them', en: 'Morning! How was your weekend?', ko: '좋은 아침! 주말 어떻게 보냈어?' },
        {
          who: 'me', cue: '좋았고 토요일에 등산했다고 말하세요.', options: [
            { en: 'It was good. I went hiking on Saturday.', ok: true },
            { en: 'It was good. I go hiking Saturday.', ok: false, why: '과거 일은 went로 말해요.' },
            { en: 'Good. Hiking is me Saturday.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: "Nice! How's the new project going?", ko: '좋았겠다! 새 프로젝트는 어때?' },
        {
          who: 'me', cue: '잘 되지만 꽤 바쁘다고 말하세요.', options: [
            { en: "It's going well, but I've been pretty busy.", ok: true },
            { en: 'It goes well, but I am busy pretty.', ok: false, why: '어순과 시제가 어색해요.' },
            { en: 'Well going, busy is it.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: 'Let me know if you need a hand.', ko: '도울 일 있으면 말해.' },
        {
          who: 'me', cue: '고맙다고 말하세요.', options: [
            { en: 'Thanks, I appreciate it.', ok: true },
            { en: 'Thanks, I need hand you.', ok: false, why: '의미가 뒤바뀌었어요.' },
            { en: 'You appreciate thanks.', ok: false, why: '주어가 뒤바뀌었어요.' },
          ],
        },
        { who: 'them', en: 'Want to grab a coffee?', ko: '커피 한잔할래?' },
        {
          who: 'me', cue: '좋다고 답하세요.', options: [
            { en: "Sure, I'd love one.", ok: true },
            { en: 'Sure, I love grab.', ok: false, why: '동사가 겹쳐 어색해요.' },
            { en: 'Coffee loves me.', ok: false, why: '의미가 통하지 않아요.' },
          ],
        },
        { who: 'them', en: "Great, let's go.", ko: '좋아, 가자.' },
      ],
    },
  ];

  global.DL_PATTERNS = PATTERNS;
  global.DL_LINKING = LINKING;
  global.DL_REDUCTIONS = REDUCTION_POOL;
  global.DL_SCENARIOS = SCENARIOS;
})(window);
