/* 오늘의 회화 — 시중이와 나눈 대화만 모아 둔 유닛
 * 앱(app.js v3)이 이 파일을 그대로 읽어 홈 '대화 복습' 목록에 날짜 최신순으로 보여 줍니다.
 * date 값으로 순서를 잡고, 같은 날짜면 파일 아래쪽 유닛이 먼저 나옵니다.
 */
(function (global) {
  global.DL_APP_UNITS = [
    {
      id: 'ai-1128',
      date: '2026-11-28',
      title: 'Unit · 첫 통화 회화 (11월 28일)',
      subtitle: '아구찜 점심 수다 · 첫 만남 인사 미션',
      emoji: '☎️',
      color: 'blue',
      custom: true,
      lessons: [
        {
          id: 'ai-1128-l1',
          title: '점심 아구찜 수다',
          emoji: '🍲',
          intro: '첫 통화에서 점심 이야기로 시작했어요. 그날 제가 한 문장을 원어민 표현으로 고쳐 다시 말해요.',
          phrases: [
            { en: 'You talk too much.', ko: '너 말이 너무 많아.', pron: "talk은 '토크', too much는 '투 머치'." },
            { en: 'Ask me a question.', ko: '나한테 질문해 봐.', pron: "question은 '퀘스천'." },
            { en: "I'm going to a restaurant with my husband.", ko: '남편이랑 식당에 갈 거야.', pron: "restaurant는 '레스토랑'." },
            { en: 'I love spicy food.', ko: '나 매운 음식 좋아해.', pron: "spicy는 '스파이시'." },
            { en: 'Why do you think so?', ko: '왜 그렇게 생각해?', pron: "think so는 '띵크 소'." },
            { en: 'Do you eat anything?', ko: '너는 뭐 먹어?', pron: "anything은 '애니띵'." },
          ],
          questions: [
            { type: 'assemble', ko: '너 말이 너무 많아.', en: 'You talk too much.', tip: "말을 많이 한다는 talk가 동사예요. 'too much talker'라고는 하지 않아요.", pron: "too much는 '투 머치'로 붙여서." },
            { type: 'assemble', ko: '나한테 질문해 봐.', en: 'Ask me a question.', tip: '부탁할 때는 동사원형 Ask로 시작하고, question 앞에 a를 붙여요.', pron: "question은 '퀘스천'." },
            { type: 'assemble', ko: '남편이랑 식당에 갈 거야.', en: "I'm going to a restaurant with my husband.", tip: 'restaurant는 셀 수 있는 명사라 a restaurant로 써요. 함께 가는 사람은 with로 붙여요.', pron: "restaurant는 '레스토랑'." },
            {
              type: 'blank',
              sentence: 'I love ___ food.',
              ko: '나 매운 음식 좋아해.',
              options: ['spicy', 'spice', 'spicying', 'spiced'],
              answer: 0,
              explain: "매운 맛은 spicy. spice는 '양념'이라 음식 앞에 그대로 쓰지 않아요.",
            },
            {
              type: 'blank',
              sentence: 'Do you ___ anything?',
              ko: '너는 뭐 먹어?',
              options: ['eat', 'eating', 'ate', 'eats'],
              answer: 0,
              explain: 'Do you 뒤에는 동사원형 eat이 와요.',
            },
            {
              type: 'listen',
              en: 'Why do you think so?',
              ko: '왜 그렇게 생각해?',
              options: ['Why do you think so?', 'Why are you thinking about?', 'What do you think about?', 'Why you think so?'],
              answer: 0,
              explain: '상대 생각을 물을 때는 Why do you think so?라고 해요.',
            },
            {
              type: 'choice',
              prompt: "'나한테 질문해 봐'에 맞는 문장은?",
              options: ['Ask me a question.', 'Question for me.', 'Ask a question to me.', 'Ask me question.'],
              answer: 0,
              explain: 'Ask me a question.이 자연스러워요. Ask 다음에 누구에게인지 me를 넣어요.',
            },
            { type: 'shadow', en: 'I love spicy food!', ko: '나 매운 음식 좋아해!', pron: "spicy food는 '스파이시 푸드'로 붙여서." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'Ask me a ___.',
              ko: '질문',
              answer: 'question',
              hint: 'q로 시작 · 8글자',
              tts: 'question',
              tip: "question은 q-u-e-s-t-i-o-n. '퀘스천'으로 읽어요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '나 매운 음식 좋아해.',
              answer: 'I love spicy food.',
              hint: 'I로 시작 · 4단어',
              tts: 'I love spicy food.',
              tip: 'spice가 아니라 형용사 spicy를 써요. 음식은 food.',
            },
          ],
        },
        {
          id: 'ai-1128-l2',
          title: '첫 만남 인사',
          emoji: '🤝',
          intro: 'Daily Lingo 첫 미션으로 만난 첫 만남 인사예요. 이름과 출신을 묻고 답해요.',
          phrases: [
            { en: 'Nice to meet you.', ko: '만나서 반가워요.' },
            { en: 'Nice to meet you too.', ko: '저도 만나서 반가워요.' },
            { en: "I'm from Korea.", ko: '저는 한국에서 왔어요.' },
            { en: 'My name is Jini.', ko: '내 이름은 지니예요.' },
            { en: "What's your name?", ko: '이름이 뭐예요?' },
            { en: 'Where are you from?', ko: '어디서 오셨어요?' },
          ],
          questions: [
            { type: 'assemble', ko: '만나서 반가워요.', en: 'Nice to meet you.', tip: '처음 만났을 때는 Nice to meet you. 한 문장으로 끝내요.', pron: "Nice to는 '나이스 투'로 붙여서." },
            { type: 'assemble', ko: '저는 한국에서 왔어요.', en: "I'm from Korea.", tip: "출신은 I'm from + 나라. from을 꼭 넣어요.", pron: "from Korea는 '프롬 코리아'." },
            { type: 'assemble', ko: '어디서 오셨어요?', en: 'Where are you from?', tip: '출신을 묻는 기본 문장이에요. Where are you from?', pron: "Where are는 '웨어 아'처럼." },
            {
              type: 'blank',
              sentence: 'Nice to ___ you.',
              ko: '만나서 반가워요.',
              options: ['meet', 'meeting', 'met', 'meets'],
              answer: 0,
              explain: 'Nice to 뒤에는 동사원형 meet이 와요.',
            },
            {
              type: 'blank',
              sentence: 'My name ___ Jini.',
              ko: '내 이름은 지니예요.',
              options: ['is', 'am', 'are', 'be'],
              answer: 0,
              explain: 'My name은 3인칭 단수라 is를 써요. I am이 아니라 My name is예요.',
            },
            {
              type: 'listen',
              en: 'Where are you from?',
              ko: '어디서 오셨어요?',
              options: ['Where are you from?', "What's your name?", 'Where do you live?', 'How are you?'],
              answer: 0,
              explain: 'from이 들리면 출신을 묻는 말이에요.',
            },
            {
              type: 'choice',
              prompt: "'이름이 뭐예요?'에 맞는 문장은?",
              options: ["What's your name?", 'What is you name?', 'How is your name?', 'Where is your name?'],
              answer: 0,
              explain: "your 다음에 name. What is your name?을 줄인 말이 What's your name?이에요.",
            },
            { type: 'shadow', en: "Nice to meet you. I'm from Korea.", ko: '만나서 반가워요. 저는 한국에서 왔어요.', pron: "두 문장을 한 호흡에 '나이스 투 미트 유, 아임 프롬 코리아'로." },
            { type: 'shadow', en: "What's your name?", ko: '이름이 뭐예요?', pron: "What's your는 '왓츠 유어'로 붙여서." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: "What's your ___?",
              ko: '이름',
              answer: 'name',
              hint: 'n으로 시작 · 4글자',
              tts: 'name',
              tip: "name은 n-a-m-e. '네임'으로 읽어요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '저는 한국에서 왔어요.',
              answer: "I'm from Korea.",
              hint: "I'm으로 시작 · 3단어",
              tts: "I'm from Korea.",
              tip: "I am from Korea.를 줄여 I'm from Korea.라고 해요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '저도 만나서 반가워요.',
              answer: 'Nice to meet you too.',
              hint: 'Nice로 시작 · 5단어',
              tts: 'Nice to meet you too.',
              tip: '받아칠 때는 문장 끝에 too를 붙여요.',
            },
          ],
        },
      ],
    },
    {
      id: 'ai-1129',
      date: '2026-11-29',
      title: 'Unit · 나를 소개하는 말 (11월 29일)',
      subtitle: "가족 소개 · I'm a shopper · 쇼핑 이야기",
      emoji: '🥝',
      color: 'green',
      custom: true,
      lessons: [
        {
          id: 'ai-1129-l1',
          title: '가족 소개하기',
          emoji: '👨‍👩‍👧',
          intro: '키위새 72문장으로 나를 소개한 날이에요. 형제 순서와 닮은 사람을 말해요.',
          phrases: [
            { en: "I'm the middle child.", ko: '나는 둘째야.' },
            { en: "I'm the oldest.", ko: '나는 첫째야.' },
            { en: "I'm the youngest.", ko: '나는 막내야.' },
            { en: "I'm an only child.", ko: '나는 외동이야.' },
            { en: 'I take after my mom.', ko: '난 엄마 닮았어.' },
            { en: 'I have one sister.', ko: '나는 자매가 한 명 있어.' },
          ],
          questions: [
            { type: 'assemble', ko: '나는 둘째야.', en: "I'm the middle child.", tip: '형제 순서는 the middle child(둘째) · the oldest(첫째) · the youngest(막내)로 말해요.', pron: "middle은 '미들'." },
            { type: 'assemble', ko: '난 엄마 닮았어.', en: 'I take after my mom.', tip: '닮았다는 take after. after를 꼭 붙여요.', pron: "take after는 '테이크 애프터'." },
            {
              type: 'blank',
              sentence: 'I ___ after my mom.',
              ko: '난 엄마 닮았어.',
              options: ['take', 'took', 'takes', 'taking'],
              answer: 0,
              explain: '지금 내 모습을 말하니 현재형 take를 써요.',
            },
            {
              type: 'blank',
              sentence: 'I have ___ sister.',
              ko: '나는 자매가 한 명 있어.',
              options: ['one', 'a', 'an', 'the'],
              answer: 0,
              explain: "몇 명인지 세어 말할 때는 one을 써요. '한 명'을 강조해요.",
            },
            {
              type: 'blank',
              sentence: "I'm ___ only child.",
              ko: '나는 외동이야.',
              options: ['an', 'a', 'the', 'one'],
              answer: 0,
              explain: 'only child 앞에는 모음 소리라 an을 붙여요.',
            },
            {
              type: 'listen',
              en: 'I take after my mom.',
              ko: '난 엄마 닮았어.',
              options: ['I take after my mom.', 'I take off my mom.', 'I look my mom.', 'I am from my mom.'],
              answer: 0,
              explain: 'take after가 들리면 닮았다는 뜻이에요.',
            },
            {
              type: 'choice',
              prompt: "'나는 막내야'에 맞는 문장은?",
              options: ["I'm the youngest.", "I'm the oldest.", "I'm the middle child.", "I'm an only child."],
              answer: 0,
              explain: '막내는 the youngest예요. youngest는 young에 est를 붙인 최상급이에요.',
            },
            { type: 'shadow', en: 'I have one sister.', ko: '나는 자매가 한 명 있어.', pron: "one sister는 '원 시스터'로 붙여서." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: "I'm the middle ___.",
              ko: '아이',
              answer: 'child',
              hint: 'c로 시작 · 5글자',
              tts: 'child',
              tip: 'child는 c-h-i-l-d. 복수는 children이에요.',
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '나는 첫째야.',
              answer: "I'm the oldest.",
              hint: "I'm으로 시작 · 3단어",
              tts: "I'm the oldest.",
              tip: "oldest는 '올디스트'. 첫째는 I'm the oldest.예요.",
            },
          ],
        },
        {
          id: 'ai-1129-l2',
          title: '쇼핑과 내 취향',
          emoji: '🛍️',
          intro: '내 취향을 짧게 말하는 문장들이에요. 쇼핑 이야기로 길게 이어 갔어요.',
          phrases: [
            { en: "I'm a shopper.", ko: '나 쇼핑 진짜 좋아해.' },
            { en: "I'm iffy on it.", ko: '애매한데, 미심쩍어.' },
            { en: 'I got the ick.', ko: '정이 뚝 떨어졌어.' },
            { en: 'Online shopping is very convenient.', ko: '온라인 쇼핑은 아주 편해.' },
            { en: "I can't stop online shopping.", ko: '온라인 쇼핑을 멈출 수가 없어.' },
            { en: 'Hold on.', ko: '잠깐만.' },
          ],
          questions: [
            { type: 'assemble', ko: '나 쇼핑 진짜 좋아해.', en: "I'm a shopper.", tip: "쇼핑을 좋아하는 사람은 I'm a shopper. 한 마디로 말해요.", pron: "shopper는 '쇼퍼'." },
            { type: 'assemble', ko: '온라인 쇼핑은 아주 편해.', en: 'Online shopping is very convenient.', tip: "주어가 Online shopping이라 동사는 is. convenient는 '편리한'.", pron: "convenient는 '컨비니언트'." },
            {
              type: 'blank',
              sentence: "I'm ___ on it.",
              ko: '애매한데, 미심쩍어.',
              options: ['iffy', 'if', 'iffied', 'offy'],
              answer: 0,
              explain: "iffy는 '애매한'. I'm iffy on it.처럼 on을 붙여요.",
            },
            {
              type: 'blank',
              sentence: "I can't ___ online shopping.",
              ko: '온라인 쇼핑을 멈출 수가 없어.',
              options: ['stop', 'stops', 'stopped', 'stopping'],
              answer: 0,
              explain: "can't 뒤에는 동사원형 stop이 와요.",
            },
            {
              type: 'listen',
              en: "I'm a shopper.",
              ko: '나 쇼핑 진짜 좋아해.',
              options: ["I'm a shopper.", "I'm a shopping.", 'I like shop.', "I'm shopper."],
              answer: 0,
              explain: 'a shopper로 사람을 말해요. a를 빼먹지 않아요.',
            },
            {
              type: 'choice',
              prompt: "'정이 뚝 떨어졌어'에 맞는 표현은?",
              options: ['I got the ick.', 'I got the kick.', 'I have the ick.', 'I get ick.'],
              answer: 0,
              explain: '요즘 회화에서 쓰는 말로 I got the ick.이라고 해요.',
            },
            { type: 'shadow', en: "I can't stop online shopping.", ko: '온라인 쇼핑을 멈출 수가 없어.', pron: "can't stop은 '캔 스탑'으로 붙여서." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'Online shopping is very ___.',
              ko: '편리한',
              answer: 'convenient',
              hint: 'c로 시작 · 10글자',
              tts: 'convenient',
              tip: "convenient는 c-o-n-v-e-n-i-e-n-t. '컨비니언트'.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '나 쇼핑 진짜 좋아해.',
              answer: "I'm a shopper.",
              hint: "I'm으로 시작 · 3단어",
              tts: "I'm a shopper.",
              tip: "shopper는 '쇼핑하는 사람'. 사람 앞에는 a를 붙여요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '잠깐만.',
              answer: 'Hold on.',
              hint: 'Hold로 시작 · 2단어',
              tts: 'Hold on.',
              tip: "전화에서 '잠깐만'은 Hold on.이에요.",
            },
          ],
        },
      ],
    },
    {
      id: 'ai-1130',
      date: '2026-11-30',
      title: 'Unit · 아침 통화와 소파 수다 (11월 30일)',
      subtitle: "I get up at 4 a.m. · I'm addicted to shorts · We keep doing the same thing",
      emoji: '🛋️',
      color: 'orange',
      custom: true,
      lessons: [
        {
          id: 'ai-1130-l1',
          title: '첫 만남 다시 · 커피',
          emoji: '☕',
          intro: '아침 미션으로 첫 만남 인사를 한 번 더 하고, 지금 마시는 커피를 말했어요.',
          phrases: [
            { en: "Let's start.", ko: '시작해요.' },
            { en: 'Repeat, please.', ko: '다시 말해 주세요.' },
            { en: "I'm drinking coffee right now.", ko: '지금 커피 마시고 있어요.' },
            { en: "Nice to meet you. I'm from Korea.", ko: '만나서 반가워요. 저는 한국에서 왔어요.' },
            { en: 'My name is Jin.', ko: '내 이름은 진이에요.' },
          ],
          questions: [
            { type: 'assemble', ko: '다시 말해 주세요.', en: 'Repeat, please.', tip: '못 알아들었을 때는 Repeat, please. 한 마디면 돼요.', pron: "repeat는 '리피트'." },
            { type: 'assemble', ko: '지금 커피 마시고 있어요.', en: "I'm drinking coffee right now.", tip: "지금 하고 있는 일은 be + -ing. right now를 붙이면 '바로 지금'.", pron: "drinking은 '드링킹'." },
            {
              type: 'blank',
              sentence: "I'm ___ coffee right now.",
              ko: '지금 커피 마시고 있어요.',
              options: ['drinking', 'drink', 'drank', 'drinks'],
              answer: 0,
              explain: 'be동사 뒤에는 -ing 형태가 와요.',
            },
            {
              type: 'blank',
              sentence: 'Repeat, ___.',
              ko: '다시 말해 주세요.',
              options: ['please', 'plz', 'you', 'again'],
              answer: 0,
              explain: '부탁할 때 문장 끝에 please를 붙여요.',
            },
            {
              type: 'listen',
              en: "I'm drinking coffee right now.",
              ko: '지금 커피 마시고 있어요.',
              options: ["I'm drinking coffee right now.", 'I drink coffee.', 'I drank coffee.', 'I like coffee.'],
              answer: 0,
              explain: 'drinking이 들리면 지금 마시는 중이라는 뜻이에요.',
            },
            {
              type: 'choice',
              prompt: "'시작해요'에 맞는 말은?",
              options: ["Let's start.", "Let's starting.", 'Let start.', "Let's started."],
              answer: 0,
              explain: "Let's 뒤에는 동사원형 start를 써요.",
            },
            { type: 'shadow', en: "Nice to meet you. I'm from Korea.", ko: '만나서 반가워요. 저는 한국에서 왔어요.', pron: '두 문장을 한 호흡에 이어서.' },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '다시 말해 주세요.',
              answer: 'Repeat, please.',
              hint: 'Repeat로 시작 · 3단어',
              tts: 'Repeat, please.',
              tip: 'please를 뒤에 붙이면 부드러운 부탁이 돼요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'My name is ___.',
              ko: '진',
              answer: 'Jin',
              hint: 'J로 시작 · 3글자',
              tts: 'Jin',
              tip: '이름 첫 글자는 대문자로 써요.',
            },
          ],
        },
        {
          id: 'ai-1130-l2',
          title: '아침 루틴 이야기',
          emoji: '🌅',
          intro: '새벽 기상부터 산책, 아침 식사, 자기 전 습관까지 10분 동안 이야기했어요.',
          phrases: [
            { en: 'I get up at 4 a.m.', ko: '나는 새벽 4시에 일어나.' },
            { en: 'I sleep very well.', ko: '나는 잠을 아주 잘 자.' },
            { en: 'I was so tired yesterday.', ko: '나 어제 너무 피곤했어.' },
            { en: 'My dog is big and female.', ko: '우리 개는 크고 암컷이야.' },
            { en: "I'm addicted to shorts.", ko: '나는 쇼츠에 중독됐어.' },
            { en: 'Something came up.', ko: '갑자기 볼 일이 생겼어.' },
            { en: "I'm all done.", ko: '다 끝났어.' },
          ],
          questions: [
            { type: 'assemble', ko: '나는 새벽 4시에 일어나.', en: 'I get up at 4 a.m.', tip: "시간 앞에는 at. get up은 '일어나다'.", pron: "get up at은 '겟 업 앳'으로 붙여서." },
            { type: 'assemble', ko: '나는 잠을 아주 잘 자.', en: 'I sleep very well.', tip: '동사를 꾸밀 때는 good이 아니라 부사 well을 써요.', pron: "sleep very well은 '슬립 베리 웰'." },
            { type: 'assemble', ko: '나 어제 너무 피곤했어.', en: 'I was so tired yesterday.', tip: '어제 일이라 be동사도 과거형 was. yesterday를 붙여요.', pron: "tired는 '타이어드'." },
            {
              type: 'blank',
              sentence: 'I get up ___ 4 a.m.',
              ko: '나는 새벽 4시에 일어나.',
              options: ['at', 'on', 'in', 'to'],
              answer: 0,
              explain: '시간 앞에는 at을 써요. 요일 앞에는 on이에요.',
            },
            {
              type: 'blank',
              sentence: "I'm addicted ___ shorts.",
              ko: '나는 쇼츠에 중독됐어.',
              options: ['to', 'at', 'in', 'for'],
              answer: 0,
              explain: "be addicted to ~ 세트로 외워요. '~에 중독되다'.",
            },
            {
              type: 'listen',
              en: 'I was so tired yesterday.',
              ko: '나 어제 너무 피곤했어.',
              options: ['I was so tired yesterday.', 'I am so tired.', 'I was so happy yesterday.', 'I slept yesterday.'],
              answer: 0,
              explain: 'was와 tired가 같이 들려요.',
            },
            {
              type: 'choice',
              prompt: "'갑자기 볼 일이 생겼어'에 맞는 말은?",
              options: ['Something came up.', 'I have something came up.', 'Something is up.', 'Something come up.'],
              answer: 0,
              explain: 'Something came up. 한 문장으로 끝내요. I have는 붙이지 않아요.',
            },
            { type: 'shadow', en: "I'm addicted to shorts.", ko: '나는 쇼츠에 중독됐어.', pron: "addicted는 '어딕티드', shorts는 '쇼-츠'." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'I sleep very ___.',
              ko: '아주 잘',
              answer: 'well',
              hint: 'w로 시작 · 4글자',
              tts: 'well',
              tip: 'good이 아니라 부사 well. 동사 sleep을 꾸며요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: "I'm all ___.",
              ko: '끝났어',
              answer: 'done',
              hint: 'd로 시작 · 4글자',
              tts: 'done',
              tip: "I'm all done.은 '다 끝났어'라는 뜻이에요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '나는 쇼츠에 중독됐어.',
              answer: "I'm addicted to shorts.",
              hint: "I'm으로 시작 · 4단어",
              tts: "I'm addicted to shorts.",
              tip: 'addicted 뒤에 to를 붙여요. shorts는 늘 복수로 써요.',
            },
          ],
        },
        {
          id: 'ai-1130-l3',
          title: '소파와 TV 쇼 수다',
          emoji: '📺',
          intro: '같은 주제가 지루하다고 해서 새 대화로 바꾼 날이에요. 소파 이야기와 TV 프로그램 이야기를 했어요.',
          phrases: [
            { en: 'We keep doing the same thing.', ko: '우리 계속 같은 것만 하고 있어.' },
            { en: "Let's do something different.", ko: '다른 거 하자.' },
            { en: 'My sofa is brown and comfortable.', ko: '내 소파는 갈색이고 편해.' },
            { en: 'I like TV shows.', ko: '나는 TV 프로그램을 좋아해.' },
            { en: 'I like him because he is smart.', ko: '그가 똑똑해서 좋아.' },
          ],
          questions: [
            { type: 'assemble', ko: '우리 계속 같은 것만 하고 있어.', en: 'We keep doing the same thing.', tip: "keep 뒤에는 -ing. keep doing은 '계속 하다'.", pron: "keep doing은 '킵 두잉'." },
            { type: 'assemble', ko: '내 소파는 갈색이고 편해.', en: 'My sofa is brown and comfortable.', tip: "sofa(소파)와 soap(비누) 발음을 구분해요. sofa는 '소-파'.", pron: "comfortable은 '컴퍼터블'." },
            { type: 'assemble', ko: '그가 똑똑해서 좋아.', en: 'I like him because he is smart.', tip: '사람을 받을 때는 him. 이유는 because로 이어요.', pron: "because는 '비코즈'." },
            {
              type: 'blank',
              sentence: 'My sofa is brown and ___.',
              ko: '내 소파는 갈색이고 편해.',
              options: ['comfortable', 'comfort', 'comfortably', 'comforting'],
              answer: 0,
              explain: 'be동사 뒤에는 형용사 comfortable이 와요.',
            },
            {
              type: 'blank',
              sentence: 'We keep ___ the same thing.',
              ko: '우리 계속 같은 것만 하고 있어.',
              options: ['doing', 'do', 'did', 'does'],
              answer: 0,
              explain: 'keep 뒤에는 -ing 형태가 와요.',
            },
            {
              type: 'listen',
              en: 'I like him because he is smart.',
              ko: '그가 똑똑해서 좋아.',
              options: ['I like him because he is smart.', 'I like he is smart.', 'I like him and smart.', 'He likes me because I am smart.'],
              answer: 0,
              explain: 'him과 because가 들려요.',
            },
            {
              type: 'choice',
              prompt: "'다른 거 하자'에 맞는 말은?",
              options: ["Let's do something different.", "Let's do same thing.", "Let's different.", 'We do something different.'],
              answer: 0,
              explain: "Let's 다음에 동사원형 do. different를 붙여 '다른 것'을 말해요.",
            },
            { type: 'shadow', en: 'We keep doing the same thing.', ko: '우리 계속 같은 것만 하고 있어.', pron: "same thing은 '세임 띵'으로 붙여서." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'My sofa is brown and ___.',
              ko: '편한',
              answer: 'comfortable',
              hint: 'c로 시작 · 11글자',
              tts: 'comfortable',
              tip: "comfortable은 c-o-m-f-o-r-t-a-b-l-e. '컴퍼터블'로 읽어요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '나는 TV 프로그램을 좋아해.',
              answer: 'I like TV shows.',
              hint: 'I로 시작 · 4단어',
              tts: 'I like TV shows.',
              tip: 'show에 s를 붙여 shows(프로그램들)로 말해요.',
            },
          ],
        },
      ],
    },
    {
      id: 'ai-1201',
      date: '2026-12-01',
      title: 'Unit · 12월 1일 통화 회화 (12월 1일)',
      subtitle: '감정과 관계 · 약속 잡기 · 산책과 언니 방문 · 공항 마중 전',
      emoji: '🗓️',
      color: 'teal',
      custom: true,
      lessons: [
        {
          id: 'ai-1201-l1',
          title: '감정과 관계 통화',
          emoji: '💬',
          intro: '키위새 감정과 관계 표현으로 통화했어요. 오해하지 말라는 말부터 시비 걸 때의 말까지 익혀요.',
          phrases: [
            { en: "Don't get me wrong.", ko: '오해하지 마.' },
            { en: 'No offense.', ko: '기분 나쁘게 듣지 마.' },
            { en: 'What brought you here?', ko: '여긴 어쩐 일이야?' },
            { en: 'Why are you coming at me?', ko: '너 왜 나한테 시비야?' },
            { en: 'Come over for dinner.', ko: '저녁 먹으러 와.' },
            { en: 'No hard feelings.', ko: '서운한 감정 없어.' },
          ],
          questions: [
            { type: 'assemble', ko: '오해하지 마.', en: "Don't get me wrong.", tip: "wrong은 '잘못된'. get me wrong은 '나를 잘못 이해하다'. 대화에서 자주 써요.", pron: "wrong은 w를 소리 내지 않아 '롱'." },
            { type: 'assemble', ko: '저녁 먹으러 와.', en: 'Come over for dinner.', tip: '상대가 우리 쪽으로 올 때는 come over. dinner 앞에는 for.', pron: "come over는 '컴 오버'." },
            { type: 'assemble', ko: '여긴 어쩐 일이야?', en: 'What brought you here?', tip: "'무엇이 너를 여기로 데려왔니'라는 틀이에요. brought는 bring의 과거형.", pron: "brought는 '브로트'." },
            {
              type: 'blank',
              sentence: '___ hard feelings.',
              ko: '서운한 감정 없어.',
              options: ['No', 'Not', 'None', 'Never'],
              answer: 0,
              explain: 'No hard feelings.는 굳어진 표현이라 No로 시작해요.',
            },
            {
              type: 'blank',
              sentence: 'Come ___ for dinner.',
              ko: '저녁 먹으러 와.',
              options: ['over', 'to', 'in', 'up'],
              answer: 0,
              explain: "come over는 '우리 집 쪽으로 와'라는 뜻이에요.",
            },
            {
              type: 'listen',
              en: 'What brought you here?',
              ko: '여긴 어쩐 일이야?',
              options: ['What brought you here?', 'What brings you home?', 'Why you are here?', 'Where are you going?'],
              answer: 0,
              explain: 'brought you here가 들려요.',
            },
            {
              type: 'choice',
              prompt: "'기분 나쁘게 듣지 마'에 맞는 말은?",
              options: ['No offense.', 'No offends.', "Don't offense.", 'Not offense.'],
              answer: 0,
              explain: 'No offense.는 짧게 던지는 말이에요.',
            },
            { type: 'shadow', en: "Don't get me wrong.", ko: '오해하지 마.', pron: "get me는 '겟 미'로 붙여서." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: "Don't get me ___.",
              ko: '잘못',
              answer: 'wrong',
              hint: 'w로 시작 · 5글자',
              tts: 'wrong',
              tip: "wrong의 w는 소리 내지 않아 '롱'으로 읽어요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '저녁 먹으러 와.',
              answer: 'Come over for dinner.',
              hint: 'Come으로 시작 · 4단어',
              tts: 'Come over for dinner.',
              tip: 'over와 for를 다 넣어야 뜻이 통해요.',
            },
          ],
        },
        {
          id: 'ai-1201-l2',
          title: '시간과 요일 정하기',
          emoji: '⏰',
          intro: '두 번의 미션 통화로 약속 시간을 잡았어요. 오전·오후 표시와 on·at을 정리해요.',
          phrases: [
            { en: 'Are you free tomorrow?', ko: '내일 시간 있어?' },
            { en: 'That works for me.', ko: '나는 괜찮아.' },
            { en: 'Can we meet a little later?', ko: '조금 늦게 만날 수 있을까?' },
            { en: "Sorry, next week doesn't work for me.", ko: '미안, 다음 주는 나는 어려워.' },
            { en: "I'm free at 3 p.m. tomorrow.", ko: '내일 오후 3시에 시간 돼.' },
            { en: "Let's meet at the station at six.", ko: '6시에 역에서 만나요.' },
            { en: 'Any time after six is fine.', ko: '6시 이후면 아무 때나 괜찮아요.' },
          ],
          questions: [
            { type: 'assemble', ko: '내일 시간 있어?', en: 'Are you free tomorrow?', tip: '시간이 있다는 free. Are you free + 언제를 붙여요.', pron: "free는 '프리'." },
            { type: 'assemble', ko: '나는 괜찮아.', en: 'That works for me.', tip: '약속이 나에게 맞는다는 works for me. 회화에서 자주 써요.', pron: "works for me는 '웍스 포 미'." },
            { type: 'assemble', ko: '조금 늦게 만날 수 있을까?', en: 'Can we meet a little later?', tip: "later는 '나중에'. a little을 붙이면 '조금'.", pron: "later는 '레이러'." },
            {
              type: 'blank',
              sentence: '___ you free tomorrow?',
              ko: '내일 시간 있어?',
              options: ['Are', 'Do', 'Is', 'Will'],
              answer: 0,
              explain: '주어가 you라 be동사 Are로 시작해요.',
            },
            {
              type: 'blank',
              sentence: 'That works ___ me.',
              ko: '나는 괜찮아.',
              options: ['for', 'to', 'with', 'at'],
              answer: 0,
              explain: 'works for me가 굳어진 표현이에요.',
            },
            {
              type: 'listen',
              en: 'Any time after six is fine.',
              ko: '6시 이후면 아무 때나 괜찮아요.',
              options: ['Any time after six is fine.', 'Any time before six is fine.', 'Six time is fine.', 'Any time is six fine.'],
              answer: 0,
              explain: 'after six가 들리면 6시 이후라는 뜻이에요.',
            },
            {
              type: 'choice',
              prompt: "'금요일 오후 3시는 어때요?'에 맞는 문장은?",
              ko: '금요일 오후 3시는 어때요?',
              options: ['How about Friday at three p.m.?', 'How about Friday on three p.m.?', 'How is Friday at three a.m.?', 'How about at Friday three p.m.?'],
              answer: 0,
              explain: '시간 앞에는 at, 오후는 p.m.이에요. 요일이 나와도 시간에는 at을 써요.',
            },
            { type: 'shadow', en: "Let's meet at the station at six.", ko: '6시에 역에서 만나요.', pron: 'at the station at six — 장소 다음에 시간을 붙여요.' },
            { type: 'shadow', en: "I'm free at 3 p.m. tomorrow.", ko: '내일 오후 3시에 시간 돼.', pron: "p.m.은 '피 엠'으로 또박또박." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 말을 직접 써 보세요.',
              sentence: "I'm free at 3 ___ tomorrow.",
              ko: '오후',
              answer: 'p.m.',
              hint: 'p로 시작 · 마침표 포함',
              tts: 'p.m.',
              tip: '오전은 a.m., 오후는 p.m.이에요. 마침표를 빼먹지 않아요.',
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '6시에 역에서 만나요.',
              answer: "Let's meet at the station at six.",
              hint: "Let's로 시작 · 7단어",
              tts: "Let's meet at the station at six.",
              tip: '장소(at the station) 다음에 시간(at six)을 붙여요.',
            },
          ],
        },
        {
          id: 'ai-1201-l3',
          title: '산책 · 쇼츠 · 언니 방문',
          emoji: '🌊',
          intro: '10분 수다에서 산책과 언니 방문, 저녁 횟집 이야기까지 했어요. 그날 제가 고친 문장을 그대로 다시 말해요.',
          phrases: [
            { en: 'I took a walk with my dog.', ko: '나는 강아지랑 산책했어.' },
            { en: 'I feel refreshed after my walk.', ko: '산책하고 나면 상쾌해.' },
            { en: 'I go there every single day.', ko: '나는 거기 매일 가.' },
            { en: "I'm addicted to shorts.", ko: '나는 쇼츠에 중독됐어.' },
            { en: 'I like having guests.', ko: '나는 손님 오는 게 좋아.' },
            { en: 'My sister is coming today.', ko: '오늘 언니가 와.' },
            { en: 'She will stay at my home.', ko: '언니가 우리 집에서 묵을 거야.' },
            { en: 'We will go to a sashimi restaurant.', ko: '우리 횟집에 갈 거야.' },
            { en: "Let's take a break right now.", ko: '지금 잠깐 쉬자.' },
          ],
          questions: [
            { type: 'assemble', ko: '나는 강아지랑 산책했어.', en: 'I took a walk with my dog.', tip: '산책은 work가 아니라 walk. take a walk로 말해요.', pron: "walk는 '워크'." },
            { type: 'assemble', ko: '산책하고 나면 상쾌해.', en: 'I feel refreshed after my walk.', tip: '상쾌하다는 refreshed. after my walk를 붙여요.', pron: "refreshed는 '리프레시드'." },
            { type: 'assemble', ko: '나는 손님 오는 게 좋아.', en: 'I like having guests.', tip: '손님은 guest, 여러 명이니 guests. like 뒤에는 -ing.', pron: "guests는 '게스츠'." },
            { type: 'assemble', ko: '오늘 언니가 와.', en: 'My sister is coming today.', tip: '오고 있는 중이라 is coming. today를 붙여요.', pron: "coming은 '커밍'." },
            {
              type: 'blank',
              sentence: 'I ___ a walk with my dog.',
              ko: '나는 강아지랑 산책했어.',
              options: ['took', 'take', 'taken', 'takes'],
              answer: 0,
              explain: '이미 한 일이라 과거형 took을 써요.',
            },
            {
              type: 'blank',
              sentence: 'She will stay ___ my home.',
              ko: '언니가 우리 집에서 묵을 거야.',
              options: ['at', 'in', 'on', 'to'],
              answer: 0,
              explain: '집에 머문다는 stay at ~. sleep my home이라고 하지 않아요.',
            },
            {
              type: 'blank',
              sentence: 'I go ___ every single day.',
              ko: '나는 거기 매일 가.',
              options: ['there', 'to there', 'in there', 'at there'],
              answer: 0,
              explain: 'there 앞에는 to를 붙이지 않아요. I go there every single day.',
            },
            {
              type: 'listen',
              en: 'I feel refreshed after my walk.',
              ko: '산책하고 나면 상쾌해.',
              options: ['I feel refreshed after my walk.', 'I feel fresh after my walk.', 'I feel tired after my walk.', 'I walk after refreshed.'],
              answer: 0,
              explain: 'refreshed가 들리면 상쾌하다는 뜻이에요.',
            },
            {
              type: 'choice',
              prompt: "'우리 횟집에 갈 거야'에 맞는 문장은?",
              options: ['We will go to a sashimi restaurant.', 'We will go to sashimi restaurant.', 'We will go a sashimi restaurant.', 'We go to a sashimi restaurant yesterday.'],
              answer: 0,
              explain: 'restaurant 앞에 a를 붙여요. 횟집은 sashimi restaurant.',
            },
            { type: 'shadow', en: 'I go there every single day.', ko: '나는 거기 매일 가.', pron: "every single day는 '에브리 싱글 데이'로 또박또박." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'I feel ___ after my walk.',
              ko: '상쾌한',
              answer: 'refreshed',
              hint: 'r로 시작 · 9글자',
              tts: 'refreshed',
              tip: "fresh가 아니라 refreshed. '리프레시드'로 읽어요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '지금 잠깐 쉬자.',
              answer: "Let's take a break right now.",
              hint: "Let's로 시작 · 6단어",
              tts: "Let's take a break right now.",
              tip: 'take a break가 쉬다예요. right now는 지금 당장.',
            },
          ],
        },
        {
          id: 'ai-1201-l4',
          title: '공항 마중 전 오후 수다',
          emoji: '✈️',
          intro: '언니를 마중 가기 전 8분 수다예요. 운전, 6개월 만의 만남, 말이 안 나온다는 표현까지 했어요.',
          phrases: [
            { en: "She is coming at 5 o'clock.", ko: '언니는 5시에 와.' },
            { en: 'Driving makes me tired.', ko: '운전하면 피곤해져.' },
            { en: "It's been six months since I saw her.", ko: '그녀를 본 지 6개월 만이야.' },
            { en: 'Do you think so?', ko: '너도 그렇게 생각해?' },
            { en: "I don't believe it.", ko: '난 못 믿겠어.' },
            { en: "The words don't come out.", ko: '말이 잘 안 나와.' },
            { en: "It's thanks to you.", ko: '너 덕분이야.' },
            { en: 'So I called you.', ko: '그래서 너한테 전화했어.' },
          ],
          questions: [
            { type: 'assemble', ko: '운전하면 피곤해져.', en: 'Driving makes me tired.', tip: "make + 사람 + 형용사. '운전이 나를 피곤하게 해'라는 틀이에요.", pron: "driving은 '드라이빙'." },
            { type: 'assemble', ko: '그녀를 본 지 6개월 만이야.', en: "It's been six months since I saw her.", tip: "It's been + 기간 + since + 과거. '~한 지 몇 개월'을 이 틀로 말해요.", pron: "since는 '신스'." },
            { type: 'assemble', ko: '말이 잘 안 나와.', en: "The words don't come out.", tip: '주어는 내가 아니라 말(the words). come out을 꼭 붙여요.', pron: "come out은 '컴 아웃'." },
            { type: 'assemble', ko: '너 덕분이야.', en: "It's thanks to you.", tip: "thanks to는 '~ 덕분에'. 앞에 It's를 붙여요.", pron: "thanks to는 '땡스 투'." },
            {
              type: 'blank',
              sentence: 'Driving ___ me tired.',
              ko: '운전하면 피곤해져.',
              options: ['makes', 'make', 'made', 'making'],
              answer: 0,
              explain: '주어 Driving이 3인칭 단수라 makes를 써요.',
            },
            {
              type: 'blank',
              sentence: "It's been six months ___ I saw her.",
              ko: '그녀를 본 지 6개월 만이야.',
              options: ['since', 'for', 'from', 'ago'],
              answer: 0,
              explain: '과거의 한 시점부터 지금까지는 since를 써요.',
            },
            {
              type: 'blank',
              sentence: "The words don't ___ out.",
              ko: '말이 잘 안 나와.',
              options: ['come', 'came', 'coming', 'comes'],
              answer: 0,
              explain: "don't 뒤에는 동사원형 come이 와요.",
            },
            {
              type: 'listen',
              en: "It's thanks to you.",
              ko: '너 덕분이야.',
              options: ["It's thanks to you.", "It's thank you.", 'It is thanks you.', "It's thanks for you."],
              answer: 0,
              explain: 'thanks to you가 들려요.',
            },
            {
              type: 'choice',
              prompt: "'너도 그렇게 생각해?'에 맞는 문장은?",
              options: ['Do you think so?', 'Do you think about?', 'Are you think so?', 'You think so?'],
              answer: 0,
              explain: '생각을 물을 때는 Do you think so?예요.',
            },
            { type: 'shadow', en: "The words don't come out.", ko: '말이 잘 안 나와.', pron: "words는 '워즈', come out은 '컴 아웃'." },
            { type: 'shadow', en: "She is coming at 5 o'clock.", ko: '언니는 5시에 와.', pron: "o'clock은 '어클락'." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: "She is coming ___ 5 o'clock.",
              ko: '5시에',
              answer: 'at',
              hint: 'a로 시작 · 2글자',
              tts: 'at',
              tip: '시간 앞에는 at을 써요.',
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '난 못 믿겠어.',
              answer: "I don't believe it.",
              hint: "I don't로 시작 · 4단어",
              tts: "I don't believe it.",
              tip: 'believe는 b-e-l-i-e-v-e.',
            },
          ],
        },
      ],
    },
    {
      id: 'ai-1202',
      date: '2026-12-02',
      title: 'Unit · 12월 2일 회화 (12월 2일)',
      subtitle: "I'm here to ~ · 스페인어와 고양이",
      emoji: '🏥',
      color: 'purple',
      custom: true,
      lessons: [
        {
          id: 'ai-1202-l1',
          title: "I'm here to ~",
          emoji: '🏥',
          intro: "Button-Up의 I'm here to ~ 패턴으로 세 장면을 연습했어요. 용건을 첫 문장으로 말해요.",
          phrases: [
            { en: "I'm here to check in.", ko: '체크인하러 왔어요.' },
            { en: "I'm here to pick up my prescription.", ko: '처방약 찾으러 왔어요.' },
            { en: "I'm here to see Mr. Smith.", ko: '스미스 선생님 뵈러 왔어요.' },
            { en: "I'm here to pick up my order.", ko: '주문한 거 찾으러 왔어요.' },
          ],
          questions: [
            { type: 'assemble', ko: '체크인하러 왔어요.', en: "I'm here to check in.", tip: "용건은 I'm here to + 동사원형. check in은 '체크인하다'.", pron: "check in은 '체크 인'." },
            { type: 'assemble', ko: '스미스 선생님 뵈러 왔어요.', en: "I'm here to see Mr. Smith.", tip: '사람을 만나러 왔을 때는 see + 사람.', pron: "Mr.는 '미스터'로 읽어요." },
            {
              type: 'blank',
              sentence: "I'm here to ___ up my prescription.",
              ko: '처방약 찾으러 왔어요.',
              options: ['pick', 'take', 'get', 'bring'],
              answer: 0,
              explain: '약이나 주문을 찾을 때는 pick up을 써요.',
            },
            {
              type: 'blank',
              sentence: "I'm here ___ see Mr. Smith.",
              ko: '스미스 선생님 뵈러 왔어요.',
              options: ['to', 'for', 'and', 'at'],
              answer: 0,
              explain: "I'm here to 다음에 동사원형이 와요.",
            },
            {
              type: 'listen',
              en: "I'm here to check in.",
              ko: '체크인하러 왔어요.',
              options: ["I'm here to check in.", "I'm here to check out.", 'I check in here.', "I'm here for checking."],
              answer: 0,
              explain: 'check in이 들려요.',
            },
            {
              type: 'choice',
              prompt: "'처방약 찾으러 왔어요'에 맞는 문장은?",
              options: ["I'm here to pick up my prescription.", "I'm here to pick my prescription.", 'I pick up my prescription here.', "I'm here for pick up prescription."],
              answer: 0,
              explain: 'pick up과 my prescription을 다 넣어요.',
            },
            { type: 'shadow', en: "I'm here to pick up my prescription.", ko: '처방약 찾으러 왔어요.', pron: "prescription은 '프리-스크립-션', 강세는 가운데." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: "I'm here to pick up my ___.",
              ko: '처방약',
              answer: 'prescription',
              hint: 'p로 시작 · 12글자',
              tts: 'prescription',
              tip: "prescription은 '프리-스크립-션'. 스크립에 힘을 주세요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '체크인하러 왔어요.',
              answer: "I'm here to check in.",
              hint: "I'm으로 시작 · 5단어",
              tts: "I'm here to check in.",
              tip: 'to 뒤에는 동사원형 check를 써요.',
            },
          ],
        },
        {
          id: 'ai-1202-l2',
          title: '점심 수다 · 스페인어와 고양이',
          emoji: '🐈',
          intro: '점심시간 12분 수다예요. 스페인어 이야기와 고양이 세 마리 색 이야기를 했어요.',
          phrases: [
            { en: 'I think I said that.', ko: '말했던 것 같아요.' },
            { en: "I'm learning Spanish.", ko: '나는 스페인어를 배우고 있어요.' },
            { en: 'Just sometimes.', ko: '가끔만요.' },
            { en: 'Each cat has a different color.', ko: '고양이마다 색이 달라요.' },
            { en: 'One cat is black. Another is gray.', ko: '한 마리는 검은색, 또 한 마리는 회색이에요.' },
            { en: 'I will cook the food.', ko: '제가 요리할게요.' },
            { en: 'We can talk while you eat.', ko: '먹으면서 이야기해도 돼요.' },
            { en: 'Perro means dog.', ko: '페로는 개라는 뜻이에요.' },
          ],
          questions: [
            { type: 'assemble', ko: '말했던 것 같아요.', en: 'I think I said that.', tip: "'~인 것 같아요'는 I think + 문장. said는 say의 과거형.", pron: "said는 '세드'." },
            { type: 'assemble', ko: '고양이마다 색이 달라요.', en: 'Each cat has a different color.', tip: "each는 '각각의'. 하나씩 보니 단수로 has를 써요.", pron: "each는 '이치'." },
            { type: 'assemble', ko: '먹으면서 이야기해도 돼요.', en: 'We can talk while you eat.', tip: "while은 '~하는 동안'. while 뒤에 주어와 동사를 그대로 둬요.", pron: "while은 '와일'." },
            {
              type: 'blank',
              sentence: 'I ___ learning Spanish.',
              ko: '나는 스페인어를 배우고 있어요.',
              options: ['am', 'is', 'do', 'have'],
              answer: 0,
              explain: '배우는 중이라 be + -ing. 주어가 I라 am을 써요.',
            },
            {
              type: 'blank',
              sentence: 'Each cat ___ a different color.',
              ko: '고양이마다 색이 달라요.',
              options: ['has', 'have', 'is', 'are'],
              answer: 0,
              explain: 'each는 하나씩 보니 단수라 has를 써요.',
            },
            {
              type: 'blank',
              sentence: 'I will ___ the food.',
              ko: '제가 요리할게요.',
              options: ['cook', 'cooks', 'cooking', 'cooked'],
              answer: 0,
              explain: 'will 뒤에는 동사원형 cook이 와요.',
            },
            {
              type: 'listen',
              en: 'We can talk while you eat.',
              ko: '먹으면서 이야기해도 돼요.',
              options: ['We can talk while you eat.', 'We can talk before you eat.', 'We talk while you eating.', 'You can talk while I eat.'],
              answer: 0,
              explain: 'while you eat이 들려요.',
            },
            {
              type: 'choice',
              prompt: "'가끔만요'에 맞는 말은?",
              options: ['Just sometimes.', 'Just sometime.', 'Only some time.', 'Just always.'],
              answer: 0,
              explain: "가끔은 sometimes. 앞에 just를 붙여 '그냥 가끔'이라고 해요.",
            },
            { type: 'shadow', en: 'I think I said that.', ko: '말했던 것 같아요.', pron: "I think I는 '아이 띵크 아이'로 이어서." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'Each cat has a different ___.',
              ko: '색',
              answer: 'color',
              hint: 'c로 시작 · 5글자',
              tts: 'color',
              tip: "color는 c-o-l-o-r. '컬러'로 읽어요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '나는 스페인어를 배우고 있어요.',
              answer: "I'm learning Spanish.",
              hint: "I'm으로 시작 · 3단어",
              tts: "I'm learning Spanish.",
              tip: '배우는 중이니 learning. 나라 이름 Spanish는 대문자로 써요.',
            },
          ],
        },
      ],
    },
    {
      id: 'ai-1206-easy',
      date: '2026-12-06',
      title: 'Unit · 아주 쉬운 회화 (12월 6일)',
      subtitle: '세 단어로 내 상태 말하기',
      emoji: '🌱',
      color: 'purple',
      custom: true,
      lessons: [
        {
          id: 'ai-1206-easy-l1',
          title: '세 단어로 내 상태 말하기',
          emoji: '🙂',
          intro: "I'm ~ 만으로 내 상태를 말해요.",
          phrases: [
            { en: "I'm hungry.", ko: '배고파요.', pron: "I'm은 '아임'." },
            { en: "I'm tired.", ko: '피곤해요.', pron: "tired는 '타이어드'." },
            { en: "I'm home.", ko: '집에 있어요.', pron: "home은 '홈'." },
          ],
          questions: [
            { type: 'assemble', ko: '배고파요.', en: "I'm hungry.", tip: "내 상태는 I'm + 단어로 말해요.", pron: "hungry는 '헝그리'." },
            { type: 'assemble', ko: '피곤해요.', en: "I'm tired.", tip: 'tired 하나만 붙이면 돼요.', pron: "tired는 '타이어드'." },
            {
              type: 'blank',
              sentence: "I'm ___.",
              ko: '배고파요.',
              options: ['hungry', 'home', 'sorry', 'happy'],
              answer: 0,
              explain: "hungry가 '배고픈'이에요.",
            },
            {
              type: 'listen',
              en: "I'm home.",
              ko: '집에 있어요.',
              options: ["I'm home.", "I'm hungry.", "I'm tired.", "I'm happy."],
              answer: 0,
              explain: "home은 '홈'으로 짧게 들려요.",
            },
          ],
        },
        {
          id: 'ai-1206-easy-l2',
          title: '지금 하는 일 한 문장',
          emoji: '🍳',
          intro: 'is + -ing로 지금 하는 일을 말해요.',
          phrases: [
            { en: 'He is cooking.', ko: '그가 요리하고 있어요.', pron: "cooking은 '쿠킹'." },
            { en: 'I am eating.', ko: '나는 먹고 있어요.', pron: "eating은 '이팅'." },
          ],
          questions: [
            { type: 'assemble', ko: '그가 요리하고 있어요.', en: 'He is cooking.', tip: '지금 하는 일은 is + -ing예요.', pron: "He is는 '히즈'." },
            { type: 'shadow', en: 'I am eating.', ko: '나는 먹고 있어요.', pron: "I am은 '아이 엠'." },
            {
              type: 'choice',
              prompt: "'지금 먹고 있어요'에 맞는 문장은?",
              options: ['I am eating.', 'I eat.', 'I am eat.', 'I eating.'],
              answer: 0,
              explain: 'am과 -ing를 같이 써요. I am eating.',
            },
            {
              type: 'blank',
              sentence: 'He is ___.',
              ko: '그가 요리하고 있어요.',
              options: ['cooking', 'cook', 'cooks', 'cooked'],
              answer: 0,
              explain: 'is 뒤에는 -ing 형태가 와요.',
            },
          ],
        },
      ],
    },
    {
      id: 'ai-1210',
      date: '2026-12-10',
      title: 'Unit · 통화 복습 회화 (12월 10일)',
      subtitle: '막혔던 표현 3가지 다시 익히기',
      emoji: '✨',
      color: 'teal',
      custom: true,
      lessons: [
        {
          id: 'ai-1210-l1',
          title: '부담스럽고 압박감 느낄 때',
          emoji: '😮‍💨',
          intro: '통화에서 막혔던 세 표현을 차근차근 다시 말해요.',
          phrases: [
            { en: "I didn't do anything today.", ko: '오늘 아무것도 안 했어요.', pron: "anything today는 '애니띵 투데이'." },
            { en: "That's a bit much.", ko: '좀 부담스러워요.', pron: "a bit은 '어 빗'." },
            { en: 'I feel pressured.', ko: '압박감이 느껴져요.', pron: "pressured는 '프레셔드'." },
          ],
          questions: [
            { type: 'assemble', ko: '오늘 아무것도 안 했어요.', en: "I didn't do anything today.", tip: 'today를 맨 끝에 꼭 붙여 주세요.', pron: "anything today는 '애니띵 투데이'." },
            {
              type: 'blank',
              sentence: "That's ___ much.",
              ko: '좀 부담스러워요.',
              options: ['a bit', 'been', 'very', 'too'],
              answer: 0,
              explain: "'조금'은 been이 아니라 a bit이에요.",
            },
            {
              type: 'listen',
              en: 'I feel pressured.',
              ko: '압박감이 느껴져요.',
              options: ['I feel pressured.', 'I feel happy.', 'I feel tired.', "That's a bit much."],
              answer: 0,
              explain: "pressured는 '프레셔드(압박감을 느끼는)'로 들려요.",
            },
            {
              type: 'choice',
              prompt: '친구가 무리한 부탁을 할 때 하는 말은?',
              options: ["That's a bit much.", "I've been very busy.", 'I can do ten things.', 'How have you been?'],
              answer: 0,
              explain: "무리하거나 과할 때는 'That's a bit much.'라고 해요.",
            },
            { type: 'shadow', en: "That's a bit much.", ko: '좀 부담스러워요.', pron: "That's a bit은 '댓츠 어 빗'." },
            { type: 'shadow', en: 'I feel pressured.', ko: '압박감이 느껴져요.', pron: "pressured는 '프레셔드'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1210-free-v2',
      date: '2026-12-10',
      title: 'Unit · 오늘 통화 문장 복습 (12월 10일)',
      subtitle: '내가 직접 말한 문장 11개',
      emoji: '🗣️',
      color: 'teal',
      custom: true,
      lessons: [
        {
          id: 'ai-1210-free-v2-l1',
          title: '오늘 내가 한 말 그대로',
          emoji: '💬',
          intro: '통화에서 직접 막 만들어서 말한 문장들이에요. 한 번씩 다시 소리 내어 말해 봐요.',
          phrases: [
            { en: 'Ask me a question.', ko: '나한테 질문해 줘.', pron: "Ask me는 '애스크 미'처럼 붙여서." },
            { en: 'I always forget.', ko: '맨날 까먹어요.', pron: 'always는 애 위쪽에 힘을 주세요.' },
            { en: 'I had a Korean set meal.', ko: '한정식을 먹었어요.', pron: "Korean set meal은 '코리언 셋 밀'." },
            { en: 'I walk my dog twice a day.', ko: '하루 두 번 강아지 산책해요.', pron: "twice a day는 '트와이스 어 데이'처럼 이어서." },
            { en: 'I like tea, but I prefer coffee.', ko: '차도 좋지만 커피를 더 좋아해요.', pron: "prefer는 '프리퍼'." },
            { en: 'I drink two cups every morning.', ko: '매일 아침 두 잔 마셔요.', pron: "cups는 '컵스', every는 '에브리'." },
            { en: 'There is a field.', ko: '밭이 있어요.', pron: "There is는 '데어리즈'." },
            { en: 'I failed once.', ko: '한 번 실패했어요.', pron: "failed는 '페이얼드'." },
            { en: 'My favorite food is tteokbokki.', ko: '제일 좋아하는 음식은 떡볶이예요.', pron: "favorite는 '페이버릿'." },
            { en: 'My husband usually cooks.', ko: '주로 남편이 요리해요.', pron: "usually는 '유주얼리'." },
            { en: "I'm suspicious.", ko: '의심스러워요.', pron: "suspicious는 '서스피셔스'." },
          ],
          questions: [
            { type: 'assemble', ko: '나한테 질문해 줘.', en: 'Ask me a question.', tip: 'ask 다음에 me를 바로 붙여요.', pron: "Ask me는 '애스크 미'." },
            {
              type: 'blank',
              sentence: 'I walk my dog ___ a day.',
              ko: '하루 두 번 강아지 산책해요.',
              options: ['twice', 'two', 'second', 'time'],
              answer: 0,
              explain: "'하루 두 번'은 two가 아니라 twice a day예요.",
            },
            {
              type: 'blank',
              sentence: 'I like tea, but I ___ coffee.',
              ko: '차도 좋지만 커피를 더 좋아해요.',
              options: ['prefer', 'like', 'want', 'eat'],
              answer: 0,
              explain: "'더 좋아하다'는 prefer를 써요.",
            },
            {
              type: 'choice',
              prompt: "'주로 남편이 요리해요'에 맞는 문장은?",
              options: ['My husband usually cooks.', 'My husband cook usually.', 'Usually my husband cook.', 'My husband is usually cook.'],
              answer: 0,
              explain: 'usually는 동사 앞에, 주어가 he나 my husband면 cooks예요.',
            },
            { type: 'assemble', ko: '매일 아침 두 잔 마셔요.', en: 'I drink two cups every morning.', tip: 'every morning을 맨 끝에 붙여요.', pron: "every는 '에브리'." },
            {
              type: 'listen',
              en: 'My favorite food is tteokbokki.',
              ko: '제일 좋아하는 음식은 떡볶이예요.',
              options: ['My favorite food is tteokbokki.', 'My favorite food is kimchi.', 'I like tea.', 'There is a field.'],
              answer: 0,
              explain: "favorite food는 '페이버릿 푸드'로 들려요.",
            },
            { type: 'shadow', en: 'I had a Korean set meal.', ko: '한정식을 먹었어요.', pron: "had a는 '해더'처럼 이어서." },
            {
              type: 'blank',
              sentence: "I'm ___.",
              ko: '의심스러워요.',
              options: ['suspicious', 'suspect', 'doubt', 'sure'],
              answer: 0,
              explain: "'의심스러운'은 형용사 suspicious, I'm 뒤에 와요.",
            },
            { type: 'shadow', en: 'There is a field.', ko: '밭이 있어요.', pron: "There is는 '데어리즈'." },
            { type: 'shadow', en: "I'm suspicious.", ko: '의심스러워요.', pron: "suspicious는 '서스피셔스'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1211',
      date: '2026-12-11',
      title: 'Unit · 수다 복습 회화 (12월 11일)',
      subtitle: '오늘 통화에서 내가 직접 말한 문장 19개',
      emoji: '☁️',
      color: 'teal',
      custom: true,
      lessons: [
        {
          id: 'ai-1211-l1',
          title: '오늘 기분, 무슨 색이에요?',
          emoji: '🎨',
          intro: '기분과 날씨, 오늘 그린 것 이야기예요. mood(기분)를 꼭 기억해요.',
          phrases: [
            { en: 'What color is your mood today?', ko: '오늘 기분은 무슨 색이에요?', pron: "mood는 '무드', color는 '컬러'." },
            { en: 'My mood is gray.', ko: '내 기분은 회색이에요.', pron: "gray는 '그레이'." },
            { en: "It's cloudy today.", ko: '오늘은 흐려요.', pron: "cloudy는 '클라우디'." },
          ],
          questions: [
            { type: 'assemble', ko: '오늘 기분은 무슨 색이에요?', en: 'What color is your mood today?', tip: 'What color 다음에 is + your mood 순서로 물어요.', pron: "mood는 '무드'." },
            {
              type: 'blank',
              sentence: 'My mood ___ gray.',
              ko: '내 기분은 회색이에요.',
              options: ['is', 'are', 'am', 'be'],
              answer: 0,
              explain: 'mood는 하나라서 be동사는 is를 써요.',
            },
            {
              type: 'choice',
              prompt: "'오늘은 흐려요'에 맞는 문장은?",
              options: ["It's cloudy today.", "It's cloud today.", 'Today is cloud.', 'It cloudy today.'],
              answer: 0,
              explain: "날씨는 It's + cloudy로 말해요.",
            },
            {
              type: 'listen',
              en: "It's cloudy today.",
              ko: '오늘은 흐려요.',
              options: ["It's cloudy today.", "It's cold today.", "It's a cloud today.", "It's cloudy tomorrow."],
              answer: 0,
              explain: "cloudy는 '클라우디(흐린)'로 들려요.",
            },
            { type: 'assemble', ko: '오늘은 그림을 안 그려요.', en: "I don't draw today.", tip: "안 한다는 don't 뒤에 동사원형 draw를 써요.", pron: "draw는 '드로우'." },
            {
              type: 'blank',
              sentence: "I don't ___ today.",
              ko: '오늘은 그림을 안 그려요.',
              options: ['draw', 'drawing', 'drew', 'draws'],
              answer: 0,
              explain: "don't 뒤에는 동사원형 draw가 와요.",
            },
            { type: 'shadow', en: 'Fly, or be invisible?', ko: '날래요, 아니면 안 보이게 될래요?', pron: "invisible은 '인비저블'." },
            {
              type: 'choice',
              prompt: "친구가 'Fly, or be invisible?' 하고 물었어요. '안 보이게 될래요'라고 답하려면?",
              options: ['Invisible.', 'Fly.', 'I can fly.', 'No, thank you.'],
              answer: 0,
              explain: "'Invisible.' 한 단어로 짧게 답해도 돼요.",
            },
            {
              type: 'choice',
              prompt: "'invisible'의 뜻은?",
              options: ['눈에 보이지 않는', '아주 빠른', '아주 밝은', '아주 조용한'],
              answer: 0,
              explain: "invisible은 '인비저블', 눈에 안 보인다는 뜻이에요.",
            },
          ],
        },
        {
          id: 'ai-1211-l2',
          title: '내가 좋아하는 음악',
          emoji: '🎧',
          intro: '좋아하는 음악과 못 하는 것을 말해요. indie music(인디 음악)을 꼭 기억해요.',
          phrases: [
            { en: 'I like music so much.', ko: '나는 음악을 아주 좋아해요.', pron: "so much는 '소 머치'." },
            { en: 'My favorite singer is The Black Skirts.', ko: '내가 제일 좋아하는 가수는 검정치마예요.', pron: "favorite는 '페이버릿'." },
            { en: 'I like indie music.', ko: '나는 인디 음악을 좋아해요.', pron: "indie는 '인디'." },
            { en: "I can't sing.", ko: '나는 노래를 못 해요.', pron: "can't는 '캔트'." },
          ],
          questions: [
            { type: 'assemble', ko: '나는 음악을 아주 좋아해요.', en: 'I like music so much.', tip: 'so much를 문장 맨 끝에 붙여요.', pron: "so much는 '소 머치'." },
            {
              type: 'choice',
              prompt: "'나는 인디 음악을 좋아해요'에 맞는 문장은?",
              options: ['I like indie music.', 'I like India music.', 'I like indies musics.', 'I like the indie musics.'],
              answer: 0,
              explain: '음악 이름은 그대로 indie music이라고 해요.',
            },
            {
              type: 'blank',
              sentence: 'My favorite ___ is The Black Skirts.',
              ko: '내가 제일 좋아하는 가수는 검정치마예요.',
              options: ['singer', 'song', 'sing', 'singing'],
              answer: 0,
              explain: '가수는 singer, 노래는 song이에요.',
            },
            {
              type: 'listen',
              en: 'My favorite singer is The Black Skirts.',
              ko: '내가 제일 좋아하는 가수는 검정치마예요.',
              options: ['My favorite singer is The Black Skirts.', 'My favorite song is The Black Skirts.', 'My favorite singer is Billie Eilish.', 'I like indie music.'],
              answer: 0,
              explain: 'singer(가수)와 song(노래)을 잘 듣고 골라요.',
            },
            { type: 'assemble', ko: '나는 노래를 못 해요.', en: "I can't sing.", tip: "못 한다는 can't 뒤에 동사원형 sing을 써요.", pron: "sing은 '싱'." },
            {
              type: 'choice',
              prompt: "'I can't sing.'과 'I don't sing.'의 차이는?",
              options: ["can't는 '못 한다', don't는 '하지 않는다'", '둘 다 같은 뜻이에요', "can't는 '하지 않는다'예요", "don't는 '못 한다'예요"],
              answer: 0,
              explain: "할 수 없으면 can't, 습관적으로 안 하면 don't를 써요.",
            },
            { type: 'shadow', en: "I can't sing.", ko: '나는 노래를 못 해요.', pron: "can't는 '캔트'로 또렷하게." },
            { type: 'shadow', en: 'I like indie music.', ko: '나는 인디 음악을 좋아해요.', pron: "indie는 '인디'." },
          ],
        },
        {
          id: 'ai-1211-l3',
          title: '하루 리듬과 집에서 쉬기',
          emoji: '🌙',
          intro: '어젯밤 잠, 낮잠, 집에서 하는 일을 말해요. take a nap(낮잠 자다)을 꼭 기억해요.',
          phrases: [
            { en: "It's my routine. Every morning and every night.", ko: '이건 제 일상이에요. 매일 아침, 매일 밤이요.', pron: "routine은 '루틴'." },
            { en: 'Last night I slept at 9 PM.', ko: '어젯밤 9시에 잤어요.', pron: "slept는 '슬렙트'." },
            { en: 'Today I woke up at 6 AM.', ko: '오늘 6시에 일어났어요.', pron: "woke up은 '워크 업'." },
            { en: "I'm so tired.", ko: '너무 피곤해요.', pron: "tired는 '타이어드'." },
            { en: 'I take a nap. Two hours.', ko: '낮잠을 자요. 두 시간이나요.', pron: "nap은 '냅'." },
            { en: "I'm going home.", ko: '집에 가요.', pron: "going home은 '고잉 홈'." },
            { en: 'At home, I rest, sleep, and eat.', ko: '집에서는 쉬고, 자고, 먹어요.', pron: "rest는 '레스트'." },
            { en: 'A perfect day? No work, just rest.', ko: '완벽한 하루요? 일 없이 그냥 쉬는 거예요.', pron: "perfect는 '퍼펙트'." },
            { en: 'What makes me happy? My dog.', ko: '나를 행복하게 하는 건 뭐예요? 내 강아지요.', pron: "makes는 '메익스'." },
            { en: "I'll study a little more, then come back.", ko: '공부를 조금 더 하고 올게요.', pron: "a little more는 '어 리를 모어'." },
          ],
          questions: [
            { type: 'assemble', ko: '어젯밤 9시에 잤어요.', en: 'Last night I slept at 9 PM.', tip: '어젯밤 일이라 slept(과거형)를 써요.', pron: "slept는 '슬렙트'." },
            {
              type: 'blank',
              sentence: 'Last night I ___ at 9 PM.',
              ko: '어젯밤 9시에 잤어요.',
              options: ['slept', 'sleep', 'sleeping', 'sleeps'],
              answer: 0,
              explain: '지난밤 일이라 과거형 slept를 써요.',
            },
            { type: 'assemble', ko: '오늘 6시에 일어났어요.', en: 'Today I woke up at 6 AM.', tip: 'wake up의 과거형이 woke up이에요.', pron: "woke는 '워크'." },
            {
              type: 'blank',
              sentence: 'Today I woke ___ at 6 AM.',
              ko: '오늘 6시에 일어났어요.',
              options: ['up', 'on', 'off', 'in'],
              answer: 0,
              explain: '일어나다는 wake up이에요.',
            },
            { type: 'assemble', ko: '너무 피곤해요.', en: "I'm so tired.", tip: "'아주 피곤해'는 I'm so tired라고 해요.", pron: "tired는 '타이어드'." },
            {
              type: 'blank',
              sentence: "I'm so ___.",
              ko: '너무 피곤해요.',
              options: ['tired', 'tiring', 'tire', 'tires'],
              answer: 0,
              explain: '내가 피곤한 건 tired, 남을 피곤하게 하는 건 tiring이에요.',
            },
            {
              type: 'choice',
              prompt: "'낮잠을 자다'를 영어로 하면?",
              options: ['take a nap', 'take a sleep', 'do a nap', 'take a night'],
              answer: 0,
              explain: '낮잠은 take a nap이라고 해요.',
            },
            {
              type: 'listen',
              en: 'I take a nap. Two hours.',
              ko: '낮잠을 자요. 두 시간이나요.',
              options: ['I take a nap. Two hours.', 'I take a walk. Two hours.', 'I take a nap. Ten hours.', 'I make a nap. Two hours.'],
              answer: 0,
              explain: "nap(낮잠)과 walk(산책)을 잘 듣고 골라요.",
            },
            { type: 'assemble', ko: '집에 가요.', en: "I'm going home.", tip: 'home 앞에는 to를 붙이지 않아요.', pron: "going home은 '고잉 홈'." },
            {
              type: 'choice',
              prompt: "'At home, I rest, sleep, and eat.'의 뜻은?",
              options: ['집에서는 쉬고, 자고, 먹어요.', '집에서 일하고 공부해요.', '집에 가서 씻고 나가요.', '집에서 노래하고 그려요.'],
              answer: 0,
              explain: 'rest(쉬다), sleep(자다), eat(먹다) 세 가지예요.',
            },
            {
              type: 'blank',
              sentence: 'A perfect day? No work, just ___.',
              ko: '완벽한 하루요? 일 없이 그냥 쉬는 거예요.',
              options: ['rest', 'resting', 'rested', 'rests'],
              answer: 0,
              explain: 'just 뒤에는 동사원형 rest를 써요.',
            },
            { type: 'assemble', ko: '나를 행복하게 하는 건 뭐예요? 내 강아지요.', en: 'What makes me happy? My dog.', tip: 'What makes me happy?는 나를 행복하게 하는 것을 묻는 말이에요.', pron: "makes는 '메익스'." },
            { type: 'shadow', en: "It's my routine. Every morning and every night.", ko: '이건 제 일상이에요. 매일 아침, 매일 밤이요.', pron: "routine은 '루틴'." },
            { type: 'assemble', ko: '공부를 조금 더 하고 올게요.', en: "I'll study a little more, then come back.", tip: 'then come back은 그러고 나서 올게요라는 뜻이에요.', pron: "study는 '스터디'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1211-miss',
      date: '2026-12-11',
      title: '막힌 표현 3개 복습 (12월 11일)',
      subtitle: '통화에서 막혔던 문장 4개만 다시',
      emoji: '🎯',
      color: 'purple',
      custom: true,
      lessons: [
        {
          id: 'ai-1211-miss-l1',
          title: '맨날 까먹어요 · 산책 문장',
          emoji: '🔁',
          intro: "forget과 walked에서 막혔어요. 습관은 현재형, 지난 일은 과거형으로 말해요.",
          phrases: [
            { en: 'I always forget.', ko: '맨날 까먹어요.', pron: "always는 '올웨이즈', 맨날이라는 뜻이에요." },
            { en: 'I forgot.', ko: '까먹었어요.', pron: "forgot은 '퍼갓'." },
            { en: 'I walk my dog twice a day.', ko: '하루 두 번 강아지 산책해요.', pron: "walk는 '워크', twice a day는 '트와이스 어 데이'." },
          ],
          questions: [
            { type: 'assemble', ko: '맨날 까먹어요.', en: 'I always forget.', tip: '맨날처럼 되풀이되는 습관은 forgot이 아니라 현재형 forget을 써요.', pron: "forget은 '퍼겟'." },
            {
              type: 'choice',
              prompt: "'어제 까먹었어요'처럼 지난 일을 말할 때 맞는 문장은?",
              ko: '어제 까먹었어요.',
              options: ['I forgot yesterday.', 'I forget yesterday.', 'I forgotten yesterday.', 'I forgetting yesterday.'],
              answer: 0,
              explain: '지난 일은 과거형 forgot, 습관은 현재형 forget이에요.',
            },
            {
              type: 'blank',
              sentence: 'I ___ my dog twice a day.',
              ko: '하루 두 번 강아지 산책해요.',
              options: ['walk', 'want', 'work', 'walking'],
              answer: 0,
              explain: "강아지와 산책할 때는 walk(워크)를 써요. want는 '원하다'예요.",
            },
            {
              type: 'listen',
              en: 'I walk my dog twice a day.',
              ko: '하루 두 번 강아지 산책해요.',
              options: ['I walk my dog twice a day.', 'I want my dog twice a day.', 'I work my dog twice a day.', 'I walk my dog twice a week.'],
              answer: 0,
              explain: 'walk(산책시키다)와 want(원하다)를 잘 듣고 골라요.',
            },
            { type: 'shadow', en: 'I always forget.', ko: '맨날 까먹어요.', pron: "always는 '올웨이즈'로 이어서." },
          ],
        },
        {
          id: 'ai-1211-miss-l2',
          title: '한정식 · 질문해 줘',
          emoji: '🍚',
          intro: 'set meal은 한 덩어리로, Ask me a question은 붙여서 말해요.',
          phrases: [
            { en: 'I had a Korean set meal.', ko: '한정식을 먹었어요.', pron: "set meal은 '셋 밀'처럼 붙여서." },
            { en: 'Ask me a question.', ko: '나한테 질문해 줘.', pron: "Ask me는 '애스크 미'로 붙여서." },
          ],
          questions: [
            { type: 'assemble', ko: '한정식을 먹었어요.', en: 'I had a Korean set meal.', tip: '먹었다는 과거라 have가 아니라 had를 써요. set meal은 한 덩어리로 외워요.', pron: "Korean set meal은 '코리언 셋 밀'." },
            {
              type: 'blank',
              sentence: 'I had a Korean ___ meal.',
              ko: '한정식을 먹었어요.',
              options: ['set', 'sit', 'seat', 'seven'],
              answer: 0,
              explain: '한정식은 set meal이에요. sit(앉다), seat(자리)와 소리가 비슷해요.',
            },
            {
              type: 'choice',
              prompt: "'한정식을 먹었어요'에 맞는 문장은?",
              options: ['I had a Korean set meal.', 'I had a Korean set mail.', 'I have a Korean set meal yesterday.', 'I eat a Korean set meal yesterday.'],
              answer: 0,
              explain: '지난 일이라 had를 쓰고, 한정식은 set meal이에요.',
            },
            {
              type: 'listen',
              en: 'Ask me a question.',
              ko: '나한테 질문해 줘.',
              options: ['Ask me a question.', 'Ask me a quiz.', 'Answer my question.', 'Tell me a question.'],
              answer: 0,
              explain: "'나한테 질문해 줘'는 Ask me a question.이에요.",
            },
            { type: 'shadow', en: 'Ask me a question.', ko: '나한테 질문해 줘.', pron: "question은 '퀘스천'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1214',
      date: '2026-12-14',
      title: 'Unit · 오늘 나눈 대화 (12월 14일)',
      subtitle: "a clear day · do you vs will you · are you like · humid · walk Sue · safely · rainy day · texting shortcuts · 1시 통화 · photo · thx · 4시 통화 · had · repeat · 5시 통화 · gloomy · umbrella · happy · 7시 퀴즈 통화 · haven't had · rainy day · Because",
      emoji: '💬',
      color: 'green',
      custom: true,
      lessons: [
        {
          id: 'ai-1214-l1',
          title: '오늘 나눈 문장',
          emoji: '💬',
          intro: '오늘 시중이랑 주고받은 문장을 그대로 다시 말해요.',
          phrases: [
            { en: 'It was a clear day.', ko: '맑은 날이었어.', pron: "a clear day는 '어 클리어 데이'처럼 붙여서." },
            { en: 'You are my best partner.', ko: '넌 내 최고의 파트너야.', pron: "partner는 '파트너'." },
            { en: 'We make a great team.', ko: '우린 최고의 팀이야.', pron: "great는 '그레이트'." },
            { en: 'I write, and then you fix my sentences and reply.', ko: '내가 쓰면 네가 문장 고쳐 주고 답해 줘.', pron: "sentences는 '센튼시즈'." },
            { en: 'Will you fix all my sentences?', ko: '내 문장 다 고쳐 줄 거야?', pron: "all my sentences는 '올 마이 센튼시즈'." },
          ],
          questions: [
            { type: 'assemble', ko: '맑은 날이었어.', en: 'It was a clear day.', tip: "'하루(day)'는 셀 수 있는 명사라서 a clear day 한 덩어리로 기억해요.", pron: "clear는 '클리어'." },
            { type: 'assemble', ko: '넌 내 최고의 파트너야.', en: 'You are my best partner.', tip: 'best 앞에 my를 꼭 넣어요.', pron: "partner는 '파트너'." },
            { type: 'assemble', ko: '우린 최고의 팀이야.', en: 'We make a great team.', tip: "'팀을 만든다'고 해서 make a team이라고 해요.", pron: "great는 '그레이트'." },
            {
              type: 'blank',
              sentence: 'I write, and then you fix my ___ and reply.',
              ko: '내가 쓰면 네가 문장 고쳐 주고 답해 줘.',
              options: ['sentences', 'sentence', 'sentenes', 'sentants'],
              answer: 0,
              explain: '문장이 여러 개라 sentences(복수)를 써요. 헷갈리기 쉬운 철자는 s-e-n-t-e-n-c-e-s예요.',
            },
            {
              type: 'choice',
              prompt: "'내 문장 다 고쳐 줄 거야?'에 맞는 문장은?",
              options: ['Will you fix all my sentences?', 'Do you fix all my sentences?', 'Will you fix my all sentences?', 'Will you fixing all my sentences?'],
              answer: 0,
              explain: '앞으로 고쳐 줄지 부탁하니 Will you를 쓰고, all은 my 앞에 와요.',
            },
            {
              type: 'listen',
              en: 'You are my best partner.',
              ko: '넌 내 최고의 파트너야.',
              options: ['You are my best partner.', 'You are my best friend.', 'You are my partner.', 'We are a great team.'],
              answer: 0,
              explain: "best partner는 '베스트 파트너'로 들려요.",
            },
            { type: 'shadow', en: 'We make a great team.', ko: '우린 최고의 팀이야.', pron: "make a는 '메이커'처럼 이어서." },
            {
              type: 'blank',
              sentence: '___ you fix all my sentences?',
              ko: '내 문장 다 고쳐 줄 거야?',
              options: ['Will', 'Do', 'Are', 'Did'],
              answer: 0,
              explain: '앞으로 해 줄지 묻는 부탁이라 Will you를 써요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'You are my best ___.',
              ko: '파트너 / 짝',
              answer: 'partner',
              hint: 'p로 시작 · 7글자',
              tts: 'partner',
              tip: 'partner는 p-a-r-t-n-e-r. r을 한 번 빼먹은 patner가 아니라 partner예요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'Will you fix all my ___?',
              ko: '문장들',
              answer: 'sentences',
              hint: 's로 시작 · 9글자',
              tts: 'sentences',
              tip: 'sentence에 s를 붙여 sentences. sentants가 아니라 s-e-n-t-e-n-c-e-s예요.',
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어 문장으로 직접 써 보세요.',
              ko: '맑은 날이었어.',
              answer: 'It was a clear day.',
              hint: 'It로 시작 · 5단어',
              tts: 'It was a clear day.',
              tip: 'day가 셀 수 있는 명사라 a clear day로 써요. 마침표는 있어도 없어도 괜찮아요.',
            },
          ],
        },
        {
          id: 'ai-1214-l2',
          title: 'a clear day · Do you vs Will you',
          emoji: '🔍',
          intro: '오늘 제일 궁금해했던 두 가지 — a를 붙이는 이유와 do you / will you 차이예요.',
          phrases: [
            { en: 'It was a clear day.', ko: '맑은 날이었어.', pron: "day가 셀 수 있는 명사라 a가 붙어요." },
            { en: 'Do you like coffee?', ko: '(평소에) 커피 좋아해?', pron: "Do you는 '두 유'로 가볍게." },
            { en: 'Will you help me?', ko: '나 도와줄래?', pron: "Will you는 '윌 유'." },
            { en: 'What is the difference between "do you" and "will you"?', ko: 'do you와 will you의 차이점이 뭐야?', pron: "between A and B는 'A와 B 사이'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'It was a clear day.'에 a가 들어간 이유는?",
              options: ['day가 셀 수 있는 명사라서', '날씨를 말할 때는 늘 a를 붙여서', '과거형이라서', 'clear가 형용사라서'],
              answer: 0,
              explain: "day는 셀 수 있는 명사예요. '하나의 맑은 날' = a clear day. 형용사만 쓸 땐 It was clear.라고 해요.",
            },
            {
              type: 'blank',
              sentence: 'It was ___ clear day.',
              ko: '맑은 날이었어.',
              options: ['a', 'an', 'the', 'some'],
              answer: 0,
              explain: "clear는 '클'로 시작하는 자음 소리라 an이 아니라 a를 써요.",
            },
            {
              type: 'choice',
              prompt: "'(평소에) 커피 좋아해?'에 맞는 문장은?",
              options: ['Do you like coffee?', 'Will you like coffee?', 'Are you like coffee?', 'Did you like coffee?'],
              answer: 0,
              explain: '평소 습관·사실은 Do you ~?, 앞으로 해 줄 일·부탁은 Will you ~?예요.',
            },
            {
              type: 'choice',
              prompt: "'나 도와줄래?'에 맞는 문장은?",
              options: ['Will you help me?', 'Do you help me?', 'Are you help me?', 'Will you helping me?'],
              answer: 0,
              explain: '지금 해 달라는 부탁이라 Will you help me?예요.',
            },
            {
              type: 'blank',
              sentence: 'What is the difference ___ "do you" and "will you"?',
              ko: 'do you와 will you의 차이점이 뭐야?',
              options: ['between', 'among', 'from', 'with'],
              answer: 0,
              explain: '두 가지를 비교할 때는 between A and B를 써요. 셋 이상이면 among이에요.',
            },
            {
              type: 'choice',
              prompt: "'차이점'을 영어로 하면?",
              options: ['difference', 'different', 'differ', 'differences'],
              answer: 0,
              explain: "차이점(명사)은 difference, '다른'은 different예요.",
            },
            {
              type: 'listen',
              en: 'Will you help me?',
              ko: '나 도와줄래?',
              options: ['Will you help me?', 'Do you help me?', 'Will you call me?', 'Can you see me?'],
              answer: 0,
              explain: "Will you는 '윌 유'로 부드럽게 들려요.",
            },
            { type: 'shadow', en: 'It was a clear day.', ko: '맑은 날이었어.', pron: "It was a는 '잇 워저'처럼 이어서." },
            {
              type: 'type',
              prompt: "'다른'이라는 뜻의 형용사를 직접 써 보세요.",
              sentence: 'Do you have a ___ answer?',
              ko: '다른 (형용사)',
              answer: 'different',
              hint: 'd로 시작 · 9글자',
              tts: 'different',
              tip: 'different는 d-i-f-f-e-r-e-n-t. f가 두 개예요. diffrent로 한 개만 쓰기 쉬워요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'What is the ___ between do you and will you?',
              ko: '차이점',
              answer: 'difference',
              hint: 'd로 시작 · 10글자',
              tts: 'difference',
              tip: "명사 '차이점'은 difference, '다른'은 different예요. 끝이 -ce와 -t로 갈려요.",
            },
          ],
        },
        {
          id: 'ai-1214-l3',
          title: 'change it into · think in English',
          emoji: '🌱',
          intro: "'~로 바꾸다', '영어로 생각하다' — 오늘 배운 틀 3개를 내 말에 끼워 넣어 봐요.",
          phrases: [
            { en: 'Translate this into English.', ko: '이걸 영어로 번역해 줘.', pron: "translate는 '트랜슬레이트'." },
            { en: "I think I'll change it into English sentences.", ko: '그걸 영어 문장으로 바꿀 것 같아.', pron: "change it into는 '체인지 잇 인투'." },
            { en: "I'll try to think in English sentences.", ko: '영어 문장으로 생각해 보려고 해.', pron: "try to는 '트라이 투'." },
            { en: "I'll try to think in English.", ko: '영어로 생각해 보려고 해.', pron: "try to는 '트라이 투'." },
            { en: 'I should think in English.', ko: '영어로 생각해야겠어.', pron: "should는 '슈드'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'번역하다(동사)'에 맞는 단어는?",
              options: ['translate', 'translation', 'translator', 'translated'],
              answer: 0,
              explain: "동사는 translate, 명사 '번역'은 translation이에요. Translate this, please. (이거 번역해 줘.)",
            },
            {
              type: 'blank',
              sentence: '___ this into English.',
              ko: '이걸 영어로 번역해 줘.',
              options: ['Translate', 'Translation', 'Translator', 'Translates'],
              answer: 0,
              explain: "문장 맨 앞에서 '번역해 줘'라고 할 땐 동사 Translate로 시작해요.",
            },
            { type: 'assemble', ko: '이걸 영어로 번역해 줘.', en: 'Translate this into English.', tip: "'~로 바꾸다·번역하다'는 into를 써요.", pron: "into는 '인투'." },
            {
              type: 'choice',
              prompt: "'그것(내 생각)을 영어 문장으로 바꾼다'는 뜻으로 맞는 문장은?",
              options: ["I think I'll change it into English sentences.", "I think I'll change English sentences.", "I think I'll change into English.", "I think I'll change it English sentences."],
              answer: 0,
              explain: "바꿀 대상 'it'을 넣고 change it into ~로 써요. change English sentences라고 하면 '영어 문장 자체를 고친다'는 뜻이 돼요.",
            },
            {
              type: 'blank',
              sentence: "I think I'll change it ___ English sentences.",
              ko: '그걸 영어 문장으로 바꿀 것 같아.',
              options: ['into', 'to', 'in', 'for'],
              answer: 0,
              explain: 'change A into B — A를 B로 바꿔요.',
            },
            {
              type: 'choice',
              prompt: "'공부할 것 같아'에 맞는 문장은?",
              ko: '공부할 것 같아.',
              options: ["I think I'll study.", 'I think study.', "I'll think study.", 'I think I study.'],
              answer: 0,
              explain: "I think I'll ~는 '내가 ~할 것 같아'라는 틀이에요.",
            },
            {
              type: 'blank',
              sentence: "I'll try ___ think in English sentences.",
              ko: '영어 문장으로 생각해 보려고 해.',
              options: ['to', 'for', 'of', 'that'],
              answer: 0,
              explain: "try to + 동사원형 — '~해 보려고 해'예요.",
            },
            {
              type: 'blank',
              sentence: 'I should think ___ English.',
              ko: '영어로 생각해야겠어.',
              options: ['in', 'on', 'at', 'by'],
              answer: 0,
              explain: '언어 앞에는 in을 써요. think in English = 영어로 생각하다.',
            },
            { type: 'assemble', ko: '영어 문장으로 생각해 보려고 해.', en: "I'll try to think in English sentences.", tip: "I'll try to + 동사원형, 언어 앞엔 in을 써요.", pron: "think in은 '띵킹'처럼 이어서." },
            { type: 'assemble', ko: '영어로 생각해야겠어.', en: 'I should think in English.', tip: 'should 뒤에는 동사원형 think를 써요.', pron: "should는 '슈드'." },
            {
              type: 'listen',
              en: "I'll try to think in English sentences.",
              ko: '영어 문장으로 생각해 보려고 해.',
              options: ["I'll try to think in English sentences.", "I'll try to speak in English.", 'I should think in English.', "I'll try to write English sentences."],
              answer: 0,
              explain: 'try to think in English가 들려요.',
            },
            { type: 'shadow', en: 'I should think in English.', ko: '영어로 생각해야겠어.', pron: "should think은 '슈드 띵크'." },
            { type: 'assemble', ko: '영어로 생각해 보려고 해.', en: "I'll try to think in English.", tip: "try 뒤에는 to를 붙이고, think 앞에 i를 또 넣지 않아요. I'll try to think in English.", pron: "think in English는 '띵킹 인 잉글리시'처럼 이어서." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: '___ this into English.',
              ko: '번역해 줘',
              answer: 'translate',
              hint: 't로 시작 · 9글자',
              tts: 'translate',
              tip: 'translate는 t-r-a-n-s-l-a-t-e. 명사 translation과 철자를 같이 기억해요.',
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어 문장으로 직접 써 보세요.',
              ko: '영어로 생각해 보려고 해.',
              answer: "I'll try to think in English.",
              accept: ['I will try to think in English.'],
              hint: "I'll로 시작 · 7단어",
              tts: "I'll try to think in English.",
              tip: "try to + 동사원형, 언어 앞에는 in을 써요. I'll try to think in English.",
            },
          ],
        },
        {
          id: 'ai-1214-l4',
          title: 'humid · on Duolingo',
          emoji: '🌧️',
          intro: "오늘 듀오링고에서 배운 humid(습한)로 시작한 수다예요. 앱에서 배울 땐 왜 on일까요?",
          phrases: [
            { en: 'I learned the word "humid" on Duolingo today.', ko: "오늘 듀오링고에서 'humid(습한)'라는 단어를 배웠어.", pron: "humid는 '휴미드', learned는 '런드'." },
            { en: 'Jeju is always humid.', ko: '제주는 항상 습해.', pron: "humid는 '휴미드'." },
            { en: 'Do you like humid weather?', ko: '습한 날씨 좋아해?', pron: "weather는 '웨더'." },
            { en: 'I never like it!', ko: '난 절대 안 좋아해!', pron: "never는 '네버'." },
          ],
          notes: [
            {
              "en": "I learned the word \"humid\" on Duolingo today.",
              "ko": "오늘 듀오링고에서 'humid'라는 단어를 배웠어.",
              "tip": "폰 앱·유튜브·TV 같은 화면·플랫폼에서 할 때는 on을 써요. on Duolingo, on YouTube, on TV. by는 '~라는 수단으로'라 어색해요.",
              "koreanAnswer": ""
            },
            {
              "en": "Do you like humid weather?",
              "ko": "",
              "tip": "weather는 셀 수 없는 명사라 a를 붙이지 않고, 평소 취향은 Do you like ~?로 물어요.",
              "koreanAnswer": ""
            },
            {
              "en": "Jeju is always humid.",
              "ko": "제주는 항상 습해.",
              "tip": "'항상'은 always 한 단어예요. all ways는 '모든 방법'이라는 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I never like it!",
              "ko": "난 절대 안 좋아해!",
              "tip": "never 뒤에 like it을 붙여 문장을 완성해요. 'Never!'도 통하지만 I never like it!이 더 분명해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I learned the word on Duolingo today.",
              "ko": "배웠어 (과거)",
              "tip": "learn에 ed를 붙여 learned. a를 빼먹은 lerned가 아니라 l-e-a-r-n-e-d예요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'blank',
              sentence: 'I ___ the word "humid" on Duolingo today.',
              ko: "오늘 듀오링고에서 'humid'라는 단어를 배웠어.",
              options: ['learned', 'lerned', 'learning', 'learns'],
              answer: 0,
              explain: '배웠다는 과거형 learned예요. lerned는 철자가 틀려요.',
            },
            {
              type: 'choice',
              prompt: "'오늘 듀오링고에서 humid라는 단어를 배웠어'에 맞는 문장은?",
              options: ['I learned the word "humid" on Duolingo today.', 'I learned the word "humid" by Duolingo today.', 'I learned word "humid" on Duolingo today.', 'I learn the word "humid" on Duolingo today.'],
              answer: 0,
              explain: '앱에서 배울 땐 on, word 앞엔 the, 오늘 일이라 learned를 써요.',
            },
            { type: 'assemble', ko: "오늘 듀오링고에서 'humid'라는 단어를 배웠어.", en: 'I learned the word "humid" on Duolingo today.', tip: 'the word 다음에 배운 단어를 넣고, 맨 끝에 today를 붙여요.', pron: "learned the word는 '런드 더 워드'처럼 이어서." },
            {
              type: 'choice',
              prompt: "'습한 날씨 좋아해?'에 맞는 문장은?",
              options: ['Do you like humid weather?', 'Do you like a humid weather?', 'Are you like humid weather?', 'Do you liking humid weather?'],
              answer: 0,
              explain: 'weather는 셀 수 없는 명사라 a를 붙이지 않고, 평소 취향은 Do you like ~?로 물어요.',
            },
            { type: 'assemble', ko: '제주는 항상 습해.', en: 'Jeju is always humid.', tip: 'always는 be동사 뒤에 와요. Jeju is always humid.', pron: "humid는 '휴미드'." },
            {
              type: 'blank',
              sentence: 'Jeju is ___ humid.',
              ko: '제주는 항상 습해.',
              options: ['always', 'all ways', 'very much', 'sometimes'],
              answer: 0,
              explain: "'항상'은 always 한 단어예요. all ways는 '모든 방법'이라는 뜻이에요.",
            },
            {
              type: 'listen',
              en: 'Jeju is always humid.',
              ko: '제주는 항상 습해.',
              options: ['Jeju is always humid.', 'Jeju is always human.', 'Jeju is always hot.', 'Jeju is never humid.'],
              answer: 0,
              explain: "humid는 '휴미드', human은 '휴먼' — 잘 듣고 골라요.",
            },
            {
              type: 'choice',
              prompt: "'난 절대 안 좋아해!'에 맞는 문장은?",
              options: ['I never like it!', 'Never!', 'I never like!', 'I not never like it!'],
              answer: 0,
              explain: "never 뒤에 like it을 붙여 문장을 완성해요. 'Never!'도 통하지만 I never like it!이 더 분명해요.",
            },
            {
              type: 'blank',
              sentence: 'I never ___ it!',
              ko: '난 절대 안 좋아해!',
              options: ['like', 'liking', 'likes', 'liked'],
              answer: 0,
              explain: 'never 뒤에는 동사원형 like를 써요.',
            },
            { type: 'assemble', ko: '난 절대 안 좋아해!', en: 'I never like it!', tip: 'never + 동사원형 like + it으로 문장을 끝까지 완성해요.', pron: "never는 '네버'." },
            { type: 'shadow', en: 'I learned the word "humid" on Duolingo today.', ko: "오늘 듀오링고에서 'humid'라는 단어를 배웠어.", pron: "the word는 '더 워드', on Duolingo는 '온 듀올링고'." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'Jeju is always ___.',
              ko: '습한',
              answer: 'humid',
              hint: 'h로 시작 · 5글자',
              tts: 'humid',
              tip: 'humid는 h-u-m-i-d. humish가 아니라 humid(습한)예요.',
            },
          ],
        },
        {
          id: 'ai-1214-l5',
          title: '산책 · walk Sue · don\'t + 동사',
          emoji: '🐾',
          intro: "오늘 아침 산책 이야기예요. 강아지 산책은 walk + 이름, don't 뒤에는 꼭 동사를 넣어요.",
          phrases: [
            { en: 'I have to walk Sue.', ko: '수 산책시켜야 해.', pron: "walk Sue는 '워크 수'처럼 붙여서." },
            { en: 'I have to take Sue for a walk.', ko: '수 산책시켜야 해.', pron: "take Sue for a walk는 '테익 수 펄 어 웍'." },
            { en: "I don't want to do this walk.", ko: '나 이 산책 하기 싫어.', pron: "want to는 '원투'처럼 이어서." },
            { en: "I don't do this.", ko: '난 이런 거 안 해.', pron: "don't는 '돈트', t를 살려서." },
          ],
          notes: [
            {
              "en": "I have to walk Sue.",
              "ko": "수 산책시켜야 해.",
              "tip": "강아지를 산책시킬 때는 with 없이 walk + 이름을 바로 써요. I have to walk Sue.",
              "koreanAnswer": ""
            },
            {
              "en": "I have to take Sue for a walk.",
              "ko": "수 산책시켜야 해.",
              "tip": "take + 이름 + for a walk — 이렇게도 아주 자주 말해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I don't want to do this walk.",
              "ko": "나 이 산책 하기 싫어.",
              "tip": "don't 뒤에는 want to 같은 동사를 꼭 넣어요. 동사 없이 I don't this walk.라고 하면 문장이 비어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I don't do this.",
              "ko": "난 이런 거 안 해.",
              "tip": "don't에서 t를 빼먹지 않아요. don'은 줄임말로도 쓰지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "Jeju is always humid.",
              "ko": "제주는 항상 습해.",
              "tip": "always는 be동사 뒤에 와요. humid 철자는 h-u-m-i-d예요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'blank',
              sentence: 'I have to ___ Sue.',
              ko: '수 산책시켜야 해.',
              options: ['walk', 'walk with', 'walking', 'walked'],
              answer: 0,
              explain: '강아지를 산책시킬 때는 with 없이 walk + 이름을 바로 써요. I have to walk Sue.',
            },
            {
              type: 'choice',
              prompt: "'수 산책시켜야 해'에 맞는 문장은?",
              options: ['I have to walk Sue.', 'I have to walk with my Sue.', 'I have to walking Sue.', 'I have to walked Sue.'],
              answer: 0,
              explain: 'with를 넣지 않고 이름 앞에 my도 붙이지 않아요. have to 뒤에는 동사원형 walk를 써요.',
            },
            {
              type: 'blank',
              sentence: 'I have to take Sue ___ a walk.',
              ko: '수 산책시켜야 해.',
              options: ['for', 'to', 'on', 'at'],
              answer: 0,
              explain: 'take + 이름 + for a walk — 이렇게도 아주 자주 말해요.',
            },
            { type: 'assemble', ko: '수 산책시켜야 해.', en: 'I have to walk Sue.', tip: 'have to 뒤에는 동사원형 walk, 강아지 이름은 그대로 Sue라고 써요.', pron: "have to는 '해프 투'처럼." },
            {
              type: 'choice',
              prompt: "'나 이 산책 하기 싫어'에 맞는 문장은?",
              options: ["I don't want to do this walk.", "I don't this walk.", "I don't want do this walk.", "I not want to do this walk."],
              answer: 0,
              explain: "don't 뒤에는 want to 같은 동사를 꼭 넣어요. 동사 없이 I don't this walk.라고 하면 문장이 비어요.",
            },
            {
              type: 'blank',
              sentence: "I don't ___ to do this walk.",
              ko: '나 이 산책 하기 싫어.',
              options: ['want', 'wants', 'wanting', 'wanted'],
              answer: 0,
              explain: "don't 뒤에는 동사원형 want, 그 뒤에 to do가 와요.",
            },
            {
              type: 'blank',
              sentence: "I don't want ___ do this walk.",
              ko: '나 이 산책 하기 싫어.',
              options: ['to', 'for', 'of', 'that'],
              answer: 0,
              explain: 'want to + 동사원형 — want to do예요.',
            },
            {
              type: 'choice',
              prompt: "'난 이런 거 안 해'에 맞는 문장은?",
              options: ["I don't do this.", "I don' do this.", 'I not do this.', "I don't doing this."],
              answer: 0,
              explain: "don't에서 t를 빼먹지 않아요. don'은 줄임말로도 쓰지 않아요.",
            },
            { type: 'assemble', ko: '난 이런 거 안 해.', en: "I don't do this.", tip: "don't에 t를 꼭 붙이고, 뒤에 동사원형 do를 써요.", pron: "don't는 '돈트'." },
            { type: 'shadow', en: 'I have to walk Sue.', ko: '수 산책시켜야 해.', pron: "walk Sue는 '워크 수'로 붙여서." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 말을 직접 써 보세요.',
              sentence: 'I ___ want to do this walk.',
              ko: '안 (부정)',
              answer: "don't",
              accept: ['do not'],
              hint: "d로 시작 · 5글자 (어퍼스트로피 포함)",
              tts: "I don't want to do this walk.",
              tip: "don’t는 d-o-n-’-t. t를 빼먹은 don’는 쓰지 않아요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어 문장으로 직접 써 보세요.',
              ko: '수 산책시켜야 해.',
              answer: 'I have to walk Sue.',
              hint: 'I로 시작 · 5단어',
              tts: 'I have to walk Sue.',
              tip: 'have to 뒤에는 동사원형 walk, 강아지 이름은 그대로 Sue라고 써요.',
            },
          ],
        },
        {
          id: 'ai-1214-l6',
          title: 'safely · rainy day',
          emoji: '🌦️',
          intro: "집에 돌아왔다는 인사와 비 오는 날 이야기 — am comeback 대신 I'm back home, '잘'은 well보다 safely가 자연스러워요.",
          phrases: [
            { en: "I'm back home safely!", ko: '집에 무사히 잘 돌아왔어!', pron: "I'm back은 '아임 백'으로 붙여서, safely는 '세이플리'." },
            { en: "It's a rainy day, so it is humid.", ko: '비 오는 날이라 습해.', pron: "rainy는 '레이니', humid는 '휴미드'." },
          ],
          notes: [
            {
              "en": "I'm back home safely!",
              "ko": "집에 무사히 돌아왔어!",
              "tip": "comeback은 명사라 동사로 쓰지 않아요. '돌아왔어'는 I'm back home, '무사히'는 safely가 자연스러워요.",
              "koreanAnswer": ""
            },
            {
              "en": "It's a rainy day, so it is humid.",
              "ko": "비 오는 날이라 습해.",
              "tip": "day 앞에는 a를 꼭 넣고, '그래서'는 so예요. but을 쓰면 뜻이 반대가 돼요.",
              "koreanAnswer": ""
            },
            {
              "en": "It is a rainy day, so it is humid.",
              "ko": "비 오는 날이라 습해.",
              "tip": "명사 day 앞에서 꾸며 주는 형용사는 rainy예요. rain은 명사·동사라 day 앞에 그대로 쓰지 않아요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'집에 무사히 돌아왔어!'에 맞는 문장은?",
              options: ["I'm back home safely!", "I'm comeback home safely!", "I'm back home well!", "I'm back to home safely!"],
              answer: 0,
              explain: "comeback은 명사라 동사로 쓰지 않아요. '돌아왔어'는 I'm back home, '무사히'는 safely가 자연스러워요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: "I'm back home ___!",
              ko: '무사히 / 잘',
              answer: 'safely',
              hint: 's로 시작 · 6글자',
              tts: 'safely',
              tip: 'safely는 s-a-f-e-l-y. safe에 ly를 붙여 만드는 부사예요.',
            },
            {
              type: 'choice',
              prompt: "'비 오는 날이라 습해'에 맞는 문장은?",
              options: ["It's a rainy day, so it is humid.", "It's rainy day, so it is humid.", "It's a rain day, so it is humid.", "It's a rainy day, but it is humid."],
              answer: 0,
              explain: "day 앞에는 a를 꼭 넣고, '그래서'는 so예요. but을 쓰면 뜻이 반대가 돼요.",
            },
            {
              type: 'blank',
              sentence: 'It is a ___ day, so it is humid.',
              ko: '비 오는 날이라 습해.',
              options: ['rainy', 'rain', 'raining', 'rained'],
              answer: 0,
              explain: '명사 day 앞에서 꾸며 주는 형용사는 rainy예요. rain은 명사·동사라 day 앞에 그대로 쓰지 않아요.',
            },
            {
              type: 'listen',
              en: "It's a rainy day, so it is humid.",
              ko: '비 오는 날이라 습해.',
              options: ["It's a rainy day, so it is humid.", "It's a rainy day, so it is human.", "It's a windy day, so it is humid.", "It's a rainy day, but it is humid."],
              answer: 0,
              explain: "rainy는 '레이니', humid는 '휴미드'로 들려요.",
            },
            { type: 'shadow', en: "I'm back home safely!", ko: '집에 무사히 잘 돌아왔어!', pron: "safely는 '세이플리'." },
          ],
        },
        {
          id: 'ai-1214-l7',
          title: 'Are you like vs Do you like',
          emoji: '🪞',
          intro: "like에는 '좋아하다'와 '~같은' 두 가지 뜻이 있어요. Do you like는 좋아하는지, Are you like는 닮았는지 물어요.",
          phrases: [
            { en: 'What is the difference between "are you like" and "do you like"?', ko: 'are you like와 do you like는 뭐가 달라요?', pron: "between A and B는 '비트윈 A 앤 비'." },
            { en: 'Do you like coffee?', ko: '커피 좋아해요?', pron: "Do you like는 '두 유 라익'으로 붙여서." },
            { en: 'Are you like your sister?', ko: '언니랑 비슷한 편이에요?', pron: "Are you like는 '아 유 라익'." },
            { en: 'I like dogs.', ko: '나는 강아지를 좋아해요.', pron: "like dogs는 '라익 독스'." },
            { en: "I'm like a cat.", ko: '나는 고양이 같은 편이에요.', pron: "I'm like는 '아임 라익'." },
          ],
          notes: [
            {
              "en": "Do you like coffee?",
              "ko": "커피 좋아해요?",
              "tip": "'좋아하다'는 일반동사라서 Do you like ~?로 물어요. '커피 같은 사람이에요?'라고 하려면 Are you like coffee?를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "Are you like your sister?",
              "ko": "언니랑 비슷한 편이에요?",
              "tip": "여기 like는 '~같은·닮은'이라는 뜻이라서 be동사를 써요. Are you like your sister?는 '언니랑 비슷해요?', Do you like your sister?는 '언니를 좋아해요?'가 돼요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm like a cat.",
              "ko": "나는 고양이 같은 편이에요.",
              "tip": "I like a cat이라고 하면 '고양이 한 마리를 좋아해요'라는 뜻이에요. '고양이 같아요'는 I'm like a cat.으로 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "I like dogs.",
              "ko": "",
              "tip": "'좋아하다'일 때는 be동사 없이 I like dogs.예요. I'm like dogs.라고 하면 '나는 강아지들 같은 편이에요'가 돼요.",
              "koreanAnswer": ""
            },
            {
              "en": "What is the difference between \"are you like\" and \"do you like\"?",
              "ko": "are you like와 do you like의 차이점이 뭐예요?",
              "tip": "명사 '차이점'은 difference, '다른'은 different예요. the difference between A and B로 통째로 기억해요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'커피 좋아해요?'에 맞는 문장은?",
              options: ['Do you like coffee?', 'Are you like coffee?', 'Do you liking coffee?', 'Does you like coffee?'],
              answer: 0,
              explain: "'좋아하다'는 일반동사라서 Do you like ~?로 물어요. '커피 같은 사람이에요?'라고 하려면 Are you like coffee?를 써요.",
            },
            {
              type: 'choice',
              prompt: "'언니랑 비슷한 편이에요?'에 맞는 문장은?",
              options: ['Are you like your sister?', 'Do you like your sister?', 'Are you like sister?', 'Are you liking your sister?'],
              answer: 0,
              explain: "여기 like는 '~같은·닮은'이라는 뜻이라서 be동사를 써요. Are you like your sister?는 '언니랑 비슷해요?', Do you like your sister?는 '언니를 좋아해요?'가 돼요.",
            },
            {
              type: 'blank',
              sentence: 'Do you ___ coffee?',
              ko: '커피 좋아해요?',
              options: ['like', 'liking', 'likes', 'liked'],
              answer: 0,
              explain: "Do you 뒤에는 동사원형 like를 써요. liking이나 likes는 오지 않아요.",
            },
            {
              type: 'blank',
              sentence: 'Are you ___ your sister?',
              ko: '언니랑 비슷한 편이에요?',
              options: ['like', 'liking', 'likes', 'liked'],
              answer: 0,
              explain: "'~같은·~처럼'이라는 like는 전치사라서 모양이 늘 like예요. Are you like ~로 '~ 같은 편이에요?'를 물어요.",
            },
            {
              type: 'choice',
              prompt: "'나는 고양이 같은 편이에요.'에 맞는 문장은?",
              options: ["I'm like a cat.", 'I like a cat.', "I'm liking a cat.", "I'm like cat."],
              answer: 0,
              explain: "I like a cat이라고 하면 '고양이 한 마리를 좋아해요'라는 뜻이에요. '고양이 같아요'는 I'm like a cat.으로 써요.",
            },
            {
              type: 'choice',
              prompt: "'나는 강아지를 좋아해요.'에 맞는 문장은?",
              options: ['I like dogs.', "I'm like dogs.", 'I like dog.', "I'm like a dogs."],
              answer: 0,
              explain: "'좋아하다'일 때는 be동사 없이 I like dogs.예요. I'm like dogs.라고 하면 '나는 강아지들 같은 편이에요'가 돼요.",
            },
            {
              type: 'blank',
              sentence: 'What is the ___ between "are you like" and "do you like"?',
              ko: 'are you like와 do you like의 차이점이 뭐예요?',
              options: ['difference', 'different', 'differ', 'differences'],
              answer: 0,
              explain: "명사 '차이점'은 difference, '다른'은 different예요. the difference between A and B로 통째로 기억해요.",
            },
            {
              type: 'blank',
              sentence: '___ you like coffee?',
              ko: '커피 좋아해요?',
              options: ['Do', 'Are', 'Does', 'Is'],
              answer: 0,
              explain: "'좋아하다'는 일반동사라서 Do you ~?로 물어요. Are you like coffee?는 '커피 같은 사람이에요?'라는 다른 뜻이에요.",
            },
            { type: 'assemble', ko: '언니랑 비슷한 편이에요?', en: 'Are you like your sister?', tip: "'~같은'일 때는 Are you like + 사람 차례로 써요.", pron: "your sister는 '유어 시스터'." },
            { type: 'assemble', ko: '나는 고양이 같은 편이에요.', en: "I'm like a cat.", tip: "I'm + like + a + 명사 차례예요. a를 빼먹지 않아요.", pron: "I'm like a는 '아임 라이커'처럼 이어서." },
            { type: 'shadow', en: 'Do you like coffee?', ko: '커피 좋아해요?', pron: "Do you는 '두 유'로 붙여서." },
            { type: 'shadow', en: 'Are you like your sister?', ko: '언니랑 비슷한 편이에요?', pron: "Are you like는 '아 유 라익'." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'What is the ___ between are you like and do you like?',
              ko: '차이점',
              answer: 'difference',
              hint: 'd로 시작 · 10글자',
              tts: 'difference',
              tip: "difference는 d-i-f-f-e-r-e-n-c-e. f가 두 개, 끝은 -ce예요. '다른'은 different.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어 문장으로 직접 써 보세요.',
              ko: '커피 좋아해요?',
              answer: 'Do you like coffee?',
              hint: 'Do로 시작 · 4단어',
              tts: 'Do you like coffee?',
              tip: "'좋아하다'는 일반동사라서 Do you like coffee?예요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어 문장으로 직접 써 보세요.',
              ko: '언니랑 비슷한 편이에요?',
              answer: 'Are you like your sister?',
              hint: 'Are로 시작 · 5단어',
              tts: 'Are you like your sister?',
              tip: "'~같은'일 때는 Are you like + 사람 차례예요.",
            },
          ],
        },
        {
          id: 'ai-1214-l8',
          title: '영어 톡 줄임말',
          emoji: '💬',
          intro: "친구와 문자·톡에서 쓰는 짧은 줄임말이에요. 알파벳을 하나씩 읽고, 격식 있는 글에는 쓰지 않아요.",
          phrases: [
            { en: 'tysm', ko: '정말 고마워! (thank you so much)', pron: "'티와이에스엠' — 알파벳 그대로 읽어요." },
            { en: 'np', ko: '천만이야! (no problem)', pron: "'엔피'." },
            { en: 'yw', ko: '천만에요! (you are welcome)', pron: "'와이더블유'." },
            { en: 'idk', ko: '몰라. (I do not know)', pron: "'아이디케이'." },
            { en: 'btw', ko: '그런데 / 참고로 (by the way)', pron: "'비티더블유'." },
            { en: 'brb', ko: '금방 올게. (be right back)', pron: "'비알비'." },
            { en: 'lol', ko: '크크크, 웃을 때 (laughing out loud)', pron: "'엘오엘'." },
            { en: 'omg', ko: '헐 / 세상에 (oh my god)', pron: "'오엠지'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'정말 고마워!'를 톡으로 짧게 쓰면?",
              options: ['tysm', 'np', 'yw', 'brb'],
              answer: 0,
              explain: "tysm은 thank you so much의 줄임말이에요. 알파벳 그대로 '티와이에스엠'이라고 읽어요.",
            },
            {
              type: 'choice',
              prompt: "'천만이야!'라고 짧게 답하려면?",
              options: ['np', 'tysm', 'idk', 'omg'],
              answer: 0,
              explain: "np는 no problem의 줄임말로, 고맙다는 말에 '별거 아니야, 천만이야'라고 답할 때 써요.",
            },
            {
              type: 'choice',
              prompt: "친구가 'yw'라고 보냈어요. 무슨 뜻일까요?",
              options: ['천만에요!', '정말 고마워!', '몰라.', '금방 올게.'],
              answer: 0,
              explain: "yw는 you are welcome의 줄임말이라서 '천만에요'라는 뜻이에요.",
            },
            {
              type: 'choice',
              prompt: "'brb'의 뜻은?",
              options: ['금방 올게. (be right back)', '그런데 (by the way)', '크크크 (laughing out loud)', '헐 (oh my god)'],
              answer: 0,
              explain: "brb는 be right back. 잠깐 자리를 비울 때 '금방 올게'라고 보내요.",
            },
            {
              type: 'choice',
              prompt: "'omg'는 어떤 느낌일까요?",
              options: ['헐 / 세상에', '크크크', '몰라', '그런데'],
              answer: 0,
              explain: "omg는 oh my god의 줄임말로, 놀랐을 때 '헐, 세상에'라는 느낌이에요.",
            },
            {
              type: 'choice',
              prompt: '톡 줄임말을 쓰기에 알맞은 곳은?',
              options: ['친구와 주고받는 문자·톡', '회사에 보내는 이메일', '대학 지원서', '호텔 예약 문의'],
              answer: 0,
              explain: '줄임말은 편한 문자·톡에서만 써요. 이메일이나 지원서 같은 격식 있는 글에는 원래 단어를 그대로 써요.',
            },
            {
              type: 'blank',
              sentence: 'A: Thank you so much! B: ___!',
              ko: 'A: 정말 고마워! B: 천만에요!',
              options: ['yw', 'np', 'idk', 'lol'],
              answer: 0,
              explain: "you are welcome을 줄인 yw로 '천만에요'라고 답해요.",
            },
            {
              type: 'blank',
              sentence: '___, I am free tonight.',
              ko: '그런데, 나 오늘 밤 시간 돼.',
              options: ['btw', 'brb', 'lol', 'yw'],
              answer: 0,
              explain: "btw는 by the way. 화제를 바꾸거나 '참고로' 덧붙일 때 문장 앞에 써요.",
            },
            {
              type: 'blank',
              sentence: '___! I need some water.',
              ko: '금방 올게! 물 좀 마셔야 해.',
              options: ['brb', 'btw', 'np', 'yw'],
              answer: 0,
              explain: "be right back을 줄여 brb. 자리를 잠깐 비울 때 보내는 말이에요.",
            },
            {
              type: 'blank',
              sentence: 'That is so funny. ___',
              ko: '그거 진짜 웃기다. 크크크',
              options: ['lol', 'omg', 'btw', 'np'],
              answer: 0,
              explain: "lol은 laughing out loud. 우리말로 크크크 하고 웃는 느낌이에요.",
            },
            {
              type: 'blank',
              sentence: '___ where my phone is.',
              ko: '내 휴대폰이 어디 있는지 몰라.',
              options: ['idk', 'btw', 'brb', 'yw'],
              answer: 0,
              explain: "idk는 I do not know. 뒤에 where my phone is처럼 궁금한 내용을 붙여 써요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 줄임말을 직접 써 보세요.',
              sentence: '___! You are the best.',
              ko: '정말 고마워! 네가 최고야.',
              answer: 'tysm',
              hint: 't로 시작 · 4글자',
              tts: 'tysm',
              tip: 'tysm은 thank you so much. t-y-s-m 네 글자로 써요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 줄임말을 직접 써 보세요.',
              sentence: '___ — I do not know the answer.',
              ko: '몰라 — 답을 모르겠어.',
              answer: 'idk',
              hint: 'i로 시작 · 3글자',
              tts: 'idk',
              tip: 'idk는 I do not know. i-d-k 세 글자예요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 줄임말을 직접 써 보세요.',
              sentence: '___, are you free tonight?',
              ko: '그런데, 오늘 밤 시간 돼?',
              answer: 'btw',
              hint: 'b로 시작 · 3글자',
              tts: 'btw',
              tip: 'btw는 by the way. b-t-w로 쓰고 뒤에 쉼표를 붙이면 자연스러워요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 줄임말을 직접 써 보세요.',
              sentence: '___ — I will be back in five minutes.',
              ko: '금방 올게 — 5분 뒤에 돌아올게.',
              answer: 'brb',
              hint: 'b로 시작 · 3글자',
              tts: 'brb',
              tip: 'brb는 be right back. b-r-b 세 글자예요.',
            },
            { type: 'shadow', en: 'By the way, I am free tonight.', ko: '그런데, 나 오늘 밤 시간 돼.', pron: "By the way는 '바이 더 웨이'로 붙여서." },
          ],
        },
        {
          id: 'ai-1214-l9',
          title: '영어 톡 줄임말 2',
          emoji: '📱',
          intro: "톡에서 자주 보는 줄임말을 더 모았어요. ic·r u ok?·gm·gn·thx·plz·tbh·b4·2day·2morrow와 부탁하는 문장까지 익혀요.",
          phrases: [
            { en: 'ic', ko: '알겠어 / 그렇구나 (I see)', pron: "'아이씨'." },
            { en: 'r u ok?', ko: '괜찮아? (Are you okay?)', pron: "'알 유 오케이'." },
            { en: 'gm', ko: '좋은 아침! (good morning)', pron: "'지엠'." },
            { en: 'gn', ko: '잘 자! (good night)', pron: "'지엔'." },
            { en: 'thx', ko: '고마워 (thanks)', pron: "'땡스'라고 읽어요." },
            { en: 'plz', ko: '부탁해 / 제발 (please)', pron: "'플리즈'." },
            { en: 'tbh', ko: '솔직히 말하면 (to be honest)', pron: "'티비에이치'." },
            { en: 'b4', ko: '~ 전에 (before)', pron: "'비포'라고 읽어요. 4를 before처럼 써요." },
            { en: '2day', ko: '오늘 (today)', pron: "'투데이'. 2를 to처럼 써요." },
            { en: '2morrow', ko: '내일 (tomorrow)', pron: "'투마로우'." },
            { en: 'Add this too, plz!', ko: '이것도 추가해 줘!', pron: "add는 '애드'." },
            { en: 'Can you add this too?', ko: '이것도 추가해 줄 수 있어?', pron: "Can you는 '캔 유'로 붙여서." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'ic'의 뜻은?",
              options: ['알겠어 / 그렇구나 (I see)', '고마워 (thanks)', '부탁해 (please)', '잘 자 (good night)'],
              answer: 0,
              explain: "ic는 I see. 상대 말을 알아들었을 때 '알겠어, 그렇구나'라고 짧게 답해요.",
            },
            {
              type: 'choice',
              prompt: "친구가 'r u ok?'라고 보냈어요. 무슨 뜻일까요?",
              options: ['괜찮아? (Are you okay?)', '어디야? (Where are you?)', '몇 시야? (What time is it?)', '오늘 시간 돼? (Are you free today?)'],
              answer: 0,
              explain: "r u ok?는 Are you okay?를 소리 나는 대로 줄인 말이라서 '괜찮아?'라는 뜻이에요.",
            },
            {
              type: 'choice',
              prompt: "아침 인사 'gm'은 무엇의 줄임말일까요?",
              options: ['good morning', 'good night', 'good movie', 'go home'],
              answer: 0,
              explain: 'gm은 good morning, gn은 good night. 아침에는 gm, 밤에는 gn을 보내요.',
            },
            {
              type: 'choice',
              prompt: "밤에 '잘 자!'라고 할 때 톡으로 쓰는 말은?",
              options: ['gn', 'gm', 'thx', 'plz'],
              answer: 0,
              explain: "gn은 good night의 줄임말. 잠자리에 들 때 '잘 자'라고 보내요.",
            },
            {
              type: 'choice',
              prompt: "'tbh'의 뜻은?",
              options: ['솔직히 말하면 (to be honest)', '~ 전에 (before)', '오늘 (today)', '고마워 (thanks)'],
              answer: 0,
              explain: 'tbh는 to be honest. 자기 생각을 솔직하게 꺼낼 때 문장 앞에 붙여요.',
            },
            {
              type: 'choice',
              prompt: "'2day'와 '2morrow'의 뜻은?",
              options: ['오늘과 내일', '어제와 오늘', '아침과 저녁', '지금과 나중'],
              answer: 0,
              explain: "2는 to처럼 읽어서 2day는 today(오늘), 2morrow는 tomorrow(내일)예요.",
            },
            {
              type: 'blank',
              sentence: 'A: I am going to bed. B: ___!',
              ko: 'A: 나 잘 거야. B: 잘 자!',
              options: ['gn', 'gm', 'thx', 'ic'],
              answer: 0,
              explain: 'good night을 줄인 gn으로 잘 자 인사를 해요.',
            },
            {
              type: 'blank',
              sentence: '___ for your help.',
              ko: '도와줘서 고마워.',
              options: ['thx', 'plz', 'tbh', 'gn'],
              answer: 0,
              explain: "thanks를 줄인 thx. '고마워'라고 짧게 보낼 때 써요.",
            },
            {
              type: 'blank',
              sentence: 'Call me ___ 8.',
              ko: '8시 전에 전화해 줘.',
              options: ['b4', '2day', '2morrow', 'plz'],
              answer: 0,
              explain: "b4는 before. 숫자 4를 before처럼 써서 '~ 전에'라는 뜻이 돼요.",
            },
            {
              type: 'blank',
              sentence: 'What are you doing ___?',
              ko: '오늘 뭐 해?',
              options: ['2day', '2morrow', 'b4', 'gn'],
              answer: 0,
              explain: '2day는 today. 숫자 2를 to처럼 써요.',
            },
            {
              type: 'blank',
              sentence: 'Can you help me, ___?',
              ko: '도와줄 수 있어, 부탁해?',
              options: ['plz', 'thx', 'tbh', 'gn'],
              answer: 0,
              explain: "please를 줄인 plz. 부탁할 때 문장 끝에 붙이면 가볍고 친근해요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 줄임말을 직접 써 보세요.',
              sentence: '___! I understand.',
              ko: '알겠어! 이해했어.',
              answer: 'ic',
              hint: 'i로 시작 · 2글자',
              tts: 'ic',
              tip: 'ic는 I see. i-c 두 글자로 써요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 줄임말을 직접 써 보세요.',
              sentence: '___ a lot!',
              ko: '정말 고마워!',
              answer: 'thx',
              hint: 't로 시작 · 3글자',
              tts: 'thx',
              tip: 'thanks를 줄여 thx. t-h-x로 써요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 줄임말을 직접 써 보세요.',
              sentence: 'See you ___ lunch.',
              ko: '점심 전에 봐.',
              answer: 'b4',
              hint: 'b와 숫자 · 2글자',
              tts: 'b4',
              tip: 'b4는 before. b와 숫자 4를 붙여 써요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 줄임말을 직접 써 보세요.',
              sentence: 'See you ___!',
              ko: '내일 봐!',
              answer: '2morrow',
              hint: '숫자로 시작 · 7글자',
              tts: 'tomorrow',
              tip: '2morrow는 tomorrow. 2로 시작해서 m-o-r-r-o-w로 이어 써요.',
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어 문장으로 직접 써 보세요.',
              ko: '이것도 추가해 줘!',
              answer: 'Can you add this too?',
              accept: ['Add this too, plz!', 'Can you add this too, plz?'],
              hint: 'Can으로 시작 · 5단어',
              tts: 'Can you add this too?',
              tip: "부탁은 Can you + 동사원형. '이것도'는 this too예요.",
            },
            {
              type: 'choice',
              prompt: "'이것도 추가해 줘!'를 톡으로 부탁하는 문장은?",
              options: ['Can you add this too?', 'Can you add this?', 'Do you add this too?', 'Can you adding this too?'],
              answer: 0,
              explain: "Can you 뒤에는 동사원형 add. '이것도'는 this too로 써요. 끝에 plz를 붙이면 더 가벼워져요.",
            },
            { type: 'shadow', en: 'Can you add this too?', ko: '이것도 추가해 줄 수 있어?', pron: "Can you는 '캔 유', add this는 '애드 디스'." },
          ],
        },
        {
          id: 'ai-1214-l10',
          title: '오후 1시 영어 통화',
          emoji: '📞',
          intro: '오늘 오후 1시 전화에서 주고받은 문장이에요. 잘 들리는지 묻고, 점심과 기분 색을 말해요.',
          phrases: [
            { en: 'Can you hear me well?', ko: '제 목소리 잘 들리세요?', pron: "hear는 '히어', well은 '웰'." },
            { en: 'Yes, I can hear you well.', ko: '네, 잘 들려요.', pron: "can hear you는 '캔 히어 유'로 붙여서." },
            { en: 'Did you have lunch?', ko: '점심 드셨어요?', pron: "Did you have는 '디쥬 해브'처럼 이어서." },
            { en: 'No, not yet.', ko: '아니요, 아직이요.', pron: "not yet은 '낫 옛'." },
            { en: 'What color is your mood right now?', ko: '지금 기분은 무슨 색인가요?', pron: "mood는 '무드', right now는 '라잇 나우'." },
            { en: 'It is gray.', ko: '회색이에요.', pron: "gray는 '그레이'. 영국식으로는 grey라고도 써요." },
            { en: 'Gray days are okay too.', ko: '회색빛 날도 괜찮아요.', pron: "okay too는 '오케이 투'로 가볍게." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'How are you?'에 대한 대답으로 알맞은 것은?",
              ko: '잘 지내요.',
              options: ["I'm doing well.", 'I can hear you well.', 'Yes, I do.', 'It is gray.'],
              answer: 0,
              explain: "How are you?는 안부를 묻는 말이라 I'm doing well.로 답해요. I can hear you well.은 '목소리가 잘 들려요'라는 뜻이에요.",
            },
            { type: 'assemble', ko: '네, 잘 들려요.', en: 'Yes, I can hear you well.', tip: '전화에서 잘 들리는지 답할 때는 I can hear you well. hear는 귀에 들리는 것.', pron: "hear you는 '히어 유'로 붙여서." },
            {
              type: 'blank',
              sentence: 'Can you ___ me well?',
              ko: '제 목소리 잘 들리세요?',
              options: ['hear', 'listen', 'look', 'hearing'],
              answer: 0,
              explain: 'hear는 소리가 그냥 들리는 것, listen은 귀 기울여 듣는 것. 전화에서는 Can you hear me?라고 해요.',
            },
            {
              type: 'listen',
              en: 'No, not yet.',
              ko: '아니요, 아직이요.',
              options: ['No, not yet.', 'No, I did.', 'Yes, I did.', 'Not now, thank you.'],
              answer: 0,
              explain: 'not yet이 들리면 아직 안 했다는 뜻이에요.',
            },
            {
              type: 'choice',
              prompt: "'점심 드셨어요?'에 맞는 영어는?",
              options: ['Did you have lunch?', 'Do you have lunch?', 'Did you had lunch?', 'Are you lunch?'],
              answer: 0,
              explain: '이미 지난 일을 물으니 Did you have ~. did 뒤에는 동사원형 have를 써요.',
            },
            {
              type: 'blank',
              sentence: 'What ___ is your mood right now?',
              ko: '지금 기분은 무슨 색인가요?',
              options: ['color', 'colors', 'colorful', 'time'],
              answer: 0,
              explain: '색을 물을 때는 What color is ~? 색은 하나라 color를 단수로 써요.',
            },
            { type: 'assemble', ko: '지금 기분은 무슨 색인가요?', en: 'What color is your mood right now?', tip: "mood는 '기분'. right now를 붙이면 '바로 지금'.", pron: "mood는 '무드'." },
            { type: 'shadow', en: 'Gray days are okay too.', ko: '회색빛 날도 괜찮아요.', pron: "Gray days는 '그레이 데이즈', okay too는 '오케이 투'." },
            {
              type: 'blank',
              sentence: 'Yes, I can hear you ___.',
              ko: '네, 잘 들려요.',
              options: ['well', 'good', 'goodly', 'many'],
              answer: 0,
              explain: '동사 hear를 꾸밀 때는 부사 well을 써요. good은 형용사예요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'It is ___.',
              ko: '회색이에요.',
              answer: 'gray',
              hint: 'g로 시작 · 4글자',
              tts: 'gray',
              tip: 'gray는 g-r-a-y. 영국식 표기는 grey예요.',
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '점심 드셨어요?',
              answer: 'Did you have lunch?',
              hint: 'Did로 시작 · 4단어',
              tts: 'Did you have lunch?',
              tip: 'have lunch가 한 덩어리예요. did 뒤에는 have를 써요.',
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '아니요, 아직이요.',
              answer: 'No, not yet.',
              hint: 'No로 시작 · 3단어',
              tts: 'No, not yet.',
              tip: 'yet은 부정문 끝에 붙여 아직이라는 뜻을 더해요.',
            },
            {
              type: 'choice',
              prompt: "'내 목소리 잘 들리세요?'를 전화에서 물을 때 맞는 말은?",
              options: ['Can you hear me well?', 'Can you listen me well?', 'Do you hear me good?', 'Can you hearing me?'],
              answer: 0,
              explain: 'Can you hear me well?이 자연스러워요. listen은 listen to me처럼 to를 붙여야 해요.',
            },
          ],
        },
        {
          id: 'ai-1214-l11',
          title: '동네 산책과 점심 이야기',
          emoji: '🚶',
          intro: '오후 1시 통화 뒤에 이어진 이야기예요. 아직 안 먹은 점심과 동네 산책을 영어로 말해요.',
          phrases: [
            { en: "I haven't had lunch yet.", ko: '점심 아직 안 먹었어요.', pron: "lunch는 '런치'. launch는 '론치'에 가까운 다른 말이에요." },
            { en: 'I walked around the neighborhood.', ko: '동네 한 바퀴 걸었어요.', pron: "neighborhood는 '네이버후드'." },
            { en: 'It was around 30 minutes.', ko: '30분 정도였어요.', pron: "around는 '어라운드'." },
            { en: 'I walked for 30 minutes.', ko: '30분 동안 걸었어요.', pron: "for는 '포'로 가볍게." },
          ],
          notes: [
            {
              "en": "I haven't had lunch yet.",
              "ko": "점심 아직 안 먹었어요.",
              "tip": "haven't had는 '아직 안 했다'. yet을 문장 끝에 붙여요. lunch 앞에는 a를 붙이지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "I walked around the neighborhood.",
              "ko": "동네 한 바퀴 걸었어요.",
              "tip": "동네를 거닐 땐 around the neighborhood. 'walked to the neighborhood'는 동네에 걸어갔다는 다른 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I walked for 30 minutes.",
              "ko": "30분 동안 걸었어요.",
              "tip": "걸은 시간의 길이는 for로 말해요. 시간 앞의 at은 '몇 시에'일 때예요.",
              "koreanAnswer": ""
            },
            {
              "en": "It was around 30 minutes.",
              "ko": "30분 정도였어요.",
              "tip": "대략 몇 분이라고 할 때는 around를 앞에 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "'lunch'와 'launch'의 차이는?",
              "ko": "",
              "tip": "소리는 비슷하지만 lunch는 '점심', launch는 '시작하다·발사하다'예요. lunch 앞에 a를 붙이지 않아요.",
              "koreanAnswer": "lunch는 점심, launch는 시작하다·발사하다"
            }
          ],
          questions: [
            { type: 'assemble', ko: '동네 한 바퀴 걸었어요.', en: 'I walked around the neighborhood.', tip: "동네를 거닐 땐 around the neighborhood. 'walked to the neighborhood'는 동네에 걸어갔다는 다른 뜻이에요.", pron: "neighborhood는 '네이버후드'." },
            { type: 'assemble', ko: '30분 동안 걸었어요.', en: 'I walked for 30 minutes.', tip: '시간 길이 앞에는 for. 30분이니 minutes에 s를 붙여요.', pron: "minutes는 '미닛츠'." },
            {
              type: 'blank',
              sentence: "I haven't ___ lunch yet.",
              ko: '점심 아직 안 먹었어요.',
              options: ['had', 'have', 'has', 'having'],
              answer: 0,
              explain: "haven't 뒤에는 과거분사 had가 와요. haven't had가 한 묶음이에요.",
            },
            {
              type: 'blank',
              sentence: 'I walked ___ 30 minutes.',
              ko: '30분 동안 걸었어요.',
              options: ['for', 'at', 'on', 'in'],
              answer: 0,
              explain: "걸은 시간의 길이는 for로 말해요. 시간 앞의 at은 '몇 시에'일 때예요.",
            },
            {
              type: 'blank',
              sentence: 'It was ___ 30 minutes.',
              ko: '30분 정도였어요.',
              options: ['around', 'near', 'at', 'to'],
              answer: 0,
              explain: '대략 몇 분이라고 할 때는 around를 앞에 붙여요.',
            },
            {
              type: 'listen',
              en: "I haven't had lunch yet.",
              ko: '점심 아직 안 먹었어요.',
              options: ["I haven't had lunch yet.", "I haven't had a lunch yet.", "I don't have lunch.", 'I had lunch already.'],
              answer: 0,
              explain: 'a 없이 lunch가 들려요. 점심은 lunch 한 단어로 말해요.',
            },
            {
              type: 'choice',
              prompt: "'점심 아직 안 먹었어요'에 맞는 문장은?",
              options: ["I haven't had lunch yet.", "I don't have lunch yet.", "I didn't have lunch yet.", "I haven't lunch yet."],
              answer: 0,
              explain: "아직 안 했다는 지금까지 이어지는 일이라 haven't had. did가 아니라 have를 써요.",
            },
            { type: 'shadow', en: 'I walked around the neighborhood.', ko: '동네 한 바퀴 걸었어요.', pron: "walked around는 '워크트 어라운드'로 붙여서." },
            { type: 'shadow', en: 'It was around 30 minutes.', ko: '30분 정도였어요.', pron: "around 30은 '어라운드 써티'로." },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: "I haven't had ___ yet.",
              ko: '점심',
              answer: 'lunch',
              hint: 'l로 시작 · 5글자',
              tts: 'lunch',
              tip: "lunch는 l-u-n-c-h. '론치'가 아니라 '런치'로 읽어요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '30분 동안 걸었어요.',
              answer: 'I walked for 30 minutes.',
              hint: 'I로 시작 · 5단어',
              tts: 'I walked for 30 minutes.',
              tip: 'for를 빼면 30분에 걸었다는 뜻이 안 통해요. minutes는 복수.',
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '동네 한 바퀴 걸었어요.',
              answer: 'I walked around the neighborhood.',
              hint: 'I로 시작 · 5단어',
              tts: 'I walked around the neighborhood.',
              tip: 'around를 빠뜨리면 동네에 걸어갔다는 뜻이 돼요.',
            },
          ],
        },
        {
          id: 'ai-1214-l12',
          title: '사진 묻기와 톡 줄임말',
          emoji: '📸',
          intro: '오늘 채팅에서 물어보신 photo와, 보낸 사진을 영어로 묻는 법, thx·np 줄임말이에요.',
          phrases: [
            { en: 'photo', ko: '사진', pron: "photo는 '포우토우'. ph를 ㅍ 소리로 읽어요." },
            { en: 'Send me the photo.', ko: '나한테 사진 보내줘.', pron: "Send me는 '센드 미'로 붙여서." },
            { en: 'Take a photo!', ko: '사진 찍자!', pron: "Take a는 '테이커'처럼 이어서." },
            { en: 'What is the photo you sent me?', ko: '나한테 보낸 그 사진 뭐야?', pron: "sent는 '센트'. you sent me를 붙여서." },
            { en: 'thx', ko: '고마워 (thanks)', pron: "thx는 '땡스'라고 읽어요." },
            { en: 'np', ko: '천만에 (no problem)', pron: "np는 '엔피'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'사진'을 영어로 쓸 때 철자가 맞는 것은?",
              options: ['photo', 'potho', 'photoe', 'foto'],
              answer: 0,
              explain: 'photo는 p-h-o-t-o 다섯 글자예요. ph가 ㅍ 소리라서 f를 쓰지 않아요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'Take a ___.',
              ko: '사진',
              answer: 'photo',
              hint: 'p로 시작 · 5글자',
              tts: 'photo',
              tip: 'photo는 p-h-o-t-o. h가 두 번째예요. potho가 아니라 p-h-o-t-o로 써요.',
            },
            { type: 'assemble', ko: '나한테 사진 보내줘.', en: 'Send me the photo.', tip: "'누구에게 + 무엇을' 순서라서 Send me the photo. the를 붙여 '그 사진'이 돼요.", pron: "Send me는 '센드 미'로 붙여서." },
            {
              type: 'blank',
              sentence: 'What is the photo you ___ me?',
              ko: '나한테 보낸 그 사진 뭐야?',
              options: ['sent', 'send', 'sended', 'sending'],
              answer: 0,
              explain: '이미 보낸 일이라 send의 과거형 sent를 써요. sended라는 말은 없어요.',
            },
            { type: 'assemble', ko: '나한테 보낸 그 사진 뭐야?', en: 'What is the photo you sent me?', tip: 'What is ~?로 묻고, the photo you sent me가 한 덩어리예요. the photo를 뒤에서 you sent me가 꾸며 줘요.', pron: "sent는 '센트'." },
            {
              type: 'listen',
              en: 'What is the photo you sent me?',
              ko: '나한테 보낸 그 사진 뭐야?',
              options: ['What is the photo you sent me?', 'What is the photo you send me?', 'What photo did you send me?', 'Where is the photo you sent me?'],
              answer: 0,
              explain: "sent의 끝 소리 '트'가 들리면 이미 보낸 사진을 묻는 말이에요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어 문장으로 직접 써 보세요.',
              ko: '나한테 보낸 그 사진 뭐야?',
              answer: 'What is the photo you sent me?',
              hint: 'What으로 시작 · 7단어',
              tts: 'What is the photo you sent me?',
              tip: 'sent는 send의 과거형이에요. you sent me를 photo 뒤에 붙여요.',
            },
            {
              type: 'choice',
              prompt: "톡에서 'thx'는 무슨 뜻일까요?",
              options: ['고마워 (thanks)', '생각해 (think)', '셋 (three)', '택시 (taxi)'],
              answer: 0,
              explain: 'thx는 thanks를 짧게 쓴 말이에요. 모음을 빼고 thx로 써요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 줄임말을 직접 써 보세요.',
              sentence: 'A: ___! B: np!',
              ko: '고마워!',
              answer: 'thx',
              hint: 't로 시작 · 3글자',
              tts: 'thanks',
              tip: 'thanks를 톡에서는 thx로 써요. 읽을 때는 그냥 thanks라고 말해요.',
            },
            {
              type: 'blank',
              sentence: 'A: thx! B: ___!',
              ko: 'A: 고마워! B: 천만에!',
              options: ['np', 'thx', 'plz', 'gn'],
              answer: 0,
              explain: 'np는 no problem의 줄임말로 천만에라는 뜻이에요. thx는 고마워, plz는 제발이에요.',
            },
            {
              type: 'choice',
              prompt: "'np'가 뜻하는 것은?",
              options: ['천만에 (no problem)', '새 페이지 (new page)', '아무도 없음 (no people)', '다음 문제 (next problem)'],
              answer: 0,
              explain: 'np는 no problem을 줄인 말이에요. 누가 고맙다고 하면 np!라고 답해요.',
            },
            { type: 'shadow', en: 'What is the photo you sent me?', ko: '나한테 보낸 그 사진 뭐야?', pron: "What is the는 '와릿더'처럼 붙여서 말해요." },
          ],
        },
        {
          id: 'ai-1214-l13',
          title: '오후 4시 통화 · 점심과 상상 퀴즈',
          emoji: '📞',
          intro: '오후 4시 통화에서 나눈 점심 인사와, 못 알아들었을 때 다시 묻는 말, 오늘 어디로 날아가고 싶은지 묻는 상상 질문이에요.',
          phrases: [
            { en: 'Did you have lunch?', ko: '점심 먹었어요?', pron: "Did you는 '디쥬'처럼 붙여서." },
            { en: 'Yes, I had lunch.', ko: '네, 점심 먹었어요.', pron: "had는 '해드'로 짧게." },
            { en: 'Repeat, please.', ko: '다시 한 번 말씀해 주실래요?', pron: "Repeat은 '리피트'." },
            { en: 'Can you say that again?', ko: '다시 한 번 말씀해 주실래요?', pron: "again은 '어겐'." },
            { en: 'Where would you fly today?', ko: '오늘 어디로 날아가고 싶어요?', pron: "would you는 '우쥬'처럼 붙여서." },
            { en: "No, I'm not tired.", ko: '아니요, 안 피곤해요.', pron: "tired는 '타이어드'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'점심 먹었어요'에 맞는 문장은?",
              ko: '점심 먹었어요.',
              options: ['I had lunch.', 'I have lunch.', 'I have a lunch.', 'I had a lunch.'],
              answer: 0,
              explain: "이미 먹은 일은 과거형 had를 써요. 'I have lunch'는 평소에 점심을 먹는다는 뜻이에요. lunch 앞에는 a를 붙이지 않아요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'Yeah, I ___ lunch.',
              ko: '먹었어요 (have의 과거형)',
              answer: 'had',
              hint: 'h로 시작 · 3글자',
              tts: 'had',
              tip: '이미 먹은 일이라 have가 아니라 had. h-a-d 세 글자예요.',
            },
            {
              type: 'choice',
              prompt: '잘 안 들려서 다시 말해 달라고 정중히 부탁할 때 맞는 말은?',
              options: ['Can you say that again?', 'Can you say that?', 'Say again that.', 'You say that again?'],
              answer: 0,
              explain: "again(다시)이 꼭 들어가야 '다시 말해 주세요'가 돼요. 'Can you say that?'은 '그거 말해 줄 수 있어?'라서 다시 달라는 뜻이 없어요.",
            },
            {
              type: 'type',
              prompt: '아래 뜻을 영어로 직접 써 보세요.',
              ko: '다시 한 번 말씀해 주실래요?',
              answer: 'Repeat, please.',
              accept: ['Repeat please.'],
              hint: 'R로 시작 · 2단어',
              tts: 'Repeat, please.',
              tip: "please를 끝에 붙이면 정중한 부탁이 돼요. 통화에서 'Repeat.'만 말하면 조금 딱딱하게 들려요.",
            },
            { type: 'assemble', ko: '오늘 어디로 날아가고 싶어요?', en: 'Where would you fly today?', tip: "would를 쓰면 '만약 그럴 수 있다면' 하는 상상 질문이 돼요. fly는 날다.", pron: "would you는 '우쥬'처럼 붙여서." },
            {
              type: 'blank',
              sentence: 'Where ___ you fly today?',
              ko: '오늘 어디로 날아가고 싶어요?',
              options: ['would', 'will', 'do', 'are'],
              answer: 0,
              explain: '상상해서 묻는 말이라 would를 써요. will을 쓰면 실제로 갈 계획을 묻는 말이 돼요.',
            },
            {
              type: 'listen',
              en: 'Are you tired now?',
              ko: '지금 피곤해요?',
              options: ['Are you tired now?', 'Are you tired?', 'You are tired now?', 'Are you tiring now?'],
              answer: 0,
              explain: "now가 들리면 '지금'을 묻는 말이에요. Are you로 시작하는 질문이에요.",
            },
            {
              type: 'choice',
              prompt: "'아니요, 안 피곤해요'에 맞는 문장은?",
              options: ["No, I'm not tired.", "No, I don't tired.", "No, I'm not tire.", "No, I amn't tired."],
              answer: 0,
              explain: "tired는 형용사라서 be동사 뒤에 와요. 'I am not'의 줄임은 'I'm not'이에요. amn't라는 말은 쓰지 않아요.",
            },
            { type: 'shadow', en: 'Repeat, please.', ko: '다시 한 번 말씀해 주실래요?', pron: "Repeat, please는 '리피트, 플리즈'로 끊어서." },
            { type: 'shadow', en: 'Where would you fly today?', ko: '오늘 어디로 날아가고 싶어요?', pron: "would you는 '우쥬'처럼 붙여서." },
          ],
        },
        {
          id: 'ai-1214-l14',
          title: '오후 5시 통화 · 공원 산책과 행복',
          emoji: '🌧️',
          intro: '오후 5시 통화에서 비 오는 날 공원을 걷는다고 한 말, 우산 이야기, 그리고 남편과 수가 있어서 행복하다고 한 문장을 그대로 다시 연습해요.',
          phrases: [
            { en: "I'm walking in the park.", ko: '공원에서 걷고 있어요.', pron: "walking은 '워킹', in the park는 '인 더 파크'로 붙여서." },
            { en: "It's a rainy day.", ko: '비 오는 날이에요.', pron: "a rainy day는 '어 레이니 데이'로 이어서." },
            { en: "It's gloomy.", ko: '날씨가 우중충해요.', pron: "gloomy는 '글루미'." },
            { en: 'I have an umbrella.', ko: '우산 있어요.', pron: "an umbrella는 '언 엄브렐라'로 붙여서." },
            { en: 'My husband and Sue make me happy.', ko: '남편과 수가 저를 행복하게 해요.', pron: "make me happy는 '메이크 미 해피'." },
            { en: "I have them, so I'm happy.", ko: '그들이 있어서 행복해요.', pron: "them은 '뎀', so는 '쏘'로 짧게." },
            { en: 'Should I smile?', ko: '제가 웃어야 해요?', pron: "Should I는 '슈드 아이'로 붙여서." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'공원에서 걷고 있어요'에 맞는 문장은?",
              options: ["I'm walking in the park.", "I'm walking on the park.", "I walk in the park now.", "I'm walk in the park."],
              answer: 0,
              explain: "지금 걷고 있는 중이라 be동사 + -ing인 I'm walking을 써요. 공원 안을 걷는 거라 장소 앞에는 in을 붙여요.",
            },
            {
              type: 'blank',
              sentence: "It's ___ rainy day.",
              ko: '비 오는 날이에요.',
              options: ['a', 'an', 'the', 'some'],
              answer: 0,
              explain: "day는 셀 수 있는 명사라서 '하나의 비 오는 날' = a rainy day로 써요. rainy는 r 소리로 시작하니 an이 아니라 a예요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: "It's ___.",
              ko: '날씨가 우중충해요 / 우울해요',
              answer: 'gloomy',
              hint: 'g로 시작 · 6글자',
              tts: 'gloomy',
              tip: 'gloomy는 g-l-o-o-m-y. o가 두 개예요. 비 오고 흐린 날 날씨를 말할 때 딱 좋은 단어예요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'I have an ___.',
              ko: '우산',
              answer: 'umbrella',
              hint: 'u로 시작 · 8글자',
              tts: 'umbrella',
              tip: 'umbrella는 u-m-b-r-e-l-l-a. b 다음에 r이 오고, l이 두 개예요.',
            },
            {
              type: 'blank',
              sentence: 'I have ___ umbrella.',
              ko: '우산 있어요.',
              options: ['an', 'a', 'the', 'two'],
              answer: 0,
              explain: "umbrella는 '엄' 하고 모음 소리로 시작해서 a가 아니라 an을 써요. a umbrella라고 쓰면 소리가 붙어 버려요.",
            },
            {
              type: 'assemble',
              ko: '남편과 수가 저를 행복하게 해요.',
              en: 'My husband and Sue make me happy.',
              tip: "'나를 행복하게 만든다'는 make me happy 틀을 통째로 외워 두면 좋아요. me를 빼면 뜻이 어색해져요.",
              pron: "make me happy는 '메이크 미 해피'로 붙여서.",
            },
            {
              type: 'blank',
              sentence: 'My husband and Sue ___ me happy.',
              ko: '남편과 수가 저를 행복하게 해요.',
              options: ['make', 'makes', 'making', 'are make'],
              answer: 0,
              explain: '주어가 남편과 수, 두 사람이라 복수예요. 복수 주어 뒤에는 -s를 붙이지 않고 make를 써요.',
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'They make me ___.',
              ko: '행복한',
              answer: 'happy',
              hint: 'h로 시작 · 5글자',
              tts: 'happy',
              tip: 'happy는 h-a-p-p-y. p가 두 개예요. 오늘 통화에서 마지막에 하신 그 말이에요.',
            },
            {
              type: 'choice',
              prompt: "'그들이 있어서 행복해요'에 맞는 문장은?",
              options: ["I have them, so I'm happy.", "I have they, so I'm happy.", "I have them, so I happy.", "I have him, so I'm happy."],
              answer: 0,
              explain: "동사 have 뒤에는 목적격 them을 써요. they는 주어 자리에만 와요. 그리고 so 뒤에는 be동사를 빼먹지 말고 I'm happy로 완전한 문장을 만들어요.",
            },
            {
              type: 'listen',
              en: "I'm walking in the park.",
              ko: '공원에서 걷고 있어요.',
              options: ["I'm walking in the park.", "I'm walking in the rain.", "I'm working in the park.", "I'm walking to the park."],
              answer: 0,
              explain: "walking(걷다)과 working(일하다)은 소리가 비슷해요. in the park가 들리면 공원 안을 걷는다는 뜻이에요.",
            },
            { type: 'assemble', ko: '제가 웃어야 해요?', en: 'Should I smile?', tip: "Should I ~?는 '제가 ~할까요?' 하고 물을 때 쓰는 틀. smile은 웃다예요.", pron: "Should I는 '슈드 아이'로 붙여서." },
            { type: 'shadow', en: "It's a rainy day.", ko: '비 오는 날이에요.', pron: "It's a는 '이츠어'처럼 붙여서, rainy day는 '레이니 데이'." },
            { type: 'shadow', en: 'My husband and Sue make me happy.', ko: '남편과 수가 저를 행복하게 해요.', pron: "and는 '앤'으로 가볍게, make me happy는 '메이크 미 해피'." },
          ],
        },
        {
          id: 'ai-1214-l15',
          title: '저녁 7시 퀴즈 통화 · 저녁과 날씨',
          emoji: '🌙',
          intro: '저녁 7시 퀴즈 통화에서 맞히신 세 문장이에요. 저녁 아직 안 먹었다고 말하고, 비 오는 날씨를 말하고, Because로 이유를 붙여요.',
          phrases: [
            { en: 'Did you have dinner?', ko: '저녁 드셨어요?', pron: "Did you have는 '디쥬 해브'처럼 이어서, dinner는 '디너'." },
            { en: "I haven't had dinner.", ko: '저녁 아직 안 먹었어요.', pron: "haven't had는 '해븐 해드'로 붙여서." },
            { en: 'No, not yet.', ko: '아니요, 아직이요.', pron: "not yet은 '낫 옛'." },
            { en: "It's a rainy day.", ko: '비 오는 날이에요.', pron: "It's a는 '이츠어'처럼 붙여서, rainy day는 '레이니 데이'." },
            { en: "It's rainy.", ko: '비가 와요.', pron: "rainy는 '레이니'." },
            { en: 'Because I have a guest.', ko: '손님이 오셔서요.', pron: "Because I는 '비코즈 아이'로 붙여서, a guest는 '어 게스트'." },
            { en: 'I have a guest.', ko: '손님이 있어요.', pron: "a guest는 '어 게스트'로 붙여서." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'저녁 아직 안 먹었어요'에 맞는 문장은?",
              options: ["I haven't had dinner.", "I haven't dinner.", "I don't have dinner.", "I didn't had dinner."],
              answer: 0,
              explain: "have의 과거분사는 had예요. haven't 뒤에 had를 꼭 넣어서 I haven't had dinner.라고 해요. had를 빼고 I haven't dinner.라고 하면 뜻이 안 통해요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: "I haven't ___ dinner.",
              ko: '저녁 아직 안 먹었어요',
              answer: 'had',
              hint: 'h로 시작 · 3글자',
              tts: "I haven't had dinner.",
              tip: 'had는 h-a-d 세 글자예요. 통화에서 had를 빼고 I haven\'t dinner.라고 하셨는데, had만 넣으면 바로 맞는 문장이 돼요.',
            },
            {
              type: 'blank',
              sentence: 'I ___ had dinner.',
              ko: '저녁 아직 안 먹었어요.',
              options: ["haven't", "hasn't", "didn't", "don't"],
              answer: 0,
              explain: "주어가 I라서 haven't를 써요. hasn't는 he·she·it에 붙어요. 그리고 did 뒤에는 had가 아니라 have가 와서 I didn't had dinner.는 틀린 문장이에요.",
            },
            {
              type: 'listen',
              en: "I haven't had dinner.",
              ko: '저녁 아직 안 먹었어요.',
              options: ["I haven't had dinner.", "I haven't had lunch.", "I don't have dinner.", "I have had dinner."],
              answer: 0,
              explain: "had가 들리면 '이미 먹었다'는 뜻이에요. 앞에 haven't가 붙으면 '아직 안 먹었다'가 되고, lunch가 들리면 점심 이야기가 돼요.",
            },
            {
              type: 'choice',
              prompt: "'저녁 먹었어요'에 맞는 문장은?",
              ko: '저녁 먹었어요.',
              options: ['I had dinner.', 'I had a dinner.', 'I had an dinner.', 'I have dinner yesterday.'],
              answer: 0,
              explain: "dinner는 lunch처럼 하나 둘로 세지 않는 말이라 a를 붙이지 않아요. 지난 일을 말하니 have가 아니라 had를 써서 I had dinner.라고 해요.",
            },
            {
              type: 'blank',
              sentence: "It's a ___ day.",
              ko: '비 오는 날이에요.',
              options: ['rainy', 'rain', 'raining', 'rains'],
              answer: 0,
              explain: "day를 꾸며 주는 자리에는 형용사 rainy를 써요. rain은 명사(비), raining은 '비가 오는 중'이라는 동사라 이 자리에 오지 않아요.",
            },
            {
              type: 'choice',
              prompt: "'비 오는 날이에요'에 맞는 문장은?",
              options: ["It's a rainy day.", "It's rainy day.", "It's a rain day.", "It's a raining day."],
              answer: 0,
              explain: "day는 셀 수 있는 명사라 a를 꼭 붙여요. 그래서 a rainy day예요. 통화에서 It's rainy day.라고 하셨는데 a만 넣으면 완벽한 문장이 돼요.",
            },
            {
              type: 'assemble',
              ko: '손님이 오셔서요.',
              en: 'Because I have a guest.',
              tip: "Because 뒤에는 '누가 + 어떻게 한다'를 통째로 붙여요. Because I have a guest.는 '손님이 있다'는 이유를 말하는 문장이에요.",
              pron: "Because I는 '비코즈 아이'로 붙여서, a guest는 '어 게스트'.",
            },
            {
              type: 'choice',
              prompt: "'손님이 오셔서요'라고 이유를 말할 때 맞는 문장은?",
              options: ['Because I have a guest.', 'Because I have guest.', 'Because have a guest.', 'Because I has a guest.'],
              answer: 0,
              explain: "guest는 셀 수 있는 명사라 a를 붙여요. Because 뒤에는 주어 I와 동사 have가 다 있어야 하고, I가 주어면 has가 아니라 have를 써요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: '___ I have a guest.',
              ko: '손님이 오셔서요',
              answer: 'Because',
              hint: 'B로 시작 · 7글자',
              tts: 'Because I have a guest.',
              tip: 'Because는 B-e-c-a-u-s-e 일곱 글자예요. 이유를 말할 때 문장 맨 앞에 붙이는 말이라서 because로 작게 써도 정답이에요.',
            },
            { type: 'shadow', en: "I haven't had dinner.", ko: '저녁 아직 안 먹었어요.', pron: "haven't had는 '해븐 해드'로 붙여서, dinner는 '디너'." },
            { type: 'shadow', en: "It's a rainy day.", ko: '비 오는 날이에요.', pron: "It's a는 '이츠어'처럼 붙여서, rainy day는 '레이니 데이'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1215',
      date: '2026-12-15',
      title: "12월 15일 · haven't had vs didn't have",
      subtitle: "haven't had vs didn't have · yet · What's the difference · disappointed",
      emoji: '💬',
      color: 'sky',
      custom: true,
      lessons: [
        {
          id: 'ai-1215-l1',
          title: "haven't had vs didn't have · disappointed",
          emoji: '⏳',
          intro: "오늘 아침에 haven't had와 didn't have의 차이를 물어보셨죠. 한 줄로 잡아 두고, 채팅에서 철자가 헷갈렸던 disappointed까지 같이 익혀요.",
          phrases: [
            { en: "I haven't had dinner.", ko: '나 아직 저녁 안 먹었어요.', pron: "haven't had는 '해븐 해드'로 붙여서." },
            { en: "I didn't have dinner.", ko: '나 그때 저녁 안 먹었어요.', pron: "didn't have는 '디든 해브'로 붙여서." },
            { en: "I didn't have dinner yesterday.", ko: '나 어제 저녁 안 먹었어요.', pron: "yesterday는 '예스터데이'." },
            { en: "I haven't had lunch yet.", ko: '나 아직 점심 안 먹었어요.', pron: "yet은 '옛'으로 짧게." },
            { en: "What's the difference between haven't had and didn't have?", ko: "haven't had와 didn't have의 차이가 뭐예요?", pron: "difference는 '디퍼런스'." },
            { en: 'I am disappointed.', ko: '나 실망했어요.', pron: "disappointed는 '디서포인티드'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나 아직 저녁 안 먹었어요'에 맞는 문장은?",
              options: ["I didn't have dinner.", "I don't have dinner.", "I haven't had dinner.", "I haven't dinner."],
              answer: 2,
              explain: "아직 안 먹었고 지금도 배고픈 상태라서, have의 과거분사 had를 넣은 haven't had를 써요. I haven't dinner.는 동사가 빠져서 뜻이 안 통해요.",
            },
            {
              type: 'choice',
              prompt: "'나 어제 저녁 안 먹었어요'에 맞는 문장은?",
              options: ["I haven't had dinner yesterday.", "I didn't have dinner yesterday.", "I don't have dinner yesterday.", "I didn't had dinner yesterday."],
              answer: 1,
              explain: "yesterday처럼 끝난 과거를 가리키는 말이 있으면 didn't have를 써요. haven't had는 '지금까지'라서 yesterday와 함께 쓰지 않고, did 뒤에는 동사원형 have가 와요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ had dinner yet.',
              ko: '나 아직 저녁 안 먹었어요.',
              options: ["haven't", "didn't", "don't", "wasn't"],
              answer: 0,
              explain: "yet(아직)은 지금까지 이어지는 말이라 haven't had와 짝을 이뤄요. didn't는 yesterday처럼 끝난 과거와 함께 써요.",
            },
            {
              type: 'blank',
              sentence: "I didn't ___ dinner.",
              ko: '나 저녁 안 먹었어요.',
              options: ['have', 'had', 'having', 'has'],
              answer: 0,
              explain: "didn't 뒤에는 언제나 동사원형이 와요. 그래서 had가 아니라 have예요.",
            },
            {
              type: 'type',
              prompt: "'아직 저녁 안 먹었어요' — 빈칸에 들어갈 두 단어를 써 보세요.",
              sentence: 'I ___ dinner.',
              ko: '나 아직 저녁 안 먹었어요.',
              answer: "haven't had",
              hint: "have의 과거분사 had와 붙여서 · 두 단어",
              tts: "I haven't had dinner.",
              tip: "have - had - had로 변해요. haven't 뒤에는 과거분사 had를 꼭 넣어요.",
            },
            {
              type: 'type',
              prompt: "'어제 저녁 안 먹었어요' — 빈칸에 들어갈 두 단어를 써 보세요.",
              sentence: 'I ___ dinner yesterday.',
              ko: '나 어제 저녁 안 먹었어요.',
              answer: "didn't have",
              hint: "didn't 뒤는 동사원형 · 두 단어",
              tts: "I didn't have dinner yesterday.",
              tip: "didn't 뒤에는 동사원형 have가 와요. did가 이미 과거라서 had를 또 쓰지 않아요.",
            },
            {
              type: 'type',
              prompt: "'나 실망했어요.'를 영어로 써 보세요. 철자를 조심해 보세요.",
              ko: '나 실망했어요.',
              answer: 'I am disappointed.',
              accept: ["I'm disappointed."],
              hint: "d-i-s-a-p-p-o-i-n-t-e-d · p가 두 개",
              tts: 'I am disappointed.',
              tip: "disappointed는 p가 두 개예요. 내가 실망한 기분은 -ed, 대상이 실망스러우면 -ing(disappointing)를 써요.",
            },
            {
              type: 'assemble',
              ko: '나 어제 저녁 안 먹었어요.',
              en: "I didn't have dinner yesterday.",
              tip: "didn't have를 한 덩어리로 기억하고, yesterday는 문장 끝에 붙여요.",
              pron: "didn't have는 '디든 해브', yesterday는 '예스터데이'.",
            },
            {
              type: 'listen',
              en: "What's the difference between haven't had and didn't have?",
              ko: "haven't had와 didn't have의 차이가 뭐예요?",
              options: ["What's the different between haven't had and didn't have?", "How is the difference haven't had and didn't have?", "What's the difference between haven't had and didn't have?", "What's the difference of haven't had and didn't have?"],
              answer: 2,
              explain: "difference는 '차이'라는 명사예요. different는 '다른'이라는 형용사라서 이 자리에 혼자 오지 못해요. 두 가지를 나란히 놓을 때는 between A and B를 써요.",
            },
            { type: 'shadow', en: "I haven't had dinner.", ko: '나 아직 저녁 안 먹었어요.', pron: "haven't had는 '해븐 해드'로 붙여서, dinner는 '디너'." },
            { type: 'shadow', en: 'I am disappointed.', ko: '나 실망했어요.', pron: "disappointed는 '디서포인티드'. p 두 번을 살려서." },
          ],
        },
        {
          id: 'ai-1215-l2',
          title: '오전 9시 퀴즈 통화 · 아침식사와 겨울비 산책',
          emoji: '📞',
          intro: '오전 9시 퀴즈 통화에서 세 문제 다 맞히신 문장이에요. 아침 먹었다고 말하고, 강아지를 산책시켰다고 말하고, 겨울비와 여름 장마를 구분해 봐요.',
          phrases: [
            { en: 'Did you have breakfast?', ko: '아침 드셨어요?', pron: "Did you have는 '디쥬 해브'처럼 이어서, breakfast는 '브렉퍼스트'." },
            { en: 'I had breakfast.', ko: '아침 먹었어요.', pron: "I had는 '아이 해드'로 붙여서." },
            { en: "It's a rainy day.", ko: '비 오는 날이에요.', pron: "It's a는 '이츠어'처럼 붙여서, rainy day는 '레이니 데이'." },
            { en: 'I walked my dog.', ko: '강아지 산책시켰어요.', pron: "walked my는 '워크트 마이'로 붙여서, dog는 '도그'." },
            { en: 'I have an umbrella.', ko: '우산 있어요.', pron: "have an은 '해브 언'으로 붙여서, umbrella는 '엄브렐러'." },
            { en: 'Can you repeat?', ko: '다시 말씀해 주실래요?', pron: "Can you는 '캔유'로 붙이고 끝을 살짝 올려서." },
            { en: "It's winter rain.", ko: '겨울비예요.', pron: "winter rain은 '윈터 레인'." },
            { en: "It's summer rain.", ko: '여름 장마예요.', pron: "summer는 '서머'. 장마는 summer rain 또는 monsoon이라고 해요." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'아침 먹었어요'에 맞는 문장은?",
              options: ['I had breakfast.', 'I had a breakfast.', 'I have breakfast yesterday.', 'I eat breakfast yesterday.'],
              answer: 0,
              explain: "breakfast는 dinner처럼 하나 둘로 세지 않는 말이라 a를 붙이지 않아요. 지난 일을 말하니 have가 아니라 had를 써서 I had breakfast.라고 해요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'I had ___.',
              ko: '아침 먹었어요.',
              answer: 'breakfast',
              hint: 'b로 시작 · 9글자',
              tts: 'I had breakfast.',
              tip: 'breakfast는 b-r-e-a-k-f-a-s-t. break(깨다)와 fast(단식)가 붙어서 만들어진 말이에요. 통화에서는 black list처럼 들려서 헷갈렸죠.',
            },
            {
              type: 'blank',
              sentence: "It's ___ rainy day.",
              ko: '비 오는 날이에요.',
              options: ['a', 'an', 'the', 'some'],
              answer: 0,
              explain: "day는 셀 수 있는 명사라 a를 붙여요. rainy는 r 소리로 시작하니 an이 아니라 a예요. 그래서 a rainy day.",
            },
            {
              type: 'blank',
              sentence: 'I have ___ umbrella.',
              ko: '우산 있어요.',
              options: ['an', 'a', 'the', 'two'],
              answer: 0,
              explain: "umbrella는 '엄' 하고 모음 소리로 시작해서 a가 아니라 an을 써요. 통화에서 I have umbrella.라고 하셨는데 an만 넣으면 완벽한 문장이 돼요.",
            },
            {
              type: 'choice',
              prompt: "'강아지 산책시켰어요'에 맞는 문장은?",
              options: ['I walked my dog.', 'I walked for my dog.', 'I walk for my dog.', 'I walked dog.'],
              answer: 0,
              explain: "walk는 '~를 산책시키다'라는 뜻을 가진 동사라서 뒤에 for 없이 바로 my dog를 붙여요. 지난 일이라 walk가 아니라 walked를 써요. 통화에서 I walk for my dog.라고 하셨는데 for를 빼고 walked로 바꾸면 딱 맞아요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'I ___ my dog.',
              ko: '강아지 산책시켰어요.',
              answer: 'walked',
              hint: 'walk + ed · 6글자',
              tts: 'I walked my dog.',
              tip: 'walk는 규칙동사라 과거형에 -ed만 붙여 walked예요. 통화에서 I walked dog.라고 하셨는데 my만 더하면 완성돼요.',
            },
            {
              type: 'assemble',
              ko: '강아지 산책시켰어요.',
              en: 'I walked my dog.',
              tip: "walk 뒤에 for를 넣지 말고 walk + my dog를 한 덩어리로 기억하세요. '누구를 산책시키다'는 walk + 사람이나 동물이에요.",
              pron: "walked my는 '워크트 마이'로 붙여서, dog는 '도그'.",
            },
            {
              type: 'choice',
              prompt: "'다시 말씀해 주실래요?'에 맞는 문장은?",
              options: ['Can you repeat?', 'Can you repeats?', 'Can you repeating?', 'You can repeat?'],
              answer: 0,
              explain: "Can you 뒤에는 동사원형 repeat가 와요. 소리가 잘 안 들릴 때 Can you repeat?라고 하면 정중하게 다시 말해 달라는 표현이에요. 통화에서 딱 이렇게 물으셨어요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'Can you ___?',
              ko: '다시 말씀해 주실래요?',
              answer: 'repeat',
              hint: 'r로 시작 · 6글자',
              tts: 'Can you repeat?',
              tip: 'repeat는 r-e-p-e-a-t. re(다시)와 peat(말하다)로 나눠 기억하면 철자가 쉬워요. 전화 소리가 끊길 때 바로 써먹은 표현이에요.',
            },
            {
              type: 'listen',
              en: "It's winter rain.",
              ko: '겨울비예요.',
              options: ["It's winter rain.", "It's summer rain.", "It's winter train.", "It's windy rain."],
              answer: 0,
              explain: "winter(겨울)와 summer(여름)는 소리가 다르게 들려요. rain(비)과 train(기차)도 구분해 보세요. 여름 장마는 summer rain이라고 해서 winter rain과 짝을 이뤄요.",
            },
            {
              type: 'choice',
              prompt: "'겨울비예요'에 맞는 문장은?",
              options: ["It's winter rain.", "It's a winter rain.", "It's winter rains.", "It's raining winter."],
              answer: 0,
              explain: "rain은 셀 수 없는 명사라 a를 붙이거나 -s를 붙이지 않아요. 그래서 It's winter rain.이에요. 여름 장마는 summer rain 또는 monsoon이라고 해요.",
            },
            { type: 'shadow', en: 'I walked my dog.', ko: '강아지 산책시켰어요.', pron: "walked my는 '워크트 마이'로 붙여서, dog는 '도그'." },
            { type: 'shadow', en: 'Can you repeat?', ko: '다시 말씀해 주실래요?', pron: "Can you는 '캔유'로 붙이고 끝을 살짝 올려서 물음표처럼." },
          ],
        },
        {
          id: 'ai-1215-l3',
          title: '오전 11시 퀴즈 통화 · 점심·산책·하루 종일 비',
          emoji: '📞',
          intro: "오전 11시 퀴즈 통화에서 세 문제 다 맞히셨어요. 잘 들린다고 말하고, 부정 답은 No로 시작하고, 하루 종일 비가 온다고 말해 봐요.",
          phrases: [
            { en: 'Can you hear me clearly?', ko: '제 말이 잘 들리세요?', pron: "Can you는 '캔유', hear me는 '히어 미', clearly는 '클리얼리'." },
            { en: 'I can hear you clearly.', ko: '네, 선명하게 잘 들려요.', pron: "hear you는 '히어 유'로 붙여서, clearly는 '클리얼리'." },
            { en: 'Did you have lunch yet?', ko: '점심 벌써 드셨어요?', pron: "Did you는 '디쥬'로 붙여서, lunch는 '런치'." },
            { en: "No, I haven't had lunch yet.", ko: '아직 점심 안 먹었어요.', pron: "haven't had는 '해븐 해드'로 붙여서, yet은 '옛'으로 짧게." },
            { en: 'I walked my dog.', ko: '강아지 산책시켰어요.', pron: "walked my는 '워크트 마이'로 붙여서, dog는 '도그'." },
            { en: 'Is it humid?', ko: '습해요?', pron: "Is it은 '이짓'으로 붙여서, humid는 '휴미드'." },
            { en: 'It is humid and it is a rainy day.', ko: '습하고 비 오는 날이에요.', pron: "humid는 '휴미드', rainy day는 '레이니 데이'." },
            { en: 'It is raining all day.', ko: '하루 종일 비가 와요.', pron: "raining은 '레이닝', all day는 '올 데이'로 붙여서." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'네, 선명하게 잘 들려요'에 맞는 문장은?",
              options: ['I can hear you clearly.', 'I can listen you clearly.', 'I can hear you clear.', 'I can hear clearly you.'],
              answer: 0,
              explain: "hear는 '저절로 들리다'라서 뒤에 you를 바로 붙여요. listen은 '귀 기울이다'라서 listen to you처럼 to가 필요해요. 들리는 것에는 hear를 써요.",
            },
            {
              type: 'type',
              prompt: '빈칸에 들어갈 단어를 직접 써 보세요.',
              sentence: 'I can hear you ___.',
              ko: '네, 선명하게 잘 들려요.',
              answer: 'clearly',
              hint: 'clear + ly · 7글자',
              tts: 'I can hear you clearly.',
              tip: "clearly는 clear(선명한)에 ly를 붙인 말이에요. c-l-e-a-r-l-y 일곱 글자. 통화에서 Clearly.라고 한 단어로 끊어 말하셨는데, 문장 안에서는 hear you clearly처럼 이어서 말해요.",
            },
            {
              type: 'choice',
              prompt: "'아직 점심 안 먹었어요'에 맞는 문장은?",
              options: ["Yeah, I haven't had lunch yet.", "No, I haven't had lunch yet.", "No, I didn't had lunch yet.", "No, I haven't lunch yet."],
              answer: 1,
              explain: "아직 안 먹었다는 부정 답이라서 문장 맨 앞은 Yeah가 아니라 No예요. 통화에서 Yeah, I haven't had lunch.라고 시작하셨는데, No로 바꾸고 끝에 yet을 붙이면 딱 맞아요.",
            },
            {
              type: 'type',
              prompt: "'아직 점심 안 먹었어요' — 빈칸에 들어갈 두 단어를 써 보세요.",
              sentence: 'No, I ___ lunch yet.',
              ko: '아직 점심 안 먹었어요.',
              answer: "haven't had",
              hint: "have의 과거분사 · 두 단어",
              tts: "No, I haven't had lunch yet.",
              tip: "haven't 뒤에는 과거분사 had가 와요. have - had - had. 아침에 했던 haven't had를 오늘 두 번 써먹은 거예요.",
            },
            {
              type: 'listen',
              en: 'Did you have lunch yet?',
              ko: '점심 벌써 드셨어요?',
              options: ['Did you had lunch yet?', 'Do you have lunch yet?', 'Did you have lunch yet?', 'Did you have launch yet?'],
              answer: 2,
              explain: "Did가 이미 과거라서 뒤에는 동사원형 have가 와요. lunch는 '런치'(점심)이고 launch는 '론치'(발사, 개시)라서 소리와 철자가 달라요.",
            },
            {
              type: 'blank',
              sentence: 'I walked ___ dog.',
              ko: '강아지 산책시켰어요.',
              options: ['me', 'I', 'my', 'mine'],
              answer: 2,
              explain: "dog 앞에서 '내' 강아지라고 하려면 my를 써요. me는 '나를', I는 주어, mine은 '내 것'이라는 뜻이라서 dog를 꾸미지 못해요.",
            },
            {
              type: 'blank',
              sentence: 'It is ___ and it is a rainy day.',
              ko: '습하고 비 오는 날이에요.',
              options: ['humidity', 'humid', 'humidly', 'humids'],
              answer: 1,
              explain: "It is 뒤에는 '습한'이라는 형용사 humid가 와요. humidity는 '습도'라는 명사라서 It is humidity라고 하면 '그것은 습도다'가 돼요.",
            },
            {
              type: 'assemble',
              ko: '습하고 비 오는 날이에요.',
              en: 'It is humid and it is a rainy day.',
              tip: 'humid and it is를 한 덩어리로 묶어서, and 앞뒤로 같은 It is가 나온다고 기억하세요.',
              pron: "humid는 '휴미드', and는 '앤', rainy day는 '레이니 데이'.",
            },
            {
              type: 'choice',
              prompt: "'하루 종일 비가 와요'에 맞는 문장은?",
              options: ['It is raining all day.', 'It is raining all days.', 'It is rain all day.', 'It rains all the day long time.'],
              answer: 0,
              explain: "지금 비가 오는 중이라서 is raining을 써요. '하루 종일'은 all day라고 해요. all days는 '모든 날들'이라는 뜻이라서 하루 종일이 아니에요.",
            },
            {
              type: 'type',
              prompt: "'하루 종일' — 빈칸에 들어갈 두 단어를 써 보세요.",
              sentence: 'It is raining ___.',
              ko: '하루 종일 비가 와요.',
              answer: 'all day',
              hint: 'all + day · 두 단어',
              tts: 'It is raining all day.',
              tip: "all day는 '하루 종일'이라는 덩어리예요. 통화 끝에 하루 종일, All day.라고 바로 떠올리신 그 표현이에요.",
            },
            { type: 'shadow', en: 'It is raining all day.', ko: '하루 종일 비가 와요.', pron: "raining은 '레이닝', all day는 '올 데이'로 붙여서." },
            { type: 'shadow', en: 'I can hear you clearly.', ko: '네, 선명하게 잘 들려요.', pron: "hear you는 '히어 유', clearly는 '클리얼리'." },
          ],
        },
        {
          id: 'ai-1215-l4',
          title: '오후 2시 퀴즈 통화 · Are you like · disappointed · having guests',
          emoji: '📞',
          intro: "오후 2시 재시도 퀴즈 통화에서 세 문제 다 끝까지 해내셨어요. Are you like(닮았어요)와 like(좋아해요)를 갈라 두고, disappointed와 having guests까지 손에 익혀요.",
          phrases: [
            { en: 'Are you like your sister?', ko: '언니랑 닮았어요? (비슷한 편이에요?)', pron: "Are you는 '아 유'로 붙여서, sister는 '시스터'." },
            { en: 'I am like my sister.', ko: '나는 언니랑 닮았어요.', pron: "I am like는 '아이 앰 라이크'로 붙여서." },
            { en: 'I like my sister.', ko: '나는 언니를 좋아해요.', pron: "I like는 '아이 라이크'로 붙여서." },
            { en: 'I like coffee.', ko: '나는 커피를 좋아해요.', pron: "coffee는 '커피'로 짧게." },
            { en: "I'm disappointed.", ko: '나 실망했어요.', pron: "disappointed는 '디서포인티드', p 두 번을 살려서." },
            { en: 'Do you like having guests at home?', ko: '집에 손님 오는 거 좋아하세요?', pron: "having guests는 '해빙 게스츠'로 붙여서." },
            { en: 'I like having guests.', ko: '손님 오는 거 좋아해요.', pron: "like having은 '라이크 해빙'." },
            { en: "I didn't understand.", ko: '이해 못 했어요.', pron: "didn't understand는 '디든 언더스탠드'로 붙여서." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나는 언니랑 닮았어요'에 맞는 문장은?",
              options: ['I like my sister.', 'I am like my sister.', 'I am liking my sister.', 'I like to my sister.'],
              answer: 1,
              explain: "be like는 '닮다, 비슷하다'라는 뜻이에요. I like my sister.라고 하면 '나는 언니를 좋아해요'가 되어 뜻이 완전히 달라져요. 통화에서 I like my sister.라고 하셨는데, am을 넣어 I am like my sister.가 맞아요.",
            },
            {
              type: 'type',
              prompt: "'나는 언니랑 닮았어요.'를 직접 써 보세요. 좋아한다는 like와 헷갈리지 마세요.",
              ko: '나는 언니랑 닮았어요.',
              answer: 'I am like my sister.',
              accept: ["I'm like my sister."],
              hint: 'I am like로 시작 · 5단어',
              tts: 'I am like my sister.',
              tip: "닮았다고 말할 때는 be동사에 like를 붙여요. am like를 한 덩어리로 '앰 라이크'라고 이어서 말해요.",
            },
            {
              type: 'choice',
              prompt: "'나는 커피를 좋아해요'에 맞는 문장은?",
              options: ['I am like coffee.', 'I like coffee.', 'I am liking coffee.', 'I like coffee am.'],
              answer: 1,
              explain: "좋아하는 것은 그냥 like예요. I am like coffee.라고 하면 '나는 커피 같은 사람이에요'가 돼요. be like와 like는 am 하나 차이로 뜻이 갈려요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ coffee.',
              ko: '나는 커피를 좋아해요.',
              options: ['like', 'am like', 'liking', 'likes'],
              answer: 0,
              explain: "동사 like 하나만 있으면 '좋아해요'예요. am like가 들어가면 '커피 같은 사람이다'가 되고, I 뒤에는 likes를 쓰지 않아요.",
            },
            {
              type: 'choice',
              prompt: "'나 실망했어요'에 맞는 문장은?",
              options: ['I am disappointment.', "I'm a disappointed.", "I'm disappointed.", 'I am disappointing.'],
              answer: 2,
              explain: "disappointment는 '실망'이라는 명사예요. 내 기분을 말할 때는 형용사 disappointed를 쓰고, 형용사 앞에는 a를 붙이지 않아요. disappointing은 '실망스러운'이라서 대상이 실망스러울 때 써요.",
            },
            {
              type: 'type',
              prompt: "'나 실망했어요.'를 직접 써 보세요. a를 넣지 말고 철자를 조심해요.",
              ko: '나 실망했어요.',
              answer: 'I am disappointed.',
              accept: ["I'm disappointed."],
              hint: 'd-i-s-a-p-p-o-i-n-t-e-d · p 두 개',
              tts: 'I am disappointed.',
              tip: "통화에서 I am disappointment. 그리고 I'm a disappointed.까지 말해 보셨어요. 명사가 아니라 형용사 disappointed 하나면 되고, a는 필요 없어요.",
            },
            {
              type: 'blank',
              sentence: 'I like ___ guests.',
              ko: '손님 오는 거 좋아해요.',
              options: ['having', 'have', 'had', 'to having'],
              answer: 0,
              explain: "like 뒤에 '~하는 것'이 오면 동사에 ing를 붙여요. 그래서 have가 아니라 having이에요.",
            },
            {
              type: 'type',
              noCard: true,   /* 'I like having guests.' 카드와 같은 뜻이라 카드 탭에는 한 장만 */
              prompt: "'집에 손님 오는 거 좋아해요' — 빈칸에 들어갈 두 단어를 써 보세요.",
              sentence: 'I like ___ at home.',
              ko: '집에 손님 오는 거 좋아해요.',
              answer: 'having guests',
              hint: 'have에 ing · 두 단어',
              tts: 'I like having guests at home.',
              tip: "having guests는 '손님 맞이하는 것'이라는 덩어리예요. 통화 끝에 I like having guests.를 두 번이나 말하셨어요.",
            },
            {
              type: 'assemble',
              ko: '손님 오는 거 좋아해요.',
              en: 'I like having guests.',
              tip: 'like having guests를 한 덩어리로 기억해요. having 뒤에는 guest에 s를 붙여 guests.',
              pron: "like having은 '라이크 해빙', guests는 '게스츠'.",
            },
            {
              type: 'listen',
              en: 'Do you like having guests at home?',
              ko: '집에 손님 오는 거 좋아하세요?',
              options: ['Do you like have guests at home?', 'Are you like having guests at home?', 'Do you like having guests at home?', 'Do you like having guest at home?'],
              answer: 2,
              explain: "like 뒤에는 동명사 having이 와요. Are you like라고 하면 '손님 오는 것과 닮았어요'가 되어 버려요. guests는 손님이 여럿이라 s를 붙여요.",
            },
            {
              type: 'type',
              prompt: "'이해 못 했어요.'를 직접 써 보세요.",
              ko: '이해 못 했어요.',
              answer: "I didn't understand.",
              accept: ['I did not understand.'],
              hint: "didn't + 동사원형 · 3단어",
              tts: "I didn't understand.",
              tip: "통화에서 I didn't, Understand.라고 끊어서 말하셨어요. didn't 뒤에는 동사원형 understand가 와요. 지금 이해가 안 될 때는 I don't understand.라고 해요.",
            },
            { type: 'shadow', en: 'I am like my sister.', ko: '나는 언니랑 닮았어요.', pron: "I am like는 '아이 앰 라이크'로 붙여서, sister는 '시스터'." },
            { type: 'shadow', en: "I'm disappointed.", ko: '나 실망했어요.', pron: "disappointed는 '디서포인티드', p 두 번을 살려서." },
          ],
        },
        {
          id: 'ai-1215-l5',
          title: '저녁 7시 퀴즈 통화 · makes me · back home safely',
          emoji: '📞',
          intro: "저녁 7시 퀴즈 통화에서 세 문제 다 끝까지 말해서 맞히셨어요. '~가 나를 행복하게 해요'의 makes me를 손에 익히고, I'm so tired와 makes me tired의 차이, 그리고 home을 넣은 I'm back home safely까지 정리해요.",
          phrases: [
            { en: 'What makes you happy today?', ko: '오늘 무엇이 당신을 행복하게 하나요?', pron: "What makes you는 '왓 메익스 유'로 붙여서, happy는 '해피'." },
            { en: 'My pet makes me happy.', ko: '내 반려동물이 나를 행복하게 해요.', pron: "makes me는 '메익스 미'로 붙여서." },
            { en: 'Sue makes me happy.', ko: '수가 나를 행복하게 해요.', pron: "Sue는 '수', makes me happy는 '메익스 미 해피'." },
            { en: "I'm so tired.", ko: '나 너무 피곤해요. (내가 피곤한 상태)', pron: "I'm so는 '아임 소'로 붙여서." },
            { en: 'Driving makes me tired.', ko: '운전이 나를 피곤하게 해요.', pron: "Driving은 '드라이빙', makes me tired는 '메익스 미 타이어드'." },
            { en: 'Are you back home?', ko: '집에 돌아왔어요?', pron: "back home은 '백 홈'으로 붙여서." },
            { en: "I'm back home safely.", ko: '집에 무사히 돌아왔어요.', pron: "safely는 '세이플리', f 소리를 살려서." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'수가 나를 행복하게 해요'에 맞는 문장은?",
              options: ['Sue make me happy.', 'Sue is make me happy.', 'Sue making me happy.', 'Sue makes me happy.'],
              answer: 3,
              explain: "주어 Sue가 한 사람(3인칭 단수)이라서 동사 make 뒤에 s를 붙여 makes를 써요. 주어가 I나 you, 복수일 때만 make 그대로 써요.",
            },
            {
              type: 'type',
              prompt: "'내 반려동물이 나를 행복하게 해요.'를 직접 써 보세요.",
              ko: '내 반려동물이 나를 행복하게 해요.',
              answer: 'My pet makes me happy.',
              hint: 'My pet으로 시작 · makes me happy · 5단어',
              tts: 'My pet makes me happy.',
              tip: "통화에서 My pet makes me happy.를 아주 또박또박 말하셨어요. make에 s를 붙이는 것만 잊지 마세요.",
            },
            {
              type: 'blank',
              sentence: 'Sue ___ me happy.',
              ko: '수가 나를 행복하게 해요.',
              options: ['make', 'makes', 'making', 'to make'],
              answer: 1,
              explain: "주어 Sue가 3인칭 단수라서 동사에 s를 붙여 makes예요. 한 사람이 주어일 때 make, makes를 고르는 문제가 시험에도 자주 나와요.",
            },
            {
              type: 'choice',
              prompt: "'운전이 나를 피곤하게 해요'에 맞는 문장은?",
              options: ['Driving makes me tired.', "I'm so tired.", 'Driving make me tired.', 'Driving makes me tiring.'],
              answer: 0,
              explain: "통화에서 I'm so tired.라고 하셨는데, 그건 '내가 피곤하다'는 내 상태예요. '운전이 나를 피곤하게 한다'는 주어가 운전이라서 Driving makes me tired.라고 해요. Driving은 동명사 주어라 한 가지 일로 보아 단수 취급해서 makes를 써요.",
            },
            {
              type: 'type',
              prompt: "'운전이 나를 피곤하게 해요.'를 직접 써 보세요.",
              ko: '운전이 나를 피곤하게 해요.',
              answer: 'Driving makes me tired.',
              hint: 'Driving으로 시작 · makes me tired · 4단어',
              tts: 'Driving makes me tired.',
              tip: "drive에 ing를 붙여 Driving을 주어로 써요. 'drive'가 아니라 'driving'이에요. 뒤에는 makes me tired가 통째로 와요.",
            },
            {
              type: 'type',
              prompt: "'집에 무사히 돌아왔어요' — 빈칸에 들어갈 한 단어를 써 보세요.",
              sentence: "I'm back ___ safely.",
              ko: '집에 무사히 돌아왔어요.',
              answer: 'home',
              hint: '집을 뜻하는 짧은 단어 · 4글자',
              tts: "I'm back home safely.",
              tip: "통화에서 I'm back safely.라고 하셨는데, home을 넣어야 '집에'가 살아요. home은 back 뒤에 아무 전치사 없이 그냥 붙여요.",
            },
            {
              type: 'type',
              prompt: "'집에 무사히 돌아왔어요.'를 끝까지 직접 써 보세요. safely 철자를 조심해요.",
              ko: '집에 무사히 돌아왔어요.',
              answer: "I'm back home safely.",
              accept: ['I am back home safely.'],
              hint: 's-a-f-e-l-y · 5단어',
              tts: "I'm back home safely.",
              tip: "safely는 'safe(안전한)'에 ly를 붙인 부사예요. 철자는 s-a-f-e-l-y로 f 하나예요.",
            },
            {
              type: 'assemble',
              ko: '수가 나를 행복하게 해요.',
              en: 'Sue makes me happy.',
              tip: 'Sue makes me happy를 한 덩어리로 기억해요. 주어가 한 사람이라 makes에 s가 붙어요.',
              pron: "Sue는 '수', makes me happy는 '메익스 미 해피'.",
            },
            {
              type: 'listen',
              en: 'Driving makes me tired.',
              ko: '운전이 나를 피곤하게 해요.',
              options: ['Driving make me tired.', 'Driving makes me tiring.', 'Drive makes me tired.', 'Driving makes me tired.'],
              answer: 3,
              explain: "동명사 주어 Driving은 단수 취급해서 makes가 와요. tiring은 '피곤하게 만드는'이라서 내 기분을 말할 때는 tired를 써요. 주어 자리에는 동사원형 drive가 아니라 Driving이 와요.",
            },
            { type: 'shadow', en: 'My pet makes me happy.', ko: '내 반려동물이 나를 행복하게 해요.', pron: "makes me는 '메익스 미'로 붙여서, happy는 '해피'." },
            { type: 'shadow', en: 'Driving makes me tired.', ko: '운전이 나를 피곤하게 해요.', pron: "Driving makes me는 '드라이빙 메익스 미'로 이어서, tired는 '타이어드'." },
            { type: 'shadow', en: "I'm back home safely.", ko: '집에 무사히 돌아왔어요.', pron: "I'm back home은 '아임 백 홈'으로 붙여서, safely는 '세이플리'." },
          ],
        },
        {
          id: 'ai-1215-l6',
          title: '저녁 8시 퀴즈 통화 · mood · a guest · 오랜만이에요',
          emoji: '📞',
          intro: "오늘 마지막 저녁 8시 퀴즈 통화에서도 세 문제 다 끝까지 말해서 맞히셨어요. 기분 색은 My mood is ~로 말하고, 손님 한 분은 a guest로 챙기고, 오랜만이에요는 It's been a long time.으로 정리해요. 통화에서 먼저 나온 How have you been?도 같이 익혀 둬요.",
          phrases: [
            { en: 'What color is your mood tonight?', ko: '오늘 밤 기분은 무슨 색이에요?', pron: "What color is는 '왓 컬러 이즈'로 붙여서, mood는 '무드'." },
            { en: 'My mood is blue.', ko: '내 기분은 파란색이에요.', pron: "My mood is는 '마이 무드 이즈'로 붙여서, blue는 '블루'." },
            { en: "It's blue today.", ko: '오늘은 파란색이에요.', pron: "It's blue는 '이츠 블루'로 붙여서, today는 '투데이'." },
            { en: 'Because I have a guest.', ko: '손님이 있어서요.', pron: "Because I have a는 '비코즈 아이 해브 어'로 이어서, guest는 '게스트'." },
            { en: 'I have guests.', ko: '손님들이 와 있어요.', pron: "guests는 '게스츠'로 끝에 s를 살짝." },
            { en: 'How have you been?', ko: '그동안 잘 지내셨어요?', pron: "How have you been은 '하우 해브 유 빈'으로 붙여서, 끝을 살짝 올려서." },
            { en: "It's been a long time.", ko: '오랜만이에요.', pron: "It's been a는 '이츠 빈 어'로 붙여서, long time은 '롱 타임'." },
            { en: 'Long time no see.', ko: '오랜만이에요. (편하게 하는 인사)', pron: "Long time no see는 '롱 타임 노우 씨'로 이어서." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'오늘 기분은 파란색이에요' — 기분 색을 말할 때 가장 자연스러운 문장은?",
              options: ['Today is blue.', 'My mood is blue.', 'My mood is a blue.', 'My mood blue is.'],
              answer: 1,
              explain: "통화에서 Today is blue.라고 하셨는데 뜻은 통해요. 다만 '내 기분'을 콕 집어 말할 때는 My mood is ~가 더 자연스러워요. 색 이름 앞에는 a를 붙이지 않아서 My mood is a blue.는 틀려요.",
            },
            {
              type: 'type',
              prompt: "'내 기분은 파란색이에요.'를 직접 써 보세요.",
              ko: '내 기분은 파란색이에요.',
              answer: 'My mood is blue.',
              accept: ["It's blue today."],
              hint: 'My mood로 시작 · is blue · 4단어',
              tts: 'My mood is blue.',
              tip: "통화에서 나온 Today is blue.도 뜻은 통해요. 기분을 또렷하게 말하고 싶을 때 My mood is blue.를 쓰고, It's blue today.도 자연스러운 표현이에요.",
            },
            {
              type: 'blank',
              sentence: 'Because I have ___ guest.',
              ko: '손님이 있어서요.',
              options: ['a', 'an', 'the', 'some'],
              answer: 0,
              explain: "guest는 셀 수 있는 명사고 g로 시작해서 a를 붙여요. an은 모음 소리로 시작하는 말 앞에 붙고, 처음 꺼내는 손님이라 the보다 a가 자연스러워요.",
            },
            {
              type: 'type',
              prompt: "'손님 한 분이 있어요' — 빈칸에 들어갈 두 단어를 써 보세요.",
              sentence: 'I have ___.',
              ko: '손님 한 분이 있어요.',
              answer: 'a guest',
              hint: '관사 + 손님 · 두 단어',
              tts: 'I have a guest.',
              tip: "guest 앞에 a를 꼭 챙겨요. a guest를 두 단어 한 덩어리로 기억하면 통화에서 Because I have. Guest.처럼 끊기지 않아요.",
            },
            {
              type: 'type',
              prompt: "'손님이 있어서요.'를 끝까지 직접 써 보세요.",
              ko: '손님이 있어서요.',
              answer: 'Because I have a guest.',
              hint: 'Because I have a guest · 5단어',
              tts: 'Because I have a guest.',
              tip: "Because는 이유를 말할 때 문장 맨 앞에 붙여요. 철자는 B-e-c-a-u-s-e, 그리고 guest 앞의 a를 잊지 마세요.",
            },
            {
              type: 'assemble',
              ko: '손님이 있어서요.',
              en: 'Because I have a guest.',
              tip: 'Because I have a guest를 한 덩어리로 기억해요. Because 다음에 I have a guest가 통째로 와요.',
              pron: "Because I have a는 '비코즈 아이 해브 어'로 이어서, guest는 '게스트'.",
            },
            {
              type: 'choice',
              prompt: "'오랜만이에요'에 맞는 문장은?",
              options: ["It's been long time.", 'It is been a long time.', "It's been a long time.", "It's a long time been."],
              answer: 2,
              explain: "It's는 It has의 줄임말이라 뒤에 과거분사 been이 와요. 그래서 It's been a long time.이에요. a long time은 한 덩어리로 붙여서 써요.",
            },
            {
              type: 'blank',
              sentence: "It's ___ a long time.",
              ko: '오랜만이에요.',
              options: ['been', 'be', 'being', 'was'],
              answer: 0,
              explain: "It's(=It has) 뒤에는 be의 과거분사 been이 와요. was를 넣으면 '그때 오랜만이었다'로 뜻과 시제가 달라져요.",
            },
            {
              type: 'type',
              prompt: "'오랜만이에요.'를 직접 써 보세요. been 철자를 조심해요.",
              ko: '오랜만이에요.',
              answer: "It's been a long time.",
              accept: ['It has been a long time.', 'Long time no see.'],
              hint: "It's been a long time · been은 e 두 개",
              tts: "It's been a long time.",
              tip: "It's는 It has의 줄임말이에요. been은 b-e-e-n으로 e가 두 개, a long time은 붙여서 기억해요.",
            },
            {
              type: 'listen',
              en: 'How have you been?',
              ko: '그동안 잘 지내셨어요?',
              options: ['How you have been?', 'How have you been?', 'How are you been?', 'How have you being?'],
              answer: 1,
              explain: "통화에서 오랜만이에요를 물으실 때 How have you been?을 먼저 말하셨는데, 그게 딱 맞는 표현이에요. have가 주어 앞으로 나가고 동사는 과거분사 been이 와요. How are you?는 '지금 어떻게 지내요?'라서, 오랜만에 만났을 땐 How have you been?이 좋아요.",
            },
            { type: 'shadow', en: 'My mood is blue.', ko: '내 기분은 파란색이에요.', pron: "My mood is는 '마이 무드 이즈'로 붙여서, blue는 '블루'." },
            { type: 'shadow', en: 'Because I have a guest.', ko: '손님이 있어서요.', pron: "Because I have a는 '비코즈 아이 해브 어'로 이어서, guest는 '게스트'." },
            { type: 'shadow', en: "It's been a long time.", ko: '오랜만이에요.', pron: "It's been a는 '이츠 빈 어'로 붙여서, long time은 '롱 타임'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1216',
      date: '2026-12-16',
      title: '12월 16일 · 아침 산책과 운전 중 퀴즈',
      subtitle: "haven't had breakfast yet · walk my dog twice a day · 운전 중 퀴즈 · clear 발음 · Calling me makes me smile · I have to eat right now · I'm so tired this evening · go to bed early", 
      emoji: '📞',
      color: 'purple',
      custom: true,
      lessons: [
        {
          id: 'ai-1216-l1',
          title: '10시 통화 · 아침과 산책, walk vs work',
          emoji: '🐕',
          intro: "10시 퀴즈 통화에서 '아직 아침 안 먹었어요'와 '하루에 두 번 강아지를 산책시켜요' 두 문장을 끝까지 해내셨어요. 발음이 어렵다고 하셔서 breakfast, twice a day, walk와 work까지 소리 내어 익혀요.",
          phrases: [
            { en: "I haven't had breakfast yet.", ko: '나 아직 아침 안 먹었어요.', pron: "haven't had는 '해븐 해드'로 붙여서, breakfast는 '브렉퍼스트'로 r을 살려서." },
            { en: 'I walk my dog twice a day.', ko: '나 하루에 두 번 강아지를 산책시켜요.', pron: "walk는 '워~크'로 입을 동그랗게, twice a day는 '트와이스 어 데이'로 붙여서." },
            { en: 'I take my dog for a walk.', ko: '나 강아지를 산책시켜요.', pron: "take my dog for a는 '테익 마이 도그 포러'로 이어서, walk는 '워~크'." },
            { en: 'I walk my dog.', ko: '나 강아지를 산책시켜요.', pron: "walk는 '워~크'. work보다 o를 길게 끌어요." },
            { en: 'I work every day.', ko: '나 매일 일해요.', pron: "work는 '워크'로 짧고 힘을 빼서, every day는 '에브리 데이'." },
            { en: "What's the difference between walk and work?", ko: 'walk와 work의 차이가 뭐예요?', pron: "difference는 '디퍼런스'. walk는 '워~크', work는 '워크'로 소리를 다르게." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나는 하루에 두 번 강아지를 산책시켜요'에 맞는 문장은?",
              options: [
                'I walk my dog twice today.',
                'I walk my dog two eyes a day.',
                'I walk my dog twice a day.',
                'I walking my dog twice a day.',
              ],
              answer: 2,
              explain: "하루에 두 번은 twice a day예요. twice today는 '오늘 두 번'이라 매일 하는 일이 아니에요. two eyes(눈 두 개)와 twice(두 번)는 소리가 비슷해서 헷갈리기 쉬워요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ had breakfast yet.',
              ko: '나 아직 아침 안 먹었어요.',
              options: ["didn't", "haven't", "don't", "wasn't"],
              answer: 1,
              explain: "yet(아직)이 있으면 지금까지 이어지는 말이라 haven't had를 써요. breakfast 앞에는 a를 넣지 않아요.",
            },
            {
              type: 'type',
              prompt: "'아직 아침 안 먹었어요.'를 끝까지 직접 써 보세요.",
              ko: '나 아직 아침 안 먹었어요.',
              answer: "I haven't had breakfast yet.",
              accept: ['I have not had breakfast yet.', "I didn't have breakfast yet."],
              hint: "I haven't had breakfast yet · 5단어",
              tts: "I haven't had breakfast yet.",
              tip: "have - had - had. haven't 뒤에 과거분사 had를 꼭 넣고, yet은 맨 끝에 붙여요. breakfast는 b-r-e-a-k-f-a-s-t. 미국 회화에서는 I didn't have breakfast yet.도 많이 써서 정답으로 인정해요. (didn't 뒤엔 원형 have!)",
            },
            {
              type: 'type',
              prompt: "통화에서 '블랙퍼스트'처럼 들렸어요. '아침 식사'를 영어로 직접 써 보세요.",
              ko: '아침 식사',
              answer: 'breakfast',
              hint: 'b-r-e-a-k-f-a-s-t · 9글자',
              tts: 'breakfast',
              tip: "break(끊다) + fast(금식)예요. r을 살려 '브렉퍼스트'로 읽으면 훨씬 잘 들려요.",
            },
            {
              type: 'assemble',
              ko: '나 강아지를 산책시켜요.',
              en: 'I take my dog for a walk.',
              tip: "통화에서 I take my dog까지만 말하셨는데, take 뒤에 for a walk를 붙이면 '산책시키다'가 완성돼요.",
              pron: "take my dog for a는 '테익 마이 도그 포러'로 붙여서, walk는 '워~크'.",
            },
            {
              type: 'blank',
              sentence: 'I ___ my dog twice a day.',
              ko: '나 하루에 두 번 강아지를 산책시켜요.',
              options: ['walk', 'work', 'walking', 'works'],
              answer: 0,
              explain: "산책시키다는 walk예요. work는 '일하다'라서 여기에 넣으면 뜻이 달라져요. I 뒤에는 동사원형을 써요.",
            },
            {
              type: 'blank',
              sentence: 'I take my dog ___ a walk.',
              ko: '나 강아지를 산책시켜요.',
              options: ['to', 'on', 'at', 'for'],
              answer: 3,
              explain: "take (목적어) for a walk가 한 덩어리예요. for a walk를 통째로 외워 두면 통화에서 바로 나와요.",
            },
            {
              type: 'choice',
              prompt: "'산책시키다'에 맞는 동사는?",
              options: ['work', 'word', 'walk', 'wake'],
              answer: 2,
              explain: "walk는 '걷다·산책시키다'예요. work는 '일하다', word는 '단어', wake는 '깨다'예요. 소리가 비슷한 단어라 하나씩 짝지어 기억해요.",
            },
            {
              type: 'type',
              prompt: "'산책하다'를 영어로 직접 써 보세요. work와 철자가 달라요.",
              ko: '산책하다',
              answer: 'walk',
              hint: 'w-a-l-k · 4글자',
              tts: 'walk',
              tip: "walk는 w-a-l-k, work는 w-o-r-k예요. walk의 l은 묵음이라 '워~크'로 길게, work는 '워크'로 짧게 들려요.",
            },
            {
              type: 'type',
              prompt: "'나는 매일 일해요.'를 직접 써 보세요.",
              ko: '나는 매일 일해요.',
              answer: 'I work every day.',
              hint: 'I work every day · 4단어',
              tts: 'I work every day.',
              tip: "every day(두 단어)는 '매일', everyday(한 단어)는 '일상의'라는 형용사예요. 동사가 없으니 work를 꼭 넣어요.",
            },
            {
              type: 'listen',
              en: 'I walk my dog twice a day.',
              ko: '나 하루에 두 번 강아지를 산책시켜요.',
              options: [
                'I walk my dog twice today.',
                'I worked my dog twice a day.',
                'I want my dog twice a day.',
                'I walk my dog twice a day.',
              ],
              answer: 3,
              explain: "walk가 want처럼 들리지 않게 o를 길게 '워~크'로 내요. 하루에 두 번은 twice a day, 오늘 두 번은 twice today예요.",
            },
            { type: 'shadow', en: 'I walk my dog twice a day.', ko: '나 하루에 두 번 강아지를 산책시켜요.', pron: "walk는 '워~크'로 입을 동그랗게, my dog는 '마이 도그', twice a day는 '트와이스 어 데이'로 붙여서." },
            { type: 'shadow', en: "I haven't had breakfast yet.", ko: '나 아직 아침 안 먹었어요.', pron: "haven't had는 '해븐 해드'로 이어서, breakfast는 '브렉퍼스트', yet은 '옛'으로 짧게." },
          ],
        },
        {
          id: 'ai-1216-l2',
          title: '12/16 낮 12시 운전 중 퀴즈 & clear 발음',
          emoji: '🚗',
          intro: "운전 중에 다시 걸린 12시 퀴즈 통화에서 네 문장을 다 맞히셨어요. clear만 '쿨러'처럼 발음하셔서 다시 잡고, 마지막에 말한 'Call me makes me smile.'은 Calling으로 고쳐 익혀요.",
          phrases: [
            { en: "I'm driving.", ko: '나 운전 중이야.', pron: "I'm driving은 '아임 드라이빙'. drive에 -ing를 붙여 '드라이빙'으로 이어서." },
            { en: "I'm disappointed.", ko: '나 실망했어.', pron: "disappointed는 '디서포인티드'. 형용사 앞에는 a를 붙이지 않아요." },
            { en: "It's a clear day.", ko: '오늘은 맑은 날이야.', pron: "clear는 '클리어'. 앞 L은 혀끝을 윗니 뒤에 대고 '클', 뒤 R은 혀를 살짝 말아 '리어'. '쿨러(cooler)'가 아니에요." },
            { en: 'Ask me a question.', ko: '저한테 질문 하나 해 주세요.', pron: "question은 '퀘스천'. Ask me a는 '애스크 미 어'로 붙여서." },
            { en: 'Calling me makes me smile.', ko: '전화해 주는 게 날 웃게 해줘요.', pron: "Calling은 '콜링', makes me는 '메익스 미', smile은 '스마일'로 이어서." },
            { en: 'What makes you smile on a rainy day?', ko: '비 오는 날엔 무엇이 당신을 웃게 해요?', pron: "What makes you는 '왓 메익스 유', rainy day는 '레이니 데이'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나 운전 중이야'에 맞는 문장은?",
              options: ['I drive.', "I'm drive.", 'I driving.', "I'm driving."],
              answer: 3,
              explain: "지금 하고 있는 일은 be동사 + -ing로 말해요. drive에 -ing를 붙여 driving, 그래서 I'm driving.이에요. I drive.는 '나는 (평소에) 운전해'라는 뜻이에요.",
            },
            {
              type: 'type',
              prompt: "'나 운전 중이야.'를 직접 써 보세요. 통화에서 두 번 또박또박 말하셨어요.",
              ko: '나 운전 중이야.',
              answer: "I'm driving.",
              accept: ['I am driving.'],
              hint: "I'm driving · 2단어",
              tts: "I'm driving.",
              tip: "I'm은 I am의 줄임말이에요. driving은 e를 빼고 -ing를 붙여요(d-r-i-v-i-n-g).",
            },
            {
              type: 'choice',
              prompt: "'나 실망했어'에 맞는 문장은?",
              options: ["I'm disappointed.", "I'm a disappointed.", "I'm disappoint.", "I'm disappointing."],
              answer: 0,
              explain: "disappointed는 '실망한'이라는 형용사라 앞에 a를 붙이지 않아요. disappointing은 '실망스러운'이라 사람이 아니라 일·상황에 써요.",
            },
            {
              type: 'blank',
              sentence: "I'm ___.",
              ko: '나 실망했어.',
              options: ['disappointing', 'disappointed', 'disappoint', 'a disappointed'],
              answer: 1,
              explain: "내 기분을 말할 땐 -ed 형태 disappointed예요. 형용사 앞에는 a를 붙이지 않아요.",
            },
            {
              type: 'type',
              prompt: "'오늘은 맑은 날이야.'를 직접 써 보세요. a를 꼭 넣어요.",
              ko: '오늘은 맑은 날이야.',
              answer: "It's a clear day.",
              accept: ['It is a clear day.', 'Today is a clear day.'],
              hint: "It's a clear day · 4단어",
              tts: "It's a clear day.",
              tip: "clear가 셀 수 있는 day를 꾸며서 a clear day가 돼요. a를 빼면 어색해요. clear는 c-l-e-a-r.",
            },
            {
              type: 'blank',
              sentence: "It's a ___ day.",
              ko: '오늘은 맑은 날이야.',
              options: ['clean', 'cool', 'clear', 'cloud'],
              answer: 2,
              explain: "clear가 '맑은'이에요. clean은 '깨끗한', cool은 '시원한'이라 뜻이 달라져요.",
            },
            {
              type: 'assemble',
              ko: '오늘은 맑은 날이야.',
              en: "It's a clear day.",
              tip: "It's a clear day를 한 덩어리로 기억해요. a clear day에서 끊지 않아요.",
              pron: "It's a는 '이츠 어'로 붙여서, clear는 '클리어', day는 '데이'.",
            },
            {
              type: 'listen',
              en: 'Calling me makes me smile.',
              ko: '전화해 주는 게 날 웃게 해줘요.',
              options: ['Call me makes me smile.', 'Calling me makes me smile.', 'Calls me makes me smile.', 'Calling me make me smile.'],
              answer: 1,
              explain: "주어 자리에 오는 동사에는 -ing를 붙여요. Calling me가 주어라서 동사는 makes(단수)가 와요.",
            },
            {
              type: 'blank',
              sentence: '___ me makes me smile.',
              ko: '전화해 주는 게 날 웃게 해줘요.',
              options: ['Call', 'Calling', 'Called', 'Calls'],
              answer: 1,
              explain: "문장 맨 앞 주어 자리에는 동사원형이 그대로 올 수 없어요. Calling처럼 -ing를 붙여 '전화하는 것'이라는 명사로 만들어요.",
            },
            {
              type: 'assemble',
              ko: '전화해 주는 게 날 웃게 해줘요.',
              en: 'Calling me makes me smile.',
              tip: "make + 사람 + 동사원형 틀이라 makes me smile에서 smile은 원형이에요. makes me smiles가 아니에요.",
              pron: "Calling은 '콜링', makes me는 '메익스 미', smile은 '스마일'.",
            },
            {
              type: 'choice',
              prompt: "'저한테 질문 하나 해 주세요'에 맞는 문장은?",
              options: ['Ask to me a question.', 'Ask me question.', 'Ask me a question.', 'Ask me the question.'],
              answer: 2,
              explain: "ask + 사람 + 사물 순서라 Ask me a question.이에요. question 앞의 a를 빼면 어색해요.",
            },
            {
              type: 'type',
              prompt: "'저한테 질문 하나 해 주세요.'를 직접 써 보세요. question 철자를 조심해요.",
              ko: '저한테 질문 하나 해 주세요.',
              answer: 'Ask me a question.',
              hint: 'Ask me a question · 4단어',
              tts: 'Ask me a question.',
              tip: "question은 q-u-e-s-t-i-o-n. tion은 '션'처럼 소리 나요. 통화에서 자꾸 잊으시는 문장이라 통째로 익혀 둬요.",
            },
            { type: 'shadow', en: "It's a clear day.", ko: '오늘은 맑은 날이야.', pron: "clear는 '클리어'. 앞 L은 혀끝을 윗니 뒤에 대고, 뒤 R은 혀를 살짝 말아서. '쿨러'가 아니에요." },
            { type: 'shadow', en: 'Calling me makes me smile.', ko: '전화해 주는 게 날 웃게 해줘요.', pron: "Calling은 '콜링'으로 시작해서, makes me smile은 '메익스 미 스마일'로 이어서." },
          ],
        },
        {
          id: 'ai-1216-l3',
          title: '12/16 1시 점심 전 퀴즈 · have to',
          emoji: '🍲',
          intro: "점심 드시기 직전에 걸린 1분 남짓의 짧은 통화였어요. '아직 점심 안 먹었어요'와 '점심 먹을 거야'를 영어로 끝까지 말하셨고, 마지막에 하신 'Sorry, I'm have to eat right now.'를 'I have to eat right now.'로 고쳐 익혀요.",
          phrases: [
            { en: 'Did you have lunch yet?', ko: '점심 벌써 먹었어요?', pron: "Did you는 '디쥬'로 붙여서, have lunch yet은 '해브 런치 옛'." },
            { en: "I haven't had lunch yet.", ko: '나 아직 점심 안 먹었어요.', pron: "haven't had는 '해븐 해드'로 이어서, lunch는 '런치', yet은 '옛'으로 짧게." },
            { en: 'What are you going to eat?', ko: '뭐 먹을 거예요?', pron: "What are you는 '왓 아 유'로 붙여서, going to eat은 '고잉 투 잇'." },
            { en: "I'm going to eat lunch.", ko: '나 점심 먹을 거예요.', pron: "I'm going to는 '아임 고잉 투'로 붙여서, eat lunch는 '잇 런치'." },
            { en: 'Sorry, I have to eat right now.', ko: '미안해요, 나 지금 밥 먹어야 해요.', pron: "have to는 '해브 투', right now는 '라잇 나우'. I'm have to가 아니라 I have to." },
            { en: 'I have to go now.', ko: '나 지금 가야 해요.', pron: "I have to는 '아이 해브 투'로 붙여서, go now는 '고우 나우'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'점심 벌써 먹었어요?'에 맞는 문장은?",
              options: [
                'Do you have lunch yet?',
                'Are you have lunch yet?',
                'Did you had lunch yet?',
                'Did you have lunch yet?',
              ],
              answer: 3,
              explain: "이미 했는지 물을 때는 Did you + 동사원형이에요. 그래서 Did you have lunch yet?이 맞아요. have를 had로 바꾸면 Did와 과거가 겹쳐서 틀려요.",
            },
            {
              type: 'type',
              prompt: "'나 아직 점심 안 먹었어요.'를 직접 써 보세요. 통화에서 그대로 말하셨어요.",
              ko: '나 아직 점심 안 먹었어요.',
              answer: "I haven't had lunch yet.",
              accept: ['I have not had lunch yet.'],
              hint: "I haven't had lunch yet · 5단어",
              tts: "I haven't had lunch yet.",
              tip: "have - had - had. haven't 뒤에는 과거분사 had를 써요. lunch 앞에 a를 넣지 않고, yet은 맨 끝에 붙여요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ had lunch yet.',
              ko: '나 아직 점심 안 먹었어요.',
              options: ["haven't", "didn't", "don't", "hasn't"],
              answer: 0,
              explain: "아직 안 했다는 지금까지 이어지는 말이라 현재완료 haven't had를 써요. I 뒤에는 hasn't를 쓰지 않아요.",
            },
            {
              type: 'type',
              prompt: "'점심'을 영어로 직접 써 보세요. 저녁은 dinner예요.",
              ko: '점심',
              answer: 'lunch',
              hint: 'l-u-n-c-h · 5글자',
              tts: 'lunch',
              tip: "lunch는 '런치'로 짧게 읽어요. launch(시작하다·발사하다)와 철자가 비슷하니 u 앞 모양을 보고 구분해요.",
            },
            {
              type: 'blank',
              sentence: "I'm going ___ eat lunch.",
              ko: '나 점심 먹을 거예요.',
              options: ['for', 'at', 'to', 'and'],
              answer: 2,
              explain: "be going to + 동사원형이 '~할 거예요'예요. go 뒤에 eat을 바로 붙이지 않고 to를 넣어요.",
            },
            {
              type: 'assemble',
              ko: '나 점심 먹을 거예요.',
              en: "I'm going to eat lunch.",
              tip: "통화에서 I'm. Going to. Eat처럼 끊어 말하셨는데, I'm going to eat을 한 덩어리로 이어 말하고 뒤에 lunch를 붙여요.",
              pron: "I'm going to는 '아임 고잉 투'로 붙여서, eat lunch는 '잇 런치'.",
            },
            {
              type: 'choice',
              prompt: "'미안해요, 나 지금 밥 먹어야 해요.'에 맞는 문장은?",
              options: [
                "Sorry, I'm have to eat right now.",
                'Sorry, I has to eat right now.',
                'Sorry, I have to eat right now.',
                'Sorry, I having eat right now.',
              ],
              answer: 2,
              explain: "have to 앞에는 be동사를 넣지 않아요. 통화에서 I'm have to라고 하셨는데, I'm(I am)을 빼고 I have to로 말하면 맞아요.",
            },
            {
              type: 'type',
              prompt: "통화 마지막에 하신 문장을 고쳐서 직접 써 보세요. I'm을 빼는 게 포인트예요.",
              ko: '미안해요, 나 지금 밥 먹어야 해요.',
              answer: 'Sorry, I have to eat right now.',
              hint: 'Sorry, I have to eat right now · 7단어',
              tts: 'Sorry, I have to eat right now.',
              tip: "have to는 '~해야 해요'라는 한 덩어리예요. 주어 I 뒤에 바로 have to를 붙이고, be동사 am은 넣지 않아요. right now는 '지금 당장'이에요.",
            },
            {
              type: 'listen',
              en: "I'm going to eat lunch.",
              ko: '나 점심 먹을 거예요.',
              options: [
                "I'm going to eat some kimchi.",
                "I'm going to eat lunch.",
                "I'm going to meet lunch.",
                "I'm go to eat lunch.",
              ],
              answer: 1,
              explain: "going to 뒤에는 동사원형 eat이 와요. go to가 아니라 going to예요.",
            },
            { type: 'shadow', en: "I haven't had lunch yet.", ko: '나 아직 점심 안 먹었어요.', pron: "haven't had는 '해븐 해드'로 붙여서, lunch는 '런치', yet은 '옛'으로 짧게." },
            { type: 'shadow', en: 'Sorry, I have to eat right now.', ko: '미안해요, 나 지금 밥 먹어야 해요.', pron: "Sorry는 '써리', I have to는 '아이 해브 투'로 붙여서, right now는 '라잇 나우'." },
          ],
        },
        {
          id: 'ai-1216-l4',
          title: '12/16 저녁 수다 · 피곤함과 일찍 자기',
          emoji: '🌙',
          intro: "오늘 저녁 짧게 나눈 영어 채팅이에요. 'I am so tired evening'과 'so i will sleep early', 'i go to the bed early'라고 보내셔서, this evening과 go to bed early로 고쳐 익혀요. '잠자리에 들다'는 bed 앞에 the를 붙이지 않는 게 포인트예요.",
          phrases: [
            { en: "I'm so tired this evening.", ko: '오늘 저녁 너무 피곤해요.', pron: "I'm so tired는 '아임 소 타이어드'로, this evening은 '디스 이브닝'으로 붙여서." },
            { en: 'So I will go to bed early.', ko: '그래서 일찍 자려고요.', pron: "So I will은 '소 아이 윌'로 붙여서, go to bed는 '고 투 베드'. bed 앞에 the를 넣지 않아요." },
            { en: "I'll go to bed early.", ko: '나 일찍 잠자리에 들 거예요.', pron: "I'll은 '아일'로 줄여서, go to bed는 '고 투 베드', early는 '얼리'." },
            { en: 'I go to bed early.', ko: '나 일찍 잠자리에 들어요.', pron: "go to bed는 '고 투 베드'. bed 앞에 the를 붙이지 않아요." },
            { en: 'How is your evening going?', ko: '오늘 저녁 어떻게 보내고 있어요?', pron: "How is your는 '하우 이즈 유어'로, evening going은 '이브닝 고잉'." },
            { en: 'Get some good rest tonight.', ko: '오늘 밤 푹 쉬세요.', pron: "Get some good은 '겟 썸 굿'으로 붙여서, rest tonight은 '레스트 투나잇'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'오늘 저녁 너무 피곤해요.'에 맞는 문장은?",
              options: [
                "I'm so tired evening.",
                "I'm so tired this evening.",
                "I'm so tired in evening.",
                "I'm so tired the evening.",
              ],
              answer: 1,
              explain: "'오늘 저녁'은 this evening이에요. evening 하나만 쓰지 않고 this를 꼭 붙여요. 오늘 저녁이라서 in도 the도 아니에요.",
            },
            {
              type: 'blank',
              sentence: "I'm so tired ___ evening.",
              ko: '오늘 저녁 너무 피곤해요.',
              options: ['the', 'this', 'in', 'a'],
              answer: 1,
              explain: "'오늘 저녁'은 this evening이에요. evening 앞에 this를 붙여야 오늘 저녁이 돼요.",
            },
            {
              type: 'type',
              prompt: "'오늘 저녁 너무 피곤해요.'를 직접 써 보세요. evening 앞에 this를 잊지 마세요.",
              ko: '오늘 저녁 너무 피곤해요.',
              answer: "I'm so tired this evening.",
              accept: ['I am so tired this evening.'],
              hint: "I'm so tired this evening · 5단어",
              tts: "I'm so tired this evening.",
              tip: "통화에서 evening만 쓰셨는데, this evening이 '오늘 저녁'이에요. tired는 t-i-r-e-d.",
            },
            {
              type: 'choice',
              prompt: "'그래서 일찍 자려고요.'에 맞는 문장은?",
              options: [
                'So I will sleep early.',
                'So I will go to bed early.',
                'So I will go to the bed early.',
                'So I will going to bed early.',
              ],
              answer: 1,
              explain: "'잠자리에 들다'는 sleep early보다 go to bed가 자연스러워요. go to bed에는 the를 붙이지 않아요. will 뒤에는 동사원형 go가 와요.",
            },
            {
              type: 'blank',
              sentence: 'So I will go ___ bed early.',
              ko: '그래서 일찍 자려고요.',
              options: ['to the', 'to', 'at', 'for'],
              answer: 1,
              explain: "go to bed는 '잠자리에 들다'라는 한 덩어리예요. bed 앞에 the를 붙이지 않아요. go to the bed라고 하면 침대라는 물건 쪽으로 가는 말이 돼요.",
            },
            {
              type: 'type',
              prompt: "통화에서 'i go to the bed early'라고 하셨어요. the를 빼고 '나 일찍 잠자리에 들어요.'를 직접 써 보세요.",
              ko: '나 일찍 잠자리에 들어요.',
              answer: 'I go to bed early.',
              hint: 'I go to bed early · 5단어',
              tts: 'I go to bed early.',
              tip: "go to bed에는 the를 붙이지 않아요. '잠자리에 들다'는 go to bed 한 덩어리로 외워요.",
            },
            {
              type: 'choice',
              prompt: "'잠자리에 들다'를 바르게 쓴 문장은?",
              options: ['I go to the bed early.', 'I go to a bed early.', 'I go to bed early.', 'I go bed early.'],
              answer: 2,
              explain: "'잠자리에 들다'는 go to bed예요. bed가 '잠자리'라는 뜻으로 쓰일 때는 the나 a를 붙이지 않아요. I go to the bed는 '그 침대 쪽으로 간다'는 말이 돼요.",
            },
            {
              type: 'assemble',
              ko: '그래서 일찍 자려고요.',
              en: 'So I will go to bed early.',
              tip: "통화에서 sleep early라고 하셨는데, go to bed early가 자연스러워요. go to bed는 the 없이 한 덩어리예요.",
              pron: "So I will은 '소 아이 윌'로 붙여서, go to bed는 '고 투 베드', early는 '얼리'.",
            },
            {
              type: 'choice',
              prompt: "'나 일찍 잘 거예요.'를 줄여 말한 문장은?",
              options: ["I'll go to bed early.", 'I go to bed early will.', 'I will to go bed early.', "I'll go to the bed early."],
              answer: 0,
              explain: "I will은 I'll로 줄여요. go to bed에는 the를 붙이지 않아요.",
            },
            {
              type: 'listen',
              en: 'How is your evening going?',
              ko: '오늘 저녁 어떻게 보내고 있어요?',
              options: ['How your evening is going?', 'How is your evening going?', 'How is your evening go?', 'How are your evening going?'],
              answer: 1,
              explain: "질문할 때 is가 your 앞으로 나와요. evening은 단수라서 are가 아니라 is예요. going은 -ing 형태로 남아요.",
            },
            {
              type: 'type',
              prompt: "'오늘 저녁 어떻게 보내고 있어요?'를 직접 써 보세요.",
              ko: '오늘 저녁 어떻게 보내고 있어요?',
              answer: 'How is your evening going?',
              accept: ["How's your evening going?"],
              hint: 'How is your evening going · 5단어',
              tts: 'How is your evening going?',
              tip: "is가 your 앞에 오고, going은 맨 끝에 와요. How's처럼 줄여도 돼요.",
            },
            {
              type: 'choice',
              prompt: "'오늘 밤 푹 쉬세요.'에 맞는 문장은?",
              options: ['Get some good rest tonight.', 'Take some good rest tonight.', 'Get some good rest this night.', 'Get some good rest yesterday.'],
              answer: 0,
              explain: "'푹 쉬세요'는 Get some good rest예요. tonight이 '오늘 밤'이에요. this night는 잘 쓰지 않아요.",
            },
            {
              type: 'assemble',
              ko: '오늘 밤 푹 쉬세요.',
              en: 'Get some good rest tonight.',
              tip: "Get some good rest를 한 덩어리로 기억해요. rest는 여기서 셀 수 없는 말이라 a를 붙이지 않아요.",
              pron: "Get some good은 '겟 썸 굿'으로 붙여서, rest tonight은 '레스트 투나잇'.",
            },
            {
              type: 'blank',
              sentence: 'Get some good ___ tonight.',
              ko: '오늘 밤 푹 쉬세요.',
              options: ['rest', 'resting', 'rested', 'rests'],
              answer: 0,
              explain: "Get some good rest가 한 덩어리예요. some good 뒤에는 명사 rest가 와요.",
            },
            { type: 'shadow', en: "I'm so tired this evening.", ko: '오늘 저녁 너무 피곤해요.', pron: "this evening은 '디스 이브닝'으로 붙여서, tired는 '타이어드'." },
            { type: 'shadow', en: 'So I will go to bed early.', ko: '그래서 일찍 자려고요.', pron: "go to bed는 '고 투 베드'로 붙여서. bed 앞에 the를 넣지 않아요." },
            { type: 'shadow', en: 'Get some good rest tonight.', ko: '오늘 밤 푹 쉬세요.', pron: "Get some good은 '겟 썸 굿'으로 붙여서, tonight은 '투나잇'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1217',
      date: '2026-12-17',
      title: '12월 17일 · 9시·11시·4시·5시 통화와 점심 전 톡',
      subtitle: "went to bed at nine · got up at seven · Sue takes after me · There is a sea near my house · I love shorts, but I don't watch them often · It's a gloomy day · every kind of music · travel to Japan · It's hard · I'm studying the cards · Old ones are harder to remember · I had lunch · online shopping is convenient · I walked Sue in the morning · Can you repeat, please? · I want to play football · My favorite spicy food is spicy ramyeon · I'm not busy today · I'm busy answering your calls · go for a walk with Sue · Going to bed makes me feel relaxed",
      emoji: '🌊',
      color: 'sky',
      custom: true,
      lessons: [
        {
          id: 'ai-1217-l1',
          title: '9시 통화 · 잠자리와 집 근처 바다',
          emoji: '🌊',
          intro: "아침 9시 퀴즈 통화에서 어젯밤 몇 시에 잤는지, 오늘 몇 시에 일어났는지, 수가 누구를 닮았는지, 좋아하는 계절과 그 이유까지 네 가지를 끝까지 해내셨어요. 그 뒤 '우리 집 근처에 바다가 있어요'를 직접 물으셔서 There is a sea near my house.까지 익혀요. want와 went, in과 near를 소리 내어 구분해 봐요.",
          phrases: [
            { en: 'I went to bed at nine.', ko: '나 9시에 잤어요.', pron: "went는 '웬트'로 입을 옆으로 살짝 벌려서. want의 '원트'와 다르게 소리 내요. bed는 '베드'." },
            { en: 'I went to bed early.', ko: '나 일찍 잤어요.', pron: "go to bed는 '고 투 베드'로 붙여서. bed 앞에 the를 넣지 않아요. early는 '얼리'." },
            { en: 'I got up at seven.', ko: '나 7시에 일어났어요.', pron: "got up은 '갓 업'으로 붙여서, seven은 '세븐'." },
            { en: 'Sue takes after me.', ko: '수는 나를 닮았어요.', pron: "takes after는 '테익스 애프터'로 붙여서, me는 '미'." },
            { en: 'My favorite season is summer because I love swimming.', ko: '내가 좋아하는 계절은 여름이에요, 수영을 좋아하니까요.', pron: "favorite는 '페이버릿', because는 '비코즈'로 붙여서, swimming은 '스위밍'." },
            { en: 'There is a sea near my house.', ko: '우리 집 근처에 바다가 있어요.', pron: "There is a는 '데어 이즈 어'로 이어서, near는 '니어', house는 '하우스'." },
            { en: 'What time did you go to bed last night?', ko: '어젯밤 몇 시에 잤어요?', pron: "What time은 '왓 타임'으로 붙여서, did you는 '디쥬', last night는 '래스트 나잇'." },
            { en: 'What time did you get up today?', ko: '오늘 몇 시에 일어났어요?', pron: "get up은 '겟 업'으로 붙여서, today는 '투데이'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나 9시에 잤어요.'에 맞는 문장은?",
              options: [
                'I want to bed at nine.',
                'I went to bed at nine.',
                'I went to the bed at nine.',
                'I went to bed in nine.',
              ],
              answer: 1,
              explain: "통화에서 I want to bed라고 하셨는데, 잤다는 지난 일이라서 went예요. want는 '원하다'라 뜻이 달라요. go to bed에는 the를 붙이지 않고, 시간 앞에는 in이 아니라 at을 써요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ to bed at nine.',
              ko: '나 9시에 잤어요.',
              options: ['want', 'went', 'go', 'going'],
              answer: 1,
              explain: "어젯밤에 잔 일이라 과거형 went를 써요. want(원하다)와 went(갔다)는 소리가 비슷해 헷갈리기 쉬워요. went는 입을 옆으로 살짝 벌려 '웬트'라고 해요.",
            },
            {
              type: 'type',
              prompt: "'나 9시에 잤어요.'를 직접 써 보세요. 통화에서 want라고 하신 걸 went로 고쳐요.",
              ko: '나 9시에 잤어요.',
              answer: 'I went to bed at nine.',
              accept: ['I went to bed at 9.'],
              hint: 'I went to bed at nine · 6단어',
              tts: 'I went to bed at nine.',
              tip: "w-e-n-t. want가 아니라 went예요. go to bed에는 the를 붙이지 않고, 시간 앞에는 at을 써요.",
            },
            {
              type: 'choice',
              prompt: "'나 일찍 잤어요.'에 맞는 문장은?",
              options: [
                'I went to bed early.',
                'I went to the bed early.',
                'I went to bed earlyly.',
                'I went bed early.',
              ],
              answer: 0,
              explain: "'잠자리에 들다'는 go to bed 한 덩어리라서 bed 앞에 the를 붙이지 않아요. early는 그대로 early예요.",
            },
            {
              type: 'assemble',
              ko: '나 일찍 잤어요.',
              en: 'I went to bed early.',
              tip: "통화에서 I went to. Bed. Night.이라고 나눠 말하셨는데, 이렇게 한 문장으로 이어 말해요. bed 앞에 the는 넣지 않아요.",
              pron: "I went to는 '아이 웬트 투'로 붙여서, bed early는 '베드 얼리'.",
            },
            {
              type: 'blank',
              sentence: 'I ___ up at seven.',
              ko: '나 7시에 일어났어요.',
              options: ['get', 'got', 'gotten', 'getting'],
              answer: 1,
              explain: "오늘 아침에 일어난 일이라 과거형 got을 써요. 통화에서 I get up이라고 하셔서 got으로 고쳐요.",
            },
            {
              type: 'type',
              prompt: "'나 7시에 일어났어요.'를 직접 써 보세요.",
              ko: '나 7시에 일어났어요.',
              answer: 'I got up at seven.',
              accept: ['I got up at 7.'],
              hint: 'I got up at seven · 5단어',
              tts: 'I got up at seven.',
              tip: "get - got - gotten. 지난 일에는 got이에요. 시간 앞에는 at을 붙여요.",
            },
            {
              type: 'listen',
              en: 'What time did you go to bed last night?',
              ko: '어젯밤 몇 시에 잤어요?',
              options: [
                'What time did you go to bed last night?',
                'What time you did go to bed last night?',
                'What time did you went to bed last night?',
                'What time did you go bed last night?',
              ],
              answer: 0,
              explain: "의문문에서는 did가 you 앞으로 나오고, did 뒤에는 동사원형 go가 와요. did와 went를 같이 쓰지 않아요.",
            },
            {
              type: 'listen',
              en: 'What time did you get up today?',
              ko: '오늘 몇 시에 일어났어요?',
              options: [
                'What time did you got up today?',
                'What time did you get up today?',
                'What time you got up today?',
                'What time did you get up in today?',
              ],
              answer: 1,
              explain: "did 뒤에는 동사원형 get이 와요. today 앞에는 in을 붙이지 않아요.",
            },
            {
              type: 'choice',
              prompt: "'수는 나를 닮았어요.'에 맞는 문장은?",
              options: [
                'Sue take after me.',
                'Sue takes after me.',
                'Sue takes after I.',
                'Sue takes after my.',
              ],
              answer: 1,
              explain: "take after는 '닮다'라는 뜻이에요. 수는 한 마리라서 동사에 s를 붙여 takes로 쓰고, after 뒤에는 I가 아니라 me가 와요.",
            },
            {
              type: 'blank',
              sentence: 'Sue ___ after me.',
              ko: '수는 나를 닮았어요.',
              options: ['take', 'takes', 'taking', 'took'],
              answer: 1,
              explain: "주어 Sue가 한 마리라서 동사에 s를 붙여 takes예요. '닮다'는 take after예요.",
            },
            {
              type: 'type',
              prompt: "'수는 나를 닮았어요.'를 직접 써 보세요. 통화에서 It's me라고 하셨는데, 문장으로 이어 봐요.",
              ko: '수는 나를 닮았어요.',
              answer: 'Sue takes after me.',
              hint: 'Sue takes after me · 4단어',
              tts: 'Sue takes after me.',
              tip: "take - took - taken. 수 한 마리라서 takes예요. after 뒤에는 me를 써요.",
            },
            {
              type: 'choice',
              prompt: "'내가 좋아하는 계절은 여름이에요, 수영을 좋아하니까요.'에 맞는 문장은?",
              options: [
                'My favorite season is summer because I love swimming.',
                'My favorite season is summer because I love swim.',
                'My favorite season summer is because I love swimming.',
                'My favorite season is summer why I love swimming.',
              ],
              answer: 0,
              explain: "이유는 because로 이어요. love 뒤에는 동사에 -ing를 붙인 swimming이 와요. '수영'이라는 운동 이름도 swimming이에요.",
            },
            {
              type: 'assemble',
              ko: '내가 좋아하는 계절은 여름이에요, 수영을 좋아하니까요.',
              en: 'My favorite season is summer because I love swimming.',
              tip: "통화에서 I love summer, Because I love swimming이라고 두 번에 나누어 말하셨는데, because로 한 문장에 이어요.",
              pron: "favorite는 '페이버릿', because는 '비코즈'로 붙여서, swimming은 '스위밍'.",
            },
            {
              type: 'blank',
              sentence: 'My favorite season ___ summer because I love swimming.',
              ko: '내가 좋아하는 계절은 여름이에요, 수영을 좋아하니까요.',
              options: ['am', 'is', 'are', 'be'],
              answer: 1,
              explain: "season이 한 개라서 is예요. 뒤의 summer와 because로 이유를 이어 줘요.",
            },
            {
              type: 'choice',
              prompt: "'우리 집 근처에 바다가 있어요.'에 맞는 문장은?",
              options: [
                'There is a sea in my house.',
                'There is a sea near my house.',
                'There is a sea on my house.',
                'There are a sea near my house.',
              ],
              answer: 1,
              explain: "통화에서 In my house라고 하셨는데, in my house는 '집 안에'예요. 집 근처는 near my house예요. 바다가 하나라서 There is를 써요.",
            },
            {
              type: 'blank',
              sentence: 'There is a sea ___ my house.',
              ko: '우리 집 근처에 바다가 있어요.',
              options: ['in', 'on', 'near', 'at'],
              answer: 2,
              explain: "near는 '가까이에, 근처에'예요. in my house는 집 안, near my house는 집 근처예요.",
            },
            {
              type: 'assemble',
              ko: '우리 집 근처에 바다가 있어요.',
              en: 'There is a sea near my house.',
              tip: "There is a sea를 한 덩어리로, near my house를 또 한 덩어리로 붙여 말해요. in이 아니라 near예요.",
              pron: "There is a는 '데어 이즈 어'로 이어서, near my house는 '니어 마이 하우스'.",
            },
            { type: 'shadow', en: 'I went to bed at nine.', ko: '나 9시에 잤어요.', pron: "went는 '웬트'로 입을 옆으로 살짝 벌려서. bed at nine은 '베드 앳 나인'으로 붙여서." },
            { type: 'shadow', en: 'I got up at seven.', ko: '나 7시에 일어났어요.', pron: "got up은 '갓 업'으로 붙여서, at seven은 '앳 세븐'." },
            { type: 'shadow', en: 'Sue takes after me.', ko: '수는 나를 닮았어요.', pron: "takes after는 '테익스 애프터'로 붙여서, me는 '미'." },
            { type: 'shadow', en: 'There is a sea near my house.', ko: '우리 집 근처에 바다가 있어요.', pron: "There is a는 '데어 이즈 어'로 이어서, near my house는 '니어 마이 하우스'." },
          ],
        },
        {
          id: 'ai-1217-l2',
          title: '11시 통화 · 쇼츠, 흐린 날, travel 발음',
          emoji: '☁️',
          intro: "오전 11시 통화에서 쇼츠와 날씨, 좋아하는 음악, 다음 여행지까지 네 가지를 끝까지 말하셨어요. shorts가 shoes처럼 들린 것, gloomy day 앞에 a를 빠뜨린 것, music all의 순서, travel이 trouble로 들린 것을 하나씩 잡아요. travel은 cat의 '애' 소리로 '트래블'이에요.",
          phrases: [
            { en: "I love shorts, but I don't watch them often.", ko: '나는 쇼츠를 좋아하지만 자주 보지는 않아요.', pron: "shorts는 입술을 동그랗게 모아 '쇼-츠'. shoes의 '슈즈'와 다르게요. often은 '오프튼'." },
            { en: "It's a gloomy day.", ko: '오늘은 흐린 날이에요.', pron: "It's a는 '이츠 어'로 붙여서, gloomy는 '글루미'. day 앞에 a를 꼭 넣어요." },
            { en: "It's a gray day.", ko: '오늘은 잿빛(흐린) 날이에요.', pron: "gray는 '그레이'로 레이를 길게. day 앞에 a를 꼭 넣어요." },
            { en: 'I love every kind of music.', ko: '나는 모든 종류의 음악을 좋아해요.', pron: "every kind of는 '에브리 카인드 오브'로 붙여서, music은 '뮤직'." },
            { en: 'I want to travel to Japan next.', ko: '나는 다음에 일본으로 여행하고 싶어요.', pron: "travel은 '트래블'. a는 cat의 '애' 소리라서 trouble의 '트러'와 달라요. to Japan은 '투 재팬'으로 붙여서." },
            { en: 'What kind of music do you like?', ko: '어떤 종류의 음악을 좋아하세요?', pron: "kind of는 '카인드 오브'로 붙여서, do you는 '디유'." },
            { en: 'Where do you want to travel next?', ko: '다음엔 어디로 여행하고 싶어요?', pron: "want to는 '원투'로 붙여서, travel next는 '트래블 넥스트'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나는 쇼츠를 좋아하지만 자주 보지는 않아요.'에 맞는 문장은?",
              options: [
                "I love shorts, but I don't watch them often.",
                "I love shorts, but I didn't watch them often.",
                "I love shoes, but I don't watch them often.",
                "I love shorts, but I don't watching them often.",
              ],
              answer: 0,
              explain: "통화에서 shorts가 shoes('슈즈')처럼 들렸어요. 쇼츠는 shorts예요. '자주 보지 않는다'는 지금의 습관이라 didn't가 아니라 don't를 쓰고, watch 뒤에는 them이 와요.",
            },
            {
              type: 'blank',
              sentence: "I love shorts, but I don't watch ___ often.",
              ko: '나는 쇼츠를 좋아하지만 자주 보지는 않아요.',
              options: ['they', 'them', 'their', 'it'],
              answer: 1,
              explain: "shorts는 복수 명사라서 them으로 받아요. it은 하나일 때 쓰는 말이에요.",
            },
            {
              type: 'type',
              prompt: "'나는 쇼츠를 좋아하지만 자주 보지는 않아요.'를 직접 써 보세요. 통화에서 shoes로 들린 단어를 shorts로 고쳐요.",
              ko: '나는 쇼츠를 좋아하지만 자주 보지는 않아요.',
              answer: "I love shorts, but I don't watch them often.",
              hint: 'I love shorts, but · 9단어',
              tts: "I love shorts, but I don't watch them often.",
              tip: "s-h-o-r-t-s. shoes가 아니라 shorts예요. don't watch them often을 한 덩어리로 붙여 말해요.",
            },
            {
              type: 'choice',
              prompt: "'오늘은 흐린 날이에요.'에 맞는 문장은?",
              options: ["It's gloomy day.", "It's a gloomy day.", "It's a gloomy.", 'It gloomy day.'],
              answer: 1,
              explain: "통화에서 It's gloomy day라고 하셨는데, 날씨를 말할 때 day 앞에 a를 꼭 넣어요. 그래서 It's a gloomy day.예요.",
            },
            {
              type: 'blank',
              sentence: "It's a ___ day.",
              ko: '오늘은 흐린 날이에요.',
              options: ['gloom', 'gloomy', 'gloomily', 'gloomed'],
              answer: 1,
              explain: "day를 꾸며 주는 형용사 gloomy를 써요. gloom은 명사라서 day 앞에 바로 오지 않아요.",
            },
            {
              type: 'assemble',
              ko: '오늘은 잿빛(흐린) 날이에요.',
              en: "It's a gray day.",
              tip: "gray day 앞에 a를 넣고, It's와 a를 '이츠 어'로 붙여 말해요.",
              pron: "It's a는 '이츠 어'로 이어서, gray는 '그레이'로 레이를 길게.",
            },
            {
              type: 'choice',
              prompt: "'나는 모든 종류의 음악을 좋아해요.'에 맞는 문장은?",
              options: [
                'I love every kind of music.',
                'I like music all.',
                'I love all kind of music.',
                'I love every kinds of music.',
              ],
              answer: 0,
              explain: "통화에서 I like music all이라고 하신 걸 every kind of music으로 말해요. every 뒤의 kind에는 s를 붙이지 않아요.",
            },
            {
              type: 'assemble',
              ko: '나는 모든 종류의 음악을 좋아해요.',
              en: 'I love every kind of music.',
              tip: "every kind of music을 한 덩어리로 이어 말해요. every 뒤 kind에 s를 붙이지 않아요.",
              pron: "every kind of는 '에브리 카인드 오브'로 붙여서, music은 '뮤직'.",
            },
            {
              type: 'type',
              prompt: "'나는 모든 종류의 음악을 좋아해요.'를 직접 써 보세요.",
              ko: '나는 모든 종류의 음악을 좋아해요.',
              answer: 'I love every kind of music.',
              hint: 'I love every kind of music · 6단어',
              tts: 'I love every kind of music.',
              tip: "every kind of music. kind에 s를 붙이지 않아요. of music까지 붙여 말해요.",
            },
            {
              type: 'choice',
              prompt: "'나는 다음에 일본으로 여행하고 싶어요.'에 맞는 문장은?",
              options: [
                'I want to travel to Japan next.',
                'I want to trouble to Japan next.',
                'I want to travel Japan next.',
                "I'm next to travel to Japan.",
              ],
              answer: 0,
              explain: "통화에서 travel이 trouble로 들렸어요. travel은 cat의 '애' 소리로 '트래블'이에요. 가는 곳 앞에는 to를 붙여 travel to Japan이라고 해요. next는 문장 끝에 와요.",
            },
            {
              type: 'blank',
              sentence: 'I want to travel ___ Japan next.',
              ko: '나는 다음에 일본으로 여행하고 싶어요.',
              options: ['in', 'to', 'at', 'on'],
              answer: 1,
              explain: "여행해서 가는 곳 앞에는 to를 붙여요. travel to Japan이에요.",
            },
            {
              type: 'type',
              prompt: "'나는 다음에 일본으로 여행하고 싶어요.'를 직접 써 보세요. 통화에서 trouble로 들린 단어를 travel로 고쳐요.",
              ko: '나는 다음에 일본으로 여행하고 싶어요.',
              answer: 'I want to travel to Japan next.',
              hint: 'I want to travel to Japan next · 7단어',
              tts: 'I want to travel to Japan next.',
              tip: "t-r-a-v-e-l. cat의 '애' 소리로 '트래블'이에요. trouble이 아니에요. travel to Japan next까지 이어 말해요.",
            },
            {
              type: 'listen',
              en: 'Where do you want to travel next?',
              ko: '다음엔 어디로 여행하고 싶어요?',
              options: [
                'Where do you want to travel next?',
                'Where you want to travel next?',
                'Where do you want travel next?',
                'Where do you want to travel nex?',
              ],
              answer: 0,
              explain: "의문문이라 do가 you 앞에 와요. want 뒤에는 to travel이 와요. next의 t까지 소리 내요.",
            },
            { type: 'shadow', en: "I love shorts, but I don't watch them often.", ko: '나는 쇼츠를 좋아하지만 자주 보지는 않아요.', pron: "shorts는 입술을 동그랗게 모아 '쇼-츠'. don't watch them often은 '돈 워치 뎀 오프튼'으로 붙여서." },
            { type: 'shadow', en: "It's a gloomy day.", ko: '오늘은 흐린 날이에요.', pron: "It's a는 '이츠 어'로 붙여서, gloomy는 '글루미'." },
            { type: 'shadow', en: "It's a gray day.", ko: '오늘은 잿빛(흐린) 날이에요.', pron: "gray는 '그레이'로 레이를 길게, day 앞의 a를 꼭 넣어요." },
            { type: 'shadow', en: 'I love every kind of music.', ko: '나는 모든 종류의 음악을 좋아해요.', pron: "every kind of는 '에브리 카인드 오브'로 붙여서." },
            { type: 'shadow', en: 'I want to travel to Japan next.', ko: '나는 다음에 일본으로 여행하고 싶어요.', pron: "travel은 '트래블', to Japan은 '투 재팬'으로 붙여서." },
          ],
        },
        {
          id: 'ai-1217-l3',
          title: "점심 전 톡 · It's hard와 카드 복습",
          emoji: '🃏',
          intro: "점심 전 채팅에서 링고 카드를 복습하다 나온 말들을 그대로 살렸어요. 'i am hard'는 It's hard., 'i don't remeber'는 remember(철자 re-mem-ber), 'i studying card'는 I'm studying the cards.로 고쳐요. 예전 것들은 old ones, 더 어렵다는 harder, 새것과 섞는 건 mix예요. 마지막에는 전화로 옛날 표현을 더 내 달라고 부탁하는 문장까지 익혀요.",
          phrases: [
            { en: "It's hard.", ko: '힘들어요 / 어려워요.', pron: "It's는 '이츠'로 짧게, hard는 '하드'. I am hard가 아니라 It으로 시작해요." },
            { en: "I'm having a hard time.", ko: '요즘 힘든 시간을 보내고 있어요.', pron: "I'm having은 '아임 해빙'으로 붙여서, a hard time은 '어 하드 타임'." },
            { en: "I'm tired.", ko: '너무 지쳐요 / 피곤해요.', pron: "tired는 '타이어드'. 몸이 지칠 때는 It's hard가 아니라 I'm tired예요." },
            { en: "I don't remember what I studied before.", ko: '예전에 공부한 게 기억이 안 나요.', pron: "remember는 '리멤버', what I는 '와라이'로 붙여서, before는 '비포'." },
            { en: "I'm studying the cards.", ko: '카드 공부 중이에요.', pron: "I'm은 '아임'으로 꼭 붙여서, studying은 '스터딩', cards는 '카즈'." },
            { en: 'Old ones are harder to remember.', ko: '예전 것들은 기억하기 더 어려워요.', pron: "Old ones는 '올드 원즈'로 붙여서, harder는 '하더', remember는 '리멤버'." },
            { en: 'New ones and old ones mix.', ko: '새것과 예전 것을 섞어요.', pron: "New ones는 '뉴 원즈', old ones는 '올드 원즈', mix는 '믹스'." },
            { en: 'Can you mix old ones and new ones?', ko: '예전 것과 새것을 섞어서 내 주시겠어요?', pron: "Can you는 '캔유'로 붙여서, mix old ones는 '믹스 올드 원즈'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나 영어 공부가 어려워요.' — 상황이 어려울 때 맞는 문장은?",
              options: ["It's hard.", 'I am hard.', "I'm hard.", "It's hardly."],
              answer: 0,
              explain: "톡에서 I am hard라고 하셨는데, I am hard는 '나는 단단하다'처럼 몸을 말하는 어색한 문장이 돼요. 상황이나 공부가 어렵다는 It's hard.예요. It's는 It is의 줄임말이에요.",
            },
            {
              type: 'type',
              prompt: "톡에서 'i am hard'라고 하셨어요. I am을 It's로 고쳐 '힘들어요 / 어려워요.'를 직접 써 보세요.",
              ko: '힘들어요.',
              answer: "It's hard.",
              accept: ['It is hard.'],
              hint: "It's hard · 2단어",
              tts: "It's hard.",
              tip: "I am hard가 아니라 It's hard.예요. It's는 It is의 줄임말이에요.",
            },
            {
              type: 'blank',
              sentence: "I'm having a ___ time.",
              ko: '요즘 힘든 시간을 보내고 있어요.',
              options: ['hard', 'hardly', 'harder', 'difficulty'],
              answer: 0,
              explain: "'힘든 시간을 보내다'는 have a hard time이에요. hard가 맞고, hardly는 '거의 ~않다'라서 뜻이 달라요.",
            },
            {
              type: 'choice',
              prompt: "'요즘 힘든 시간을 보내고 있어요.'에 맞는 문장은?",
              options: ["I'm having a hard time.", "I'm have a hard time.", "I'm having hard time.", 'I having a hard time.'],
              answer: 0,
              explain: "I'm 뒤에는 -ing having이 와요. a hard time에서 a를 빼지 않아요.",
            },
            {
              type: 'choice',
              prompt: "'너무 피곤해요.' — 몸이 지칠 때 맞는 문장은?",
              options: ["It's tired.", "I'm tired.", "I'm hard.", 'I have tired.'],
              answer: 1,
              explain: "몸이 지칠 때는 I'm tired.예요. It's tired라고 하면 '그것이 지쳤다'는 말이 돼요. hard는 '어렵다'에 써요.",
            },
            {
              type: 'listen',
              en: "I don't remember what I studied before.",
              ko: '예전에 공부한 게 기억이 안 나요.',
              options: [
                "I don't remember what I study before.",
                "I don't remember what I studied before.",
                "I don't remember what did I studied before.",
                "I don't remember what I studied ago.",
              ],
              answer: 1,
              explain: "예전 일이라 studied(과거형)를 쓰고, what I studied 순서로 말해요. '예전에'는 ago가 아니라 before예요.",
            },
            {
              type: 'blank',
              sentence: "I don't ___ what I studied before.",
              ko: '예전에 공부한 게 기억이 안 나요.',
              options: ['remembering', 'remember', 'remembers', 'memory'],
              answer: 1,
              explain: "don't 뒤에는 동사원형 remember가 와요. memory는 명사라서 여기에 오지 않아요.",
            },
            {
              type: 'type',
              prompt: "톡에서 'i don't remeber'라고 하셨어요. 철자를 바로잡아 '예전에 공부한 게 기억이 안 나요.'를 직접 써 보세요.",
              ko: '예전에 공부한 게 기억이 안 나요.',
              answer: "I don't remember what I studied before.",
              hint: "I don't remember what I studied before · 7단어",
              tts: "I don't remember what I studied before.",
              tip: "r-e-m-e-m-b-e-r. remember는 가운데 m이 하나 더 있어요. don't remember를 붙여 말해요.",
            },
            {
              type: 'choice',
              prompt: "'카드 공부 중이에요.'에 맞는 문장은?",
              options: ["I'm studying the cards.", 'I studying the cards.', "I'm study the cards.", "I'm studying card."],
              answer: 0,
              explain: "-ing 앞에는 am(I'm)을 꼭 붙여요. 카드는 여러 장이라 the cards예요.",
            },
            {
              type: 'blank',
              sentence: "I'm ___ the cards.",
              ko: '카드 공부 중이에요.',
              options: ['study', 'studied', 'studying', 'studies'],
              answer: 2,
              explain: "I'm 뒤에는 -ing studying이 와요. 카드 여러 장이라 cards예요.",
            },
            {
              type: 'type',
              prompt: "톡에서 'i studying card'라고 하셨어요. am을 넣고 카드를 여러 장으로 고쳐 '카드 공부 중이에요.'를 직접 써 보세요.",
              ko: '카드 공부 중이에요.',
              answer: "I'm studying the cards.",
              accept: ['I am studying the cards.'],
              hint: "I'm studying the cards · 4단어",
              tts: "I'm studying the cards.",
              tip: "I'm(am)을 꼭 붙이고, 카드 여러 장이라 cards예요. the cards까지 붙여 말해요.",
            },
            {
              type: 'choice',
              prompt: "'예전 것들은 기억하기 더 어려워요.'에 맞는 문장은?",
              options: [
                'More old ones are hard to remember.',
                'Old ones are more hard to remember.',
                'Old ones are harder to remember.',
                'Old one are harder to remember.',
              ],
              answer: 2,
              explain: "예전 것들은 old ones예요. '더 어렵다'는 비교급 harder를 쓰고, more hard라고 하지 않아요.",
            },
            {
              type: 'blank',
              sentence: 'Old ones are ___ to remember.',
              ko: '예전 것들은 기억하기 더 어려워요.',
              options: ['hard', 'harder', 'hardest', 'hardly'],
              answer: 1,
              explain: "'더 어렵다'라고 견줄 때는 비교급 harder예요. hard 뒤에 -er을 붙여요.",
            },
            {
              type: 'assemble',
              ko: '예전 것들은 기억하기 더 어려워요.',
              en: 'Old ones are harder to remember.',
              tip: "톡에서 '과거로 돌아가면 갈수록'이라고 하신 말이에요. old ones를 한 덩어리로, are harder to remember를 이어 말해요.",
              pron: "Old ones는 '올드 원즈'로 붙여서, harder는 '하더', remember는 '리멤버'.",
            },
            {
              type: 'choice',
              prompt: "'새것과 예전 것을 섞어요.'에 맞는 문장은?",
              options: ['New and old ones mixes.', 'New one and old one mix.', 'New ones and old ones mix.', 'New ones and old ones mixed yesterday.'],
              answer: 2,
              explain: "여러 개라서 ones예요. 지금 하는 일이라 과거형 mixed가 아니라 mix(현재형)를 써요.",
            },
            {
              type: 'assemble',
              ko: '나는 예전 것과 새것을 섞는 걸 좋아해요.',
              en: 'I like mixing old ones and new ones.',
              tip: "톡에서 'new ones and old ones mix'라고 하신 걸 like mixing으로 이어 봐요. like 뒤에는 -ing mixing이 와요.",
              pron: "mixing은 '믹싱', old ones는 '올드 원즈', new ones는 '뉴 원즈'.",
            },
            {
              type: 'listen',
              en: 'Can you mix old ones and new ones?',
              ko: '예전 것과 새것을 섞어서 내 주시겠어요?',
              options: [
                'Can you mixing old ones and new ones?',
                'Can you mix old one and new one?',
                'Can you mix old ones and new ones?',
                'You can mix old ones and new ones?',
              ],
              answer: 2,
              explain: "Can you 뒤에는 동사원형 mix가 와요. 여러 개라서 ones예요. 부탁할 때는 You can이 아니라 Can you로 시작해요.",
            },
            {
              type: 'type',
              prompt: "'예전 것과 새것을 섞어서 내 주시겠어요?'를 직접 써 보세요. 전화로 옛날 표현을 더 내 달라고 부탁할 때 쓰는 문장이에요.",
              ko: '예전 것과 새것을 섞어서 내 주시겠어요?',
              answer: 'Can you mix old ones and new ones?',
              hint: 'Can you mix old ones and new ones · 8단어',
              tts: 'Can you mix old ones and new ones?',
              tip: "Can you 뒤에는 동사원형 mix예요. old ones and new ones처럼 ones를 두 번 써요.",
            },
            { type: 'shadow', en: "It's hard.", ko: '힘들어요 / 어려워요.', pron: "It's는 '이츠'로 짧게, hard는 '하드'로 또렷하게." },
            { type: 'shadow', en: "I'm having a hard time.", ko: '요즘 힘든 시간을 보내고 있어요.', pron: "I'm having은 '아임 해빙'으로 붙여서, a hard time은 '어 하드 타임'." },
            { type: 'shadow', en: "I don't remember what I studied before.", ko: '예전에 공부한 게 기억이 안 나요.', pron: "remember는 '리멤버', what I는 '와라이'로 붙여서." },
            { type: 'shadow', en: "I'm studying the cards.", ko: '카드 공부 중이에요.', pron: "I'm은 '아임', studying은 '스터딩', the cards는 '더 카즈'." },
            { type: 'shadow', en: 'Old ones are harder to remember.', ko: '예전 것들은 기억하기 더 어려워요.', pron: "Old ones는 '올드 원즈'로 붙여서, harder는 '하더'." },
          ],
        },
        {
          id: 'ai-1217-l4',
          title: '4시 통화 · 점심(lunch), 온라인 쇼핑, 수 산책, 축구',
          emoji: '🕓',
          intro: "오후 4시 재시도 통화에서 점심·온라인 쇼핑·수 산책·축구까지 네 문장을 끝까지 만들어 내셨어요. lunch가 자꾸 launch로 나와서 입 모양을 짚어 드렸고, walk도 work처럼 들려 한 번 더 갈랐어요. 'Can you repeat, please?'는 스스로 꺼내 쓴 문장이라 그대로 카드로 넣어요. lunch와 launch, walk와 work를 소리 내어 갈라 봐요.",
          phrases: [
            { en: 'I had lunch.', ko: '나 점심 먹었어요.', pron: "lunch는 입을 옆으로 살짝 벌려 짧게 '런치'. launch는 입을 크게 벌려 '라운치'예요." },
            { en: 'Did you have lunch?', ko: '점심 먹었어요?', pron: "Did you는 '디쥬'로 붙여서, have lunch는 '해브 런치'." },
            { en: 'I like online shopping because it is convenient.', ko: '편리해서 온라인 쇼핑을 좋아해요.', pron: "online은 '온라인', convenient는 '컨비니언트'로 끝을 또렷하게." },
            { en: 'Online shopping is very convenient.', ko: '온라인 쇼핑은 아주 편리해요.', pron: "convenient는 '컨-비-니-언트' 네 박자로 천천히." },
            { en: 'I walked Sue in the morning.', ko: '나 아침에 수를 산책시켰어요.', pron: "walked는 입을 크게 '와-크트'. work의 '워-크'와 달라요. morning 앞에는 the를 붙여요." },
            { en: 'Can you repeat, please?', ko: '다시 말씀해 주시겠어요?', pron: "Can you는 '캔유'로 붙여서, repeat은 뒤에 강세로 '리피트', please는 '플리즈'." },
            { en: 'I want to play football.', ko: '나 축구를 하고 싶어요.', pron: "want to는 '완 투'로 붙여서, football은 '풋볼'." },
            { en: 'If you have two free hours, what do you want to do?', ko: '두 시간이 비면 뭘 하고 싶어요?', pron: "If you는 '이퓨'로 붙여서, want to는 '완 투'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나 점심 먹었어요.'에 맞는 문장은?",
              ko: '나 점심 먹었어요.',
              options: [
                'I had launch.',
                'I had lunch.',
                'I had a lunch.',
                'I have lunch.',
              ],
              answer: 1,
              explain: "통화에서 launch로 들렸는데, 점심은 lunch예요. launch는 '발사하다·출시하다'라는 다른 단어예요. lunch는 입을 옆으로 살짝 벌려 '런치', launch는 입을 크게 벌려 '라운치'예요. 점심 한 끼에는 a를 붙이지 않아요.",
            },
            {
              type: 'blank',
              sentence: 'I had ___ at noon.',
              ko: '나 정오에 점심 먹었어요.',
              options: ['lunch', 'launch', 'a lunch', 'lunching'],
              answer: 0,
              explain: "점심은 lunch예요. launch는 '발사·출시'라는 전혀 다른 뜻이 돼요. noon은 '눈'으로 정오를 말해요.",
            },
            {
              type: 'type',
              prompt: "'나 점심 먹었어요.'를 직접 써 보세요. 통화에서 발음이 launch로 나왔으니 lunch로 고쳐서 써 봐요.",
              ko: '나 점심 먹었어요.',
              answer: 'I had lunch.',
              hint: 'I had lunch · 3단어',
              tts: 'I had lunch.',
              tip: "l-u-n-c-h. launch가 아니라 lunch예요. 점심에는 a를 붙이지 않아요.",
            },
            { type: 'shadow', en: 'I had lunch.', ko: '나 점심 먹었어요.', pron: "lunch는 '런치'로 짧게. 입을 크게 벌리지 말고 옆으로 살짝 벌려요." },
            {
              type: 'assemble',
              ko: '편리해서 온라인 쇼핑을 좋아해요.',
              en: 'I like online shopping because it is convenient.',
              tip: "통화에서 I like online shopping. Because convenient.로 끊어 말하셨는데, because로 두 문장을 하나로 이어요.",
              pron: "because는 '비코즈'로 붙여서, convenient는 '컨비니언트'.",
            },
            {
              type: 'blank',
              sentence: 'I like online shopping ___ it is convenient.',
              ko: '편리해서 온라인 쇼핑을 좋아해요.',
              options: ['because', 'so', 'but', 'why'],
              answer: 0,
              explain: "이유를 말할 때는 because예요. so는 '그래서'라서 앞뒤 순서가 반대가 돼요. why는 의문문에서만 써요.",
            },
            {
              type: 'type',
              prompt: "'온라인 쇼핑은 아주 편리해요.'를 직접 써 보세요. 통화에서 convenient를 잘 말하셨어요.",
              ko: '온라인 쇼핑은 아주 편리해요.',
              answer: 'Online shopping is very convenient.',
              accept: ['Online shopping is really convenient.'],
              hint: 'Online shopping is very convenient · 5단어',
              tts: 'Online shopping is very convenient.',
              tip: "convenient는 c-o-n-v-e-n-i-e-n-t예요. '편리한'이라는 형용사라서 is 뒤에 그대로 와요.",
            },
            {
              type: 'listen',
              en: 'I like online shopping because it is convenient.',
              ko: '편리해서 온라인 쇼핑을 좋아해요.',
              options: [
                'I like online shopping because it is convenient.',
                'I like online shopping so it is convenient.',
                'I like online shopping because it convenient.',
                'I like online shopping because it is convenience.',
              ],
              answer: 0,
              explain: "이유는 because로 이어요. it is 뒤에는 형용사 convenient가 와요. convenience는 명사라서 여기에는 맞지 않아요.",
            },
            {
              type: 'choice',
              prompt: "'나 아침에 수를 산책시켰어요.'에 맞는 문장은?",
              ko: '나 아침에 수를 산책시켰어요.',
              options: [
                'I worked Sue in the morning.',
                'I walked Sue in the morning.',
                'I walk Sue in the morning.',
                'I walked Sue in morning.',
              ],
              answer: 1,
              explain: "통화에서 work로 들렸는데, 산책시키다는 walk예요. walk는 입을 크게 '와-크', work는 '워-크'예요. 이미 한 일이라 과거형 walked를 쓰고, morning 앞에는 the를 붙여요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ Sue in the morning.',
              ko: '나 아침에 수를 산책시켰어요.',
              options: ['walk', 'walked', 'work', 'worked'],
              answer: 1,
              explain: "이미 한 일이라 과거형 walked예요. walk는 입을 크게 벌려 '와-크', work는 '워-크'예요.",
            },
            {
              type: 'type',
              prompt: "'나 아침에 수를 산책시켰어요.'를 직접 써 보세요. 통화에서 발음이 work로 나왔으니 walk로 고쳐서 써 봐요.",
              ko: '나 아침에 수를 산책시켰어요.',
              answer: 'I walked Sue in the morning.',
              hint: 'I walked Sue in the morning · 6단어',
              tts: 'I walked Sue in the morning.',
              tip: "w-a-l-k-e-d. work가 아니라 walk예요. morning 앞에는 the를 붙여요.",
            },
            { type: 'shadow', en: 'I walked Sue in the morning.', ko: '나 아침에 수를 산책시켰어요.', pron: "walked는 '웍트', Sue는 '수', morning은 '모닝'." },
            {
              type: 'choice',
              prompt: "'다시 말씀해 주시겠어요?'에 맞는 문장은?",
              ko: '다시 말씀해 주시겠어요?',
              options: [
                'Can you repeat, please?',
                'Can you repeating, please?',
                'Do you repeat, please?',
                'Can you repeat me, please?',
              ],
              answer: 0,
              explain: "통화에서 직접 꺼내 쓴 문장이라 그대로 익혀요. Can you 뒤에는 동사원형 repeat이 와요. 못 들었을 때 이 한마디면 다시 말해 줘요.",
            },
            {
              type: 'assemble',
              ko: '축구를 하고 싶어요.',
              en: 'I want to play football.',
              tip: "통화에서 I want to— Play football.로 나눠 말하셨는데, play football을 한 번에 이어요.",
              pron: "want to는 '완 투'로 붙여서, football은 '풋볼'.",
            },
            {
              type: 'blank',
              sentence: 'I want to ___ football.',
              ko: '나 축구를 하고 싶어요.',
              options: ['play', 'playing', 'played', 'plays'],
              answer: 0,
              explain: "want to 뒤에는 동사원형 play가 와요. '~하고 싶다'는 want to 뒤에 동사원형을 붙여 만들어요.",
            },
            {
              type: 'listen',
              en: 'If you have two free hours, what do you want to do?',
              ko: '두 시간이 비면 뭘 하고 싶어요?',
              options: [
                'If you have two free hours, what do you want to do?',
                'If you have two free hour, what do you want to do?',
                'If you have two free hours, what you want to do?',
                'If you have two free hours, what do you want doing?',
              ],
              answer: 0,
              explain: "two라서 hours에 s를 붙여요. what 뒤에는 do you 순서로 물어요. want to 뒤에는 동사원형 do가 와요.",
            },
            { type: 'shadow', en: 'Can you repeat, please?', ko: '다시 말씀해 주시겠어요?', pron: "Can you는 '캔유'로 붙여서, repeat은 '리피트', please는 '플리즈'." },
            { type: 'shadow', en: 'I want to play football.', ko: '나 축구를 하고 싶어요.', pron: "want to는 '완 투', play football은 '플레이 풋볼'." },
          ],
        },
        {
          id: 'ai-1217-l5',
          title: '5시 통화 · 매운 라면(spicy), 수 산책(with), 휴식(relaxed)',
          emoji: '🕔',
          intro: "오후 5시 통화는 처음부터 끝까지 영어로만 2분 20초를 이어 가셨어요. 매운 음식·오늘 일정·저녁 산책·집에서 편안해지는 것 네 가지를 끝까지 만들어 내셨고, 되물을 때는 4시에 배운 Can you repeat, please?를 직접 꺼내 썼어요. spice와 spicy, at Sue와 with Sue, relax와 relaxed를 소리 내어 갈라 봐요. 통화 끝에 하시던 말 'I'm busy answering your calls.'도 보너스로 넣었어요.",
          phrases: [
            { en: 'My favorite spicy food is spicy ramyeon.', ko: '내가 가장 좋아하는 매운 음식은 매운 라면이에요.', pron: "spicy는 '스파이시'로 두 번 나와요. food는 '푸드'." },
            { en: 'Do you like spicy food?', ko: '매운 음식 좋아해요?', pron: "Do you는 '디쥬'로 붙여서, spicy는 '스파이시', food는 '푸드'." },
            { en: "I'm not busy today.", ko: '오늘 바쁘지 않아요.', pron: "I'm not은 '아임 낫'으로 붙여서, busy는 '비지', today는 '투데이'." },
            { en: "I'm busy answering your calls.", ko: '네 전화 받느라 바쁘네.', pron: "answering은 '앤서링'으로 붙여서, calls는 '콜즈'로 끝을 가볍게." },
            { en: 'I will go for a walk with Sue this evening.', ko: '오늘 저녁에 수랑 산책할 거예요.', pron: "go for a는 '고 포러'로 붙여서, walk는 '와크', this evening은 '디스 이브닝'." },
            { en: 'I will go for a walk this evening.', ko: '오늘 저녁에 산책할 거예요.', pron: "go for a는 '고 포러'로 붙여서, this evening은 '디스 이브닝'." },
            { en: 'Going to bed makes me feel relaxed.', ko: '침대에 눕는 게 나를 편안하게 해 줘요.', pron: "Going to bed는 '고잉 투 베드'로 붙여서, relaxed는 '릴랙스트'로 끝에 가벼운 -트 소리를 살려요." },
            { en: 'What makes you feel relaxed at home?', ko: '집에서 뭐가 편안하게 해 줘요?', pron: "What makes you는 '왓 메익스 유'로 붙여서, relaxed는 '릴랙스트'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'내가 가장 좋아하는 매운 음식은 매운 라면이에요.'에 맞는 문장은?",
              ko: '내가 가장 좋아하는 매운 음식은 매운 라면이에요.',
              options: [
                'My favorite spice food is spicy ramyeon.',
                'My favorite spicy food is spicy ramyeon.',
                'My favorite spicy food is spice ramyeon.',
                'My favorite spicy food are spicy ramyeon.',
              ],
              answer: 1,
              explain: "통화에서 spice food라고 하셨는데, '매운'은 형용사 spicy예요. spice는 '향신료'라는 명사라서 food 앞에 그대로 오지 못해요. 주어가 food 하나라서 동사는 is예요.",
            },
            {
              type: 'blank',
              sentence: 'My favorite ___ food is spicy ramyeon.',
              ko: '내가 가장 좋아하는 매운 음식은 매운 라면이에요.',
              options: ['spice', 'spicy', 'spicily', 'spices'],
              answer: 1,
              explain: "food를 꾸며 주는 자리라서 형용사 spicy를 써요. spice는 명사, spicily는 부사라서 여기에 오지 않아요.",
            },
            {
              type: 'type',
              prompt: "'내가 가장 좋아하는 매운 음식은 매운 라면이에요.'를 직접 써 보세요. 통화에서 spice로 나온 자리를 spicy로 고쳐요.",
              ko: '내가 가장 좋아하는 매운 음식은 매운 라면이에요.',
              answer: 'My favorite spicy food is spicy ramyeon.',
              accept: ['My favorite spicy food is spicy ramen.'],
              hint: 'My favorite spicy food is spicy ramyeon · 7단어',
              tts: 'My favorite spicy food is spicy ramyeon.',
              tip: "s-p-i-c-y. '매운'은 spicy예요. spice는 '향신료'라는 명사예요.",
            },
            { type: 'shadow', en: 'My favorite spicy food is spicy ramyeon.', ko: '내가 가장 좋아하는 매운 음식은 매운 라면이에요.', pron: "spicy를 두 번 또렷하게 '스파이시', ramyeon은 '라면' 그대로." },
            {
              type: 'choice',
              prompt: "'오늘 바쁘지 않아요.'에 맞는 문장은?",
              ko: '오늘 바쁘지 않아요.',
              options: [
                "I don't busy today.",
                "I'm not busy today.",
                "I'm not busy in today.",
                'I not busy today.',
              ],
              answer: 1,
              explain: "busy는 형용사라서 be동사 am으로 부정해요. don't는 일반동사와 함께 써요. today 앞에는 in을 붙이지 않아요. 통화에서 No.만 하셨는데, 이렇게 한 문장으로 말해 봐요.",
            },
            {
              type: 'blank',
              sentence: "I'm not ___ today.",
              ko: '오늘 바쁘지 않아요.',
              options: ['busy', 'busily', 'business', 'busying'],
              answer: 0,
              explain: "'바쁜'은 형용사 busy예요. business는 '사업·일'이라는 명사라서 뜻이 달라져요.",
            },
            {
              type: 'type',
              prompt: "'오늘 바쁘지 않아요.'를 직접 써 보세요.",
              ko: '오늘 바쁘지 않아요.',
              answer: "I'm not busy today.",
              hint: "I'm not busy today · 4단어",
              tts: "I'm not busy today.",
              tip: "b-u-s-y. busy는 형용사라서 am not 뒤에 그대로 와요.",
            },
            {
              type: 'choice',
              prompt: "'네 전화 받느라 바쁘네.'에 맞는 문장은?",
              ko: '네 전화 받느라 바쁘네.',
              options: [
                "I'm busy answering your calls.",
                "I'm busy to answer your calls.",
                "I'm busy answer your calls.",
                "I'm busy for answer your calls.",
              ],
              answer: 0,
              explain: "'~하느라 바쁘다'는 be busy -ing로 말해요. to answer나 동사원형 answer는 오지 않아요. 통화에서 But you— Calling.까지 하시던 그 말이에요.",
            },
            { type: 'shadow', en: "I'm busy answering your calls.", ko: '네 전화 받느라 바쁘네.', pron: "busy는 '비지', answering은 '앤서링'으로 붙여서, calls는 '콜즈'." },
            {
              type: 'choice',
              prompt: "'오늘 저녁에 수랑 산책할 거예요.'에 맞는 문장은?",
              ko: '오늘 저녁에 수랑 산책할 거예요.',
              options: [
                'I will go for a walk at Sue this evening.',
                'I will go for a walk with Sue this evening.',
                'I will go to walk with Sue this evening.',
                'I will go for walk with Sue this evening.',
              ],
              answer: 1,
              explain: "통화에서 At Sue라고 하셨는데, '~와 함께'는 with예요. 산책은 go for a walk 한 덩어리라서 a를 빼면 안 돼요.",
            },
            {
              type: 'blank',
              sentence: 'I will go for a walk ___ Sue this evening.',
              ko: '오늘 저녁에 수랑 산책할 거예요.',
              options: ['with', 'at', 'to', 'on'],
              answer: 0,
              explain: "'수와 함께'는 with Sue예요. at은 장소를 가리킬 때 써요.",
            },
            {
              type: 'type',
              prompt: "'오늘 저녁에 수랑 산책할 거예요.'를 직접 써 보세요. 통화에서 at Sue로 나온 자리를 with Sue로 고쳐요.",
              ko: '오늘 저녁에 수랑 산책할 거예요.',
              answer: 'I will go for a walk with Sue this evening.',
              hint: 'I will go for a walk with Sue this evening · 10단어',
              tts: 'I will go for a walk with Sue this evening.',
              tip: "w-i-t-h. at이 아니라 with예요. go for a walk에는 a를 꼭 넣어요.",
            },
            {
              type: 'listen',
              en: 'I will go for a walk with Sue this evening.',
              ko: '오늘 저녁에 수랑 산책할 거예요.',
              options: [
                'I will go for a walk with Sue this evening.',
                'I will go for a walk at Sue this evening.',
                'I will go to a walk with Sue this evening.',
                'I will go for walk with Sue this evening.',
              ],
              answer: 0,
              explain: "with Sue는 '수와 함께', go for a walk는 a를 넣은 한 덩어리예요. evening은 '이브닝'으로 끝을 가볍게.",
            },
            {
              type: 'assemble',
              ko: '오늘 저녁에 수랑 산책할 거예요.',
              en: 'I will go for a walk with Sue this evening.',
              tip: "통화에서 At Sue. With my Sue.로 스스로 고쳐 말하셨어요. at이 아니라 with, go for a walk는 한 덩어리로 이어요.",
              pron: "go for a는 '고 포러'로 붙여서, walk는 '와크', this evening은 '디스 이브닝'.",
            },
            {
              type: 'choice',
              prompt: "'침대에 눕는 게 나를 편안하게 해 줘요.'에 맞는 문장은?",
              ko: '침대에 눕는 게 나를 편안하게 해 줘요.',
              options: [
                'Go to bed makes me relaxed.',
                'Going to bed makes me feel relaxed.',
                'Going to bed make me feel relaxed.',
                'Going to bed makes me feel relaxing.',
              ],
              answer: 1,
              explain: "동명사 Going to bed가 주어라서 단수로 보고 makes를 써요. '나를 ~하게 만든다'는 makes me feel이에요. relaxing은 '편안하게 하는', relaxed는 '편안해진 느낌'이라서 내 기분에는 relaxed예요.",
            },
            {
              type: 'blank',
              sentence: 'Going to bed ___ me feel relaxed.',
              ko: '침대에 눕는 게 나를 편안하게 해 줘요.',
              options: ['make', 'makes', 'making', 'made'],
              answer: 1,
              explain: "동명사 주어 Going to bed는 하나로 보기 때문에 동사에 s를 붙여 makes를 써요.",
            },
            {
              type: 'type',
              prompt: "'침대에 눕는 게 나를 편안하게 해 줘요.'를 직접 써 보세요. 통화에서 Relax.로 끝난 문장을 relaxed로 마무리해요.",
              ko: '침대에 눕는 게 나를 편안하게 해 줘요.',
              answer: 'Going to bed makes me feel relaxed.',
              hint: 'Going to bed makes me feel relaxed · 7단어',
              tts: 'Going to bed makes me feel relaxed.',
              tip: "r-e-l-a-x-e-d. makes에 s를 붙이고, relaxed로 끝을 맺어요.",
            },
            { type: 'shadow', en: 'Going to bed makes me feel relaxed.', ko: '침대에 눕는 게 나를 편안하게 해 줘요.', pron: "relaxed는 '릴랙스트'로 끝에 가벼운 -트 소리를 살려요. '릴랙스'로 끝나지 않게 해요." },
            {
              type: 'listen',
              en: 'What makes you feel relaxed at home?',
              ko: '집에서 뭐가 편안하게 해 줘요?',
              options: [
                'What makes you feel relaxed at home?',
                'What make you feel relaxed at home?',
                'What makes you relaxed feel at home?',
                'What makes you feeling relaxed at home?',
              ],
              answer: 0,
              explain: "What을 주어로 보면 단수라서 makes예요. feel relaxed는 '편안하게 느끼다' 한 덩어리예요. 통화에서 다시 청할 때 쓴 Can you repeat, please?와 같이 익혀 둬요.",
            },
          ],
        },
      ],
    },
    {
      id: 'ai-1218',
      date: '2026-12-18',
      title: '12월 18일 · 고양이·복순이·소파·영화·언니·쇼핑·운동·홈트·쇼츠·좋은 하루·검정치마',
      subtitle: "I slept well · One cat is black, another is white, and another is gray · Are you waiting for me? · I will bring Sue's friend Boksun · I'm still talking · That's what I meant · I feel good just making a sentence · My sofa is comfortable · I walked Sue this morning · I'm not busy right now · Take it easy · I will stay at home because it's a rainy weekend · I have a sister. She is older · I love my sister · I take after my mom and my dad · Movies make me think about situations and emotions · I haven't had lunch yet · My husband is making lunch · I want to sleep because I'm so tired every day · I like online shopping · What time did you wake up today? · I woke up at 4:13 · I got up at 4:13 · I am going to exercise · Wait one minute · Cloudy weather makes me smile · A gloomy mood makes me smile · I'm going to exercise at home · Maybe for 30 minutes · It's hard, but I have to do it · I exercise for my health · I walked with Sue and Bongsoon this morning · I will walk with Sue and Bongsoon tonight · Talking to you makes me sleepy · You are boring · I'm not working tomorrow · Yes, I watched YouTube shorts today · I'm done exercising · I exercised at home today · What nature sound do you like most? · I love the ocean · I love the sound of the ocean · Did you have a good day today? · I had a good day · It was cloudy today · After dinner, I will take a shower · I will relax at home · Which song makes you feel cozy at night? · The Black Skirts makes me feel cozy · How was the weather in Jeju today? · What will you do after dinner tonight?",
      emoji: '🐈',
      color: 'teal',
      custom: true,
      lessons: [
        {
          id: 'ai-1218-l1',
          title: '9시 통화 · 고양이 색깔과 복순이 데려오기',
          emoji: '🐈',
          intro: "금요일 아침 9시 통화에서 어젯밤 잠, 고양이 세 마리 색깔, 아침과 블랙커피, 오늘 날 행복하게 해 줄 일까지 이야기했어요. I slept good을 I slept well로, Do you waiting을 Are you waiting으로 고치고, 수의 친구 복순이를 데려와 두 마리랑 산책하는 문장까지 완성해요.",
          phrases: [
            { en: 'I slept well.', ko: '어젯밤 잘 잤어요.', pron: "slept는 '슬렙트', well은 입술을 둥글게 '웰'. good이 아니라 well을 써요." },
            { en: "I'm still talking.", ko: '나 아직 말하고 있어요!', pron: "still은 '스틸'로 s-t 소리를 또렷하게, talking은 '토킹'." },
            { en: 'One cat is black, another is white, and another is gray.', ko: '고양이 한 마리는 까맣고, 다른 한 마리는 하얗고, 또 다른 한 마리는 회색이에요.', pron: "another는 '어나더'로 붙여서, gray는 '그레이'로 끝을 길게." },
            { en: 'I had breakfast.', ko: '아침을 먹었어요.', pron: "breakfast는 '브렉퍼스트'. black first가 아니라 '브'로 시작해요. had는 '해드'." },
            { en: 'I am drinking black coffee.', ko: '지금 블랙커피를 마시고 있어요.', pron: "drinking은 '드링킹', black coffee는 '블랙 커피'로 붙여서." },
            { en: "I'm not finished with my sentence.", ko: '내 문장 아직 안 끝났어요!', pron: "finished는 '피니시트', sentence는 '센턴스'." },
            { en: 'Are you waiting for me?', ko: '기다리고 있어요?', pron: "Are you는 '아 유'로 붙여서, waiting은 '웨이팅', for me는 '포 미'." },
            { en: "I will bring Sue's friend Boksun.", ko: '수의 친구 복순이를 데려올 거예요.', pron: "bring은 '브링', Boksun은 '복선'으로 이름 그대로." },
            { en: 'I will walk with two dogs.', ko: '강아지 두 마리랑 같이 산책할 거예요.', pron: "walk는 '와크', work의 '워크'와 다르게 입을 옆으로. two dogs는 '투 도그즈'." },
            { en: "That's something that makes me happy.", ko: '그게 저를 행복하게 해주는 거예요.', pron: "something은 '썸씽', makes는 '메익스', happy는 '해피'." },
            { en: 'What colors are your cats?', ko: '고양이들이 무슨 색이에요?', pron: "colors는 '컬러즈', your cats는 '유어 캣츠'." },
            { en: 'What is one small thing that will make you happy today?', ko: '오늘 당신을 행복하게 해 줄 작은 일 하나는 뭐예요?', pron: "small은 '스몰', happy today는 '해피 투데이'." },
            { en: "That's what I meant!", ko: '내가 말하려던 게 그 뜻이야!', pron: "meant는 '멘트'로 끝 t 소리를 살짝. what I meant은 '왓 아이 멘트'." },
            { en: 'I feel good just making a sentence.', ko: '직접 문장을 만드는 것만으로도 기분이 좋아요.', pron: "feel good은 '필 굿', just는 '저스트', making a sentence는 '메이킹 어 센턴스'." },
          ],
          notes: [
            {
              "en": "I slept well.",
              "ko": "어젯밤 잘 잤어요.",
              "tip": "통화에서 I slept good이라고 하셨어요. '잘'은 부사 well이라서 I slept well.이 맞아요. sleep - slept - slept.",
              "koreanAnswer": ""
            },
            {
              "en": "I slept well last night.",
              "ko": "어젯밤 잘 잤어요.",
              "tip": "지난밤에 잔 일이라 과거형 slept를 써요. sleep - slept - slept.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm still talking.",
              "ko": "나 아직 말하고 있어요!",
              "tip": "지금 말하는 중이라 be동사와 -ing로 I'm talking이라 하고, '아직'을 강조하는 still을 넣어 I'm still talking.이에요. 통화에서 직접 말씀하신 문장이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "One cat is black, another is white, and another is gray.",
              "ko": "고양이 한 마리는 까맣고, 다른 한 마리는 하얗고, 또 다른 한 마리는 회색이에요.",
              "tip": "통화에서 One cat is black, and another. One cat is white. And another cat. Is gray.로 나눠 말하셨어요. 한 문장으로 콤마와 and로 이어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I had breakfast.",
              "ko": "아침을 먹었어요.",
              "tip": "먹었다는 지난 일이라 have - had를 써요. breakfast는 '브렉퍼스트'로 발음해서 black first처럼 들리지 않게 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I had breakfast this morning.",
              "ko": "오늘 아침을 먹었어요.",
              "tip": "오늘 아침에 이미 끝난 일이라 과거형 had를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "I am drinking black coffee.",
              "ko": "지금 블랙커피를 마시고 있어요.",
              "tip": "지금 하고 있는 일은 be동사 + -ing로 I am drinking이에요. 통화에서 I drink, I drunk로 고민하셨는데 지금 마시는 중이라 I am drinking이 맞아요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm not finished with my sentence.",
              "ko": "내 문장 아직 안 끝났어요.",
              "tip": "'~을 끝내다'는 be finished with ~예요. 통화에서 I am not finished라고 하신 걸 with my sentence까지 붙여 완성해요.",
              "koreanAnswer": ""
            },
            {
              "en": "Are you waiting for me?",
              "ko": "기다리고 있어요?",
              "tip": "지금 기다리고 있는지 묻는 거라서 be동사 Are를 앞에 두고 Are you waiting for me?라고 해요. Do you waiting이 아니라 Are you waiting이에요. 의문문이라 끝에 물음표를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "I will bring Sue's friend Boksun.",
              "ko": "수의 친구 복순이를 데려올 거예요.",
              "tip": "'데려오다'는 bring이에요. 수의 친구라서 Sue's friend처럼 's를 붙여요. will 뒤에는 동사원형 bring가 와요.",
              "koreanAnswer": ""
            },
            {
              "en": "I will walk with two dogs.",
              "ko": "강아지 두 마리랑 같이 산책할 거예요.",
              "tip": "통화에서 I will walk. Two dogs.라고 나눠 말하셨어요. '~와 함께'라는 with를 넣어 I will walk with two dogs.로 이어요.",
              "koreanAnswer": ""
            },
            {
              "en": "That's something that makes me happy.",
              "ko": "그게 저를 행복하게 해주는 거예요.",
              "tip": "통화에서 That's something to I makes me happy.라고 하셨는데, something 뒤에는 that을 쓰고 makes로 이어요.",
              "koreanAnswer": ""
            },
            {
              "en": "That's what I meant!",
              "ko": "내가 말하려던 게 그 뜻이야!",
              "tip": "meant는 mean의 과거형이에요. '그게 내가 뜻한 거야'라는 말은 That's what I meant!로 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I feel good just making a sentence.",
              "ko": "직접 문장을 만드는 것만으로도 기분이 좋아요.",
              "tip": "feel good은 '필 굿', just는 '저스트', making a sentence는 '메이킹 어 센턴스'.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'어젯밤 잘 잤어요.'에 맞는 문장은?",
              options: [
                'I slept good.',
                'I slept well.',
                'I sleep well.',
                'I slept wellly.',
              ],
              answer: 1,
              explain: "통화에서 I slept good이라고 하셨어요. '잘'은 부사 well이라서 I slept well.이 맞아요. sleep - slept - slept.",
            },
            {
              type: 'type',
              prompt: "'어젯밤 잘 잤어요.'를 직접 써 보세요. 통화에서 good이라고 하신 걸 well로 고쳐요.",
              ko: '어젯밤 잘 잤어요.',
              answer: 'I slept well.',
              accept: ['I slept well last night.'],
              hint: 'I slept well · 3단어',
              tts: 'I slept well.',
              tip: "w-e-l-l. good이 아니라 '잘'이라는 부사 well이에요.",
            },
            { type: 'shadow', en: 'I slept well.', ko: '어젯밤 잘 잤어요.', pron: "slept는 '슬렙트'로 끝 소리를 살리고, well은 입술을 둥글게 '웰'." },
            {
              type: 'choice',
              prompt: "'나 아직 말하고 있어요!'에 맞는 문장은?",
              options: [
                "I'm still talking.",
                "I'm still talk.",
                "I still talking.",
                "I'm talk still.",
              ],
              answer: 0,
              explain: "지금 말하는 중이라 be동사와 -ing로 I'm talking이라 하고, '아직'을 강조하는 still을 넣어 I'm still talking.이에요. 통화에서 직접 말씀하신 문장이에요.",
            },
            {
              type: 'type',
              prompt: "'나 아직 말하고 있어요!'를 직접 써 보세요.",
              ko: '나 아직 말하고 있어요!',
              answer: "I'm still talking.",
              accept: ['I am still talking.'],
              hint: "I'm still talking · 3단어",
              tts: "I'm still talking.",
              tip: "s-t-i-l-l. still을 talking 앞에 넣고, talk에는 -ing를 붙여 talking이에요.",
            },
            { type: 'shadow', en: "I'm still talking.", ko: '나 아직 말하고 있어요!', pron: "still은 '스틸'로 s-t 소리를 또렷하게, talking은 '토킹'." },
            {
              type: 'listen',
              en: "I'm still talking.",
              ko: '나 아직 말하고 있어요!',
              options: [
                "I'm still talking.",
                "I'm still talk.",
                "I still talking.",
                "I'm talking still.",
              ],
              answer: 0,
              explain: "still은 '아직'이라는 뜻으로 be동사와 -ing 사이에 와요. I'm still talking.처럼 붙여 말해요.",
            },
            {
              type: 'choice',
              prompt: "'고양이 한 마리는 까맣고, 다른 한 마리는 하얗고, 또 다른 한 마리는 회색이에요.'에 맞는 문장은?",
              options: [
                'One cat is black, another is white, and another is gray.',
                'One cat is black, other is white, and other is gray.',
                'One cat is black, another white, and another gray.',
                'One cat is black, another is white, and another gray is.',
              ],
              answer: 0,
              explain: "'또 다른 하나'는 another예요. is를 빼먹지 말고 One cat is black, another is white, and another is gray.로 세 번 이어요.",
            },
            {
              type: 'assemble',
              ko: '고양이 한 마리는 까맣고, 다른 한 마리는 하얗고, 또 다른 한 마리는 회색이에요.',
              en: 'One cat is black, another is white, and another is gray.',
              tip: "통화에서 One cat is black, and another. One cat is white. And another cat. Is gray.로 나눠 말하셨어요. 한 문장으로 콤마와 and로 이어요.",
              pron: "another는 '어나더'로 붙여서, gray는 '그레이'로 끝을 길게.",
            },
            {
              type: 'blank',
              sentence: 'One cat is black, ___ is white, and another is gray.',
              ko: '고양이 한 마리는 까맣고, 다른 한 마리는 하얗고, 또 다른 한 마리는 회색이에요.',
              options: ['another', 'other', 'others', 'the another'],
              answer: 0,
              explain: "'하나 더'라는 뜻으로 혼자 쓸 때는 another예요. other는 뒤에 명사가 와야 해요.",
            },
            { type: 'shadow', en: 'One cat is black, another is white, and another is gray.', ko: '고양이 한 마리는 까맣고, 다른 한 마리는 하얗고, 또 다른 한 마리는 회색이에요.', pron: "another는 '어나더'로 붙여서, gray는 '그레이'로 끝을 길게." },
            {
              type: 'choice',
              prompt: "'아침을 먹었어요.'에 맞는 문장은?",
              options: [
                'I had breakfast.',
                'I have breakfast.',
                'I had black first.',
                'I am breakfast.',
              ],
              answer: 0,
              explain: "먹었다는 지난 일이라 have - had를 써요. breakfast는 '브렉퍼스트'로 발음해서 black first처럼 들리지 않게 해요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ breakfast this morning.',
              ko: '오늘 아침을 먹었어요.',
              options: ['have', 'had', 'has', 'having'],
              answer: 1,
              explain: "오늘 아침에 이미 끝난 일이라 과거형 had를 써요.",
            },
            { type: 'shadow', en: 'I had breakfast.', ko: '아침을 먹었어요.', pron: "breakfast는 '브렉퍼스트'. black first가 아니라 '브'로 시작하고 p 소리를 살려요." },
            {
              type: 'choice',
              prompt: "'지금 블랙커피를 마시고 있어요.'에 맞는 문장은?",
              options: [
                'I drink black coffee now.',
                'I am drinking black coffee.',
                'I drinking black coffee.',
                'I am drink black coffee.',
              ],
              answer: 1,
              explain: "지금 하고 있는 일은 be동사 + -ing로 I am drinking이에요. 통화에서 I drink, I drunk로 고민하셨는데 지금 마시는 중이라 I am drinking이 맞아요.",
            },
            {
              type: 'blank',
              sentence: 'I am ___ black coffee.',
              ko: '지금 블랙커피를 마시고 있어요.',
              options: ['drink', 'drinking', 'drank', 'drinks'],
              answer: 1,
              explain: "am 뒤에는 동사에 -ing를 붙인 drinking이 와요. drink - drank - drunk 변화도 기억해 둬요.",
            },
            {
              type: 'listen',
              en: 'I am drinking black coffee.',
              ko: '지금 블랙커피를 마시고 있어요.',
              options: [
                'I am drinking black coffee.',
                'I am drink black coffee.',
                'I drinking black coffee.',
                'I am drank black coffee.',
              ],
              answer: 0,
              explain: "am + drinking을 붙여 말해요. black coffee는 '블랙 커피'.",
            },
            {
              type: 'choice',
              prompt: "'내 문장 아직 안 끝났어요.'에 맞는 문장은?",
              options: [
                "I'm not finished with my sentence.",
                "I'm not finish with my sentence.",
                "I'm not finished my sentence with.",
                "I am not finished to my sentence.",
              ],
              answer: 0,
              explain: "'~을 끝내다'는 be finished with ~예요. 통화에서 I am not finished라고 하신 걸 with my sentence까지 붙여 완성해요.",
            },
            {
              type: 'assemble',
              ko: '내 문장 아직 안 끝났어요.',
              en: "I'm not finished with my sentence.",
              tip: "통화에서 I am. Not finished.라고 나눠 말하셨어요. with my sentence를 붙여 한 문장으로 이어요.",
              pron: "finished는 '피니시트', sentence는 '센턴스'.",
            },
            {
              type: 'type',
              prompt: "'내 문장 아직 안 끝났어요.'를 직접 써 보세요.",
              ko: '내 문장 아직 안 끝났어요.',
              answer: "I'm not finished with my sentence.",
              accept: ['I am not finished with my sentence.'],
              hint: "I'm not finished with my sentence · 6단어",
              tts: "I'm not finished with my sentence.",
              tip: "finished 뒤에 with를 꼭 넣고, sentence 철자는 s-e-n-t-e-n-c-e예요.",
            },
            {
              type: 'choice',
              prompt: "'기다리고 있어요?'에 맞는 문장은?",
              options: [
                'Do you waiting for me?',
                'Are you waiting for me?',
                'Are you wait for me?',
                'You are waiting for me?',
              ],
              answer: 1,
              explain: "지금 기다리고 있는지 묻는 거라서 be동사 Are를 앞에 두고 Are you waiting for me?라고 해요. Do you waiting이 아니라 Are you waiting이에요. 의문문이라 끝에 물음표를 붙여요.",
            },
            {
              type: 'blank',
              sentence: '___ you waiting for me?',
              ko: '기다리고 있어요?',
              options: ['Do', 'Are', 'Is', 'Does'],
              answer: 1,
              explain: "waiting처럼 -ing가 왔을 때는 be동사 Are로 물어요. Do you wait?와 구분해요.",
            },
            { type: 'shadow', en: 'Are you waiting for me?', ko: '기다리고 있어요?', pron: "Are you는 '아 유'로 붙여서, waiting은 '웨이팅', for me는 '포 미'." },
            {
              type: 'choice',
              prompt: "'수의 친구 복순이를 데려올 거예요.'에 맞는 문장은?",
              options: [
                "I will bring Sue's friend Boksun.",
                "I will bring Sue friend Boksun.",
                "I will take Sue's friend to Boksun.",
                "I will bringing Sue's friend Boksun.",
              ],
              answer: 0,
              explain: "'데려오다'는 bring이에요. 수의 친구라서 Sue's friend처럼 's를 붙여요. will 뒤에는 동사원형 bring가 와요.",
            },
            {
              type: 'assemble',
              ko: '수의 친구 복순이를 데려올 거예요.',
              en: "I will bring Sue's friend Boksun.",
              tip: "통화에서 I will bring. Sue's friend Boksun.이라고 이어 말하셨어요. 한 문장으로 붙여요.",
              pron: "bring은 '브링', Boksun은 '복선'으로 이름 그대로.",
            },
            {
              type: 'blank',
              sentence: "I will ___ Sue's friend Boksun.",
              ko: '수의 친구 복순이를 데려올 거예요.',
              options: ['bring', 'brings', 'bringing', 'brought'],
              answer: 0,
              explain: "will 뒤에는 항상 동사원형이 와요. 그래서 bring이에요.",
            },
            {
              type: 'choice',
              prompt: "'강아지 두 마리랑 같이 산책할 거예요.'에 맞는 문장은?",
              options: [
                'I will walk two dogs with.',
                'I will walk with two dogs.',
                'I will walk to two dogs.',
                'I will walking with two dogs.',
              ],
              answer: 1,
              explain: "'~와 함께'는 with예요. will 뒤에는 동사원형 walk가 와요.",
            },
            {
              type: 'assemble',
              ko: '강아지 두 마리랑 같이 산책할 거예요.',
              en: 'I will walk with two dogs.',
              tip: "통화에서 I will walk. Two dogs.라고 나눠 말하셨어요. '~와 함께'라는 with를 넣어 I will walk with two dogs.로 이어요.",
              pron: "walk는 '와크'로 입을 옆으로, two dogs는 '투 도그즈'.",
            },
            {
              type: 'type',
              prompt: "'강아지 두 마리랑 같이 산책할 거예요.'를 직접 써 보세요.",
              ko: '강아지 두 마리랑 같이 산책할 거예요.',
              answer: 'I will walk with two dogs.',
              hint: 'I will walk with two dogs · 6단어',
              tts: 'I will walk with two dogs.',
              tip: "w-a-l-k. work의 '워크'가 아니라 '와크'예요. with를 빼먹지 마세요.",
            },
            {
              type: 'choice',
              prompt: "'그게 저를 행복하게 해주는 거예요.'에 맞는 문장은?",
              options: [
                "That's something that makes me happy.",
                "That's something makes me happy.",
                "That's something that make me happy.",
                "That's something that making me happy.",
              ],
              answer: 0,
              explain: "something을 꾸며 주는 that이 필요해요. something이 단수라서 동사는 makes예요.",
            },
            {
              type: 'blank',
              sentence: "That's something that ___ me happy.",
              ko: '그게 저를 행복하게 해주는 거예요.',
              options: ['make', 'makes', 'making', 'made'],
              answer: 1,
              explain: "something이 하나라서 동사에 s를 붙여 makes를 써요. '나를 행복하게 해 준다'는 makes me happy예요.",
            },
            {
              type: 'assemble',
              ko: '그게 저를 행복하게 해주는 거예요.',
              en: "That's something that makes me happy.",
              tip: "통화에서 That's something to I makes me happy.라고 하셨는데, something 뒤에는 that을 쓰고 makes로 이어요.",
              pron: "something은 '썸씽', makes는 '메익스', happy는 '해피'.",
            },
            { type: 'shadow', en: "That's something that makes me happy.", ko: '그게 저를 행복하게 해주는 거예요.', pron: "something은 '썸씽'으로 붙여서, makes me happy는 '메익스 미 해피'." },
            {
              type: 'listen',
              en: 'Are you waiting for me?',
              ko: '기다리고 있어요?',
              options: [
                'Are you waiting for me?',
                'Do you waiting for me?',
                'Are you wait for me?',
                'Do you wait me?',
              ],
              answer: 0,
              explain: "지금 기다리는 중인지 물을 때는 Are you waiting for me?예요. be동사 Are와 -ing를 함께 써요.",
            },
            {
              type: 'choice',
              prompt: "'내가 말하려던 게 그 뜻이야!'에 맞는 문장은?",
              options: [
                "That's what I meant!",
                "That's what I meaned!",
                "That's what I mean!",
                "That's what I am meant!",
              ],
              answer: 0,
              explain: "meant는 mean의 과거형이에요. '그게 내가 뜻한 거야'라는 말은 That's what I meant!로 해요.",
            },
            {
              type: 'assemble',
              ko: '내가 말하려던 게 그 뜻이야!',
              en: "That's what I meant!",
              tip: "말하려던 뜻을 바로잡을 때 쓰는 표현이에요. That's what I meant!를 한 덩어리로 이어요.",
              pron: "meant는 '멘트'로 끝 t 소리를 살짝. what I meant은 '왓 아이 멘트'.",
            },
            {
              type: 'type',
              prompt: "'내가 말하려던 게 그 뜻이야!'를 직접 써 보세요.",
              ko: '내가 말하려던 게 그 뜻이야!',
              answer: "That's what I meant!",
              accept: ['That is what I meant!'],
              hint: "That's what I meant · 5단어",
              tts: "That's what I meant!",
              tip: "m-e-a-n-t. mean의 과거형 meant를 써요.",
            },
            { type: 'shadow', en: "That's what I meant!", ko: '내가 말하려던 게 그 뜻이야!', pron: "meant는 '멘트'로 끝 t 소리를 살짝. That's what I는 '댓츠 왓 아이'로 붙여서." },
            {
              type: 'choice',
              prompt: "'직접 문장을 만드는 것만으로도 기분이 좋아요.'에 맞는 문장은?",
              options: [
                'I feel good just making a sentence.',
                'I feel good just make a sentence.',
                'I feel good just to making a sentence.',
                'I feel well just making a sentence.',
              ],
              answer: 0,
              explain: "just 뒤에 동사가 오면 -ing를 붙여 making이에요. '기분이 좋다'는 I feel good이에요.",
            },
            {
              type: 'blank',
              sentence: 'I feel good just ___ a sentence.',
              ko: '직접 문장을 만드는 것만으로도 기분이 좋아요.',
              options: ['make', 'making', 'made', 'makes'],
              answer: 1,
              explain: "just 뒤에 동사가 오면 -ing를 붙여 making이에요. '~하는 것만으로도'라는 뜻이에요.",
            },
            {
              type: 'type',
              prompt: "'직접 문장을 만드는 것만으로도 기분이 좋아요.'를 직접 써 보세요.",
              ko: '직접 문장을 만드는 것만으로도 기분이 좋아요.',
              answer: 'I feel good just making a sentence.',
              hint: 'I feel good just making a sentence · 7단어',
              tts: 'I feel good just making a sentence.',
              tip: "sentence는 s-e-n-t-e-n-c-e. just 다음에는 making이에요.",
            },
            { type: 'shadow', en: 'I feel good just making a sentence.', ko: '직접 문장을 만드는 것만으로도 기분이 좋아요.', pron: "feel good은 '필 굿', just는 '저스트', making a sentence는 '메이킹 어 센턴스'." },
          ],
        },
        {
          id: 'ai-1218-l2',
          title: '12시 통화 · 소파, 수 산책, 주말 집콕',
          emoji: '🛋️',
          intro: '12시 통화에서 나눈 소파, 수 산책, 주말 집콕 표현을 다듬어 모았어요.',
          phrases: [
            { en: 'My sofa is comfortable.', ko: '내 소파는 편해요.', pron: "sofa는 윗니로 아랫입술을 살짝 물며 '소-파', comfortable은 '컴프터블'." },
            { en: 'I walked Sue this morning.', ko: '오늘 아침에 수랑 산책했어요.', pron: "walk는 '워~크'로 늘여서, Sue는 through가 아니라 '수'." },
            { en: "I'm not busy right now.", ko: '지금 안 바빠요.', pron: "busy는 '비지', right now는 '라잇 나우'로 붙여서." },
            { en: 'Take it easy.', ko: '진정해 / 천천히 해.', pron: "Take it은 '테이킷'으로 붙여서, easy는 '이지'." },
            { en: 'I will stay at home.', ko: '집에 있을 거예요.', pron: "stay는 '스테이', at home은 '앳 홈'으로 붙여서." },
            { en: "Because it's a rainy weekend.", ko: '비 오는 주말이니까요.', pron: "rainy는 '레이니', weekend는 '위켄드'." },
          ],
          notes: [
            {
              "en": "My sofa is comfortable.",
              "ko": "내 소파는 편해요.",
              "tip": "형용사 comfortable은 be동사 is 뒤에 그대로 와요. 통화에서 sofa가 '쇼파'처럼 들렸는데, 윗니로 아랫입술을 살짝 물며 '소-파'라고 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I walked Sue this morning.",
              "ko": "오늘 아침에 수랑 산책했어요.",
              "tip": "통화에서 I walk through this morning.이라고 하셨어요. Sue는 through가 아니라 '수'이고, 지난 아침에 끝난 일이라 walked로 과거형을 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm not busy right now.",
              "ko": "지금 안 바빠요.",
              "tip": "부정은 be동사 뒤에 not을 넣어 I'm not busy예요. 통화에서 제가 I'm busy right now라고 묻자 No라고 하셔서 not을 붙였어요.",
              "koreanAnswer": ""
            },
            {
              "en": "Take it easy.",
              "ko": "진정해 / 천천히 해.",
              "tip": "상대에게 '진정해, 천천히 해'라고 할 때는 Take it easy.예요. 통화에서 직접 말씀하신 표현이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I will stay at home.",
              "ko": "집에 있을 거예요.",
              "tip": "will 뒤에는 동사원형 stay가 와요. '집에'는 at home이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "Because it's a rainy weekend.",
              "ko": "비 오는 주말이니까요.",
              "tip": "비가 오는 주말은 a rainy weekend예요. rainy는 형용사라서 앞에 a를 붙여요. 통화에서 It's rainy day, weekend.라고 하신 걸 다듬었어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I will stay at home because it's a rainy weekend.",
              "ko": "비 오는 주말이라 집에 있을 거예요.",
              "tip": "통화 마지막에 I will stay at home. Because it's rainy day, weekend.로 이어 말하신 걸 because로 한 문장으로 붙여요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'내 소파는 편해요.'에 맞는 문장은?",
              options: [
                'My sofa is comfort.',
                'My sofa is comfortable.',
                'My sofa comfortable is.',
                'My sofa is comfortable thing.',
              ],
              answer: 1,
              explain: "형용사 comfortable은 be동사 is 뒤에 그대로 와요. 통화에서 sofa가 '쇼파'처럼 들렸는데, 윗니로 아랫입술을 살짝 물며 '소-파'라고 해요.",
            },
            {
              type: 'blank',
              sentence: 'My sofa ___ comfortable.',
              ko: '내 소파는 편해요.',
              options: ['are', 'be', 'is', 'am'],
              answer: 2,
              explain: "주어 My sofa가 하나라서 be동사는 is예요. comfortable은 '컴프터블'로 발음해요.",
            },
            {
              type: 'type',
              prompt: "'내 소파는 편해요.'를 직접 써 보세요. 통화에서 쇼파처럼 들리던 sofa를 '소-파'로 해요.",
              ko: '내 소파는 편해요.',
              answer: 'My sofa is comfortable.',
              hint: 'My sofa is comfortable · 4단어',
              tts: 'My sofa is comfortable.',
              tip: "s-o-f-a. comfortable은 c-o-m-f-o-r-t-a-b-l-e이고 발음은 '컴프터블'이에요.",
            },
            {
              type: 'choice',
              prompt: "'오늘 아침에 수랑 산책했어요.'에 맞는 문장은?",
              options: [
                'I walk through this morning.',
                'I walked Sue this morning.',
                'I walked through this morning.',
                'I walk Sue this morning.',
              ],
              answer: 1,
              explain: "통화에서 I walk through this morning.이라고 하셨어요. Sue는 through가 아니라 '수'이고, 지난 아침에 끝난 일이라 walked로 과거형을 써요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ Sue this morning.',
              ko: '오늘 아침에 수랑 산책했어요.',
              options: ['walking', 'walk', 'walked', 'walks'],
              answer: 2,
              explain: "오늘 아침에 이미 한 일이라 과거형 walked를 써요. walk - walked.",
            },
            {
              type: 'listen',
              en: 'I walked Sue this morning.',
              ko: '오늘 아침에 수랑 산책했어요.',
              options: [
                'I walk through this morning.',
                'I walked through this morning.',
                'I walked Sue this morning.',
                'I walked Sue morning this.',
              ],
              answer: 2,
              explain: "Sue는 '수'로 또렷하게, walked는 끝에 -t 소리를 살짝 넣어요.",
            },
            {
              type: 'choice',
              prompt: "'지금 안 바빠요.'에 맞는 문장은?",
              options: [
                "I'm busy not right now.",
                "I not busy right now.",
                "I'm not busy right now.",
                "I'm not busy now right.",
              ],
              answer: 2,
              explain: "부정은 be동사 뒤에 not을 넣어 I'm not busy예요. 통화에서 제가 I'm busy right now라고 묻자 No라고 하셔서 not을 붙였어요.",
            },
            {
              type: 'type',
              prompt: "'지금 안 바빠요.'를 직접 써 보세요. busy 앞에 not을 넣어요.",
              ko: '지금 안 바빠요.',
              answer: "I'm not busy right now.",
              accept: ['I am not busy right now.'],
              hint: "I'm not busy right now · 5단어",
              tts: "I'm not busy right now.",
              tip: "b-u-s-y. 철자는 u인데 발음은 '비지'예요. not은 I'm 바로 뒤에 와요.",
            },
            { type: 'shadow', en: "I'm not busy right now.", ko: '지금 안 바빠요.', pron: "busy는 '비지', right now는 '라잇 나우'로 붙여서." },
            {
              type: 'choice',
              prompt: "'진정해 / 천천히 해.'에 맞는 문장은?",
              options: [
                'Take easy it.',
                'Taking it easy.',
                'Take it easy.',
                'Take it ease.',
              ],
              answer: 2,
              explain: "상대에게 '진정해, 천천히 해'라고 할 때는 Take it easy.예요. 통화에서 직접 말씀하신 표현이에요.",
            },
            {
              type: 'assemble',
              ko: '진정해 / 천천히 해.',
              en: 'Take it easy.',
              tip: "짧은 명령문이라 세 단어만 붙여요. 통화에서 Take it easy. Sejun.이라고 하신 그 표현이에요.",
              pron: "Take it은 '테이킷'으로 붙여서, easy는 '이지'.",
            },
            {
              type: 'choice',
              prompt: "'집에 있을 거예요.'에 맞는 문장은?",
              options: [
                'I will stay home at.',
                'I will staying at home.',
                'I stay will at home.',
                'I will stay at home.',
              ],
              answer: 3,
              explain: "will 뒤에는 동사원형 stay가 와요. '집에'는 at home이에요.",
            },
            {
              type: 'blank',
              sentence: 'I will ___ at home.',
              ko: '집에 있을 거예요.',
              options: ['staying', 'stayed', 'stay', 'stays'],
              answer: 2,
              explain: "will 뒤에는 항상 동사원형이 와요. 그래서 stay예요.",
            },
            {
              type: 'type',
              prompt: "'집에 있을 거예요.'를 직접 써 보세요.",
              ko: '집에 있을 거예요.',
              answer: 'I will stay at home.',
              accept: ['I will stay home.'],
              hint: 'I will stay at home · 5단어',
              tts: 'I will stay at home.',
              tip: "s-t-a-y. will 다음에는 stay 원형을 써요.",
            },
            { type: 'shadow', en: 'I will stay at home.', ko: '집에 있을 거예요.', pron: "stay는 '스테이', at home은 '앳 홈'으로 붙여서." },
            {
              type: 'choice',
              prompt: "'비 오는 주말이니까요.'에 맞는 문장은?",
              options: [
                "Because it's rainy weekend.",
                "Because it's a rain weekend.",
                "Because it's a rainy weekend.",
                "Because it rainy weekend.",
              ],
              answer: 2,
              explain: "비가 오는 주말은 a rainy weekend예요. rainy는 형용사라서 앞에 a를 붙여요. 통화에서 It's rainy day, weekend.라고 하신 걸 다듬었어요.",
            },
            {
              type: 'assemble',
              ko: '비 오는 주말이라 집에 있을 거예요.',
              en: "I will stay at home because it's a rainy weekend.",
              tip: "통화 마지막에 I will stay at home. Because it's rainy day, weekend.로 이어 말하신 걸 because로 한 문장으로 붙여요.",
              pron: "because는 '비코즈', rainy는 '레이니', weekend는 '위켄드'.",
            },
            { type: 'shadow', en: "Because it's a rainy weekend.", ko: '비 오는 주말이니까요.', pron: "rainy는 '레이니', weekend는 '위켄드'. because는 '비코즈'로 붙여서." },
          ],
        },
        {
          id: 'ai-1218-l3',
          title: '1시 통화 · 언니, 영화, 남편 표 점심',
          emoji: '🎬',
          intro: '오후 1시 통화에서 언니 이야기부터 영화, 남편이 만들어 주는 점심까지 멋진 문장을 직접 만들어 봤어요.',
          phrases: [
            { en: 'I have a sister. She is older.', ko: '언니가 한 명 있어요. 그분이 나보다 나이가 많아요.', pron: "sister는 '시스터', older는 '올더'로 o를 길게." },
            { en: 'I love my sister.', ko: '언니를 사랑해요.', pron: "love는 아랫입술을 윗니에 살짝 대고 '러브'." },
            { en: 'I take after my mom and my dad.', ko: '엄마 아빠를 둘 다 닮았어요.', pron: "take after는 '테이크 애프터'로 붙여서, mom은 '맘', dad는 '대드'." },
            { en: 'Movies make me think about situations and emotions.', ko: '영화는 상황과 감정에 대해 생각하게 해 줘요.', pron: "movies는 '무비즈', situations은 '시츄에이션즈', emotions은 '이모션즈'로 -s 소리를 살려요." },
            { en: "I haven't had lunch yet.", ko: '아직 점심 안 먹었어요.', pron: "haven't는 '해븐트', lunch는 '런치'로 짧게. launch의 '론치'와 구분해요." },
            { en: 'My husband is making lunch.', ko: '남편이 점심을 만들고 있어요.', pron: "husband는 '허즈번드', making은 '메이킹'." },
            { en: "I want to sleep because I'm so tired every day.", ko: '매일 너무 피곤해서 자고 싶어요.', pron: "want to는 '워너'처럼 붙여도 좋아요. tired는 '타이어드', every day는 '에브리 데이'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'언니가 한 명 있어요.'에 맞는 문장은?",
              options: [
                'I have sister.',
                'I have a sister.',
                'I has a sister.',
                'I have a sisters.',
              ],
              answer: 1,
              explain: "셀 수 있는 명사 하나 앞에는 a를 붙여요. 주어가 I라서 have, 그래서 I have a sister. 통화에서 이 문장은 처음부터 정확하게 말씀하셨어요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ a sister.',
              ko: '언니가 한 명 있어요.',
              options: ['has', 'am', 'have', 'having'],
              answer: 2,
              explain: "주어가 I라서 have를 써요. has는 he·she·it에 붙여요.",
            },
            {
              type: 'assemble',
              ko: '언니가 한 명 있어요. 그분은 나보다 나이가 많아요.',
              en: 'I have a sister. She is older.',
              tip: "통화에서 I have a sister. She is older.라고 두 문장으로 정확하게 말씀하셨어요. 언니는 she로 받아요.",
              pron: "sister는 '시스터', older는 '올더'로 o를 길게.",
            },
            { type: 'shadow', en: 'I have a sister. She is older.', ko: '언니가 한 명 있어요. 그분은 나보다 나이가 많아요.', pron: "sister는 '시스터', older는 '올더'로 o를 길게." },
            {
              type: 'choice',
              prompt: "'엄마 아빠를 둘 다 닮았어요.'에 맞는 문장은?",
              options: [
                'I take after my mom and my dad.',
                'I take my mom and my dad after.',
                'I look after my mom and my dad.',
                'I take care after my mom and my dad.',
              ],
              answer: 0,
              explain: "take after가 '닮다'예요. look after는 '돌보다'라서 뜻이 달라져요. 통화에서 take after를 몰라 하셨는데 마지막에 I take after.라고 직접 말해 내셨어요.",
            },
            {
              type: 'blank',
              sentence: 'I take ___ my mom.',
              ko: '엄마를 닮았어요.',
              options: ['over', 'after', 'off', 'out'],
              answer: 1,
              explain: "닮았다는 take after예요. after를 붙여야 '닮다'가 돼요.",
            },
            {
              type: 'type',
              prompt: "'엄마 아빠를 둘 다 닮았어요.'를 직접 써 보세요. take after를 넣어요.",
              ko: '엄마 아빠를 둘 다 닮았어요.',
              answer: 'I take after my mom and my dad.',
              accept: ['I take after my mom and dad.'],
              hint: 'I take after my mom and my dad · 8단어',
              tts: 'I take after my mom and my dad.',
              tip: "t-a-k-e a-f-t-e-r. '닮다'는 take after, '돌보다'는 look after예요.",
            },
            { type: 'shadow', en: 'I take after my mom and my dad.', ko: '엄마 아빠를 둘 다 닮았어요.', pron: "take after는 '테이크 애프터'로 붙여서, mom은 '맘', dad는 '대드'." },
            {
              type: 'choice',
              prompt: "'영화는 상황과 감정에 대해 생각하게 해 줘요.'에 맞는 문장은?",
              options: [
                'Movies makes me think about situation and emotion.',
                'Movie make me think about situations and emotions.',
                'Movies make me thinking about situations and emotions.',
                'Movies make me think about situations and emotions.',
              ],
              answer: 3,
              explain: "주어 Movies가 여러 편이라 make, make me think처럼 make 뒤에는 동사원형이 와요. 상황과 감정도 여러 개라 situations, emotions로 -s를 붙여요. 통화에서 Movie. Makes me think. About emotion.이라고 하신 걸 다듬었어요.",
            },
            {
              type: 'blank',
              sentence: 'Movies ___ me think about situations and emotions.',
              ko: '영화는 상황과 감정에 대해 생각하게 해 줘요.',
              options: ['make', 'makes', 'making', 'made'],
              answer: 0,
              explain: "주어 Movies가 복수라서 make예요. make + 사람 + 동사원형은 '사람이 무엇을 하게 만들다'라는 뜻이에요.",
            },
            {
              type: 'listen',
              en: 'Movies make me think about situations and emotions.',
              ko: '영화는 상황과 감정에 대해 생각하게 해 줘요.',
              options: [
                'Movies make me think about situations and emotions.',
                'Movies makes me think about situations and emotions.',
                'Movies make me thinking about situations and emotions.',
                'Movies make me think about situation and emotion.',
              ],
              answer: 0,
              explain: "Movies와 situations, emotions의 -s 소리를 살려서 들어 보세요.",
            },
            { type: 'shadow', en: 'Movies make me think about situations and emotions.', ko: '영화는 상황과 감정에 대해 생각하게 해 줘요.', pron: "movies는 '무비즈', situations은 '시츄에이션즈', emotions은 '이모션즈'로 -s 소리를 살려요." },
            {
              type: 'choice',
              prompt: "'아직 점심 안 먹었어요.'에 맞는 문장은?",
              options: [
                "I don't have lunch yet.",
                "I didn't have lunch yet.",
                "I haven't had lunch yet.",
                "I haven't lunch yet.",
              ],
              answer: 2,
              explain: "'아직'이라는 yet이 붙으면 지금까지 이어지는 일이라 현재완료 haven't had를 써요. 통화에서 이 문장을 척척 말씀하셨어요.",
            },
            {
              type: 'listen',
              en: "I haven't had lunch yet.",
              ko: '아직 점심 안 먹었어요.',
              options: [
                "I haven't lunch yet.",
                "I don't have lunch yet.",
                "I haven't had lunch yet.",
                "I didn't had lunch yet.",
              ],
              answer: 2,
              explain: "haven't had는 '해븐트 해드'로 붙여서 들려요. had의 d 소리를 살려 보세요.",
            },
            {
              type: 'type',
              prompt: "'아직 점심 안 먹었어요.'를 직접 써 보세요. yet을 넣고 현재완료로 써요.",
              ko: '아직 점심 안 먹었어요.',
              answer: "I haven't had lunch yet.",
              accept: ['I have not had lunch yet.'],
              hint: 'I have not had lunch yet · 5단어',
              tts: "I haven't had lunch yet.",
              tip: "haven't는 have + not이에요. have - had - had, 그래서 haven't had예요.",
            },
            {
              type: 'choice',
              prompt: "'남편이 점심을 만들고 있어요.'에 맞는 문장은?",
              options: [
                'My husband making lunch.',
                'My husband is making lunch.',
                'My husband is make lunch.',
                'My husband make lunching.',
              ],
              answer: 1,
              explain: "지금 만드는 중이라 be동사 + -ing로 is making이에요. 통화에서 It is my. Husband making.이라고 하신 걸 한 문장으로 다듬었어요.",
            },
            {
              type: 'blank',
              sentence: 'My husband ___ making lunch.',
              ko: '남편이 점심을 만들고 있어요.',
              options: ['are', 'is', 'am', 'be'],
              answer: 1,
              explain: "주어 My husband가 한 사람이라 is예요. are는 여러 명일 때 써요.",
            },
            {
              type: 'assemble',
              ko: '남편이 점심을 만들고 있어요.',
              en: 'My husband is making lunch.',
              tip: "통화에서 Husband making.이라고 하신 데서 is를 넣고 making으로 이어요. 지금 하는 중이라는 뜻이에요.",
              pron: "husband는 '허즈번드', making은 '메이킹'.",
            },
            {
              type: 'choice',
              prompt: "'매일 너무 피곤해서 자고 싶어요.'에 맞는 문장은?",
              options: [
                'I want sleep because I so tired every day.',
                'I want to sleeping because I am so tired every day.',
                'I want to sleep because I am so tired every day.',
                'I want to sleep because I am so tire every day.',
              ],
              answer: 2,
              explain: "want 뒤에는 to + 동사원형이라 want to sleep, 이유는 because로 이어요. tired는 형용사라서 so tired예요. 통화에서 I want to sleep. Because I am so tired. Every day.라고 세 번에 나눠 말하신 걸 한 문장으로 붙였어요.",
            },
            {
              type: 'assemble',
              ko: '매일 너무 피곤해서 자고 싶어요.',
              en: "I want to sleep because I'm so tired every day.",
              tip: "통화 마지막에 I want to sleep. Because I am so tired. Every day.로 나눠 말하신 걸 because로 한 문장으로 이어요.",
              pron: "want to는 '워너'처럼 붙여도 좋아요. tired는 '타이어드', every day는 '에브리 데이'.",
            },
          ],
        },
        {
          id: 'ai-1218-l4',
          title: '3시 통화 · 온라인 쇼핑, 4시 13분 기상, 운동, 흐린 날',
          emoji: '🛍️',
          intro: "오후 3시 통화에서 온라인 쇼핑, 오늘 일어난 시간, 하려는 운동, 흐린 날 웃게 하는 것까지 이야기했어요. 4시 13분을 443, 413으로 더듬다가 I mean 4:13.이라고 바로잡았고, exercise는 '엑설사이즈'로 발음을 다시 잡아요.",
          phrases: [
            { en: 'I like online shopping.', ko: '나는 온라인 쇼핑을 좋아해요.', pron: "online은 '온라인', shopping은 '쇼핑'으로 p를 가볍게." },
            { en: 'What time did you wake up today?', ko: '오늘 몇 시에 일어났어요?', pron: "What time은 '왓 타임', wake up은 '웨이크 업'보다 '웨익 업'처럼 붙여도 좋아요." },
            { en: 'I woke up at 4:13.', ko: '나는 4시 13분에 일어났어요.', pron: "woke up은 '워크 업'으로 붙여서, at 4:13은 '앳 포 서틴'." },
            { en: 'I got up at 4:13.', ko: '나는 4시 13분에 일어났어요.', pron: "got up은 '갓 업'으로 붙여서, at 4:13은 '앳 포 서틴'." },
            { en: 'I am going to exercise.', ko: '나는 운동하러 갈 거예요.', pron: "exercise는 '엑설사이즈'로 읽어요. r 소리는 거의 안 들리고, c 뒤 s는 s 소리, 끝은 z의 '즈'예요. '엑서사이즈'가 아니에요." },
            { en: 'Wait one minute.', ko: '잠깐만 기다려 주세요.', pron: "Wait은 '웨이트'로 끝 t를 살짝, one minute은 '원 미닛'." },
            { en: 'Cloudy weather makes me smile.', ko: '흐린 날씨가 나를 웃게 해요.', pron: "cloudy는 '클라우디', weather는 '웨더'로 th를 부드럽게, makes me는 '메익스 미'." },
            { en: 'A gloomy mood makes me smile.', ko: '우울한 기분이 나를 웃게 해요.', pron: "gloomy는 '글루미', mood는 '무드', makes me는 '메익스 미'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나는 온라인 쇼핑을 좋아해요.'에 맞는 문장은?",
              options: [
                'I like online shopping.',
                'I likes online shopping.',
                'I like online shop.',
                'I am like online shopping.',
              ],
              answer: 0,
              explain: "통화에서 I like online shopping.이라고 바로 말씀하셨어요. like 뒤에 동사가 오면 -ing를 붙여 shopping이에요. shop은 p를 하나 더 붙여 shopping이 돼요.",
            },
            {
              type: 'type',
              prompt: "'나는 온라인 쇼핑을 좋아해요.'를 직접 써 보세요.",
              ko: '나는 온라인 쇼핑을 좋아해요.',
              answer: 'I like online shopping.',
              hint: 'I like online shopping · 4단어',
              tts: 'I like online shopping.',
              tip: "s-h-o-p-p-i-n-g. shop에 -ing를 붙이면 p가 하나 더 들어가요.",
            },
            { type: 'shadow', en: 'I like online shopping.', ko: '나는 온라인 쇼핑을 좋아해요.', pron: "online은 '온라인', shopping은 '쇼핑'으로 p를 가볍게." },
            {
              type: 'choice',
              prompt: "'오늘 몇 시에 일어났어요?'에 맞는 문장은?",
              options: [
                'What time did you wake up today?',
                'What time did you woke up today?',
                'What time you wake up today?',
                'What time do you woke up today?',
              ],
              answer: 0,
              explain: "통화에서 시중이가 물은 질문이에요. 지난 일이라 did + 동사원형 wake를 써요. woke up은 did 없이 I woke up처럼 쓸 때예요.",
            },
            {
              type: 'choice',
              prompt: "'나는 4시 13분에 일어났어요.'에 맞는 문장은?",
              options: [
                'I woke up at 4:13.',
                'I woke up on 4:13.',
                'I wake up at 4:13.',
                'I woke up in 4:13.',
              ],
              answer: 0,
              explain: "시간 앞에는 at을 써요. 통화에서 443, 413으로 더듬다가 I mean 4:13.이라고 바로잡으셨어요. 4:13은 보통 'four thirteen'이라고 읽어요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ up at 4:13.',
              ko: '나는 4시 13분에 일어났어요.',
              options: ['wake', 'woke', 'waking', 'wakes'],
              answer: 1,
              explain: "wake의 과거형은 woke예요. wake - woke - woken.",
            },
            {
              type: 'type',
              prompt: "'나는 4시 13분에 일어났어요.'를 직접 써 보세요. woke up을 넣어요.",
              ko: '나는 4시 13분에 일어났어요.',
              answer: 'I woke up at 4:13.',
              accept: ['I got up at 4:13.'],
              hint: 'I woke up at 4:13 · 5단어',
              tts: 'I woke up at 4:13.',
              tip: "w-o-k-e. wake - woke - woken. 시간 앞에는 at을 붙여요.",
            },
            { type: 'shadow', en: 'I woke up at 4:13.', ko: '나는 4시 13분에 일어났어요.', pron: "woke up은 '워크 업'으로 붙여서, at 4:13은 '앳 포 서틴'." },
            {
              type: 'listen',
              en: 'I got up at 4:13.',
              ko: '나는 4시 13분에 일어났어요.',
              options: [
                'I got up at 4:13.',
                'I get up at 4:13.',
                'I got up on 4:13.',
                'I got up at 4:30.',
              ],
              answer: 0,
              explain: "get up도 '일어나다'예요. 과거형은 got up이고, 시간 앞에는 at을 써요.",
            },
            {
              type: 'assemble',
              ko: '나는 4시 13분에 일어났어요.',
              en: 'I got up at 4:13.',
              tip: "woke up과 같은 뜻으로 got up도 써요. get - got - gotten.",
              pron: "got up은 '갓 업'으로 붙여서, at 4:13은 '앳 포 서틴'.",
            },
            {
              type: 'choice',
              prompt: "'나는 운동하러 갈 거예요.'에 맞는 문장은?",
              options: [
                'I am going to exercise.',
                'I am going to exercising.',
                'I am going exercise.',
                'I am go to exercise.',
              ],
              answer: 0,
              explain: "be going to + 동사원형은 '~할 거예요'예요. 통화에서 ex-ercising으로 헤매다가 I am going to exercise.라고 이어 말하셨어요.",
            },
            {
              type: 'blank',
              sentence: 'I am going ___ exercise.',
              ko: '나는 운동하러 갈 거예요.',
              options: ['to', 'for', 'at', 'in'],
              answer: 0,
              explain: "going to 뒤에는 동사원형 exercise가 와요. '~하러 갈 거예요'는 be going to + 동사원형이에요.",
            },
            {
              type: 'type',
              prompt: "'나는 운동하러 갈 거예요.'를 직접 써 보세요. exercise의 철자에 주의해요.",
              ko: '나는 운동하러 갈 거예요.',
              answer: 'I am going to exercise.',
              accept: ["I'm going to exercise."],
              hint: 'I am going to exercise · 5단어',
              tts: 'I am going to exercise.',
              tip: "e-x-e-r-c-i-s-e. c는 s 소리, 끝의 s는 z의 '즈'예요. '엑설사이즈'.",
            },
            { type: 'shadow', en: 'I am going to exercise.', ko: '나는 운동하러 갈 거예요.', pron: "exercise는 '엑설사이즈'로 읽어요. r 소리는 살짝 넘기고 끝은 '즈'로 맺어요." },
            {
              type: 'choice',
              prompt: "'잠깐만 기다려 주세요.'에 맞는 문장은?",
              options: [
                'Wait one minute.',
                'Wait one minutes.',
                'Waiting one minute.',
                'Wait one minute to.',
              ],
              answer: 0,
              explain: "명령문은 동사원형 Wait으로 시작해요. 통화에서 What makes you smile? 하고 묻자 Wait one minute.이라고 직접 말씀하셨어요. 하나라서 minute에 -s를 붙이지 않아요.",
            },
            { type: 'shadow', en: 'Wait one minute.', ko: '잠깐만 기다려 주세요.', pron: "Wait은 '웨이트'로 끝 t를 살짝, one minute은 '원 미닛'." },
            {
              type: 'choice',
              prompt: "'흐린 날씨가 나를 웃게 해요.'에 맞는 문장은?",
              options: [
                'Cloudy weather makes me smile.',
                'Cloudy weather make me smile.',
                'Cloudy weather makes me smiles.',
                'Cloud weather makes me smile.',
              ],
              answer: 0,
              explain: "weather는 한 덩어리라 단수라서 makes예요. make me smile처럼 me 뒤에는 동사원형 smile을 써요. 통화에서 시중이가 cloudy weather라고 다시 말해 주자 그대로 따라 하셨어요.",
            },
            {
              type: 'type',
              prompt: "'흐린 날씨가 나를 웃게 해요.'를 직접 써 보세요.",
              ko: '흐린 날씨가 나를 웃게 해요.',
              answer: 'Cloudy weather makes me smile.',
              hint: 'Cloudy weather makes me smile · 5단어',
              tts: 'Cloudy weather makes me smile.',
              tip: "c-l-o-u-d-y. cloudy는 '흐린', weather는 w-e-a-t-h-e-r예요. makes는 s까지 써요.",
            },
            {
              type: 'choice',
              prompt: "'우울한 기분이 나를 웃게 해요.'에 맞는 문장은?",
              options: [
                'A gloomy mood makes me smile.',
                'A gloomy mood make me smile.',
                'A gloom mood makes me smile.',
                'A gloomy mood makes me smiling.',
              ],
              answer: 0,
              explain: "mood는 셀 수 있는 명사라 앞에 a를 붙여요. gloomy는 '우울한'이라는 형용사예요. 통화에서 gloomy mood makes me smile.이라고 하신 데서 a와 gloomy를 채워요.",
            },
            {
              type: 'assemble',
              ko: '우울한 기분이 나를 웃게 해요.',
              en: 'A gloomy mood makes me smile.',
              tip: "통화에서 gloomy mood makes me smile.이라고 하신 데서 mood 앞에 a를 넣고 gloomy로 다듬어요.",
              pron: "gloomy는 '글루미', mood는 '무드', makes me는 '메익스 미'.",
            },
          ],
        },
        {
          id: 'ai-1218-l5',
          title: '오후 수다 · 홈트, 수·봉순이 산책, 잠 오는 통화',
          emoji: '🏋️',
          intro: "오후 3시 통화에서 홈트 계획, 수와 봉순이의 아침·저녁 산책, 그리고 통화하니까 잠 온다는 말까지 영어로 해 봤어요. with Sue를 빠뜨리거나 Bongsoon을 Bongsun처럼 적은 곳을 채우고, health는 th를 혀끝으로 '헬스', sleepy는 '슬리피', boring은 '보링'으로 발음을 잡아요.",
          phrases: [
            { en: "I'm going to exercise at home.", ko: '집에서 운동할 거야.', pron: "exercise는 '엑설사이즈'로 읽어요. at home은 '앳 홈'으로 붙여서." },
            { en: 'Maybe for 30 minutes.', ko: '아마 30분 정도.', pron: "Maybe는 '메이비', minutes는 '미닛츠'로 끝 -s를 살짝." },
            { en: "It's hard, but I have to do it.", ko: '힘들지만 해야 해.', pron: "hard는 '하드', have to는 '해프 투'로 붙여서 부드럽게." },
            { en: 'I exercise for my health.', ko: '건강을 위해 운동해.', pron: "health는 '헬스'. th는 혀끝을 윗니에 살짝 물고 바람을 내보내요. heart('하트')와 헷갈리지 않게 끝을 '스'로 맺어요." },
            { en: 'I walked with Sue and Bongsoon this morning.', ko: '오늘 아침에 수랑 봉순이랑 산책했어.', pron: "Sue는 '수', Bongsoon은 '봉순'으로 이름 그대로 읽어요. walked with는 '워크트 위드'." },
            { en: 'I will walk with Sue and Bongsoon tonight.', ko: '오늘 밤에 수랑 봉순이랑 산책할 거야.', pron: "will walk는 '윌 워크', tonight은 '투나이트'로 끝 t를 살짝." },
            { en: 'Talking to you makes me sleepy.', ko: '너랑 통화하니까 잠 온다.', pron: "Talking은 '토킹', makes me는 '메익스 미', sleepy는 '슬리피'로 p를 살려서." },
            { en: 'You are boring.', ko: '너 지루해.', pron: "boring은 '보링'으로 r을 살짝 굴려요. '지루하게 만드는'은 boring, '내가 지루한'은 bored예요." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나는 집에서 운동할 거야.'에 맞는 문장은?",
              options: [
                "I'm going to exercise at home.",
                "I'm going to exercise in home.",
                "I'm going to exercising at home.",
                "I'm go to exercise at home.",
              ],
              answer: 0,
              explain: "be going to + 동사원형은 '~할 거야'예요. '집에서'는 at home이라 in을 쓰지 않아요. 통화에서 I'm going to exercise at home.이라고 처음부터 정확하게 말씀하셨어요.",
            },
            {
              type: 'type',
              prompt: "'나는 집에서 운동할 거야.'를 직접 써 보세요. at home을 넣어요.",
              ko: '나는 집에서 운동할 거야.',
              answer: "I'm going to exercise at home.",
              accept: ['I am going to exercise at home.'],
              hint: "I'm going to exercise at home · 7단어",
              tts: "I'm going to exercise at home.",
              tip: "e-x-e-r-c-i-s-e. exercise 끝은 '즈' 소리예요. 집에서는 in home이 아니라 at home이에요.",
            },
            { type: 'shadow', en: "I'm going to exercise at home.", ko: '나는 집에서 운동할 거야.', pron: "exercise는 '엑설사이즈'로 읽어요. at home은 '앳 홈'으로 붙여서." },
            {
              type: 'choice',
              prompt: "'아마 30분 정도.'에 맞는 문장은?",
              options: [
                'Maybe for 30 minutes.',
                'Maybe for 30 minute.',
                'Maybe in 30 minutes.',
                'Maybe at 30 minutes.',
              ],
              answer: 0,
              explain: "시간이 얼마 동안인지는 for로 말해요. 30분이면 minutes에 -s를 붙여요. 통화에서 Maybe 30 minutes.라고 하신 데서 for를 넣어 다듬었어요.",
            },
            {
              type: 'blank',
              sentence: 'Maybe ___ 30 minutes.',
              ko: '아마 30분 정도.',
              options: ['for', 'at', 'on', 'since'],
              answer: 0,
              explain: "'30분 동안'은 for 30 minutes예요. at은 시계 시각 앞에 써요.",
            },
            {
              type: 'choice',
              prompt: "'힘들지만 해야 해.'에 맞는 문장은?",
              options: [
                "It's hard, but I have to do it.",
                "It's hard, but I have to doing it.",
                "It's hard, but I have do it.",
                "It's hard, and I have to do it.",
              ],
              answer: 0,
              explain: "have to 뒤에는 동사원형 do가 와요. '하지만'은 but으로 이어요. 통화에서 It's hard. But I have to do it.이라고 나눠 말하신 걸 but으로 한 문장으로 붙였어요.",
            },
            {
              type: 'assemble',
              ko: '힘들지만 해야 해.',
              en: "It's hard, but I have to do it.",
              tip: "통화에서 It's hard. But I have to. Tired.라고 하신 데서 I have to do it.으로 마무리해요.",
              pron: "hard는 '하드', have to는 '해프 투'로 붙여서 부드럽게.",
            },
            { type: 'shadow', en: "It's hard, but I have to do it.", ko: '힘들지만 해야 해.', pron: "hard는 '하드', have to는 '해프 투'로 붙여서 부드럽게." },
            {
              type: 'choice',
              prompt: "'건강을 위해 운동해.'에 맞는 문장은?",
              options: [
                'I exercise for my health.',
                'I exercise for my heart.',
                'I exercise to my health.',
                'I exercise with my health.',
              ],
              answer: 0,
              explain: "'~을 위해'는 for를 써요. health는 '헬스'로 읽어요. 통화에서 I exercise for my heart.라고 하셨다가 I exercise for my health.로 바로 고쳐 말씀하셨어요.",
            },
            {
              type: 'blank',
              sentence: 'I exercise ___ my health.',
              ko: '건강을 위해 운동해.',
              options: ['for', 'to', 'at', 'of'],
              answer: 0,
              explain: "'~을 위해'는 for예요. to는 방향이나 목적지 앞에 써요.",
            },
            { type: 'shadow', en: 'I exercise for my health.', ko: '건강을 위해 운동해.', pron: "health는 '헬스'. th는 혀끝을 윗니에 살짝 물고 바람을 내보내고, 끝은 '스'로 맺어요." },
            {
              type: 'choice',
              prompt: "'오늘 아침에 수랑 봉순이랑 산책했어.'에 맞는 문장은?",
              options: [
                'I walked with Sue and Bongsoon this morning.',
                'I walked Sue and Bongsoon this morning.',
                'I walked with Sue and Bongsoon in this morning.',
                'I walk with Sue and Bongsoon this morning.',
              ],
              answer: 0,
              explain: "'~와 함께'는 with를 꼭 넣어요. 지난 아침 일이라 과거형 walked를 쓰고, this morning 앞에는 in을 붙이지 않아요. Bongsoon은 B-O-N-G-S-O-O-N으로 써요.",
            },
            {
              type: 'type',
              prompt: "'오늘 아침에 수랑 봉순이랑 산책했어.'를 직접 써 보세요. with와 Bongsoon 철자에 주의해요.",
              ko: '오늘 아침에 수랑 봉순이랑 산책했어.',
              answer: 'I walked with Sue and Bongsoon this morning.',
              hint: 'I walked with Sue and Bongsoon this morning · 8단어',
              tts: 'I walked with Sue and Bongsoon this morning.',
              tip: "w-i-t-h를 꼭 넣고, Bongsoon은 B-O-N-G-S-O-O-N이에요. this morning은 두 단어예요.",
            },
            { type: 'shadow', en: 'I walked with Sue and Bongsoon this morning.', ko: '오늘 아침에 수랑 봉순이랑 산책했어.', pron: "Sue는 '수', Bongsoon은 '봉순'으로 이름 그대로 읽어요. walked with는 '워크트 위드'." },
            {
              type: 'choice',
              prompt: "'오늘 밤에 수랑 봉순이랑 산책할 거야.'에 맞는 문장은?",
              options: [
                'I will walk with Sue and Bongsoon tonight.',
                'I will walk Sue and Bongsoon tonight.',
                'I will walked with Sue and Bongsoon tonight.',
                'I will walking with Sue and Bongsoon tonight.',
              ],
              answer: 0,
              explain: "will 뒤에는 동사원형 walk가 와요. '함께'는 with를 꼭 넣어요. 통화에서 with를 빼고 말하셔서 Just add with라고 짚어 드렸어요.",
            },
            {
              type: 'assemble',
              ko: '오늘 밤에 수랑 봉순이랑 산책할 거야.',
              en: 'I will walk with Sue and Bongsoon tonight.',
              tip: "통화에서 Tonight. I will. Walk. Sue and Bongsoon.이라고 하신 데서 with를 넣어 완성해요.",
              pron: "will walk는 '윌 워크', tonight은 '투나이트'로 끝 t를 살짝.",
            },
            {
              type: 'choice',
              prompt: "'너랑 통화하니까 잠 온다.'에 맞는 문장은?",
              options: [
                'Talking to you makes me sleepy.',
                'Talking to you make me sleepy.',
                'Talking to you makes me sleep.',
                'Talk to you makes me sleepy.',
              ],
              answer: 0,
              explain: "동사에 -ing를 붙인 Talking이 주어라서 한 덩어리로 보고 단수 동사 makes를 써요. '잠 오는'은 형용사 sleepy예요. 통화에서 Talking to you. Makes me sleepy.라고 나눠 말씀하신 걸 한 문장으로 이었어요.",
            },
            {
              type: 'listen',
              en: 'Talking to you makes me sleepy.',
              ko: '너랑 통화하니까 잠 온다.',
              options: [
                'Talking to you make me sleepy.',
                'Talking to you makes me sleep.',
                'Talking to you makes me sleepy.',
                'Talking to you makes me sleeping.',
              ],
              answer: 2,
              explain: "makes의 -s 소리와 sleepy의 p 소리를 살려서 들어 보세요.",
            },
            {
              type: 'type',
              prompt: "'너랑 통화하니까 잠 온다.'를 직접 써 보세요. sleepy를 넣어요.",
              ko: '너랑 통화하니까 잠 온다.',
              answer: 'Talking to you makes me sleepy.',
              hint: 'Talking to you makes me sleepy · 6단어',
              tts: 'Talking to you makes me sleepy.',
              tip: "s-l-e-e-p-y. sleep에 y를 붙여 '잠 오는'이 돼요. Talking은 대문자 T로 시작해요.",
            },
            { type: 'shadow', en: 'Talking to you makes me sleepy.', ko: '너랑 통화하니까 잠 온다.', pron: "Talking은 '토킹', makes me는 '메익스 미', sleepy는 '슬리피'로 p를 살려서." },
            {
              type: 'choice',
              prompt: "'너 지루해.'에 맞는 문장은?",
              options: [
                'You are boring.',
                'You are bored.',
                'You is boring.',
                'You have boring.',
              ],
              answer: 0,
              explain: "상대가 지루하게 만드는 쪽이면 boring, 내가 지루하게 느끼면 bored예요. 주어가 You라서 are를 써요. 통화 끝에 You are boring.이라고 직접 말씀하셨어요.",
            },
            { type: 'shadow', en: 'You are boring.', ko: '너 지루해.', pron: "boring은 '보링'으로 r을 살짝 굴려요. You are는 '유 아'로 붙여서." },
          ],
        },
        {
          id: 'ai-1218-l6',
          title: '6시 통화 · 내일 휴무, 유튜브 쇼츠, 홈트 완료, 바다 소리',
          emoji: '🌊',
          intro: "저녁 6시 2분 재시도 통화에서 내일 휴무, 유튜브 쇼츠, 끝낸 홈트, 좋아하는 자연 소리까지 이야기했어요. I don't working을 I'm not working으로, I watch를 I watched로 고치고, I'm done. Exercise.를 I'm done exercising.으로 이어요. watched는 '와치트', exercised는 '엑설사이즈드', nature는 '네이처', ocean은 '오션'으로 발음을 잡아요.",
          phrases: [
            { en: "I'm not working tomorrow.", ko: '나 내일 일 안 해.', pron: "working은 '워킹', tomorrow는 '투마로우'. I'm not은 '아임 낫'으로 붙여서." },
            { en: 'Yes, I watched YouTube shorts today.', ko: '응, 오늘 유튜브 쇼츠 봤어.', pron: "watched는 '와치트'로 끝 -ed를 '트'로 살짝. YouTube는 '유튜브', shorts는 '숄츠'예요." },
            { en: "I'm done exercising.", ko: '나 운동 끝냈어.', pron: "exercising은 '엑설사이징'. done은 '던'으로 짧게." },
            { en: 'I exercised at home today.', ko: '오늘 집에서 운동했어.', pron: "exercised는 '엑설사이즈드'로 끝 d를 살짝. at home은 '앳 홈'으로 붙여서." },
            { en: 'What nature sound do you like most?', ko: '어떤 자연 소리를 가장 좋아해?', pron: "nature는 '네이처', sound는 '사운드', most는 '모스트'." },
            { en: 'I love the ocean.', ko: '나는 바다가 정말 좋아.', pron: "ocean은 '오션'으로 c를 '션'처럼 읽어요. the ocean은 '디 오션'으로 붙여서." },
            { en: 'I love the sound of the ocean.', ko: '나는 바다 소리가 정말 좋아.', pron: "sound of는 '사운드 어브'로 붙여서, the ocean은 '디 오션'." },
          ],
          notes: [
            {
              "en": "I'm not working tomorrow.",
              "ko": "나 내일 일 안 해.",
              "tip": "통화에서 I don't working.이라고 하셨어요. '일 안 해'는 be동사 + not + -ing로 I'm not working tomorrow.예요. don't 뒤에는 동사원형이 와서 don't working은 틀려요.",
              "koreanAnswer": ""
            },
            {
              "en": "Yes, I watched YouTube shorts today.",
              "ko": "응, 오늘 유튜브 쇼츠 봤어.",
              "tip": "오늘 이미 본 일이라 watch의 과거형 watched를 써요. shorts는 '숄츠'로 '반바지·쇼츠', shirt는 '셔츠'예요. 통화에서 I watch라고 하셔서 Past tense, I watched로 고쳤어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm done exercising.",
              "ko": "나 운동 끝냈어.",
              "tip": "'~을 끝냈어'는 be done + -ing예요. exercise는 끝 e를 빼고 -ing를 붙여 exercising이 돼요. 통화에서 I'm done. Exercise.라고 끊어 말씀하신 것을 한 문장으로 이었어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I exercised at home today.",
              "ko": "오늘 집에서 운동했어.",
              "tip": "오늘 이미 한 일이라 과거형 exercised를 써요. '집에서'는 in home이 아니라 at home이에요. 통화에서 I'm done. Exercise.라고 하셔서 I exercised at home today.로 이어 드렸어요.",
              "koreanAnswer": ""
            },
            {
              "en": "What nature sound do you like most?",
              "ko": "어떤 자연 소리를 가장 좋아해?",
              "tip": "의문문이라 do + you + 동사원형 like 순서예요. '가장'은 most예요. nature는 '네이처'로 읽어요. 통화에서 시중이가 물은 질문이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I love the ocean.",
              "ko": "나는 바다가 정말 좋아.",
              "tip": "'바다'는 the ocean이라고 해요. ocean은 c를 '션'처럼 읽어 '오션'이에요. 통화에서 I love. Ocean.이라고 하신 데서 the를 넣어 I love the ocean.으로 완성했어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I love the sound of the ocean.",
              "ko": "나는 바다 소리가 정말 좋아.",
              "tip": "통화에서 I love the ocean.까지 말씀하셨어요. '바다 소리'는 the sound of the ocean으로 이어 말해요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'나 내일 일 안 해.'에 맞는 문장은?",
              options: [
                "I'm not working tomorrow.",
                "I don't working tomorrow.",
                "I'm not work tomorrow.",
                "I not working tomorrow.",
              ],
              answer: 0,
              explain: "통화에서 I don't working.이라고 하셨어요. '일 안 해'는 be동사 + not + -ing로 I'm not working tomorrow.예요. don't 뒤에는 동사원형이 와서 don't working은 틀려요.",
            },
            {
              type: 'type',
              prompt: "'나 내일 일 안 해.'를 직접 써 보세요. I don't working을 고쳐요.",
              ko: '나 내일 일 안 해.',
              answer: "I'm not working tomorrow.",
              accept: ['I am not working tomorrow.'],
              hint: "I'm not working tomorrow · 4단어",
              tts: "I'm not working tomorrow.",
              tip: "w-o-r-k-i-n-g. '일 안 해'는 don't working이 아니라 I'm not working이에요.",
            },
            { type: 'shadow', en: "I'm not working tomorrow.", ko: '나 내일 일 안 해.', pron: "working은 '워킹', tomorrow는 '투마로우'. I'm not은 '아임 낫'으로 붙여서." },
            {
              type: 'choice',
              prompt: "'응, 오늘 유튜브 쇼츠 봤어.'에 맞는 문장은?",
              options: [
                'Yes, I watched YouTube shorts today.',
                'Yes, I watch YouTube shorts today.',
                'Yes, I watching YouTube shorts today.',
                'Yes, I watched YouTube shirts today.',
              ],
              answer: 0,
              explain: "오늘 이미 본 일이라 watch의 과거형 watched를 써요. shorts는 '숄츠'로 '반바지·쇼츠', shirt는 '셔츠'예요. 통화에서 I watch라고 하셔서 Past tense, I watched로 고쳤어요.",
            },
            {
              type: 'type',
              prompt: "'응, 오늘 유튜브 쇼츠 봤어.'를 직접 써 보세요. 과거형 watched를 넣어요.",
              ko: '응, 오늘 유튜브 쇼츠 봤어.',
              answer: 'Yes, I watched YouTube shorts today.',
              accept: ['I watched YouTube shorts today.'],
              hint: 'Yes, I watched YouTube shorts today · 7단어',
              tts: 'Yes, I watched YouTube shorts today.',
              tip: "w-a-t-c-h-e-d. watch에 -ed를 붙여 '와치트'로 읽어요. shorts는 s-h-o-r-t-s예요.",
            },
            { type: 'shadow', en: 'Yes, I watched YouTube shorts today.', ko: '응, 오늘 유튜브 쇼츠 봤어.', pron: "watched는 '와치트'로 끝 -ed를 '트'로 살짝. YouTube는 '유튜브', shorts는 '숄츠'로 읽어요." },
            {
              type: 'listen',
              en: 'Yes, I watched YouTube shorts today.',
              ko: '응, 오늘 유튜브 쇼츠 봤어.',
              options: [
                'Yes, I watch YouTube shorts today.',
                'Yes, I watched YouTube shirts today.',
                'Yes, I watched YouTube shorts today.',
                'Yes, I watching YouTube shorts today.',
              ],
              answer: 2,
              explain: "watched의 '와치트' 끝 소리와 shorts의 '숄츠'를 잘 들어 보세요. watch는 현재형, watched는 과거형이에요.",
            },
            {
              type: 'choice',
              prompt: "'나 운동 끝냈어.'에 맞는 문장은?",
              options: [
                "I'm done exercising.",
                "I'm done exercise.",
                "I'm done to exercising.",
                "I done exercising.",
              ],
              answer: 0,
              explain: "'~을 끝냈어'는 be done + -ing예요. exercise는 끝 e를 빼고 -ing를 붙여 exercising이 돼요. 통화에서 I'm done. Exercise.라고 끊어 말씀하신 것을 한 문장으로 이었어요.",
            },
            {
              type: 'type',
              prompt: "'나 운동 끝냈어.'를 직접 써 보세요. done 뒤에 exercising을 넣어요.",
              ko: '나 운동 끝냈어.',
              answer: "I'm done exercising.",
              accept: ['I am done exercising.'],
              hint: "I'm done exercising · 3단어",
              tts: "I'm done exercising.",
              tip: "e-x-e-r-c-i-s-i-n-g. exercise에서 끝 e를 빼고 -ing를 붙여요. done 뒤에는 -ing 형태가 와요.",
            },
            { type: 'shadow', en: "I'm done exercising.", ko: '나 운동 끝냈어.', pron: "exercising은 '엑설사이징'. done은 '던'으로 짧게." },
            {
              type: 'choice',
              prompt: "'오늘 집에서 운동했어.'에 맞는 문장은?",
              options: [
                'I exercised at home today.',
                'I exercise at home today.',
                'I exercised in home today.',
                'I exercising at home today.',
              ],
              answer: 0,
              explain: "오늘 이미 한 일이라 과거형 exercised를 써요. '집에서'는 in home이 아니라 at home이에요. 통화에서 I'm done. Exercise.라고 하셔서 I exercised at home today.로 이어 드렸어요.",
            },
            {
              type: 'blank',
              sentence: 'I ___ at home today.',
              ko: '오늘 집에서 운동했어.',
              options: ['exercise', 'exercised', 'exercising', 'exercises'],
              answer: 1,
              explain: "오늘 한 지난 일이라 과거형 exercised를 써요. exercise - exercised.",
            },
            {
              type: 'type',
              prompt: "'오늘 집에서 운동했어.'를 직접 써 보세요. exercised의 철자에 주의해요.",
              ko: '오늘 집에서 운동했어.',
              answer: 'I exercised at home today.',
              hint: 'I exercised at home today · 6단어',
              tts: 'I exercised at home today.',
              tip: "e-x-e-r-c-i-s-e-d. exercise에 -ed를 붙여 '엑설사이즈드'로 읽어요. at home은 두 단어예요.",
            },
            { type: 'shadow', en: 'I exercised at home today.', ko: '오늘 집에서 운동했어.', pron: "exercised는 '엑설사이즈드'로 끝 d를 살짝. at home은 '앳 홈'." },
            {
              type: 'choice',
              prompt: "'어떤 자연 소리를 가장 좋아해?'에 맞는 문장은?",
              options: [
                'What nature sound do you like most?',
                'What nature sound you like most?',
                'What nature sound do you like more?',
                'What nature sound does you like most?',
              ],
              answer: 0,
              explain: "의문문이라 do + you + 동사원형 like 순서예요. '가장'은 most예요. nature는 '네이처'로 읽어요. 통화에서 시중이가 물은 질문이에요.",
            },
            {
              type: 'assemble',
              ko: '어떤 자연 소리를 가장 좋아해?',
              en: 'What nature sound do you like most?',
              tip: "통화에서 시중이가 물은 질문이에요. '자연의'라는 뜻의 nature가 sound 앞에서 꾸며 줘요.",
              pron: "nature는 '네이처', sound는 '사운드', most는 '모스트'.",
            },
            {
              type: 'listen',
              en: 'What nature sound do you like most?',
              ko: '어떤 자연 소리를 가장 좋아해?',
              options: [
                'What nature sound you like most?',
                'What nature sound do you like most?',
                'What nature sound do you like more?',
                'What nature sound does you like most?',
              ],
              answer: 1,
              explain: "do you like most 순서와 most의 끝 '스트' 소리를 잘 들어 보세요. '가장'은 more가 아니라 most예요.",
            },
            {
              type: 'choice',
              prompt: "'나는 바다가 정말 좋아.'에 맞는 문장은?",
              options: [
                'I love the ocean.',
                'I love ocean.',
                'I love a ocean.',
                'I loving the ocean.',
              ],
              answer: 0,
              explain: "'바다'는 the ocean이라고 해요. ocean은 c를 '션'처럼 읽어 '오션'이에요. 통화에서 I love. Ocean.이라고 하신 데서 the를 넣어 I love the ocean.으로 완성했어요.",
            },
            {
              type: 'type',
              prompt: "'나는 바다가 정말 좋아.'를 직접 써 보세요. the를 꼭 넣어요.",
              ko: '나는 바다가 정말 좋아.',
              answer: 'I love the ocean.',
              hint: 'I love the ocean · 4단어',
              tts: 'I love the ocean.',
              tip: "o-c-e-a-n. ocean은 '오션'이에요. '바다' 앞에는 the를 붙여 the ocean이에요.",
            },
            { type: 'shadow', en: 'I love the ocean.', ko: '나는 바다가 정말 좋아.', pron: "ocean은 '오션'으로 c를 '션'처럼 읽어요. the ocean은 '디 오션'으로 붙여서." },
            {
              type: 'assemble',
              ko: '나는 바다 소리가 정말 좋아.',
              en: 'I love the sound of the ocean.',
              tip: "통화에서 I love the ocean.까지 말씀하셨어요. '바다 소리'는 the sound of the ocean으로 이어 말해요.",
              pron: "sound of는 '사운드 어브'로 붙여서, the ocean은 '디 오션'.",
            },
          ],
        },
        {
          id: 'ai-1218-l7',
          title: '8시 통화 · 좋은 하루, 흐린 날씨, 샤워, 검정치마',
          emoji: '🌙',
          intro: "저녁 8시 오늘 마지막 통화에서 좋은 하루, 흐린 제주 날씨, 저녁 먹고 샤워할 일, 밤에 포근한 검정치마 노래까지 이야기했어요. I have a good day를 I had a good day로, It's a cloudy today를 It was cloudy today로, 검정 치마를 The Black Skirts로 고쳐 말해요. cloudy는 '클라우디', shower는 '샤워', cozy는 '코우지', skirts는 '스커츠'로 발음을 잡아요.",
          phrases: [
            { en: 'Did you have a good day today?', ko: '오늘 좋은 하루 보냈어?', pron: "Did you는 '디쥬'로 붙여서, have는 '해브'. today는 '투데이'예요." },
            { en: 'I had a good day.', ko: '좋은 하루 보냈어.', pron: "had는 '해드'로 짧게. have('해브')의 과거형이에요." },
            { en: 'It was cloudy today.', ko: '오늘 흐렸어.', pron: "cloudy는 '클라우디'로 cl을 '클'로 읽어요. was는 '워즈'." },
            { en: 'After dinner, I will take a shower.', ko: '저녁 먹고 샤워할 거야.', pron: "After는 '애프터', dinner는 '디너'. shower는 '샤워'예요. take a shower는 '테이크 어 샤워'로 붙여서." },
            { en: 'I will relax at home.', ko: '집에서 푹 쉴 거야.', pron: "relax는 '릴랙스'로 끝 x를 'ㄱ스'. at home은 '앳 홈'으로 붙여서." },
            { en: 'Which song makes you feel cozy at night?', ko: '밤에 어떤 노래가 포근하게 느껴져?', pron: "cozy는 '코우지'로 z를 '즈'로 읽어요. night는 '나이트'로 끝 t를 살짝." },
            { en: 'The Black Skirts makes me feel cozy.', ko: '검정치마 노래를 들으면 마음이 포근해져.', pron: "The Black Skirts는 '더 블랙 스커츠'. skirts는 '스커츠'로 k를 살리고, cozy는 '코우지'예요." },
          ],
          notes: [
            {
              "en": "I had a good day.",
              "ko": "좋은 하루 보냈어.",
              "tip": "통화에서 I have a good day.라고 하셨어요. 오늘 지나간 하루라 have의 과거형 had를 써서 I had a good day.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Did you have a good day today?",
              "ko": "오늘 좋은 하루 보냈어?",
              "tip": "통화에서 시중이가 물은 질문이에요. Did you 뒤에는 동사원형 have가 와요.",
              "koreanAnswer": ""
            },
            {
              "en": "It was cloudy today.",
              "ko": "오늘 흐렸어.",
              "tip": "통화에서 It's a cloudy today.라고 하셨어요. 오늘 지나간 날씨라 현재형 It's가 아니라 과거형 It was를 쓰고, a는 넣지 않아요. cloudy는 '클라우디'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "How was the weather in Jeju today?",
              "ko": "오늘 제주 날씨가 어땠어?",
              "tip": "통화에서 시중이가 물은 질문이에요. 지난 오늘 날씨라 How was ~?로 묻고, '제주'는 in Jeju예요.",
              "koreanAnswer": ""
            },
            {
              "en": "After dinner, I will take a shower.",
              "ko": "저녁 먹고 샤워할 거야.",
              "tip": "앞으로 할 일이라 will + 동사원형 take를 써요. '샤워하다'는 take a shower로 a를 꼭 넣어요. 통화에서 After dinner, I will... Take a shower.라고 하신 것을 한 문장으로 이었어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I will relax at home.",
              "ko": "집에서 푹 쉴 거야.",
              "tip": "'~할 거야'는 will + 동사원형 relax예요. '집에서'는 in home이 아니라 at home이에요. 통화에서 Relax. At home.이라고 나눠 말하신 것을 I will relax at home.으로 완성했어요.",
              "koreanAnswer": ""
            },
            {
              "en": "What will you do after dinner tonight?",
              "ko": "오늘 저녁 먹고 뭐 할 거야?",
              "tip": "통화에서 시중이가 물은 질문이에요. What will you do 순서와 after dinner tonight를 기억해요.",
              "koreanAnswer": ""
            },
            {
              "en": "Which song makes you feel cozy at night?",
              "ko": "밤에 어떤 노래가 포근하게 느껴져?",
              "tip": "노래 하나가 주어라 단수 동사 makes를 써요. '밤에'는 at night예요. cozy는 '코우지'로 포근한 느낌이에요. 통화에서 시중이가 물은 질문이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "The Black Skirts makes me feel cozy.",
              "ko": "검정치마 노래를 들으면 마음이 포근해져.",
              "tip": "검정치마의 영어 이름은 The Black Skirts예요. skirt 끝에 s를 붙여요. '나를 ~하게 해'는 makes me feel ~이에요. 통화에서 검정 치마 makes me cozy.라고 하신 것을 완성했어요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'좋은 하루 보냈어.'에 맞는 문장은?",
              options: [
                'I had a good day.',
                'I have a good day.',
                'I am a good day.',
                'I has a good day.',
              ],
              answer: 0,
              explain: "통화에서 I have a good day.라고 하셨어요. 오늘 지나간 하루라 have의 과거형 had를 써서 I had a good day.예요.",
            },
            {
              type: 'type',
              prompt: "'좋은 하루 보냈어.'를 직접 써 보세요. I have를 과거형으로 고쳐요.",
              ko: '좋은 하루 보냈어.',
              answer: 'I had a good day.',
              accept: ['I had a good day today.'],
              hint: 'I had a good day · 5단어',
              tts: 'I had a good day.',
              tip: "h-a-d. have의 과거형은 had예요. 오늘 지나간 하루라 I had a good day.로 써요.",
            },
            { type: 'shadow', en: 'I had a good day.', ko: '좋은 하루 보냈어.', pron: "had는 '해드'로 짧게, good day는 '굿 데이'로 붙여서." },
            {
              type: 'assemble',
              ko: '오늘 좋은 하루 보냈어?',
              en: 'Did you have a good day today?',
              tip: "통화에서 시중이가 물은 질문이에요. Did you 뒤에는 동사원형 have가 와요.",
              pron: "Did you는 '디쥬'로 붙여서, today는 '투데이'.",
            },
            {
              type: 'choice',
              prompt: "'오늘 흐렸어.'에 맞는 문장은?",
              options: [
                'It was cloudy today.',
                "It's a cloudy today.",
                'It was cloud today.',
                "It's cloudy today.",
              ],
              answer: 0,
              explain: "통화에서 It's a cloudy today.라고 하셨어요. 오늘 지나간 날씨라 현재형 It's가 아니라 과거형 It was를 쓰고, a는 넣지 않아요. cloudy는 '클라우디'예요.",
            },
            {
              type: 'blank',
              sentence: 'It ___ cloudy today.',
              ko: '오늘 흐렸어.',
              options: ['is', 'was', 'were', 'are'],
              answer: 1,
              explain: "오늘 하루의 날씨를 지나간 일로 말하니 과거형 was를 써요. It은 단수라 was예요.",
            },
            {
              type: 'type',
              prompt: "'오늘 흐렸어.'를 직접 써 보세요. It's를 과거형으로 고쳐요.",
              ko: '오늘 흐렸어.',
              answer: 'It was cloudy today.',
              accept: ['It was a cloudy day.'],
              hint: 'It was cloudy today · 4단어',
              tts: 'It was cloudy today.',
              tip: "c-l-o-u-d-y. cloudy는 '클라우디'예요. 과거라 It was로 시작해요.",
            },
            { type: 'shadow', en: 'It was cloudy today.', ko: '오늘 흐렸어.', pron: "cloudy는 '클라우디'로 cl을 '클', dy를 '디'로 읽어요. was는 '워즈'." },
            {
              type: 'assemble',
              ko: '오늘 제주 날씨가 어땠어?',
              en: 'How was the weather in Jeju today?',
              tip: "통화에서 시중이가 물은 질문이에요. 지난 오늘 날씨라 How was ~?로 묻고, '제주'는 in Jeju예요.",
              pron: "weather는 '웨더'로 th를 부드럽게, Jeju는 '제주'.",
            },
            {
              type: 'choice',
              prompt: "'저녁 먹고 샤워할 거야.'에 맞는 문장은?",
              options: [
                'After dinner, I will take a shower.',
                'After dinner, I will taking a shower.',
                'After dinner, I take a shower.',
                'After dinner, I will take shower.',
              ],
              answer: 0,
              explain: "앞으로 할 일이라 will + 동사원형 take를 써요. '샤워하다'는 take a shower로 a를 꼭 넣어요. 통화에서 After dinner, I will... Take a shower.라고 하신 것을 한 문장으로 이었어요.",
            },
            {
              type: 'type',
              prompt: "'저녁 먹고 샤워할 거야.'를 직접 써 보세요. will 뒤에 동사원형을 넣어요.",
              ko: '저녁 먹고 샤워할 거야.',
              answer: 'After dinner, I will take a shower.',
              hint: 'After dinner, I will take a shower · 7단어',
              tts: 'After dinner, I will take a shower.',
              tip: "s-h-o-w-e-r. shower는 '샤워'예요. will 뒤에는 동사원형 take가 와요.",
            },
            { type: 'shadow', en: 'After dinner, I will take a shower.', ko: '저녁 먹고 샤워할 거야.', pron: "After는 '애프터', dinner는 '디너', shower는 '샤워'. will take는 '윌 테이크'로 붙여서." },
            {
              type: 'choice',
              prompt: "'집에서 푹 쉴 거야.'에 맞는 문장은?",
              options: [
                'I will relax at home.',
                'I will relax in home.',
                'I will relaxing at home.',
                'I relax will at home.',
              ],
              answer: 0,
              explain: "'~할 거야'는 will + 동사원형 relax예요. '집에서'는 in home이 아니라 at home이에요. 통화에서 Relax. At home.이라고 나눠 말하신 것을 I will relax at home.으로 완성했어요.",
            },
            {
              type: 'type',
              prompt: "'집에서 푹 쉴 거야.'를 직접 써 보세요. will을 꼭 넣어요.",
              ko: '집에서 푹 쉴 거야.',
              answer: 'I will relax at home.',
              hint: 'I will relax at home · 5단어',
              tts: 'I will relax at home.',
              tip: "r-e-l-a-x. relax의 x는 'ㄱ스' 소리예요. will 다음에는 동사원형 relax가 와요.",
            },
            { type: 'shadow', en: 'I will relax at home.', ko: '집에서 푹 쉴 거야.', pron: "relax는 '릴랙스', at home은 '앳 홈'으로 붙여서." },
            {
              type: 'assemble',
              ko: '오늘 저녁 먹고 뭐 할 거야?',
              en: 'What will you do after dinner tonight?',
              tip: "통화에서 시중이가 물은 질문이에요. What will you do 순서와 after dinner tonight를 기억해요.",
              pron: "What will you는 '왓 윌 유', after는 '애프터', tonight은 '투나이트'.",
            },
            {
              type: 'choice',
              prompt: "'밤에 어떤 노래가 포근하게 느껴져?'에 맞는 문장은?",
              options: [
                'Which song makes you feel cozy at night?',
                'Which song make you feel cozy at night?',
                'Which song makes you feeling cozy at night?',
                'Which song makes you feel cozy on night?',
              ],
              answer: 0,
              explain: "노래 하나가 주어라 단수 동사 makes를 써요. '밤에'는 at night예요. cozy는 '코우지'로 포근한 느낌이에요. 통화에서 시중이가 물은 질문이에요.",
            },
            {
              type: 'listen',
              en: 'Which song makes you feel cozy at night?',
              ko: '밤에 어떤 노래가 포근하게 느껴져?',
              options: [
                'Which song make you feel cozy at night?',
                'Which song makes you feel cozy on night?',
                'Which song makes you feel cozy at night?',
                'Which song makes you feeling cozy at night?',
              ],
              answer: 2,
              explain: "makes의 끝 -s 소리와 cozy의 '코우지'를 잘 들어 보세요. '밤에'는 at night예요.",
            },
            {
              type: 'choice',
              prompt: "'검정치마 노래를 들으면 마음이 포근해져.'에 맞는 문장은?",
              options: [
                'The Black Skirts makes me feel cozy.',
                'The Black Skirt makes me feel cozy.',
                'The Black Skirts makes me feeling cozy.',
                'The Black Skirts makes me feel cozy at night.',
              ],
              answer: 0,
              explain: "검정치마의 영어 이름은 The Black Skirts예요. skirt 끝에 s를 붙여요. '나를 ~하게 해'는 makes me feel ~이에요. 통화에서 검정 치마 makes me cozy.라고 하신 것을 완성했어요.",
            },
            {
              type: 'type',
              prompt: "'검정치마 노래를 들으면 마음이 포근해져.'를 직접 써 보세요. 검정치마는 The Black Skirts예요.",
              ko: '검정치마 노래를 들으면 마음이 포근해져.',
              answer: 'The Black Skirts makes me feel cozy.',
              hint: 'The Black Skirts makes me feel cozy · 7단어',
              tts: 'The Black Skirts makes me feel cozy.',
              tip: "s-k-i-r-t-s. skirts는 '스커츠'예요. 검정치마의 영어 이름 The Black Skirts로 써요.",
            },
            { type: 'shadow', en: 'The Black Skirts makes me feel cozy.', ko: '검정치마 노래를 들으면 마음이 포근해져.', pron: "The Black Skirts는 '더 블랙 스커츠'. makes me feel은 '메익스 미 필', cozy는 '코우지'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1219',
      date: '2026-12-19',
      title: '12월 19일 · 아침 루틴·수 산책·유튜브·친구 산책·김밥·그라시아스·친구 점심·소파·6시 통화·집 귀가',
      subtitle: "What are you doing right now? · I am in the bathroom · Do you feel tired this Saturday morning? · I don't feel tired · Will you walk Sue today? · I will walk Sue · Uploading makes me happy · Uploading YouTube videos makes me happy · What small thing will make you happy this weekend? · Being with my friend makes me happy · How often do you walk Sue or Bongsoon? · Three times a month · It's a cloudy day · I'm getting ready to meet a friend · My husband is studying · I will eat gimbap for lunch · It's very windy · Gracias · What do you have to do later today? · I had lunch with my friend · I have to call home · Just a minute, please · I am outside · I like coffee and tea · My sofa is comfortable · What will you do tonight if it rains? · I will sleep · I'm back home · What makes you smile on a windy day? · I make myself happy · I don't do that · I should try · Yes, I watched YouTube shorts · I won't have dinner · What does that mean? · Thank you so much",
      emoji: '☀️',
      color: 'sky',
      custom: true,
      lessons: [
        {
          id: 'ai-1219-l1',
          title: '9시 통화 · 아침 루틴, 수 산책, 유튜브 업로드',
          emoji: '☀️',
          intro: "토요일 아침 9시 통화에서 지금 하고 있는 일, 토요일 아침에 피곤한지, 오늘 수 산책, 주말을 행복하게 해 줄 작은 일까지 이야기했어요. I am in the bathroom.으로 지금 하는 일을 말하고, I don't feel tired.로 답하고, I will walk Sue.의 Sue[수]와 soon[순] 발음을 구분해요. Upload makes me happy.는 동명사로 고쳐 Uploading makes me happy., 더 길게는 Uploading YouTube videos makes me happy.라고 해요.",
          phrases: [
            { en: 'What are you doing right now?', ko: '지금 뭐 하고 있어요?', pron: "What are you는 '왓 아 유'로 붙여서, doing은 '두잉', right now는 '라이트 나우'." },
            { en: 'I am in the bathroom.', ko: '지금 화장실에 있어요.', pron: "bathroom은 '배스룸'으로 th를 '스'에 가깝게 읽어요. in the는 '인 더'." },
            { en: 'Do you feel tired this Saturday morning?', ko: '이번 토요일 아침에 피곤한가요?', pron: "tired는 '타이어드', Saturday는 '새터데이', morning은 '모닝'." },
            { en: "I don't feel tired.", ko: '피곤하지 않아요.', pron: "don't는 '돈트'로 t를 살짝, tired는 '타이어드'." },
            { en: 'Will you walk Sue today?', ko: '오늘 수 산책시킬 건가요?', pron: "walk는 '와크'로 입을 옆으로, work의 '워크'와 달라요. Sue는 '수', today는 '투데이'." },
            { en: 'I will walk Sue.', ko: '수 산책시킬 거예요.', pron: "walk는 '와크', Sue는 '수'로 끝을 딱 끊어요. soon[순]처럼 '순'으로 끝나지 않게 해요." },
            { en: 'Uploading makes me happy.', ko: '업로드하는 게 저를 행복하게 해요.', pron: "Uploading은 '업로딩', makes me는 '메익스 미', happy는 '해피'." },
            { en: 'Uploading YouTube videos makes me happy.', ko: '유튜브 영상을 올리는 게 저를 행복하게 해요.', pron: "YouTube는 '유튜브', videos는 '비디오즈', makes me happy는 '메익스 미 해피'." },
            { en: 'What small thing will make you happy this weekend?', ko: '이번 주말에 당신을 행복하게 해 줄 작은 일은 무엇인가요?', pron: "small은 '스몰', weekend는 '위켄드'로 끝 d를 살짝." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'지금 뭐 하고 있어요?'에 맞는 문장은?",
              options: [
                'What are you doing right now?',
                'What do you doing right now?',
                'What are you do right now?',
                'What are you doing now right?',
              ],
              answer: 0,
              explain: "통화에서 시중이가 물은 첫 질문이에요. 지금 하는 중이라 be동사 are 뒤에 -ing를 붙인 doing을 써요. '지금'은 right now예요.",
            },
            {
              type: 'assemble',
              ko: '지금 뭐 하고 있어요?',
              en: 'What are you doing right now?',
              tip: "현재 하고 있는 일을 물을 때는 What are you -ing? 순서로 써요. right now를 맨 끝에 붙여요.",
              pron: "What are you는 '왓 아 유'로 붙여서, doing은 '두잉', right now는 '라이트 나우'.",
            },
            { type: 'shadow', en: 'What are you doing right now?', ko: '지금 뭐 하고 있어요?', pron: "What are you는 '왓 아 유'로 붙여서, doing은 '두잉', right now는 '라이트 나우'." },
            {
              type: 'listen',
              en: 'I am in the bathroom.',
              ko: '지금 화장실에 있어요.',
              options: [
                'I am in the bathroom.',
                'I am in the bedroom.',
                'I am in a bathroom.',
                'I am at the bathroom.',
              ],
              answer: 0,
              explain: "bathroom('배스룸')을 잘 들어 보세요. 통화에서 I. Am. In the bathroom.이라고 나눠 말한 것을 한 문장으로 이었어요.",
            },
            {
              type: 'type',
              prompt: "'지금 화장실에 있어요.'를 직접 써 보세요. 통화에서 I, Am, In the bathroom을 이어 말했어요.",
              ko: '지금 화장실에 있어요.',
              answer: 'I am in the bathroom.',
              accept: ["I'm in the bathroom."],
              hint: 'I am in the bathroom · 5단어',
              tts: 'I am in the bathroom.',
              tip: "b-a-t-h-r-o-o-m. bathroom은 '배스룸'이에요. '~에 있어요'는 in the bathroom으로 써요.",
            },
            { type: 'shadow', en: 'I am in the bathroom.', ko: '지금 화장실에 있어요.', pron: "bathroom은 '배스룸'으로 th를 '스'에 가깝게 읽어요. I am은 '아이 앰'으로 붙여서." },
            {
              type: 'choice',
              prompt: "'이번 토요일 아침에 피곤한가요?'에 맞는 문장은?",
              options: [
                'Do you feel tired this Saturday morning?',
                'Are you feel tired this Saturday morning?',
                'Do you feel tired this Saturday evening?',
                'Do you feeling tired this Saturday morning?',
              ],
              answer: 0,
              explain: "일반동사 feel의 질문이라 Do you로 시작하고, 뒤에는 동사원형 feel을 써요. 통화에서 시중이가 물은 두 번째 질문이에요.",
            },
            {
              type: 'blank',
              sentence: 'Do you ___ tired this Saturday morning?',
              ko: '이번 토요일 아침에 피곤한가요?',
              options: ['feel', 'feels', 'feeling', 'felt'],
              answer: 0,
              explain: "Do you 뒤에는 동사원형 feel이 와요. 형용사 tired 앞에 feel을 넣어 '피곤하게 느껴요'라고 해요.",
            },
            {
              type: 'assemble',
              ko: '이번 토요일 아침에 피곤한가요?',
              en: 'Do you feel tired this Saturday morning?',
              tip: "통화에서 시중이가 물은 질문이에요. 이번 토요일은 this Saturday, 아침은 morning이에요.",
              pron: "tired는 '타이어드', Saturday는 '새터데이', morning은 '모닝'.",
            },
            {
              type: 'choice',
              prompt: "'피곤하지 않아요.'에 맞는 문장은?",
              options: [
                "I don't feel tired.",
                "I don't feel tire.",
                'I am not feel tired.',
                'I not feel tired.',
              ],
              answer: 0,
              explain: "통화에서 No 대신 한 문장으로 I don't feel tired.라고 답하셨어요. 부정문은 don't + 동사원형 feel, '피곤한'은 형용사 tired예요.",
            },
            {
              type: 'type',
              prompt: "'피곤하지 않아요.'를 직접 써 보세요. don't 뒤에 동사원형을 넣어요.",
              ko: '피곤하지 않아요.',
              answer: "I don't feel tired.",
              accept: ['I do not feel tired.'],
              hint: "I don't feel tired · 4단어",
              tts: "I don't feel tired.",
              tip: "d-o-n-'-t. don't 뒤에는 동사원형 feel이 와요. tired는 '타이어드'예요.",
            },
            { type: 'shadow', en: "I don't feel tired.", ko: '피곤하지 않아요.', pron: "don't는 '돈트'로 t를 살짝, tired는 '타이어드'." },
            {
              type: 'listen',
              en: 'Will you walk Sue today?',
              ko: '오늘 수 산책시킬 건가요?',
              options: [
                'Will you walk Sue today?',
                'Will you work Sue today?',
                'Will you walk Sue tomorrow?',
                'Do you walk Sue today?',
              ],
              answer: 0,
              explain: "walk('와크')가 work('워크')처럼 들리지 않게 잘 들어 보세요. Sue는 '수'예요. 통화에서는 Will you exercise or walk Sue today?로 물었어요.",
            },
            {
              type: 'blank',
              sentence: 'Will you walk ___ today?',
              ko: '오늘 수 산책시킬 건가요?',
              options: ['Sue', 'Soon', 'She', 'Sues'],
              answer: 0,
              explain: "강아지 이름 Sue는 '수'로 끝나요. soon은 '순'이라 소리도 뜻도 달라요.",
            },
            {
              type: 'assemble',
              ko: '오늘 수 산책시킬 건가요?',
              en: 'Will you walk Sue today?',
              tip: "앞으로 할 일을 물을 때 Will you + 동사원형을 써요. '오늘'은 today를 맨 끝에 붙여요.",
              pron: "walk는 '와크', Sue는 '수', today는 '투데이'.",
            },
            {
              type: 'choice',
              prompt: "'수 산책시킬 거예요.'에 맞는 문장은?",
              options: [
                'I will walk Sue.',
                'I will walk soon.',
                'I will walking Sue.',
                'I walk will Sue.',
              ],
              answer: 0,
              explain: "통화에서 I will walk soon.이라고 하셨어요. soon('순'·'곧')이 아니라 강아지 이름 Sue('수')예요. Sue는 '수'로 끝을 딱 끊어요.",
            },
            {
              type: 'type',
              prompt: "'수 산책시킬 거예요.'를 직접 써 보세요. Sue는 '수', soon은 '순'이에요.",
              ko: '수 산책시킬 거예요.',
              answer: 'I will walk Sue.',
              hint: 'I will walk Sue · 4단어',
              tts: 'I will walk Sue.',
              tip: "S-u-e. 이름 Sue는 '수'로 끝을 딱 끊어요. '순'처럼 들리지 않게 해요.",
            },
            { type: 'shadow', en: 'I will walk Sue.', ko: '수 산책시킬 거예요.', pron: "walk는 '와크'로 입을 옆으로, Sue는 '수'로 끝을 딱 끊어요." },
            {
              type: 'choice',
              prompt: "'업로드하는 게 저를 행복하게 해요.'에 맞는 문장은?",
              options: [
                'Uploading makes me happy.',
                'Upload makes me happy.',
                'Uploading make me happy.',
                'Uploading makes me happily.',
              ],
              answer: 0,
              explain: "통화에서 Upload makes me happy.라고 하셨어요. '~하는 것'이 주어라 동명사 Uploading을 쓰고, 주어가 하나라 동사는 makes예요. '나를 행복하게 해'는 makes me happy예요.",
            },
            {
              type: 'type',
              prompt: "'업로드하는 게 저를 행복하게 해요.'를 직접 써 보세요. Upload에 -ing를 붙여요.",
              ko: '업로드하는 게 저를 행복하게 해요.',
              answer: 'Uploading makes me happy.',
              hint: 'Uploading makes me happy · 4단어',
              tts: 'Uploading makes me happy.',
              tip: "u-p-l-o-a-d-i-n-g. '~하는 것'이 주어라 동명사 Uploading을 쓰고, 동사는 makes예요.",
            },
            { type: 'shadow', en: 'Uploading makes me happy.', ko: '업로드하는 게 저를 행복하게 해요.', pron: "Uploading은 '업로딩', makes me는 '메익스 미', happy는 '해피'." },
            {
              type: 'choice',
              prompt: "'유튜브 영상을 올리는 게 저를 행복하게 해요.'에 맞는 문장은?",
              options: [
                'Uploading YouTube videos makes me happy.',
                'Uploading YouTube video makes me happy.',
                'Upload YouTube videos makes me happy.',
                'Uploading YouTube videos make me happy.',
              ],
              answer: 0,
              explain: "'~하는 것'이 주어라 Uploading으로 시작해요. 영상이 여럿이라 videos로 복수형을 쓰고, 주어가 하나의 일이라 동사는 makes예요. 통화에서 YouTube upload makes me happy.라고 하신 것을 자연스럽게 고친 문장이에요.",
            },
            {
              type: 'type',
              prompt: "'유튜브 영상을 올리는 게 저를 행복하게 해요.'를 직접 써 보세요. videos는 복수형이에요.",
              ko: '유튜브 영상을 올리는 게 저를 행복하게 해요.',
              answer: 'Uploading YouTube videos makes me happy.',
              hint: 'Uploading YouTube videos makes me happy · 6단어',
              tts: 'Uploading YouTube videos makes me happy.',
              tip: "v-i-d-e-o-s. 영상이 여럿이라 videos로 s를 붙이고, 동사는 makes를 써요.",
            },
            { type: 'shadow', en: 'Uploading YouTube videos makes me happy.', ko: '유튜브 영상을 올리는 게 저를 행복하게 해요.', pron: "YouTube는 '유튜브', videos는 '비디오즈', makes me happy는 '메익스 미 해피'." },
            {
              type: 'assemble',
              ko: '이번 주말에 당신을 행복하게 해 줄 작은 일은 무엇인가요?',
              en: 'What small thing will make you happy this weekend?',
              tip: "통화에서 시중이가 한 주말 새 질문이에요. will 뒤에는 동사원형 make가 와요. '이번 주말'은 this weekend예요.",
              pron: "small은 '스몰', weekend는 '위켄드'로 끝 d를 살짝.",
            },
            {
              type: 'listen',
              en: 'What small thing will make you happy this weekend?',
              ko: '이번 주말에 당신을 행복하게 해 줄 작은 일은 무엇인가요?',
              options: [
                'What small thing will make you happy this weekend?',
                'What small thing will makes you happy this weekend?',
                'What small thing make you happy this weekend?',
                'What small things will make you happy this weekend?',
              ],
              answer: 0,
              explain: "will 뒤에는 동사원형 make를 써요. small thing은 '작은 일' 하나예요.",
            },
          ],
        },
        {
          id: 'ai-1219-l2',
          title: '11시 통화 · 친구와 산책, 김밥 점심, 그라시아스',
          emoji: '🍙',
          intro: "토요일 11시 통화에서 친구와 함께 있는 행복, 한 달에 세 번 산책, 흐린 날, 친구를 만날 준비, 남편 공부, 점심 김밥, 바람, 그리고 스페인어 gracias까지 이야기했어요. With friend makes me happy.는 Being with my friend makes me happy.로, 3 of months.는 Three times a month.로, It's cloud day.는 It's a cloudy day.로, prepare play with my friend는 I'm getting ready to meet a friend.로 다듬었어요.",
          phrases: [
            { en: 'Being with my friend makes me happy.', ko: '친구와 함께 있는 게 저를 행복하게 해요.', pron: "Being은 '비잉', with my는 '위드 마이', makes me는 '메익스 미', happy는 '해피'." },
            { en: 'How often do you walk Sue or Bongsoon?', ko: '수나 봉순이랑 얼마나 자주 산책해요?', pron: "How often은 '하우 오픈', walk는 '와크'로 work '워크'와 다르게, Bongsoon은 '봉순'." },
            { en: 'Three times a month.', ko: '한 달에 세 번이에요.', pron: "times는 '타임즈'로 끝을 살짝, month는 '먼스'로 th를 '스'에 가깝게." },
            { en: "It's a cloudy day.", ko: '흐린 날이에요.', pron: "cloudy는 '클라우디'로 두 음절, day는 '데이'." },
            { en: "I'm getting ready to meet a friend.", ko: '친구를 만날 준비를 하고 있어요.', pron: "getting은 '게팅'으로 t를 가볍게, ready는 '레디', meet a는 '미터'로 붙여서." },
            { en: 'My husband is studying.', ko: '남편은 공부하고 있어요.', pron: "husband는 '허즈번드', studying은 '스터딩'으로 dy를 '딩' 소리로." },
            { en: 'I will eat gimbap for lunch.', ko: '점심으로 김밥을 먹을 거예요.', pron: "eat은 '이트', gimbap은 '김밥', for lunch는 '포 런치'로 붙여서." },
            { en: "It's very windy.", ko: '바람이 많이 불어요.', pron: "very는 '베리'로 윗니로 아랫입술을 살짝, windy는 '윈디'." },
            { en: 'Gracias.', ko: "스페인어로 '고마워요'.", pron: "스페인어로 '그라시아스'. c는 '스'처럼 읽어요." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'친구와 함께 있는 게 저를 행복하게 해요.'에 맞는 문장은?",
              options: [
                'With friend makes me happy.',
                'Being with my friend makes me happy.',
                'Being with my friend make me happy.',
                'Being with my friend makes me happily.',
              ],
              answer: 1,
              explain: "통화에서 With friend makes me happy.라고 하셨어요. '~하는 것'이 주어라 동명사 Being을 앞에 두고, 주어가 하나라 동사는 makes예요. '나를 행복하게 해'는 makes me happy예요.",
            },
            {
              type: 'type',
              prompt: "'친구와 함께 있는 게 저를 행복하게 해요.'를 직접 써 보세요. '~하는 것'은 Being으로 시작해요.",
              ko: '친구와 함께 있는 게 저를 행복하게 해요.',
              answer: 'Being with my friend makes me happy.',
              hint: 'Being with my friend makes me happy · 7단어',
              tts: 'Being with my friend makes me happy.',
              tip: "b-e-i-n-g. '~하는 것'이 주어라 Being으로 시작하고, 주어가 하나라 동사는 makes예요.",
            },
            { type: 'shadow', en: 'Being with my friend makes me happy.', ko: '친구와 함께 있는 게 저를 행복하게 해요.', pron: "Being은 '비잉', with my는 '위드 마이', makes me는 '메익스 미', happy는 '해피'." },
            {
              type: 'listen',
              en: 'How often do you walk Sue or Bongsoon?',
              ko: '수나 봉순이랑 얼마나 자주 산책해요?',
              options: [
                'How often do you walk Sue or Bongsoon?',
                'How often do you work Sue or Bongsoon?',
                'How often do you walk Sue and Bongsoon?',
                'How often you walk Sue or Bongsoon?',
              ],
              answer: 0,
              explain: "통화에서 시중이가 물은 두 번째 질문이에요. how often은 '얼마나 자주', 뒤에 do you와 동사원형 walk가 와요. walk('와크')가 work('워크')처럼 들리지 않게 들어 보세요.",
            },
            {
              type: 'choice',
              prompt: "'한 달에 세 번이에요.'에 맞는 문장은?",
              options: [
                'Three time a month.',
                'Three times a month.',
                'Third times a month.',
                'Three times a months.',
              ],
              answer: 1,
              explain: "통화에서 3 of months.라고 하셨어요. '세 번'은 three times, '한 달에'는 a month예요.",
            },
            {
              type: 'type',
              prompt: "'한 달에 세 번이에요.'를 직접 써 보세요. times 끝에 s를 붙여요.",
              ko: '한 달에 세 번이에요.',
              answer: 'Three times a month.',
              hint: 'Three times a month · 4단어',
              tts: 'Three times a month.',
              tip: "t-i-m-e-s. '세 번'은 three times, month는 '먼스'예요.",
            },
            { type: 'shadow', en: 'Three times a month.', ko: '한 달에 세 번이에요.', pron: "Three times는 '쓰리 타임즈'로 붙여서, month는 '먼스'로 th를 '스'에 가깝게." },
            {
              type: 'choice',
              prompt: "'흐린 날이에요.'에 맞는 문장은?",
              options: [
                "It's cloud day.",
                "It's a cloudy day.",
                "It's cloudy day.",
                "It's a clouding day.",
              ],
              answer: 1,
              explain: "통화에서 It's cloud day.라고 하셨어요. '흐린'은 형용사 cloudy이고, day 앞에 a를 붙여 a cloudy day예요.",
            },
            {
              type: 'blank',
              sentence: "It's a ___ day.",
              ko: '흐린 날이에요.',
              options: ['cloud', 'cloudy', 'clouds', 'cloudily'],
              answer: 1,
              explain: "명사 cloud에 y를 붙이면 '흐린'이라는 형용사 cloudy가 돼요. a cloudy day로 써요.",
            },
            { type: 'shadow', en: "It's a cloudy day.", ko: '흐린 날이에요.', pron: "cloudy는 '클라우디'로 두 음절, day는 '데이'로 끝을 살짝 올려요." },
            {
              type: 'assemble',
              ko: '친구를 만날 준비를 하고 있어요.',
              en: "I'm getting ready to meet a friend.",
              tip: "통화에서 prepare, play with my friend라고 하신 걸 get ready to + 동사원형으로 고쳐요. '~할 준비를 하고 있어'는 I'm getting ready to예요.",
              pron: "getting은 '게팅'으로 t를 가볍게, ready는 '레디', meet a는 '미터'로 붙여서.",
            },
            {
              type: 'type',
              prompt: "'친구를 만날 준비를 하고 있어요.'를 직접 써 보세요. get ready to 뒤에 동사원형을 넣어요.",
              ko: '친구를 만날 준비를 하고 있어요.',
              answer: "I'm getting ready to meet a friend.",
              accept: ['I am getting ready to meet a friend.'],
              hint: "I'm getting ready to meet a friend · 7단어",
              tts: "I'm getting ready to meet a friend.",
              tip: "g-e-t-t-i-n-g은 t가 두 개, ready 다음에는 to + 동사원형 meet이 와요.",
            },
            { type: 'shadow', en: "I'm getting ready to meet a friend.", ko: '친구를 만날 준비를 하고 있어요.', pron: "getting은 '게팅', ready to는 '레디 투', meet a는 '미터'로 붙여서." },
            {
              type: 'listen',
              en: 'My husband is studying.',
              ko: '남편은 공부하고 있어요.',
              options: [
                'My husband is studying.',
                'My husband is study.',
                'My husband studying.',
                'My husband is studied.',
              ],
              answer: 0,
              explain: "지금 공부하고 있는 중이라 be동사 is와 -ing를 써서 is studying이에요. husband는 '허즈번드', studying은 '스터딩'으로 들려요.",
            },
            {
              type: 'type',
              prompt: "'남편은 공부하고 있어요.'를 직접 써 보세요. 지금 하는 중이라 -ing를 붙여요.",
              ko: '남편은 공부하고 있어요.',
              answer: 'My husband is studying.',
              hint: 'My husband is studying · 4단어',
              tts: 'My husband is studying.',
              tip: "s-t-u-d-y-i-n-g. study 끝 y를 i로 바꾸고 -ing를 붙여 studying이에요.",
            },
            { type: 'shadow', en: 'My husband is studying.', ko: '남편은 공부하고 있어요.', pron: "husband는 '허즈번드'로 d를 살짝, studying은 '스터딩'으로 dy를 '딩' 소리로." },
            {
              type: 'choice',
              prompt: "'점심으로 김밥을 먹을 거예요.'에 맞는 문장은?",
              options: [
                'I will eat gimbap for lunch.',
                'I will eat gimbap at lunch.',
                'I will eating gimbap for lunch.',
                'I will eat gimbap lunch.',
              ],
              answer: 0,
              explain: "통화에서 I will eat gimbap.이라고 하셨어요. '점심으로'는 for lunch예요. will 뒤에는 동사원형 eat을 써요.",
            },
            {
              type: 'type',
              prompt: "'점심으로 김밥을 먹을 거예요.'를 직접 써 보세요. '점심으로'는 for lunch예요.",
              ko: '점심으로 김밥을 먹을 거예요.',
              answer: 'I will eat gimbap for lunch.',
              hint: 'I will eat gimbap for lunch · 6단어',
              tts: 'I will eat gimbap for lunch.',
              tip: "l-u-n-c-h. '점심으로'는 for lunch, gimbap은 한 단어로 써요.",
            },
            { type: 'shadow', en: 'I will eat gimbap for lunch.', ko: '점심으로 김밥을 먹을 거예요.', pron: "eat은 '이트', gimbap은 '김밥', for lunch는 '포 런치'로 붙여서." },
            {
              type: 'choice',
              prompt: "'바람이 많이 불어요.'에 맞는 문장은?",
              options: [
                "It's very windy.",
                "It's very wind.",
                "It's very winding.",
                "It's very a windy.",
              ],
              answer: 0,
              explain: "통화에서 It's very windy.라고 하셨어요. '바람이 부는'은 명사 wind에 y를 붙인 형용사 windy예요. '많이'는 very로 앞에 붙여요.",
            },
            {
              type: 'type',
              prompt: "'바람이 많이 불어요.'를 직접 써 보세요. wind에 y를 붙여요.",
              ko: '바람이 많이 불어요.',
              answer: "It's very windy.",
              hint: "It's very windy · 4단어",
              tts: "It's very windy.",
              tip: "w-i-n-d-y. wind에 y를 붙여 windy예요. very는 '베리'로 윗니로 아랫입술을 살짝 물어요.",
            },
            { type: 'shadow', en: "It's very windy.", ko: '바람이 많이 불어요.', pron: "very는 '베리', windy는 '윈디'로 끝 d를 살짝." },
            {
              type: 'choice',
              prompt: "스페인어로 '고마워요'는?",
              options: ['Gracias.', 'Buenos días.', 'Adiós.', 'Por favor.'],
              answer: 0,
              explain: "통화에서 스페인어 '고마워요' 문제에 Gotcha.라고 하셨는데, 스페인어로는 Gracias예요. 발음은 '그라시아스'예요.",
            },
            { type: 'shadow', en: 'Gracias.', ko: "스페인어로 '고마워요'.", pron: "스페인어로 '그라시아스'로 읽어요. c는 '스'처럼." },
          ],
        },
        {
          id: 'ai-1219-l3',
          title: '2시 통화 · 친구와 점심, 바깥 외출, 편안한 소파',
          emoji: '☕',
          intro: "토요일 2시 통화에서 친구와 먹은 점심, 집에 전화해야 하는 일, 밖에 있다는 말, 잠시만 기다려 달라는 말, 커피와 차, 편안한 소파, 오늘 밤 비가 오면 할 일을 이야기했어요. I ate with my friend.는 I had lunch with my friend.로, I have to call my call at home.은 I have to call home.으로, I am out. Side there.는 I am outside.로 다듬었어요. comfortable은 '컴퍼터블'로 발음해요.",
          phrases: [
            { en: 'What do you have to do later today?', ko: '오늘 나중에 뭐 해야 해요?', pron: "have to는 '해프투'로 붙여서, later today는 '레이터 투데이'." },
            { en: 'I had lunch with my friend.', ko: '친구와 점심을 먹었어요.', pron: "had lunch는 '해드 런치'로 붙여서, with my friend는 '위드 마이 프렌드'." },
            { en: 'I have to call home.', ko: '집에 전화해야 해요.', pron: "have to는 '해프투'로 붙여서, call home은 '콜 홈'." },
            { en: 'Just a minute, please.', ko: '잠시만 기다려 주세요.', pron: "Just a는 '저스터'로 붙여서, minute은 '미닛', please는 끝을 '즈'로 가볍게." },
            { en: 'I am outside.', ko: '지금 밖에 있어요.', pron: "outside는 '아웃사이드'로 한 단어, I am은 '아이 앰'으로 붙여서." },
            { en: 'I like coffee and tea.', ko: '저는 커피와 차를 좋아해요.', pron: "coffee는 '커피', and는 '앤'으로 약하게, tea는 '티'." },
            { en: 'My sofa is comfortable.', ko: '제 소파는 편해요.', pron: "sofa는 '소-파'로 윗니로 아랫입술을 살짝 물고, comfortable은 '컴퍼터블'로 가운데 or을 거의 안 내요." },
            { en: 'What will you do tonight if it rains?', ko: '오늘 밤 비가 오면 뭐 할 거예요?', pron: "will you는 '윌 유', tonight은 '투나이트', if it rains는 '이프 잇 레인즈'로 붙여서." },
            { en: 'I will sleep.', ko: '잘 거예요.', pron: "will은 '윌', sleep은 '슬립'으로 끝 p를 가볍게." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'친구와 점심을 먹었어요.'에 맞는 문장은?",
              options: [
                'I ate with my friend.',
                'I had lunch with my friend.',
                'I had lunch to my friend.',
                'I have lunch with my friend.',
              ],
              answer: 1,
              explain: "통화에서 I ate with my friend.라고 하셨어요. '친구와 점심을 먹었어요'는 I had lunch with my friend.로 자연스러워요. 지난 일이라 have의 과거형 had를 써요.",
            },
            {
              type: 'type',
              prompt: "'친구와 점심을 먹었어요.'를 직접 써 보세요. '점심을 먹었어요'는 had lunch예요.",
              ko: '친구와 점심을 먹었어요.',
              answer: 'I had lunch with my friend.',
              hint: 'I had lunch with my friend · 7단어',
              tts: 'I had lunch with my friend.',
              tip: "h-a-d. 지난 일이라 have의 과거형 had를 써요. '점심을 먹다'는 have lunch예요.",
            },
            { type: 'shadow', en: 'I had lunch with my friend.', ko: '친구와 점심을 먹었어요.', pron: "had lunch는 '해드 런치'로 붙여서, with my friend는 '위드 마이 프렌드'." },
            {
              type: 'listen',
              en: 'What do you have to do later today?',
              ko: '오늘 나중에 뭐 해야 해요?',
              options: [
                'What do you have to do later today?',
                'What do you have to do later tonight?',
                'What do you have to do after today?',
                'What you have to do later today?',
              ],
              answer: 0,
              explain: "통화에서 시중이가 물은 두 번째 질문이에요. have to는 '~해야 해요', later today는 '오늘 나중에'예요. have to를 '해프투'로 붙여 들어 보세요.",
            },
            {
              type: 'assemble',
              ko: '오늘 나중에 뭐 해야 해요?',
              en: 'What do you have to do later today?',
              tip: "have to + 동사원형으로 '~해야 해요'를 말해요. '오늘 나중에'는 later today예요.",
              pron: "have to는 '해프투'로 붙여서, later today는 '레이터 투데이'.",
            },
            {
              type: 'choice',
              prompt: "'집에 전화해야 해요.'에 맞는 문장은?",
              options: [
                'I have to call my call at home.',
                'I have to call home.',
                'I have to call to home.',
                'I have call home.',
              ],
              answer: 1,
              explain: "통화에서 I have to call my call at home.이라고 하셨어요. call이 두 번 들어가서 어색해요. '집에 전화하다'는 call home이에요.",
            },
            {
              type: 'type',
              prompt: "'집에 전화해야 해요.'를 직접 써 보세요. '~해야 해요'는 have to예요.",
              ko: '집에 전화해야 해요.',
              answer: 'I have to call home.',
              hint: 'I have to call home · 5단어',
              tts: 'I have to call home.',
              tip: "h-a-v-e t-o. have to는 '해프투'로 붙여 읽어요. '집에 전화하다'는 call home이에요.",
            },
            { type: 'shadow', en: 'I have to call home.', ko: '집에 전화해야 해요.', pron: "have to는 '해프투'로 붙여서, call home은 '콜 홈'." },
            {
              type: 'choice',
              prompt: "'잠시만 기다려 주세요.'에 맞는 문장은?",
              options: [
                'Just a minute, please.',
                'Just minute, please.',
                'Just a minutes, please.',
                'Just a minute, thank you.',
              ],
              answer: 0,
              explain: "통화에서 잠시만, Just a minute. Please.라고 하셨어요. 한 문장으로는 Just a minute, please.예요. minute은 '미닛'이에요.",
            },
            {
              type: 'blank',
              sentence: 'Just a ___, please.',
              ko: '잠시만 기다려 주세요.',
              options: ['minute', 'hour', 'day', 'week'],
              answer: 0,
              explain: "'잠시만'은 Just a minute이에요. minute은 '미닛'으로 두 음절이에요.",
            },
            { type: 'shadow', en: 'Just a minute, please.', ko: '잠시만 기다려 주세요.', pron: "Just a는 '저스터'로 붙여서, minute은 '미닛', please는 끝을 '즈'로 가볍게." },
            {
              type: 'choice',
              prompt: "'지금 밖에 있어요.'에 맞는 문장은?",
              options: [
                'I am out. Side there.',
                'I am outside.',
                'I am inside.',
                'I am at outside.',
              ],
              answer: 1,
              explain: "통화에서 I am out. Side there.라고 하셨어요. '밖에'는 한 단어 outside예요. I am outside.라고 해요.",
            },
            {
              type: 'type',
              prompt: "'지금 밖에 있어요.'를 직접 써 보세요. '밖에'는 한 단어 outside예요.",
              ko: '지금 밖에 있어요.',
              answer: 'I am outside.',
              accept: ["I'm outside."],
              hint: 'I am outside · 3단어',
              tts: 'I am outside.',
              tip: "o-u-t-s-i-d-e. inside는 '안에', outside는 '밖에'예요. 한 단어로 써요.",
            },
            { type: 'shadow', en: 'I am outside.', ko: '지금 밖에 있어요.', pron: "outside는 '아웃사이드'로 한 단어, I am은 '아이 앰'으로 붙여서." },
            {
              type: 'choice',
              prompt: "'저는 커피와 차를 좋아해요.'에 맞는 문장은?",
              options: [
                'I am like coffee and tea.',
                'I like coffee and tea.',
                'I like coffee or tea.',
                'I liking coffee and tea.',
              ],
              answer: 1,
              explain: "통화에서 I like coffee and tea.라고 정확하게 말하셨어요. 취향은 Do you like로 묻고 I like로 답해요. '~와'는 and예요.",
            },
            {
              type: 'type',
              prompt: "'저는 커피와 차를 좋아해요.'를 직접 써 보세요. '~와'는 and예요.",
              ko: '저는 커피와 차를 좋아해요.',
              answer: 'I like coffee and tea.',
              hint: 'I like coffee and tea · 5단어',
              tts: 'I like coffee and tea.',
              tip: "c-o-f-f-e-e. coffee는 f가 두 개예요. and는 '앤'으로 약하게 붙여요.",
            },
            { type: 'shadow', en: 'I like coffee and tea.', ko: '저는 커피와 차를 좋아해요.', pron: "coffee는 '커피', and는 '앤'으로 약하게, tea는 '티'." },
            {
              type: 'blank',
              sentence: 'My sofa is ___.',
              ko: '제 소파는 편해요.',
              options: ['comfort', 'comfortable', 'comfortably', 'comforting'],
              answer: 1,
              explain: "통화에서 My sofa is comfortable.이라고 하셨어요. be동사 is 뒤에는 형용사 comfortable이 와요. comfortable은 '컴퍼터블'로 발음해요.",
            },
            {
              type: 'type',
              prompt: "'제 소파는 편해요.'를 직접 써 보세요. comfortable은 '컴퍼터블'로 발음해요.",
              ko: '제 소파는 편해요.',
              answer: 'My sofa is comfortable.',
              hint: 'My sofa is comfortable · 4단어',
              tts: 'My sofa is comfortable.',
              tip: "c-o-m-f-o-r-t-a-b-l-e. comfortable은 '컴퍼터블'이에요. 가운데 or은 거의 안 들려요.",
            },
            { type: 'shadow', en: 'My sofa is comfortable.', ko: '제 소파는 편해요.', pron: "sofa는 '소-파'로 윗니로 아랫입술을 살짝 물고, comfortable은 '컴퍼터블'." },
            {
              type: 'listen',
              en: 'What will you do tonight if it rains?',
              ko: '오늘 밤 비가 오면 뭐 할 거예요?',
              options: [
                'What will you do tonight if it rains?',
                'What will you do tonight if it rain?',
                'What do you do tonight if it rains?',
                'What will you do tonight if it rained?',
              ],
              answer: 0,
              explain: "통화에서 시중이가 물은 마지막 질문이에요. '오늘 밤'은 tonight, '비가 오면'은 if it rains예요. 주어 it이 하나라 동사에 s를 붙여 rains라고 해요.",
            },
            {
              type: 'assemble',
              ko: '오늘 밤 비가 오면 뭐 할 거예요?',
              en: 'What will you do tonight if it rains?',
              tip: "앞으로 할 일을 물을 때 will you do를 쓰고, '비가 오면'은 if it rains를 뒤에 붙여요.",
              pron: "will you는 '윌 유', tonight은 '투나이트', if it rains는 '이프 잇 레인즈'로 붙여서.",
            },
            {
              type: 'choice',
              prompt: "'잘 거예요.'에 맞는 문장은?",
              options: [
                'I will sleep.',
                'I will sleeping.',
                'I am will sleep.',
                'I will slept.',
              ],
              answer: 0,
              explain: "통화에서 I will sleep.이라고 정확하게 답하셨어요. will 뒤에는 동사원형 sleep을 써요.",
            },
            { type: 'shadow', en: 'I will sleep.', ko: '잘 거예요.', pron: "will은 '윌', sleep은 '슬립'으로 끝 p를 가볍게." },
          ],
        },
        {
          id: 'ai-1219-l4',
          title: '6시 통화 · 집 귀가, 나만의 행복, 저녁 패스',
          emoji: '🏠',
          intro: "토요일 6시 1분 통화에서 집에 돌아왔다는 말, 바람 부는 날 나를 웃게 하는 것, 영어로 생각하기, 유튜브 쇼츠, 저녁 식사, 그리고 What does that mean?까지 이야기했어요. Me makes me happy. / I makes me happy.는 I make myself happy.로, Yes, I watch YouTube shows.는 Yes, I watched YouTube shorts.로, I don't have dinner.는 I won't have dinner.로, What mean?은 What does that mean?으로 다듬었어요. watched는 '와치트', won't는 '원트'로 발음해요.",
          phrases: [
            { en: "I'm back home.", ko: '집에 돌아왔어요.', pron: "I'm은 '아임'으로 붙여서, back은 '백'으로 끝 k를 가볍게, home은 '홈'." },
            { en: 'What makes you smile on a windy day?', ko: '바람 부는 날 당신을 웃게 하는 건 뭐예요?', pron: "What makes you는 '왓 메익스 유'로 붙여서, smile은 '스마일', windy는 '윈디'." },
            { en: 'I make myself happy.', ko: '저는 제 스스로를 행복하게 해요.', pron: "myself는 '마이셀프'로 f를 윗니로 아랫입술에 살짝, happy는 '해피'." },
            { en: "I don't do that.", ko: '저는 그렇게 안 해요.', pron: "don't는 '돈트'로 t를 살짝, do that은 '두 댓'으로 붙여서." },
            { en: 'I should try.', ko: '노력해 봐야겠어요.', pron: "should는 '슈드'로 l을 거의 안 내고, try는 '트라이'." },
            { en: 'Yes, I watched YouTube shorts.', ko: '네, 유튜브 쇼츠를 봤어요.', pron: "watched는 '와치트'로 -ed를 '트'처럼, shorts는 '숄츠'로 r를 살짝." },
            { en: "I won't have dinner.", ko: '오늘 저녁은 안 먹을 거예요.', pron: "won't는 '원트'로 wo를 '오'에 가깝게, dinner는 '디너'." },
            { en: 'What does that mean?', ko: '그게 무슨 뜻이에요?', pron: "What does는 '왓 더즈'로 붙여서, that mean은 '댓 민'으로 붙여요." },
            { en: 'Thank you so much.', ko: '정말 고마워요.', pron: "Thank you는 '땡큐'로 th를 혀끝을 윗니에 살짝, so much는 '소 머치'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'집에 돌아왔어요.'에 맞는 문장은?",
              options: [
                "I'm back home.",
                "I'm comeback home.",
                "I'm back to home.",
                'I back home.',
              ],
              answer: 0,
              explain: "통화 첫 질문 Are you back home now, or still outside?에 I'm back home.이라고 정확하게 답하셨어요. '집에 돌아와 있어요'는 be동사와 함께 back home을 써요. come back은 '돌아오다'라는 동작이라 I'm comeback home.처럼 쓰지 않아요.",
            },
            {
              type: 'type',
              prompt: "'집에 돌아왔어요.'를 직접 써 보세요. I am을 줄여 I'm으로 써요.",
              ko: '집에 돌아왔어요.',
              answer: "I'm back home.",
              accept: ['I am back home.'],
              hint: "I'm back home · 3단어",
              tts: "I'm back home.",
              tip: "b-a-c-k. '돌아와 있어요'는 be back home이에요. I am back home.을 줄여 I'm back home.이라고 써요.",
            },
            { type: 'shadow', en: "I'm back home.", ko: '집에 돌아왔어요.', pron: "I'm은 '아임'으로 붙여서, back은 '백'으로 끝 k를 가볍게, home은 '홈'." },
            {
              type: 'listen',
              en: 'What makes you smile on a windy day?',
              ko: '바람 부는 날 당신을 웃게 하는 건 뭐예요?',
              options: [
                'What makes you smile on a windy day?',
                'What make you smile on a windy day?',
                'What makes you smile on a wind day?',
                'What makes you smiling on a windy day?',
              ],
              answer: 0,
              explain: "통화에서 시중이가 물은 두 번째 질문이에요. What이 가리키는 것이 하나라 동사에 s를 붙여 makes라고 해요. '바람 부는'은 wind에 y를 붙인 windy예요.",
            },
            {
              type: 'assemble',
              ko: '바람 부는 날 당신을 웃게 하는 건 뭐예요?',
              en: 'What makes you smile on a windy day?',
              tip: "'당신을 웃게 하는 것'은 makes you smile, '바람 부는 날'은 on a windy day예요. 의문문은 What으로 시작해요.",
              pron: "What makes you는 '왓 메익스 유'로 붙여서, smile은 '스마일', windy는 '윈디'.",
            },
            {
              type: 'choice',
              prompt: "'저는 제 스스로를 행복하게 해요.'에 맞는 문장은?",
              options: [
                'I make myself happy.',
                'Me makes me happy.',
                'I makes me happy.',
                'I make me happy.',
              ],
              answer: 0,
              explain: "통화에서 Me makes me happy. / I makes me happy.라고 하셨어요. 주어는 I, '나 자신'은 myself예요. 주어가 I라 동사는 s 없는 make를 써서 I make myself happy.예요. 내가 나를 행복하게 한다는 뜻이에요.",
            },
            {
              type: 'type',
              prompt: "'저는 제 스스로를 행복하게 해요.'를 직접 써 보세요. '나 자신'은 myself예요.",
              ko: '저는 제 스스로를 행복하게 해요.',
              answer: 'I make myself happy.',
              hint: 'I make myself happy · 4단어',
              tts: 'I make myself happy.',
              tip: "m-y-s-e-l-f. '나 자신'은 myself예요. 주어가 I라 동사는 make(원형)를 써요.",
            },
            {
              type: 'blank',
              sentence: 'I make ___ happy.',
              ko: '저는 제 스스로를 행복하게 해요.',
              options: ['myself', 'me', 'my', 'mine'],
              answer: 0,
              explain: "'나 자신'은 재귀대명사 myself예요. 주어가 I라 동사는 make를 써요.",
            },
            { type: 'shadow', en: 'I make myself happy.', ko: '저는 제 스스로를 행복하게 해요.', pron: "myself는 '마이셀프'로 f를 윗니로 아랫입술에 살짝, happy는 '해피'." },
            {
              type: 'assemble',
              ko: '저는 그렇게 안 해요.',
              en: "I don't do that.",
              tip: "일반동사 부정문은 I 뒤에 don't를 넣고 동사원형 do를 써요. '그렇게'는 that이에요.",
              pron: "don't는 '돈트'로 t를 살짝, do that은 '두 댓'으로 붙여서.",
            },
            {
              type: 'choice',
              prompt: "'노력해 봐야겠어요.'에 맞는 문장은?",
              options: [
                'I should try.',
                'I should trying.',
                'I should to try.',
                'I should tried.',
              ],
              answer: 0,
              explain: "통화에서 Do you try to think in English?에 I don't do that.이라고 답하시자 시중이가 알려 드린 I should try.예요. '~해 봐야겠어요'는 should + 동사원형이에요. should 뒤에는 to나 -ing를 붙이지 않아요.",
            },
            {
              type: 'type',
              prompt: "'노력해 봐야겠어요.'를 직접 써 보세요. should 뒤에는 동사원형이 와요.",
              ko: '노력해 봐야겠어요.',
              answer: 'I should try.',
              hint: 'I should try · 3단어',
              tts: 'I should try.',
              tip: "s-h-o-u-l-d. should 뒤에는 언제나 동사원형 try를 써요. should to try, should trying은 틀려요.",
            },
            { type: 'shadow', en: 'I should try.', ko: '노력해 봐야겠어요.', pron: "should는 '슈드'로 l을 거의 안 내고, try는 '트라이'로 r를 살짝 굴려요." },
            {
              type: 'choice',
              prompt: "'네, 유튜브 쇼츠를 봤어요.'에 맞는 문장은?",
              options: [
                'Yes, I watched YouTube shorts.',
                'Yes, I watch YouTube shorts.',
                'Yes, I watched YouTube shows.',
                'Yes, I watching YouTube shorts.',
              ],
              answer: 0,
              explain: "통화에서 Yes, I watch YouTube shows.라고 하셨어요. 오늘 본 일은 지난 일이라 과거형 watched('와치트')를 써요. 유튜브의 짧은 영상은 shorts고, shows는 '프로그램'이에요.",
            },
            {
              type: 'listen',
              en: 'Yes, I watched YouTube shorts.',
              ko: '네, 유튜브 쇼츠를 봤어요.',
              options: [
                'Yes, I watched YouTube shorts.',
                'Yes, I watch YouTube shorts.',
                'Yes, I watched YouTube shows.',
                'Yes, I watched YouTube shirts.',
              ],
              answer: 0,
              explain: "watched('와치트')와 shorts('숄츠')를 잘 들어 보세요. shows는 '쇼', shirts는 '셔츠'예요. -ed는 '드'가 아니라 '트'에 가깝게 들려요.",
            },
            {
              type: 'blank',
              sentence: 'Yes, I ___ YouTube shorts.',
              ko: '네, 유튜브 쇼츠를 봤어요.',
              options: ['watched', 'watch', 'watching', 'watches'],
              answer: 0,
              explain: "오늘 이미 본 일이라 과거형 watched를 써요. shorts는 짧은 영상이라는 뜻의 복수 명사예요.",
            },
            { type: 'shadow', en: 'Yes, I watched YouTube shorts.', ko: '네, 유튜브 쇼츠를 봤어요.', pron: "watched는 '와치트'로 -ed를 '트'처럼, shorts는 '숄츠'로 r를 살짝." },
            {
              type: 'choice',
              prompt: "'오늘 저녁은 안 먹을 거예요.'에 맞는 문장은?",
              options: [
                "I won't have dinner.",
                "I don't have dinner.",
                "I won't having dinner.",
                'I not have dinner.',
              ],
              answer: 0,
              explain: "통화에서 I don't have dinner.라고 하셨어요. 오늘 저녁처럼 앞으로의 계획을 '안 할 거예요'라고 할 때는 will not의 줄임말 won't를 써요. don't는 '평소에 안 해요'라는 뜻이에요.",
            },
            {
              type: 'type',
              prompt: "'오늘 저녁은 안 먹을 거예요.'를 직접 써 보세요. '안 ~할 거예요'는 won't예요.",
              ko: '오늘 저녁은 안 먹을 거예요.',
              answer: "I won't have dinner.",
              accept: ['I will not have dinner.'],
              hint: "I won't have dinner · 4단어",
              tts: "I won't have dinner.",
              tip: "w-o-n-'-t. won't는 will not의 줄임말이라 뒤에 동사원형 have가 와요.",
            },
            { type: 'shadow', en: "I won't have dinner.", ko: '오늘 저녁은 안 먹을 거예요.', pron: "won't는 '원트'로 wo를 '오'에 가깝게, dinner는 '디너'." },
            {
              type: 'choice',
              prompt: "'그게 무슨 뜻이에요?'에 맞는 문장은?",
              options: [
                'What does that mean?',
                'What mean?',
                'What does that means?',
                'What is that mean?',
              ],
              answer: 0,
              explain: "통화에서 시중이 설명을 듣고 What mean?이라고 물으셨어요. 의문문은 What does that mean?이에요. does 뒤에는 동사원형 mean이 와요.",
            },
            {
              type: 'type',
              prompt: "'그게 무슨 뜻이에요?'를 직접 써 보세요. does 뒤에는 동사원형 mean이 와요.",
              ko: '그게 무슨 뜻이에요?',
              answer: 'What does that mean?',
              accept: ['What does it mean?'],
              hint: 'What does that mean · 4단어',
              tts: 'What does that mean?',
              tip: "m-e-a-n. does 뒤에는 동사원형 mean이에요. '그것'은 that으로 써요.",
            },
            { type: 'shadow', en: 'What does that mean?', ko: '그게 무슨 뜻이에요?', pron: "What does는 '왓 더즈'로 붙여서, that mean은 '댓 민'으로 붙여요." },
            {
              type: 'choice',
              prompt: "'정말 고마워요.'에 맞는 문장은?",
              options: [
                'Thank you so much.',
                'Thanks you so much.',
                'Thank you so many.',
                'Thank you much so.',
              ],
              answer: 0,
              explain: "통화 끝에 Thank you so much.라고 정확하게 말하셨어요. '정말 고마워요'는 Thank you so much.예요. Thanks라고 할 때는 you를 붙이지 않아요.",
            },
          ],
        },
      ],
    },
    {
      id: 'ai-1220',
      date: '2026-12-20',
      title: '12월 20일 · 8시 통화·아침 기상·소중한 꿈·스페인어 인사·피곤함 표현',
      subtitle: "What time did you go to bed last night? · I went to bed at eight · What time did you get up today? · I got up at six · Did you have breakfast this morning? · I had breakfast · How are your cats doing today? · What is your plan for this Sunday? · If it doesn't rain, I will walk my dog · If it isn't going to rain, I will walk my dog · What makes you happy? · My cats make me happy · I need to learn English, Spanish, and Japanese · What did you do last weekend? · I didn't do anything · My friend appeared in my dream · I'm glad my friend appeared in my dream · Buenos días · Estoy bien · Are you tired? · Were you tired? · Do you feel tired? · Did you feel tired? · What's the difference between them? · Do you walk Sue? · Will you walk Sue today? · Will you help me?", 
      emoji: '☀️',
      color: 'sky',
      custom: true,
      lessons: [
        {
          id: 'ai-1220-l1',
          title: '8시 통화 · 아침 기상, 소중한 꿈, 스페인어 인사',
          emoji: '☀️',
          intro: "일요일 아침 8시 통화에서 어젯밤 잠든 시간, 오늘 기상 시간, 아침 식사, 일요일 계획과 비가 안 오면 강아지 산책, 돌아가신 친구가 나온 소중한 꿈, 스페인어 인사까지 이야기했어요. I got up on 6.은 시간 앞에 at을 써서 I got up at six.으로, I have breakfast.는 과거형 had로, My cats makes me happy.는 복수 cats에 맞춰 make로, I need learning은 need to learn으로, I glad는 I'm glad로, I did any anything.은 I didn't do anything.으로 다듬었어요. 비가 안 올 때는 If it doesn't rain과 If it isn't going to rain 둘 다 맞아요.",
          phrases: [
            { en: 'I went to bed at eight.', ko: '어젯밤 8시에 잤어요.', pron: "went는 '웬트'로 입을 옆으로 살짝 벌려서, want의 '원트'와 다르게 소리 내요. bed at eight은 '베드 앳 에이트'로 붙여서." },
            { en: 'I got up at six.', ko: '오늘 아침 6시에 일어났어요.', pron: "got은 '갓', up at six는 '업 앳 식스'로 붙여서. 시간 앞에는 on이 아니라 at으로 소리 내요." },
            { en: 'I had breakfast.', ko: '아침 식사했어요.', pron: "had는 '해드'로 d를 살짝, breakfast는 '브렉퍼스트'로 br을 살려요." },
            { en: "If it doesn't rain, I will walk my dog.", ko: '비가 안 오면 강아지를 산책시킬 거예요.', pron: "doesn't는 '더즌트'로 t를 살짝, walk는 '와크'로 입을 옆으로, dog는 '도그'." },
            { en: "If it isn't going to rain, I will walk my dog.", ko: '비가 안 올 거면 강아지를 산책시킬 거예요.', pron: "isn't는 '이즌트', going to는 '고잉 투'로 붙여서, walk는 '와크'." },
            { en: 'My friend appeared in my dream.', ko: '친구가 내 꿈에 나왔어요.', pron: "appeared는 '어피어드', in my dream은 '인 마이 드림'으로 이어서." },
            { en: "I'm glad my friend appeared in my dream.", ko: '친구가 내 꿈에 나와서 기뻐요.', pron: "I'm glad는 '아임 글래드'로 붙여서, appeared in은 '어피어드 인'." },
            { en: 'My cats make me happy.', ko: '내 고양이들이 나를 행복하게 해요.', pron: "cats는 '캣츠'로 복수 끝 s를 살리고, make me는 '메익 미', happy는 '해피'." },
            { en: 'I need to learn English, Spanish, and Japanese.', ko: '영어, 스페인어, 일본어를 배워야 해요.', pron: "need to는 '니드 투', Spanish는 '스패니시', Japanese는 '재퍼니즈'." },
            { en: "I didn't do anything.", ko: '아무것도 안 했어요.', pron: "didn't는 '디든트'로 t를 살짝, anything은 '애니띵'." },
            { en: 'Buenos días.', ko: "스페인어로 '좋은 아침이에요'.", pron: "부에노스 디아스. días는 '디아스'로 s를 살짝 내요." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'어젯밤 8시에 잤어요.'에 맞는 문장은?",
              options: [
                'I went to bed at eight.',
                'I went to bed on eight.',
                'I went to the bed at eight.',
                'I go to bed at eight.',
              ],
              answer: 0,
              explain: "첫 질문 What time did you go to bed last night?에 I went to bed at eight.이라고 답하셨어요. 시간 앞에는 at을 써요. go to bed에는 the를 붙이지 않고, 지난 일이라 과거형 went를 써요.",
            },
            {
              type: 'type',
              prompt: "'어젯밤 8시에 잤어요.'를 직접 써 보세요. 시간 앞에는 at을 써요.",
              ko: '어젯밤 8시에 잤어요.',
              answer: 'I went to bed at eight.',
              accept: ['I went to bed at 8.'],
              hint: 'I went to bed at eight · 6단어',
              tts: 'I went to bed at eight.',
              tip: "w-e-n-t. go의 과거형은 went예요. bed 앞에는 the를 붙이지 않아요.",
            },
            { type: 'shadow', en: 'I went to bed at eight.', ko: '어젯밤 8시에 잤어요.', pron: "went는 '웬트'로 입을 옆으로 살짝 벌려서, want의 '원트'와 다르게 소리 내요. bed at eight은 '베드 앳 에이트'로 붙여서." },
            {
              type: 'choice',
              prompt: "'오늘 아침 6시에 일어났어요.'에 맞는 문장은?",
              options: [
                'I got up at six.',
                'I got up on six.',
                'I got up in six.',
                'I get up at six.',
              ],
              answer: 0,
              explain: "통화에서 I got up on 6.이라고 하셔서 '왜 on이더라?' 하고 헷갈려 하셨어요. 시간 앞에는 on이 아니라 at을 써요. 오늘 일어난 일이라 과거형 got을 써서 I got up at six.예요.",
            },
            {
              type: 'type',
              prompt: "'오늘 아침 6시에 일어났어요.'를 직접 써 보세요. 시간 앞에는 at이에요.",
              ko: '오늘 아침 6시에 일어났어요.',
              answer: 'I got up at six.',
              accept: ['I got up at 6.'],
              hint: 'I got up at six · 5단어',
              tts: 'I got up at six.',
              tip: "g-o-t. get의 과거형은 got이에요. 시간 앞에는 on이 아니라 at을 써요.",
            },
            { type: 'shadow', en: 'I got up at six.', ko: '오늘 아침 6시에 일어났어요.', pron: "got은 '갓', up at six는 '업 앳 식스'로 붙여서. on이 아니라 at으로 소리 내요." },
            {
              type: 'choice',
              prompt: "'아침 식사했어요.'에 맞는 문장은?",
              options: [
                'I had breakfast.',
                'I have breakfast.',
                'I had a breakfast.',
                'I having breakfast.',
              ],
              answer: 0,
              explain: "통화에서 I have breakfast.라고 하셨어요. 이미 아침에 먹은 일이라 have가 아니라 과거형 had('해드')를 써요. breakfast에는 a를 붙이지 않아요.",
            },
            {
              type: 'type',
              prompt: "'아침 식사했어요.'를 직접 써 보세요. 이미 먹은 일은 had예요.",
              ko: '아침 식사했어요.',
              answer: 'I had breakfast.',
              hint: 'I had breakfast · 3단어',
              tts: 'I had breakfast.',
              tip: "h-a-d. have의 과거형은 had예요. breakfast는 b-r-e-a-k-f-a-s-t로 써요.",
            },
            {
              type: 'choice',
              prompt: "'비가 안 오면 강아지를 산책시킬 거예요.'에 맞는 문장은?",
              options: [
                "If it doesn't rain, I will walk my dog.",
                "If it don't rain, I will walk my dog.",
                "If it doesn't rain, I will walking my dog.",
                "If it doesn't rain, I walk my dog.",
              ],
              answer: 0,
              explain: "통화에서 if it isn't going to rain, so I will walk my dog.이라고 하셨어요. '비가 안 오면'은 If it doesn't rain으로 짧게 많이 말해요. rain은 명사('비')뿐 아니라 일반동사('비가 오다')로도 쓰여서 It rains. / It doesn't rain.이 되고, 형용사 rainy('비 오는')에는 It is rainy. / It isn't rainy.로 is를 써요. will 뒤에는 동사원형 walk를 써요.",
            },
            {
              type: 'assemble',
              ko: '비가 안 오면 강아지를 산책시킬 거예요.',
              en: "If it doesn't rain, I will walk my dog.",
              tip: "'~하면'은 If로 시작해요. 비가 안 오는 건 it doesn't rain, '~할 거예요'는 I will walk예요.",
              pron: "doesn't는 '더즌트', walk는 '와크'로 입을 옆으로, dog는 '도그'.",
            },
            {
              type: 'listen',
              en: "If it doesn't rain, I will walk my dog.",
              ko: '비가 안 오면 강아지를 산책시킬 거예요.',
              options: [
                "If it doesn't rain, I will walk my dog.",
                "If it don't rain, I will walk my dog.",
                "If it doesn't rain, I will work my dog.",
                "If it doesn't rain, I will walk my dogs.",
              ],
              answer: 0,
              explain: "doesn't('더즌트')와 walk('와크')를 잘 들어 보세요. work는 '워크'로 소리가 다르고, dog는 한 마리라 s를 붙이지 않아요.",
            },
            { type: 'shadow', en: "If it doesn't rain, I will walk my dog.", ko: '비가 안 오면 강아지를 산책시킬 거예요.', pron: "doesn't는 '더즌트'로 t를 살짝, rain과 will을 붙여 '레인 아윌', walk는 '와크'." },
            {
              type: 'choice',
              prompt: "통화에서 말한 '비가 안 올 거면 강아지를 산책시킬 거예요.'에 맞는 문장은?",
              options: [
                "If it isn't going to rain, I will walk my dog.",
                "If it doesn't going to rain, I will walk my dog.",
                "If it isn't rain, I will walk my dog.",
                "If it isn't going to raining, I will walk my dog.",
              ],
              answer: 0,
              explain: "통화에서 말씀하신 문장 그대로예요. If it doesn't rain과 If it isn't going to rain 둘 다 맞아요. 동사 rain 앞에는 doesn't, 상태 rainy나 예정 going to 앞에는 isn't를 써요. '비가 안 올 거면'은 isn't going to rain이 더 분명해요.",
            },
            {
              type: 'choice',
              prompt: "'친구가 내 꿈에 나왔어요.'에 맞는 문장은?",
              options: [
                'My friend appeared in my dream.',
                'My friend appeared my dream.',
                'My friend appeared at my dream.',
                'My friend appear in my dream.',
              ],
              answer: 0,
              explain: "통화에서 But my friend can appear my dream.이라고 하셔서 in을 넣어 고쳤어요. appear 뒤에는 in을 꼭 붙여요. 지난 꿈 이야기라 과거형 appeared를 써요.",
            },
            {
              type: 'type',
              prompt: "'친구가 내 꿈에 나왔어요.'를 직접 써 보세요. appear 뒤에는 in이 와요.",
              ko: '친구가 내 꿈에 나왔어요.',
              answer: 'My friend appeared in my dream.',
              hint: 'My friend appeared in my dream · 6단어',
              tts: 'My friend appeared in my dream.',
              tip: "a-p-p-e-a-r-e-d. appear 뒤에는 in을 꼭 붙여요. in my dream.",
            },
            {
              type: 'choice',
              prompt: "'친구가 내 꿈에 나와서 기뻐요.'에 맞는 문장은?",
              options: [
                "I'm glad my friend appeared in my dream.",
                "I glad my friend appeared in my dream.",
                "I'm glad my friend appear in my dream.",
                "I'm glad my friend appeared at my dream.",
              ],
              answer: 0,
              explain: "통화에서 I glad my friend.라고 하셨어요. '기뻐요'는 I'm glad로 꼭 be동사 I'm을 붙여요. I glad라고는 하지 않아요.",
            },
            {
              type: 'type',
              prompt: "'친구가 내 꿈에 나와서 기뻐요.'를 직접 써 보세요. I glad가 아니라 I'm glad예요.",
              ko: '친구가 내 꿈에 나와서 기뻐요.',
              answer: "I'm glad my friend appeared in my dream.",
              accept: ['I am glad my friend appeared in my dream.'],
              hint: "I'm glad my friend appeared in my dream · 8단어",
              tts: "I'm glad my friend appeared in my dream.",
              tip: "g-l-a-d. glad 앞에는 be동사 I'm을 꼭 붙여요. I'm glad가 '기뻐요'예요.",
            },
            {
              type: 'choice',
              prompt: "'내 고양이들이 나를 행복하게 해요.'에 맞는 문장은?",
              options: [
                'My cats make me happy.',
                'My cats makes me happy.',
                'My cat make me happy.',
                'My cats make me happily.',
              ],
              answer: 0,
              explain: "통화에서 My cats makes me happy.라고 하셨어요. cats가 복수라 동사에 s를 붙이지 않고 make를 써요.",
            },
            {
              type: 'type',
              prompt: "'내 고양이들이 나를 행복하게 해요.'를 직접 써 보세요. cats는 복수라 make를 써요.",
              ko: '내 고양이들이 나를 행복하게 해요.',
              answer: 'My cats make me happy.',
              hint: 'My cats make me happy · 5단어',
              tts: 'My cats make me happy.',
              tip: "m-a-k-e. 주어가 복수 cats라 동사는 s 없는 make를 써요.",
            },
            {
              type: 'blank',
              sentence: 'My cats ___ me happy.',
              ko: '내 고양이들이 나를 행복하게 해요.',
              options: ['make', 'makes', 'making', 'made'],
              answer: 0,
              explain: "cats는 복수라 동사원형 make를 써요. 고양이가 한 마리면 My cat makes me happy.예요.",
            },
            {
              type: 'choice',
              prompt: "'영어, 스페인어, 일본어를 배워야 해요.'에 맞는 문장은?",
              options: [
                'I need to learn English, Spanish, and Japanese.',
                'I need learn English, Spanish, and Japanese.',
                'I need to learning English, Spanish, and Japanese.',
                'I need to learn English, Spanish, and Japan.',
              ],
              answer: 0,
              explain: "통화에서 I need learning English and Spanish and Japanese.라고 하셨어요. need 뒤에는 to + 동사원형이 와서 I need to learn이에요. Japan은 나라 이름이고, 일본어는 Japanese예요.",
            },
            {
              type: 'type',
              prompt: "'영어, 스페인어, 일본어를 배워야 해요.'를 직접 써 보세요. need 뒤에는 to + 동사원형이 와요.",
              ko: '영어, 스페인어, 일본어를 배워야 해요.',
              answer: 'I need to learn English, Spanish, and Japanese.',
              hint: 'I need to learn English, Spanish, and Japanese · 8단어',
              tts: 'I need to learn English, Spanish, and Japanese.',
              tip: "n-e-e-d. need to learn으로 써요. Spanish와 Japanese는 첫 글자를 대문자로 써요.",
            },
            {
              type: 'choice',
              prompt: "'아무것도 안 했어요.'에 맞는 문장은?",
              options: [
                "I didn't do anything.",
                "I didn't do nothing.",
                "I don't do anything.",
                "I didn't did anything.",
              ],
              answer: 0,
              explain: "통화에서 I did any anything.이라고 하시자 시중이가 I didn't do anything.이라고 알려 드렸어요. 과거 부정은 didn't를 쓰고 뒤에는 동사원형 do를 써요.",
            },
            {
              type: 'type',
              prompt: "'아무것도 안 했어요.'를 직접 써 보세요. 과거 부정은 didn't예요.",
              ko: '아무것도 안 했어요.',
              answer: "I didn't do anything.",
              accept: ['I did not do anything.'],
              hint: "I didn't do anything · 4단어",
              tts: "I didn't do anything.",
              tip: "d-i-d-n-'-t. didn't 뒤에는 동사원형 do가 와요. anything은 한 단어로 써요.",
            },
            { type: 'shadow', en: "I didn't do anything.", ko: '아무것도 안 했어요.', pron: "didn't는 '디든트'로 t를 살짝, anything은 '애니띵'으로 th를 'ㄸ'에 가깝게." },
            {
              type: 'choice',
              prompt: "'스페인어로 좋은 아침이에요'에 맞는 말은?",
              options: [
                'Buenos días.',
                'Estoy bien.',
                'Gracias.',
                '¿Cómo estás?',
              ],
              answer: 0,
              explain: "통화 끝에 How do you say 'Good morning' in Spanish?라고 물었을 때 Buenos días.라고 정확하게 답하셨어요. 부에노스 디아스라고 읽어요. 이어서 ¿Cómo estás?에는 Estoy bien.이라고 답하셨어요.",
            },
          ],
        },
        {
          id: 'ai-1220-l2',
          title: '피곤함 표현 · Are you tired vs Do you feel tired',
          emoji: '😴',
          intro: "채팅에서 Did you tired and do you feel tired? What different between?이라고 물어보셨어요. tired('피곤한')는 일반동사가 아니라 상태를 나타내는 형용사라서 Do/Did가 아니라 be동사 Are/Were를 써요. 그래서 Did you tired?는 틀리고, 지금 피곤한지는 Are you tired?, 아까 피곤했는지는 Were you tired?예요. feel('느끼다')이라는 일반동사가 들어가면 Do you feel tired? / Did you feel tired?처럼 Do/Did를 써요. 뜻은 둘 다 거의 같고 Are you tired?가 가장 흔해요. '둘의 차이가 뭐예요?'는 What's the difference between them?이라고 해요. 이어서 What is different between will you and To you?라고 물어보셨어요. 아마 Do you를 To you로 쓰신 것 같아요. Do you ~?는 평소 습관이나 지금 상태, Will you ~?는 앞으로 할 일이나 부탁이에요. Do you walk Sue?는 '평소에 수 산책시켜?', Will you walk Sue today?는 '오늘 수 산책시킬 거야?'예요. Will you help me?는 '나 좀 도와줄래?'라는 부탁이고요. to you는 talk to you처럼 '너에게'라는 뜻이라 전혀 다른 말이에요.",
          phrases: [
            { en: 'Are you tired?', ko: '지금 피곤해?', pron: "Are you는 '아 유'로 붙여서, tired는 '타이어드'로 d를 살짝." },
            { en: 'Were you tired?', ko: '아까 피곤했어?', pron: "Were you는 '워 유'로 붙여서, tired는 '타이어드'." },
            { en: 'Do you feel tired?', ko: '피곤한 느낌 들어?', pron: "Do you는 '두 유'로 붙여서, feel은 '필', tired는 '타이어드'." },
            { en: 'Did you feel tired?', ko: '피곤함을 느꼈어?', pron: "Did you는 '디쥬'처럼 붙이고, Did 뒤에는 동사원형 feel을 써요." },
            { en: "What's the difference between them?", ko: '둘의 차이가 뭐예요?', pron: "What's는 '왓츠', difference는 '디퍼런스', between them은 '비트윈 뎀'으로 붙여서." },
            { en: 'Do you walk Sue?', ko: '평소에 수 산책시켜?', pron: "Do you는 '두 유'로 붙여서, walk는 '와크'로 work '워크'와 다르게, Sue는 '수'." },
            { en: 'Will you walk Sue today?', ko: '오늘 수 산책시킬 거야?', pron: "Will you는 '윌 유'로 붙여서, walk는 '와크', Sue는 '수', today는 '투데이'." },
            { en: 'Will you help me?', ko: '나 좀 도와줄래?', pron: "Will you는 '윌 유'로 붙여서, help me는 '헬프 미'." },
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'지금 피곤해?'에 맞는 문장은?",
              options: [
                'Are you tired?',
                'Do you tired?',
                'Did you tired?',
                'Are you tire?',
              ],
              answer: 0,
              explain: "채팅에서 Did you tired?라고 물어보셨어요. tired('피곤한')는 일반동사가 아니라 상태를 나타내는 형용사라서 Do/Did가 아니라 be동사 Are를 써요. 그래서 지금 상태를 물을 때는 Are you tired?예요. Do you tired?는 틀린 문장이에요.",
            },
            {
              type: 'type',
              prompt: "'지금 피곤해?'를 직접 써 보세요. tired는 형용사라 be동사 Are를 써요.",
              ko: '지금 피곤해?',
              answer: 'Are you tired?',
              hint: 'Are you tired · 3단어',
              tts: 'Are you tired?',
              tip: "t-i-r-e-d. tired는 형용사라서 Do you가 아니라 Are you로 시작해요.",
            },
            { type: 'shadow', en: 'Are you tired?', ko: '지금 피곤해?', pron: "Are you는 '아 유'로 붙여서, tired는 '타이어드'로 d를 살짝." },
            {
              type: 'choice',
              prompt: "'아까 피곤했어?'에 맞는 문장은?",
              options: [
                'Were you tired?',
                'Did you tired?',
                'Was you tired?',
                'Did you were tired?',
              ],
              answer: 0,
              explain: "과거의 상태를 물을 때도 일반동사 Did가 아니라 be동사의 과거형 Were를 써요. you에는 was가 아니라 were라서 Were you tired?예요. Did you tired?는 여전히 틀려요. be동사 질문에는 Do/Did를 또 붙이지 않아요.",
            },
            {
              type: 'type',
              prompt: "'아까 피곤했어?'를 직접 써 보세요. 과거형은 Did가 아니라 Were예요.",
              ko: '아까 피곤했어?',
              answer: 'Were you tired?',
              hint: 'Were you tired · 3단어',
              tts: 'Were you tired?',
              tip: "w-e-r-e. you에는 be동사 과거형으로 were를 써요. Did you tired?가 아니라 Were you tired?예요.",
            },
            { type: 'shadow', en: 'Were you tired?', ko: '아까 피곤했어?', pron: "Were you는 '워 유'로 붙여서, tired는 '타이어드'." },
            {
              type: 'choice',
              prompt: "'피곤한 느낌 들어?'에 맞는 문장은?",
              options: [
                'Do you feel tired?',
                'Are you feel tired?',
                'Do you feeling tired?',
                'Does you feel tired?',
              ],
              answer: 0,
              explain: "feel('느끼다')이라는 일반동사가 들어가면 질문할 때 Do를 써서 Do you feel tired?예요. Are you tired?와 뜻은 거의 같고, Do you feel tired?는 '피곤함이 좀 느껴져?' 하고 조금 더 부드럽게 묻는 느낌이에요. feel 뒤에는 형용사 tired를 그대로 써요.",
            },
            {
              type: 'type',
              prompt: "'피곤한 느낌 들어?'를 직접 써 보세요. feel이라는 일반동사가 있어요.",
              ko: '피곤한 느낌 들어?',
              answer: 'Do you feel tired?',
              hint: 'Do you feel tired · 4단어',
              tts: 'Do you feel tired?',
              tip: "f-e-e-l. feel은 일반동사라서 Do you로 질문해요. tired는 형용사라 feel 뒤에 그대로 와요.",
            },
            { type: 'shadow', en: 'Do you feel tired?', ko: '피곤한 느낌 들어?', pron: "Do you는 '두 유'로 붙여서, feel은 '필', tired는 '타이어드'." },
            {
              type: 'blank',
              sentence: '___ you feel tired?',
              ko: '피곤한 느낌 들어?',
              options: ['Do', 'Are', 'Did', 'Does'],
              answer: 0,
              explain: "feel이 일반동사라서 질문은 Do로 시작해요. Are you tired?처럼 tired만 있으면 Are를 쓰지만, feel이 들어가면 Do you feel tired?예요.",
            },
            {
              type: 'choice',
              prompt: "'피곤함을 느꼈어?'에 맞는 문장은?",
              options: [
                'Did you feel tired?',
                'Did you felt tired?',
                'Were you feel tired?',
                'Do you felt tired?',
              ],
              answer: 0,
              explain: "feel의 과거 질문은 Did + 동사원형 feel이에요. Did 뒤에는 과거형 felt가 아니라 동사원형 feel을 써서 Did you feel tired?예요. be동사 Were를 쓰면 안 돼요.",
            },
            {
              type: 'type',
              prompt: "'피곤함을 느꼈어?'를 직접 써 보세요. Did 뒤에는 동사원형 feel이 와요.",
              ko: '피곤함을 느꼈어?',
              answer: 'Did you feel tired?',
              hint: 'Did you feel tired · 4단어',
              tts: 'Did you feel tired?',
              tip: "Did 뒤에는 동사원형 feel을 써요. felt가 아니라 feel이에요.",
            },
            { type: 'shadow', en: 'Did you feel tired?', ko: '피곤함을 느꼈어?', pron: "Did you는 '디쥬'처럼 붙이고, feel tired는 '필 타이어드'." },
            {
              type: 'assemble',
              ko: '둘의 차이가 뭐예요?',
              en: "What's the difference between them?",
              tip: "채팅에서 What different between?이라고 쓰셨어요. '차이'는 형용사 different가 아니라 명사 difference, '둘 사이의'는 between them이에요. What's는 What is의 줄임말이에요.",
              pron: "What's는 '왓츠', difference는 '디퍼런스', between them은 '비트윈 뎀'으로 붙여서.",
            },
            {
              type: 'type',
              prompt: "'둘의 차이가 뭐예요?'를 직접 써 보세요. '차이'는 명사 difference예요.",
              ko: '둘의 차이가 뭐예요?',
              answer: "What's the difference between them?",
              accept: ['What is the difference between them?'],
              hint: "What's the difference between them · 5단어",
              tts: "What's the difference between them?",
              tip: "d-i-f-f-e-r-e-n-c-e. different는 형용사, difference는 명사 '차이'예요. What's the difference between them?",
            },
            {
              type: 'listen',
              en: 'Did you feel tired?',
              ko: '피곤함을 느꼈어?',
              options: [
                'Did you feel tired?',
                'Did you feel tried?',
                'Did you felt tired?',
                'Do you feel tired?',
              ],
              answer: 0,
              explain: "Did you는 '디쥬'처럼 붙어 들려요. feel('필')을 잘 듣고, tried('트라이드', 시도했다)와 felt('펠트', 과거형)가 아니에요. Did 뒤에는 동사원형 feel이에요.",
            },
            {
              type: 'choice',
              prompt: "'평소에 수 산책시켜?'에 맞는 문장은?",
              options: [
                'Do you walk Sue?',
                'Will you walk Sue?',
                'Are you walk Sue?',
                'Do you walking Sue?',
              ],
              answer: 0,
              explain: "평소에 하는 습관을 물을 때는 Do you ~?를 써요. Do you walk Sue?는 '평소에 수 산책시켜?'예요. Will you walk Sue?라고 하면 '수 산책시킬 거야?' 하고 앞으로 할 일을 묻는 말이 돼요.",
            },
            {
              type: 'choice',
              prompt: "'오늘 수 산책시킬 거야?'에 맞는 문장은?",
              options: [
                'Will you walk Sue today?',
                'Do you walk Sue today?',
                'Will you walking Sue today?',
                'Will you walk Sue tomorrow?',
              ],
              answer: 0,
              explain: "앞으로 할 일이나 부탁을 물을 때는 Will you ~?를 써요. Will you walk Sue today?는 '오늘 수 산책시킬 거야?'예요. Do you walk Sue today?는 '평소에 오늘 수 산책시켜?'가 돼서 어색해요. will 뒤에는 동사원형 walk를 써요.",
            },
            {
              type: 'blank',
              sentence: '___ you walk Sue?',
              ko: '평소에 수 산책시켜?',
              options: ['Do', 'Will', 'Are', 'Did'],
              answer: 0,
              explain: "평소 습관을 묻는 말이라 Do를 써요. Will you walk Sue?라고 하면 '앞으로 산책시킬 거야?' 하고 시점이 달라져요.",
            },
            {
              type: 'type',
              prompt: "'평소에 수 산책시켜?'를 직접 써 보세요. 평소 습관은 Do you로 물어요.",
              ko: '평소에 수 산책시켜?',
              answer: 'Do you walk Sue?',
              hint: 'Do you walk Sue · 4단어',
              tts: 'Do you walk Sue?',
              tip: "w-a-l-k. 평소 습관은 Do you ~?, walk는 '와크'로 써요.",
            },
            {
              type: 'type',
              prompt: "'오늘 수 산책시킬 거야?'를 직접 써 보세요. 앞으로 할 일은 Will you로 물어요.",
              ko: '오늘 수 산책시킬 거야?',
              answer: 'Will you walk Sue today?',
              hint: 'Will you walk Sue today · 5단어',
              tts: 'Will you walk Sue today?',
              tip: "Will you + 동사원형이에요. today는 맨 끝에 붙여요.",
            },
            { type: 'shadow', en: 'Do you walk Sue?', ko: '평소에 수 산책시켜?', pron: "Do you는 '두 유'로 붙여서, walk는 '와크', Sue는 '수'." },
            { type: 'shadow', en: 'Will you walk Sue today?', ko: '오늘 수 산책시킬 거야?', pron: "Will you는 '윌 유'로 붙여서, walk는 '와크', today는 '투데이'." },
            {
              type: 'choice',
              prompt: "'나 좀 도와줄래?'라는 부탁에 맞는 문장은?",
              options: [
                'Will you help me?',
                'Do you help me?',
                'Are you help me?',
                'Will you helping me?',
              ],
              answer: 0,
              explain: "지금 해 달라는 부탁이라 Will you help me?예요. Do you help me?는 '평소에 나를 도와줘?'라는 습관을 묻는 말이 돼요. will 뒤에는 동사원형 help를 써요.",
            },
          ],
        },
      ],
    },
    {
      id: 'ai-1221',
      date: '2026-12-21',
      title: '12월 21일 · 9시 통화·우울한 아침·아직 침대·올레 16코스 3시간·월요일 계획',
      subtitle: "I'm tired this morning · It's a gloomy day · I got up at 2:30 · I haven't walked Sue yet · It's a cloudy day · My mood is gray · It's gray · I don't have any plans today · I am still in bed · It took three hours",
      emoji: '☁️',
      color: 'sky',
      custom: true,
      lessons: [
        {
          id: 'ai-1221-l1',
          title: '9시 통화 · 우울한 아침, 아직 침대, 올레 3시간',
          emoji: '☁️',
          intro: "월요일 아침 9시 통화에서 피곤한 아침, 우중충한 날씨, 새벽 2시 반 기상, 아직 안 시킨 수 산책, 구름 낀 날, 회색 같은 기분, 오늘 계획 없음, 아직 침대 안, 어제 올레 16코스 산책이 3시간 걸린 이야기까지 나눴어요. 통화에서 gloomy를 'grumpy(그럼피)'로 알아듣고 짚어 드렸다가, 이어서 '그루미 데이'라고 하신 걸 보니 말하려던 말은 gloomy(글루미, 우중충한)였어요. I got up. 2:30.은 시간 앞에 at을 넣어 I got up at 2:30.으로, I walk to yet.은 I haven't walked Sue yet.으로, It's a cloud day.는 It's a cloudy day.로, I don't do anything.은 I don't have any plans today.로, I am in the bed. Yet.은 I am still in bed.로, It was 3 hours.는 It took three hours.로 다듬었어요.",
          phrases: [
            { en: "I'm tired this morning.", ko: '오늘 아침 피곤해요.', pron: "I'm tired는 '아임 타이어드'로 붙여서, this morning은 '디스 모닝'." },
            { en: "It's a gloomy day.", ko: '날씨가 우중충해요.', pron: "gloomy는 '글루미'로 oo를 길게 '우'. grumpy('그럼피', 짜증난)와 헷갈리지 않게. It's a는 '이츠 어'로 붙여서." },
            { en: 'I got up at 2:30.', ko: '2시 반에 일어났어요.', pron: "got up은 '갓 업'으로 붙여서, at 2:30은 '앳 투 써티'. 시간 앞에 at을 꼭 넣어요." },
            { en: "I haven't walked Sue yet.", ko: '아직 수 산책을 안 시켰어요.', pron: "haven't는 '해븐트', walked는 '웍트', Sue는 '수', yet은 '옛'. yet은 문장 맨 끝에." },
            { en: "It's a cloudy day.", ko: '구름 낀 날이에요.', pron: "cloudy는 '클라우디'로 두 음절, day는 '데이'. a cloudy day로 붙여서." },
            { en: 'My mood is gray.', ko: '오늘 기분은 회색이에요.', pron: "mood는 '무드', gray는 '그레이'. My mood is는 '마이 무드 이즈'." },
            { en: "It's gray.", ko: '오늘 기분은 회색이에요.', pron: "It's gray는 '이츠 그레이'로 붙여서." },
            { en: "I don't have any plans today.", ko: '오늘은 별 계획이 없어요.', pron: "don't have는 '돈트 해브', any plans는 '애니 플랜즈'로 붙여서, today는 '투데이'." },
            { en: 'I am still in bed.', ko: '아직 침대 안에 있어요.', pron: "still은 '스틸', in bed는 '인 베드'로 붙여서. in bed에는 the를 붙이지 않아요." },
            { en: 'It took three hours.', ko: '3시간 걸렸어요.', pron: "took은 '투크', three hours는 '쓰리 아워즈'로 붙여서." },
          ],
          notes: [
            {
              "en": "I'm tired this morning.",
              "ko": "오늘 아침 피곤해요.",
              "tip": "통화에서 Are you tired this morning, or do you feel good?라고 묻자 I'm tired. This morning.이라고 답하셨어요. tired는 '피곤한'이라는 형용사라 I'm을 꼭 붙여요. this morning 앞에는 in을 쓰지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "It's a gloomy day.",
              "ko": "날씨가 우중충해요.",
              "tip": "통화에서 '그루미 데이'라고 하셨던 gloomy day예요. gloomy는 날씨나 분위기가 우중충한 것이고, grumpy는 사람이 짜증내고 투덜대는 거예요. day 앞에는 a를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "'gloomy'와 'grumpy'의 차이는?",
              "ko": "",
              "tip": "통화에서 'Groomy'라고 하셔서 제가 grumpy('그럼피')로 알아듣고 고쳤는데, 이어서 '그루미 데이'라고 하신 걸 보니 말하려던 말은 gloomy day였어요. gloomy('글루미')는 날씨·분위기가 우중충한, grumpy('그럼피')는 사람이 짜증나고 투덜대는 거예요.",
              "koreanAnswer": "gloomy는 날씨·분위기가 우중충한, grumpy는 사람이 짜증난"
            },
            {
              "en": "I got up at 2:30.",
              "ko": "2시 반에 일어났어요.",
              "tip": "통화에서 I got up. 2:30.이라고 하셨는데, 시간 앞에는 at을 꼭 넣어요. 오늘 일어난 일이라 과거형 got을 써서 I got up at 2:30.이에요. 2:30은 'two thirty'라고 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I haven't walked Sue yet.",
              "ko": "아직 수 산책을 안 시켰어요.",
              "tip": "통화에서 'I walk to yet.'이라고 하셔서 'Did you already walk with Sue today?'라고 다시 묻자 I didn't.이라고 답하셨어요. '아직 ~하지 않았다'는 I haven't walked Sue yet.이고, I didn't walk Sue yet.이라고도 해요. yet은 '아직'이라는 뜻으로 문장 맨 끝에 와요.",
              "koreanAnswer": ""
            },
            {
              "en": "'yet'과 'still'의 차이는?",
              "ko": "",
              "tip": "통화에서 I am in the bed. Yet.이라고 하셔서 '아직 침대에 있어요'는 still을 써서 I am still in bed.라고 고쳐 드렸어요. yet은 I haven't walked Sue yet.처럼 '아직 ~안 했다'고 부정문 끝에 쓰고, still은 '아직도 ~하고 있다'고 be동사 뒤에 써요.",
              "koreanAnswer": "yet은 '아직 (안 했다)'로 부정문 끝에, still은 '아직도 (하고 있다)'로 긍정문에 써요"
            },
            {
              "en": "It's a cloudy day.",
              "ko": "구름 낀 날이에요.",
              "tip": "통화에서 It's a cloud day.라고 하셨어요. '구름 낀'은 명사 cloud에 y를 붙인 형용사 cloudy이고, day 앞에는 a를 붙여요. It's a cloudy day.",
              "koreanAnswer": ""
            },
            {
              "en": "My mood is gray.",
              "ko": "오늘 기분은 회색이에요.",
              "tip": "'기분'은 mood예요. 통화에서 What color is your mood this Monday morning?이라고 묻자 It's gray.라고 하셨어요. My mood is gray.라고 해도 똑같은 뜻이에요. mood는 하나라서 is를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "It's gray.",
              "ko": "오늘 기분은 회색이에요.",
              "tip": "통화에서 What color is your mood this Monday morning?이라고 묻자 It's gray.라고 정확하게 답하셨어요. '기분이 회색이에요'를 짧게 It's gray.라고 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I don't have any plans today.",
              "ko": "오늘은 별 계획이 없어요.",
              "tip": "통화에서 What is your plan for today?라고 묻자 'I plan... I don't do anything.'이라고 하셔서 I don't have any plans today.라고 알려 드렸어요. '계획이 없다'는 have any plans예요. any는 부정문에서 some 대신 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "I am still in bed.",
              "ko": "아직 침대 안에 있어요.",
              "tip": "통화에서 'I am in the bed. Yet.'이라고 하셔서 '아직 침대 안에 있어요'는 I am still in bed.라고 고쳐 드렸어요. '아직도 ~하고 있다'는 still을 be동사 뒤에 써요. yet이 아니라 still이에요. '침대 안에'는 in bed라고 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "It took three hours.",
              "ko": "3시간 걸렸어요.",
              "tip": "어제 올레 16코스 산책이 How was your walk yesterday, on Olle sixteen?이라는 질문에 It was 3 hours.라고 답하셨어요. '3시간 걸렸어요'는 시간이 걸리다라는 동사 take의 과거형 took을 써서 It took three hours.예요. hour가 세 개라 hours로 써요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'오늘 아침 피곤해요.'에 맞는 문장은?",
              options: [
                "I'm tired this morning.",
                'I tired this morning.',
                "I'm tired in this morning.",
                "I'm tiring this morning.",
              ],
              answer: 0,
              explain: "통화에서 Are you tired this morning, or do you feel good?라고 묻자 I'm tired. This morning.이라고 답하셨어요. tired는 '피곤한'이라는 형용사라 I'm을 꼭 붙여요. this morning 앞에는 in을 쓰지 않아요.",
            },
            {
              type: 'type',
              prompt: "'오늘 아침 피곤해요.'를 직접 써 보세요. tired 앞에는 be동사가 와요.",
              ko: '오늘 아침 피곤해요.',
              answer: "I'm tired this morning.",
              accept: ['I am tired this morning.'],
              hint: "I'm tired this morning · 4단어",
              tts: "I'm tired this morning.",
              tip: "t-i-r-e-d. tired는 형용사라 I'm을 꼭 붙여요. '오늘 아침'은 this morning이에요.",
            },
            { type: 'shadow', en: "I'm tired this morning.", ko: '오늘 아침 피곤해요.', pron: "I'm tired는 '아임 타이어드'로 붙여서, this morning은 '디스 모닝'." },
            {
              type: 'choice',
              prompt: "'날씨가 우중충해요.'에 맞는 문장은?",
              options: [
                "It's a gloomy day.",
                "It's gloomy day.",
                "It's a grumpy day.",
                "It's a gloom day.",
              ],
              answer: 0,
              explain: "통화에서 '그루미 데이'라고 하셨던 gloomy day예요. gloomy는 날씨나 분위기가 우중충한 것이고, grumpy는 사람이 짜증내고 투덜대는 거예요. day 앞에는 a를 붙여요.",
            },
            {
              type: 'type',
              prompt: "'날씨가 우중충해요.'를 직접 써 보세요. gloomy는 형용사예요.",
              ko: '날씨가 우중충해요.',
              answer: "It's a gloomy day.",
              accept: ['It is a gloomy day.'],
              hint: "It's a gloomy day · 4단어",
              tts: "It's a gloomy day.",
              tip: "g-l-o-o-m-y. gloomy는 o가 두 개예요. grumpy('그럼피')와 소리가 다르게 '글루미'로 길게 말해요.",
            },
            { type: 'shadow', en: "It's a gloomy day.", ko: '날씨가 우중충해요.', pron: "gloomy는 '글루미'로 oo를 길게 '우'. It's a는 '이츠 어'로 붙여서." },
            {
              type: 'choice',
              prompt: "'2시 반에 일어났어요.'에 맞는 문장은?",
              options: [
                'I got up at 2:30.',
                'I got up on 2:30.',
                'I got up in 2:30.',
                'I get up at 2:30.',
              ],
              answer: 0,
              explain: "통화에서 I got up. 2:30.이라고 하셨는데, 시간 앞에는 at을 꼭 넣어요. 오늘 일어난 일이라 과거형 got을 써서 I got up at 2:30.이에요. 2:30은 'two thirty'라고 읽어요.",
            },
            {
              type: 'type',
              prompt: "'2시 반에 일어났어요.'를 직접 써 보세요. 시간 앞에는 at이에요.",
              ko: '2시 반에 일어났어요.',
              answer: 'I got up at 2:30.',
              accept: ['I got up at two thirty.'],
              hint: 'I got up at 2:30 · 5단어',
              tts: 'I got up at 2:30.',
              tip: "g-o-t. get의 과거형은 got이에요. 시간 앞에는 at을 넣고, 2:30은 two thirty로 읽어요.",
            },
            { type: 'shadow', en: 'I got up at 2:30.', ko: '2시 반에 일어났어요.', pron: "got up은 '갓 업'으로 붙여서, at 2:30은 '앳 투 써티'." },
            {
              type: 'choice',
              prompt: "'아직 수 산책을 안 시켰어요.'에 맞는 문장은?",
              options: [
                "I haven't walked Sue yet.",
                "I haven't walked Sue still.",
                "I haven't walk Sue yet.",
                "I don't walk Sue yet.",
              ],
              answer: 0,
              explain: "통화에서 'I walk to yet.'이라고 하셔서 'Did you already walk with Sue today?'라고 다시 묻자 I didn't.이라고 답하셨어요. '아직 ~하지 않았다'는 I haven't walked Sue yet.이고, I didn't walk Sue yet.이라고도 해요. yet은 '아직'이라는 뜻으로 문장 맨 끝에 와요.",
            },
            {
              type: 'type',
              prompt: "'아직 수 산책을 안 시켰어요.'를 직접 써 보세요. have 뒤에는 과거분사 walked가 와요.",
              ko: '아직 수 산책을 안 시켰어요.',
              answer: "I haven't walked Sue yet.",
              accept: ['I have not walked Sue yet.', "I didn't walk Sue yet."],
              hint: "I haven't walked Sue yet · 5단어",
              tts: "I haven't walked Sue yet.",
              tip: "w-a-l-k-e-d. have 뒤에는 과거분사 walked를 써요. yet은 문장 맨 끝에 붙여요.",
            },
            {
              type: 'choice',
              prompt: "'yet'과 'still'의 차이는?",
              options: [
                "yet은 '아직 (안 했다)'로 부정문 끝에, still은 '아직도 (하고 있다)'로 긍정문에 써요",
                "yet은 '아직도'로 긍정문에, still은 '아직 안'으로 부정문 끝에 써요",
                '둘 다 똑같이 쓰는 말이에요',
                'yet은 과거형에만, still은 미래형에만 써요',
              ],
              answer: 0,
              explain: "통화에서 I am in the bed. Yet.이라고 하셔서 '아직 침대에 있어요'는 still을 써서 I am still in bed.라고 고쳐 드렸어요. yet은 I haven't walked Sue yet.처럼 '아직 ~안 했다'고 부정문 끝에 쓰고, still은 '아직도 ~하고 있다'고 be동사 뒤에 써요.",
            },
            { type: 'shadow', en: "I haven't walked Sue yet.", ko: '아직 수 산책을 안 시켰어요.', pron: "haven't는 '해븐트', walked는 '웍트', Sue는 '수', yet은 '옛'." },
            {
              type: 'choice',
              prompt: "'구름 낀 날이에요.'에 맞는 문장은?",
              options: [
                "It's a cloudy day.",
                "It's cloud day.",
                "It's a cloud day.",
                "It's a clouds day.",
              ],
              answer: 0,
              explain: "통화에서 It's a cloud day.라고 하셨어요. '구름 낀'은 명사 cloud에 y를 붙인 형용사 cloudy이고, day 앞에는 a를 붙여요. It's a cloudy day.",
            },
            {
              type: 'type',
              prompt: "'구름 낀 날이에요.'를 직접 써 보세요. cloud에 y를 붙인 형용사예요.",
              ko: '구름 낀 날이에요.',
              answer: "It's a cloudy day.",
              accept: ['It is a cloudy day.'],
              hint: "It's a cloudy day · 4단어",
              tts: "It's a cloudy day.",
              tip: "c-l-o-u-d-y. cloud에 y를 붙이면 '구름 낀'이라는 형용사 cloudy가 돼요.",
            },
            { type: 'shadow', en: "It's a cloudy day.", ko: '구름 낀 날이에요.', pron: "cloudy는 '클라우디'로 두 음절, day는 '데이'." },
            {
              type: 'choice',
              prompt: "'오늘 기분은 회색이에요.'에 맞는 문장은?",
              options: [
                'My mood is gray.',
                'My mood are gray.',
                'My mood is grade.',
                'My mood gray is.',
              ],
              answer: 0,
              explain: "'기분'은 mood예요. 통화에서 What color is your mood this Monday morning?이라고 묻자 It's gray.라고 하셨어요. My mood is gray.라고 해도 똑같은 뜻이에요. mood는 하나라서 is를 써요.",
            },
            {
              type: 'type',
              prompt: "'오늘 기분은 회색이에요.'를 직접 써 보세요. '기분'은 mood예요.",
              ko: '오늘 기분은 회색이에요.',
              answer: 'My mood is gray.',
              accept: ['My mood is grey.'],
              hint: 'My mood is gray · 4단어',
              tts: 'My mood is gray.',
              tip: "m-o-o-d. '기분'은 mood예요. gray는 g-r-a-y, 영국식으로는 grey라고도 써요.",
            },
            {
              type: 'choice',
              prompt: "'기분이 회색이에요.'를 짧게 한 말은?",
              options: [
                "It's gray.",
                "It's a gray.",
                "It's grade.",
                "It's gray mood.",
              ],
              answer: 0,
              explain: "통화에서 What color is your mood this Monday morning?이라고 묻자 It's gray.라고 정확하게 답하셨어요. '기분이 회색이에요'를 짧게 It's gray.라고 해요.",
            },
            { type: 'shadow', en: "It's gray.", ko: '오늘 기분은 회색이에요.', pron: "It's gray는 '이츠 그레이'로 붙여서." },
            {
              type: 'choice',
              prompt: "'오늘은 별 계획이 없어요.'에 맞는 문장은?",
              options: [
                "I don't have any plans today.",
                "I don't have some plans today.",
                "I have not any plans today.",
                "I don't have any plan today.",
              ],
              answer: 0,
              explain: "통화에서 What is your plan for today?라고 묻자 'I plan... I don't do anything.'이라고 하셔서 I don't have any plans today.라고 알려 드렸어요. '계획이 없다'는 have any plans예요. any는 부정문에서 some 대신 써요.",
            },
            {
              type: 'assemble',
              ko: '오늘은 별 계획이 없어요.',
              en: "I don't have any plans today.",
              tip: "'없어요'는 don't have, '어떤 계획도'는 any plans예요. I have가 아니라 I don't have로 시작해요.",
              pron: "don't have는 '돈트 해브', any plans는 '애니 플랜즈'로 붙여서.",
            },
            {
              type: 'type',
              prompt: "'오늘은 별 계획이 없어요.'를 직접 써 보세요. 부정문에는 any를 써요.",
              ko: '오늘은 별 계획이 없어요.',
              answer: "I don't have any plans today.",
              accept: ['I do not have any plans today.'],
              hint: "I don't have any plans today · 6단어",
              tts: "I don't have any plans today.",
              tip: "p-l-a-n-s. 부정문에는 some이 아니라 any를 써요. plans는 복수라 s를 붙여요.",
            },
            {
              type: 'choice',
              prompt: "'아직 침대 안에 있어요.'에 맞는 문장은?",
              options: [
                'I am still in bed.',
                'I am yet in bed.',
                'I am still in the bed.',
                'I still in bed.',
              ],
              answer: 0,
              explain: "통화에서 'I am in the bed. Yet.'이라고 하셔서 '아직 침대 안에 있어요'는 I am still in bed.라고 고쳐 드렸어요. '아직도 ~하고 있다'는 still을 be동사 뒤에 써요. yet이 아니라 still이에요. '침대 안에'는 in bed라고 해요.",
            },
            {
              type: 'blank',
              sentence: 'I am ___ in bed.',
              ko: '아직 침대 안에 있어요.',
              options: ['still', 'yet', 'already', 'too'],
              answer: 0,
              explain: "still은 '아직도 ~하고 있다'는 뜻으로 be동사 뒤에 써요. yet은 부정문 끝에 와요. in bed에는 the를 붙이지 않아요.",
            },
            {
              type: 'type',
              prompt: "'아직 침대 안에 있어요.'를 직접 써 보세요. '아직도'는 still이에요.",
              ko: '아직 침대 안에 있어요.',
              answer: 'I am still in bed.',
              accept: ["I'm still in bed."],
              hint: 'I am still in bed · 5단어',
              tts: 'I am still in bed.',
              tip: "s-t-i-l-l. '아직도 ~하고 있다'는 still을 am 뒤에 써요. in bed에는 the를 붙이지 않아요.",
            },
            { type: 'shadow', en: 'I am still in bed.', ko: '아직 침대 안에 있어요.', pron: "still은 '스틸', in bed는 '인 베드'로 붙여서." },
            {
              type: 'choice',
              prompt: "'3시간 걸렸어요.'에 맞는 문장은?",
              options: [
                'It took three hours.',
                'It took three hour.',
                'It takes three hours.',
                'It taked three hours.',
              ],
              answer: 0,
              explain: "어제 올레 16코스 산책이 How was your walk yesterday, on Olle sixteen?이라는 질문에 It was 3 hours.라고 답하셨어요. '3시간 걸렸어요'는 시간이 걸리다라는 동사 take의 과거형 took을 써서 It took three hours.예요. hour가 세 개라 hours로 써요.",
            },
            {
              type: 'type',
              prompt: "'3시간 걸렸어요.'를 직접 써 보세요. take의 과거형 took을 써요.",
              ko: '3시간 걸렸어요.',
              answer: 'It took three hours.',
              accept: ['It took 3 hours.'],
              hint: 'It took three hours · 4단어',
              tts: 'It took three hours.',
              tip: "t-o-o-k. take의 과거형은 took이에요. 3시간처럼 두 시간 이상은 hours로 s를 붙여요.",
            },
            { type: 'shadow', en: 'It took three hours.', ko: '3시간 걸렸어요.', pron: "took은 '투크', three hours는 '쓰리 아워즈'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1222',
      date: '2026-12-22',
      title: '12월 22일 · rural·urban·mean 질문법·오늘은 전화하지 마',
      subtitle: "rural · urban · I live in a rural area · It's a quiet rural town · Do you prefer rural or urban life? · What does \"rural\" mean? · What do you mean · What do these words mean · He is mean · Don't call me today · Take it easy",
      emoji: '🌾',
      color: 'green',
      custom: true,
      lessons: [
        {
          id: 'ai-1222-l1',
          title: '🌾 rural · 시골의 vs urban · 도시의',
          emoji: '🌾',
          intro: "12월 22일 아침 채팅에서 \"don’t call me today\", \"thx\"라고 보내고 \"rural what’s mean\"이라고 물어보셨어요. rural은 '시골의, 농촌의'라는 뜻이고 반대말은 urban('도시의')이에요. 질문은 What does \"rural\" mean?으로 고쳐요. mean은 '~을 뜻하다'라는 일반동사라서 의문문에 is가 아니라 do/does를 써요. 이어서 \"mean is gerenel verb?\", \"and why does?\"라고 물어보셨어요. 주어(묻는 대상)가 나(I)·너(you)를 뺀 하나(3인칭 단수: he·she·it, 단어 하나)일 때는 does를 쓰고, I·you·we·they이거나 여러 개(복수)일 때는 do를 써요. \"rural\"은 단어 하나라 What does \"rural\" mean?이고 What does it mean?과 같아요. you일 때는 What do you mean?, 여러 단어일 때는 What do these words mean?이에요. 참고로 He is mean.처럼 mean이 be동사 뒤 형용사로 쓰이면 '못된, 심술궂은'이라는 뜻도 있어요. 오늘은 전화하지 말라는 Don't call me today.와 Take it easy.(편히 쉬세요.)도 담았어요.",
          phrases: [
            { en: 'rural', ko: '시골의, 농촌의', pron: "rural은 '루럴'. r이 두 번 들어가서 혀를 살짝 말며 '루-럴'처럼 읽어요. 반대말은 urban('어번', 도시의)이에요." },
            { en: 'urban', ko: '도시의', pron: "urban은 '어번'. rural('루럴', 시골의)의 반대말이에요." },
            { en: 'I live in a rural area.', ko: '나는 시골 지역에 살아요.', pron: "I live in a는 '아이 리브 인 어'로 붙여서, rural area는 '루럴 에어리어'." },
            { en: "It's a quiet rural town.", ko: '조용한 시골 마을이에요.', pron: "quiet는 '콰이엇', rural town은 '루럴 타운'으로 붙여서." },
            { en: 'Do you prefer rural or urban life?', ko: '시골 생활이 좋아요, 도시 생활이 좋아요?', pron: "prefer는 '프리퍼'로 뒤에 강세. rural or urban은 '루럴 오 어번'으로 붙여서, life는 '라이프'." },
            { en: 'What does "rural" mean?', ko: '"rural"이 무슨 뜻이에요?', pron: "What does는 '왓 더즈'로 붙여서, mean은 '민'. 채팅에서 'rural what’s mean'이라고 하신 걸 고친 문장이에요." },
            { en: "Don't call me today.", ko: '오늘은 전화하지 마.', pron: "Don't call은 '돈트 콜'로 붙여서, today는 '투데이'." },
            { en: 'Take it easy.', ko: '편히 쉬세요.', pron: "Take it은 '테이킷'으로 붙여서, easy는 '이지'." },
          ],
          notes: [
            {
              "en": "'rural'의 뜻은?",
              "ko": "",
              "tip": "12월 22일 아침 채팅에서 \"rural what’s mean\"이라고 물어보셨어요. rural은 '시골의, 농촌의'라는 뜻이에요. 반대말은 urban('도시의')이고요. r이 두 번 들어가서 혀를 살짝 말며 '루-럴'처럼 발음해요.",
              "koreanAnswer": "시골의, 농촌의"
            },
            {
              "en": "rural",
              "ko": "시골의, 농촌의",
              "tip": "r-u-r-a-l. r이 두 번 들어가요. 혀를 살짝 말며 '루-럴'처럼 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "urban",
              "ko": "도시의",
              "tip": "urban은 '어번'으로 '도시의'라는 뜻이에요. rural('루럴', 시골의)의 반대말이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I live in a rural area.",
              "ko": "나는 시골 지역에 살아요.",
              "tip": "'~에 살아요'는 I live in ~이에요. '지역'은 area라서 in a rural area예요. area 앞에는 an이 아니라 a를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "It's a quiet rural town.",
              "ko": "조용한 시골 마을이에요.",
              "tip": "quiet('콰이엇')는 '조용한', quite('콰이트')는 '꽤'라는 뜻이라 서로 다른 말이에요. town 앞에는 a를 붙여 It's a quiet rural town.이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "Do you prefer rural or urban life?",
              "ko": "시골 생활이 좋아요, 도시 생활이 좋아요?",
              "tip": "prefer는 '더 좋아하다'라는 일반동사라서 Do you로 묻고 동사원형 prefer를 써요. '생활'은 명사 life이고, '살다'라는 동사는 live('리브')라서 헷갈리지 않게 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "What does \"rural\" mean?",
              "ko": "\"rural\"이 무슨 뜻이에요?",
              "tip": "mean은 '~을 뜻하다'라는 일반동사라서 의문문에 is 대신 do/does를 써요. 주어 \"rural\"이 3인칭 단수라 does를 쓰고, does 뒤에는 동사원형 mean이 와요. 그래서 What does \"rural\" mean?이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "What do you mean?",
              "ko": "무슨 말씀이세요?",
              "tip": "채팅에서 \"mean is gerenel verb?\"라고 물어보셨는데 mean은 일반동사가 맞아요. 주어 you에는 does가 아니라 do를 써서 What do you mean?이에요. do 뒤에도 동사원형 mean을 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "mean이 일반동사일 때 의문문은 어떻게 만들어요?",
              "ko": "",
              "tip": "채팅에서 \"mean is gerenel verb?\", \"and why does?\"라고 물어보셨어요. mean은 '~을 뜻하다, 의미하다'라는 일반동사라서 의문문에 is 대신 do/does를 써요. 주어가 나(I)·너(you)를 뺀 하나(3인칭 단수: he·she·it, 단어 하나)일 때는 does를 쓰고, I·you·we·they이거나 여러 개(복수)일 때는 do를 써요. do/does 뒤에는 항상 동사원형 mean이 와요. \"rural\"은 단어 하나라 What does \"rural\" mean?(= What does it mean?)이고, you는 What do you mean?이에요.",
              "koreanAnswer": "do/does를 쓰고, 뒤에 동사원형 mean을 써요"
            },
            {
              "en": "What do these words mean?",
              "ko": "이 단어들은 무슨 뜻이에요?",
              "tip": "주어 these words가 여러 개(복수)라서 does가 아니라 do를 써요. What do these words mean?이에요. 이렇게 I·you·we·they이거나 여러 개(복수)일 때는 do, he·she·it처럼 하나일 때는 does를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "'He is mean.'의 뜻은?",
              "ko": "",
              "tip": "mean은 동사로 '~을 뜻하다'지만, He is mean.처럼 be동사 is 뒤에 오면 형용사라서 '못된, 심술궂은'이라는 뜻이에요. 동사 mean과 헷갈리지 않게 해요.",
              "koreanAnswer": "그는 못됐어요 (심술궂어요)."
            },
            {
              "en": "He is mean.",
              "ko": "그는 못됐어요.",
              "tip": "m-e-a-n. be동사 is 뒤에 형용사 mean을 쓰면 '못된, 심술궂은'이라는 뜻이에요. 동사 '~을 뜻하다'와 구별해요.",
              "koreanAnswer": ""
            },
            {
              "en": "Don't call me today.",
              "ko": "오늘은 전화하지 마.",
              "tip": "채팅에서 보내신 don’t call me today를 문장으로 다듬으면 Don't call me today.예요. 부정 명령문은 Don't + 동사원형이에요. call 뒤에는 to 없이 me를 바로 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "Take it easy.",
              "ko": "편히 쉬세요.",
              "tip": "통화에서 시중이가 마무리로 했던 말처럼, '편히 쉬세요, 무리하지 마세요'는 Take it easy.예요. '진정해, 천천히 해'와 같은 표현이에요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "'rural'의 뜻은?",
              options: ['시골의, 농촌의', '도시의', '조용한', '바쁜'],
              answer: 0,
              explain: "12월 22일 아침 채팅에서 \"rural what’s mean\"이라고 물어보셨어요. rural은 '시골의, 농촌의'라는 뜻이에요. 반대말은 urban('도시의')이고요. r이 두 번 들어가서 혀를 살짝 말며 '루-럴'처럼 발음해요.",
            },
            {
              type: 'type',
              prompt: "'시골의, 농촌의'를 영어로 직접 써 보세요. r로 시작해요.",
              ko: '시골의, 농촌의',
              answer: 'rural',
              hint: 'r로 시작 · 5글자',
              tts: 'rural',
              tip: "r-u-r-a-l. r이 두 번 들어가요. 혀를 살짝 말며 '루-럴'처럼 읽어요.",
            },
            { type: 'shadow', en: 'rural', ko: '시골의, 농촌의', pron: "r이 두 번 들어가서 혀를 살짝 말며 '루-럴'." },
            {
              type: 'choice',
              prompt: "'도시의'에 맞는 영어 단어는?",
              options: ['urban', 'rural', 'quiet', 'area'],
              answer: 0,
              explain: "urban은 '어번'으로 '도시의'라는 뜻이에요. rural('루럴', 시골의)의 반대말이에요.",
            },
            {
              type: 'type',
              prompt: "'도시의'를 영어로 직접 써 보세요. u로 시작해요.",
              ko: '도시의',
              answer: 'urban',
              hint: 'u로 시작 · 5글자',
              tts: 'urban',
              tip: "u-r-b-a-n. '어번'이라고 읽어요. rural('루럴', 시골의)의 반대말이에요.",
            },
            { type: 'shadow', en: 'urban', ko: '도시의', pron: "urban은 '어번'. r 발음을 살짝 굴려요." },
            {
              type: 'choice',
              prompt: "'나는 시골 지역에 살아요.'에 맞는 문장은?",
              options: [
                'I live in a rural area.',
                'I live at a rural area.',
                'I live in a rural areas.',
                'I live in an rural area.',
              ],
              answer: 0,
              explain: "'~에 살아요'는 I live in ~이에요. '지역'은 area라서 in a rural area예요. area 앞에는 an이 아니라 a를 써요.",
            },
            {
              type: 'type',
              prompt: "'나는 시골 지역에 살아요.'를 직접 써 보세요. '시골 지역'은 a rural area예요.",
              ko: '나는 시골 지역에 살아요.',
              answer: 'I live in a rural area.',
              hint: 'I live in a rural area · 6단어',
              tts: 'I live in a rural area.',
              tip: "a-r-e-a. '지역'은 area예요. live in a rural area처럼 in을 꼭 넣어요.",
            },
            { type: 'shadow', en: 'I live in a rural area.', ko: '나는 시골 지역에 살아요.', pron: "I live in a는 '아이 리브 인 어'로 붙여서, rural area는 '루럴 에어리어'." },
            {
              type: 'choice',
              prompt: "'조용한 시골 마을이에요.'에 맞는 문장은?",
              options: [
                "It's a quiet rural town.",
                "It's a quite rural town.",
                "It's quiet rural town.",
                "It's quiet a rural town.",
              ],
              answer: 0,
              explain: "quiet('콰이엇')는 '조용한', quite('콰이트')는 '꽤'라는 뜻이라 서로 다른 말이에요. town 앞에는 a를 붙여 It's a quiet rural town.이에요.",
            },
            {
              type: 'type',
              prompt: "'조용한 시골 마을이에요.'를 직접 써 보세요. quiet는 '조용한'이에요.",
              ko: '조용한 시골 마을이에요.',
              answer: "It's a quiet rural town.",
              accept: ['It is a quiet rural town.'],
              hint: "It's a quiet rural town · 5단어",
              tts: "It's a quiet rural town.",
              tip: "q-u-i-e-t. quiet는 '콰이엇'으로 조용한이에요. quite('콰이트', 꽤)와 헷갈리지 않게 해요.",
            },
            { type: 'shadow', en: "It's a quiet rural town.", ko: '조용한 시골 마을이에요.', pron: "quiet는 '콰이엇', rural town은 '루럴 타운'." },
            {
              type: 'choice',
              prompt: "'시골 생활이 좋아요, 도시 생활이 좋아요?'에 맞는 문장은?",
              options: [
                'Do you prefer rural or urban life?',
                'Are you prefer rural or urban life?',
                'Do you prefer rural or urban live?',
                'Do you prefer rural or urban lives?',
              ],
              answer: 0,
              explain: "prefer는 '더 좋아하다'라는 일반동사라서 Do you로 묻고 동사원형 prefer를 써요. '생활'은 명사 life이고, '살다'라는 동사는 live('리브')라서 헷갈리지 않게 해요.",
            },
            {
              type: 'type',
              prompt: "'시골 생활이 좋아요, 도시 생활이 좋아요?'를 직접 써 보세요. prefer는 일반동사예요.",
              ko: '시골 생활이 좋아요, 도시 생활이 좋아요?',
              answer: 'Do you prefer rural or urban life?',
              hint: 'Do you prefer rural or urban life · 7단어',
              tts: 'Do you prefer rural or urban life?',
              tip: "p-r-e-f-e-r. prefer는 '더 좋아하다'라는 일반동사라서 Do you로 물어요. '생활'은 life예요.",
            },
            { type: 'shadow', en: 'Do you prefer rural or urban life?', ko: '시골 생활이 좋아요, 도시 생활이 좋아요?', pron: "prefer는 '프리퍼'로 뒤에 강세. rural or urban은 '루럴 오 어번'으로 붙여서." },
            {
              type: 'choice',
              prompt: "채팅에서 \"rural what’s mean\"이라고 물어보셨어요. 바르게 고친 질문은?",
              options: [
                'What does "rural" mean?',
                'What is "rural" mean?',
                'What do "rural" mean?',
                'What does "rural" means?',
              ],
              answer: 0,
              explain: "mean은 '~을 뜻하다'라는 일반동사라서 의문문에 is 대신 do/does를 써요. 주어 \"rural\"이 3인칭 단수라 does를 쓰고, does 뒤에는 동사원형 mean이 와요. 그래서 What does \"rural\" mean?이에요.",
            },
            {
              type: 'type',
              prompt: "'\"rural\"이 무슨 뜻이에요?'를 직접 써 보세요. mean은 일반동사라서 does를 써요.",
              ko: '"rural"이 무슨 뜻이에요?',
              answer: 'What does "rural" mean?',
              accept: ['What does rural mean?'],
              hint: 'What does "rural" mean · 4단어',
              tts: 'What does "rural" mean?',
              tip: "m-e-a-n. mean은 '~을 뜻하다'라는 일반동사라서 is가 아니라 does를 써요. does 뒤에는 동사원형 mean이 와요.",
            },
            {
              type: 'type',
              prompt: "'무슨 말씀이세요?'를 직접 써 보세요. 주어가 you라서 do를 써요.",
              ko: '무슨 말씀이세요?',
              answer: 'What do you mean?',
              hint: 'What do you mean · 4단어',
              tts: 'What do you mean?',
              tip: "m-e-a-n. mean은 일반동사라서 주어 you에는 do를 써요. does는 3인칭 단수 주어에 써요.",
            },
            { type: 'shadow', en: 'What do these words mean?', ko: '이 단어들은 무슨 뜻이에요?', pron: "What do는 '왓 두'로 붙여서, these words는 '디즈 워즈', mean은 '민'." },
            {
              type: 'type',
              prompt: "'그는 못됐어요.'를 직접 써 보세요. mean을 형용사로 써요.",
              ko: '그는 못됐어요.',
              answer: 'He is mean.',
              hint: 'He is mean · 3단어',
              tts: 'He is mean.',
              tip: "m-e-a-n. be동사 is 뒤에 형용사 mean을 쓰면 '못된, 심술궂은'이라는 뜻이에요. 동사 '~을 뜻하다'와 구별해요.",
            },
            {
              type: 'choice',
              prompt: "'오늘은 전화하지 마.'에 맞는 문장은?",
              options: [
                "Don't call me today.",
                "Don't call to me today.",
                "Don't calling me today.",
                "Not call me today.",
              ],
              answer: 0,
              explain: "채팅에서 보내신 don’t call me today를 문장으로 다듬으면 Don't call me today.예요. 부정 명령문은 Don't + 동사원형이에요. call 뒤에는 to 없이 me를 바로 붙여요.",
            },
            {
              type: 'choice',
              prompt: "'편히 쉬세요.'에 맞는 문장은?",
              options: [
                'Take it easy.',
                'Take easy it.',
                'Taking it easy.',
                'Take it easily.',
              ],
              answer: 0,
              explain: "통화에서 시중이가 마무리로 했던 말처럼, '편히 쉬세요, 무리하지 마세요'는 Take it easy.예요. '진정해, 천천히 해'와 같은 표현이에요.",
            },
            {
              type: 'type',
              prompt: "'편히 쉬세요.'를 직접 써 보세요. easy로 끝나요.",
              ko: '편히 쉬세요.',
              answer: 'Take it easy.',
              hint: 'Take it easy · 3단어',
              tts: 'Take it easy.',
              tip: "e-a-s-y. easy는 그대로 easy를 써요. Take it은 '테이킷'으로 붙여 읽어요.",
            },
            { type: 'shadow', en: 'Take it easy.', ko: '편히 쉬세요.', pron: "Take it은 '테이킷'으로 붙여서, easy는 '이지'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1223',
      date: '2026-12-23',
      title: '12월 23일 · 액자 picture frame·사진 넣기·벽에 걸기',
      subtitle: 'picture frame · photo frame · frame · picture · I bought a picture frame. · Hang it on the wall. · Put the photo in the frame. · I hung it on the wall.',
      emoji: '🖼️',
      color: 'teal',
      custom: true,
      lessons: [
        {
          id: 'ai-1223-l1',
          title: '🖼️ picture frame · 액자',
          emoji: '🖼️',
          intro: "12월 23일 아침 채팅에서 \"액자가 영어로\"라고 물어보셨어요. 액자는 picture frame('픽처 프레임')이고, 줄여서 frame('프레임')이라고도 해요. 사진을 넣는 액자는 photo frame('포우토우 프레임')이라고도 하고요. 발음은 f·r·p를 특히 챙겨요. f는 윗니를 아랫입술에 대고 바람을 내보내는 소리라서, f를 빼먹으면 flame('플레임', 불꽃)이 돼요. r은 혀를 뒤로 살짝 말아 올려 '프-레임'처럼 굴려요. p는 두 입술을 닫았다가 터뜨리는 소리이고, picture는 '픽처'로 t를 거의 안 들리게 읽어요. 예문 I bought a picture frame.(액자 하나 샀어요.), Hang it on the wall.(벽에 걸어요.), Put the photo in the frame.(사진을 액자에 넣어요.)도 담았어요.",
          phrases: [
            { en: 'picture frame', ko: '액자', pron: "picture는 '픽처'(t는 거의 안 들려요), frame은 '프레임'. f는 윗니를 아랫입술에 대고 바람을 내보내며 '픽처 프레임'." },
            { en: 'photo frame', ko: '사진 액자', pron: "photo는 '포우토우'(ph는 ㅍ 소리), frame은 '프레임'. photo frame은 '포우토우 프레임'." },
            { en: 'frame', ko: '액자, 틀', pron: "frame은 '프레임'. f는 윗니를 아랫입술에 대고 바람을 내보내고, r은 혀를 뒤로 살짝 말아요. flame('플레임', 불꽃)과 헷갈리지 않게 해요." },
            { en: 'picture', ko: '사진, 그림', pron: "picture는 '픽처'. p는 두 입술을 닫았다 터뜨리고, t는 거의 안 들려요." },
            { en: 'I bought a picture frame.', ko: '액자 하나 샀어요.', pron: "I bought a는 '아이 보트 어'로 붙여서, picture frame은 '픽처 프레임'. bought는 buy의 과거형이라 '보트'로 읽어요." },
            { en: 'Hang it on the wall.', ko: '벽에 걸어요.', pron: "Hang it은 '행잇'으로 붙여서, on the wall은 '온 더 월'." },
            { en: 'Put the photo in the frame.', ko: '사진을 액자에 넣어요.', pron: "Put the는 '풋 더', photo는 '포우토우', in the frame은 '인 더 프레임'." },
            { en: 'I hung it on the wall.', ko: '벽에 걸었어요.', pron: "hung은 '헝'. hang의 과거형이에요. I hung it은 '아이 헝 잇'으로 붙여서." },
          ],
          notes: [
            {
              "en": "picture frame",
              "ko": "액자",
              "tip": "'액자'는 picture frame이라고 해요. 발음은 '픽처 프레임'이고, 줄여서 frame이라고도 해요. 사진을 넣는 액자는 photo frame이라고도 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "photo frame",
              "ko": "사진 액자",
              "tip": "사진을 넣는 액자는 photo frame이라고도 해요. photo('포우토우') 뒤에 frame('프레임')을 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "'frame'의 뜻으로 맞는 것은?",
              "ko": "",
              "tip": "frame은 '액자, 틀'이에요. picture frame을 줄여서 frame이라고도 해요. 발음은 '프레임'.",
              "koreanAnswer": "액자, 틀"
            },
            {
              "en": "frame",
              "ko": "액자, 틀",
              "tip": "frame은 '프레임'. f는 윗니를 아랫입술에 대고 바람을 내보내요. flame('플레임', 불꽃)과 헷갈리지 않게 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I bought a picture frame.",
              "ko": "액자 하나 샀어요.",
              "tip": "액자는 picture frame이에요. frame('프레임')의 f는 윗니를 아랫입술에 대고 소리 내요. flame('플레임')은 '불꽃', fame('페임')은 '명성'이라 뜻이 달라요.",
              "koreanAnswer": ""
            },
            {
              "en": "'picture'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "picture는 '픽처'라고 읽어요. t 소리는 거의 안 들려요. p는 두 입술을 닫았다가 터뜨리는 소리예요.",
              "koreanAnswer": "'픽처'"
            },
            {
              "en": "picture",
              "ko": "사진, 그림",
              "tip": "picture는 '픽처'. p는 두 입술을 닫았다 터뜨리고, t는 거의 안 들려요.",
              "koreanAnswer": ""
            },
            {
              "en": "Hang it on the wall.",
              "ko": "벽에 걸어요.",
              "tip": "'걸다'는 hang, '그것을'은 it, '벽에'는 on the wall이에요. Hang it on the wall. 순서로 말해요.",
              "koreanAnswer": ""
            },
            {
              "en": "Put the photo in the frame.",
              "ko": "사진을 액자에 넣어요.",
              "tip": "photo('포우토우')와 frame('프레임')을 잘 들어 보세요. '액자 안에'는 in the frame이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "'frame'과 'flame'의 차이는?",
              "ko": "",
              "tip": "f 다음에 r이 오면 frame('프레임', 액자·틀), l이 오면 flame('플레임', 불꽃)이에요. r은 혀를 뒤로 살짝 말고, l은 혀끝을 윗니 뒤에 붙여요.",
              "koreanAnswer": "frame은 액자·틀, flame은 불꽃"
            },
            {
              "en": "I hung it on the wall.",
              "ko": "벽에 걸었어요.",
              "tip": "hang('걸다')의 과거형은 hung이에요. hanged는 '교수형에 처하다'라는 뜻에 써요. '벽에'는 on the wall이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "'picture'의 p 발음은 어떻게 내요?",
              "ko": "",
              "tip": "p는 두 입술을 닫았다가 터뜨리는 소리예요. f는 윗니를 아랫입술에 대고 바람을 내고, r은 혀를 뒤로 살짝 말아요.",
              "koreanAnswer": "두 입술을 닫았다가 터뜨려요"
            },
            {
              "en": "'frame'의 f 발음은 어떻게 내요?",
              "ko": "",
              "tip": "f는 윗니를 아랫입술에 대고 바람을 내보내는 소리예요. frame은 '프레임'이라고 읽어요.",
              "koreanAnswer": "윗니를 아랫입술에 대고 바람을 내요"
            },
            {
              "en": "'frame'의 r 발음은 어떻게 내요?",
              "ko": "",
              "tip": "r은 혀를 뒤로 살짝 말아 올리는 소리예요. '프레임'처럼 굴려서 말해요. 혀끝을 윗니 뒤에 붙이는 건 l('플레임') 소리예요.",
              "koreanAnswer": "혀를 뒤로 살짝 말아 올려요"
            },
            {
              "en": "a picture frame",
              "ko": "",
              "tip": "'액자 하나'는 a picture frame이에요. picture는 p로 시작하는 자음 소리라 an이 아니라 a를 써요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "채팅에서 \"액자가 영어로\"라고 물어보셨어요. 가장 흔한 표현은?",
              options: ['picture frame', 'picture box', 'frame picture', 'picture wall'],
              answer: 0,
              explain: "'액자'는 picture frame이라고 해요. 발음은 '픽처 프레임'이고, 줄여서 frame이라고도 해요. 사진을 넣는 액자는 photo frame이라고도 해요.",
            },
            {
              type: 'type',
              prompt: "'액자'를 영어로 직접 써 보세요. 두 단어예요.",
              ko: '액자',
              answer: 'picture frame',
              hint: 'picture frame · 2단어',
              tts: 'picture frame',
              tip: "p-i-c-t-u-r-e f-r-a-m-e. picture는 '픽처', frame은 '프레임'. f는 윗니를 아랫입술에 대고 바람을 내보내요.",
            },
            { type: 'shadow', en: 'picture frame', ko: '액자', pron: "picture는 '픽처'(t는 거의 안 들려요), frame은 '프레임'." },
            {
              type: 'choice',
              prompt: "'사진 액자'처럼 photo를 써서 말할 때 맞는 표현은?",
              options: ['photo frame', 'photo picture', 'frame photo', 'photo framed'],
              answer: 0,
              explain: "사진을 넣는 액자는 photo frame이라고도 해요. photo('포우토우') 뒤에 frame('프레임')을 붙여요.",
            },
            {
              type: 'type',
              prompt: "'사진 액자'를 영어로 직접 써 보세요. photo로 시작해요.",
              ko: '사진 액자',
              answer: 'photo frame',
              hint: 'photo frame · 2단어',
              tts: 'photo frame',
              tip: "p-h-o-t-o f-r-a-m-e. photo의 ph는 ㅍ 소리예요. 사진 액자는 photo frame이에요.",
            },
            { type: 'shadow', en: 'photo frame', ko: '사진 액자', pron: "photo는 '포우토우', frame은 '프레임'." },
            {
              type: 'choice',
              prompt: "'frame'의 뜻으로 맞는 것은?",
              options: ['액자, 틀', '사진', '벽', '못'],
              answer: 0,
              explain: "frame은 '액자, 틀'이에요. picture frame을 줄여서 frame이라고도 해요. 발음은 '프레임'.",
            },
            {
              type: 'type',
              prompt: "'액자, 틀'을 영어로 한 단어로 써 보세요. f로 시작해요.",
              ko: '액자, 틀',
              answer: 'frame',
              hint: 'frame · 5글자',
              tts: 'frame',
              tip: "f-r-a-m-e. f는 윗니를 아랫입술에 대고 바람을 내보내요. r은 혀를 뒤로 살짝 말아 '프레임'.",
            },
            { type: 'shadow', en: 'frame', ko: '액자, 틀', pron: "frame은 '프레임'. f는 윗니를 아랫입술에 대고 바람을 내보내요. flame('플레임', 불꽃)과 헷갈리지 않게 해요." },
            {
              type: 'choice',
              prompt: "'picture'의 발음으로 가장 가까운 것은?",
              options: ["'픽처'", "'픽투레'", "'피처'", "'핏처'"],
              answer: 0,
              explain: "picture는 '픽처'라고 읽어요. t 소리는 거의 안 들려요. p는 두 입술을 닫았다가 터뜨리는 소리예요.",
            },
            {
              type: 'type',
              prompt: "'사진, 그림'을 영어로 직접 써 보세요. p로 시작해요.",
              ko: '사진, 그림',
              answer: 'picture',
              hint: 'picture · 7글자',
              tts: 'picture',
              tip: "p-i-c-t-u-r-e. picture는 '픽처'로 t를 세게 발음하지 않아요.",
            },
            { type: 'shadow', en: 'picture', ko: '사진, 그림', pron: "picture는 '픽처'. p는 두 입술을 닫았다 터뜨리고, t는 거의 안 들려요." },
            {
              type: 'choice',
              prompt: "'액자 하나 샀어요.'에 맞는 문장은?",
              options: [
                'I bought a picture frame.',
                'I buy a picture frame.',
                'I bought a picture flame.',
                'I bought picture frame.',
              ],
              answer: 0,
              explain: "채팅에서 안내한 예문이에요. bought는 buy의 과거형이라 '보트'로 읽어요. '액자 하나'라는 뜻의 a를 꼭 넣어요.",
            },
            {
              type: 'type',
              prompt: "'액자 하나 샀어요.'를 직접 써 보세요. buy의 과거형 bought를 써요.",
              ko: '액자 하나 샀어요.',
              answer: 'I bought a picture frame.',
              hint: 'I bought a picture frame · 5단어',
              tts: 'I bought a picture frame.',
              tip: "b-o-u-g-h-t. bought는 buy의 과거형이에요. gh는 소리 나지 않아 '보트'로 읽어요.",
            },
            { type: 'shadow', en: 'I bought a picture frame.', ko: '액자 하나 샀어요.', pron: "I bought a는 '아이 보트 어'로 붙여서, picture frame은 '픽처 프레임'." },
            {
              type: 'choice',
              prompt: "'벽에 걸어요.'에 맞는 문장은?",
              options: [
                'Hang it on the wall.',
                'Hang it in the wall.',
                'Hang it on wall.',
                'Hang it at the wall.',
              ],
              answer: 0,
              explain: "'벽에'는 on the wall이에요. '걸다'는 hang, '그것을'은 it이라서 Hang it on the wall.이에요.",
            },
            {
              type: 'type',
              prompt: "'벽에 걸어요.'를 직접 써 보세요. '걸다'는 hang이에요.",
              ko: '벽에 걸어요.',
              answer: 'Hang it on the wall.',
              hint: 'Hang it on the wall · 5단어',
              tts: 'Hang it on the wall.',
              tip: "h-a-n-g. hang은 '걸다'예요. 벽에는 in이 아니라 on을 써요.",
            },
            { type: 'shadow', en: 'Hang it on the wall.', ko: '벽에 걸어요.', pron: "Hang it은 '행잇'으로 붙여서, on the wall은 '온 더 월'." },
            {
              type: 'choice',
              prompt: "'사진을 액자에 넣어요.'에 맞는 문장은?",
              options: [
                'Put the photo in the frame.',
                'Put the photo on the frame.',
                'Put the photo into frame.',
                'Put the photo at the frame.',
              ],
              answer: 0,
              explain: "'~ 안에'는 in을 써서 in the frame이에요. '사진'은 the photo, '넣다'는 put이에요.",
            },
            {
              type: 'type',
              prompt: "'사진을 액자에 넣어요.'를 직접 써 보세요. '넣다'는 put이에요.",
              ko: '사진을 액자에 넣어요.',
              answer: 'Put the photo in the frame.',
              hint: 'Put the photo in the frame · 6단어',
              tts: 'Put the photo in the frame.',
              tip: "p-h-o-t-o. photo의 ph는 ㅍ 소리예요. '액자 안에'는 in the frame이에요.",
            },
            { type: 'shadow', en: 'Put the photo in the frame.', ko: '사진을 액자에 넣어요.', pron: "Put the는 '풋 더', photo는 '포우토우', in the frame은 '인 더 프레임'." },
            {
              type: 'choice',
              prompt: "'벽에 걸었어요.'에 맞는 문장은?",
              options: [
                'I hung it on the wall.',
                'I hanged it on the wall.',
                'I hang it on the wall.',
                'I hung it in the wall.',
              ],
              answer: 0,
              explain: "hang('걸다')의 과거형은 hung이에요. hanged는 '교수형에 처하다'라는 뜻에 써요. '벽에'는 on the wall이에요.",
            },
            {
              type: 'type',
              prompt: "'벽에 걸었어요.'를 직접 써 보세요. hang의 과거형 hung을 써요.",
              ko: '벽에 걸었어요.',
              answer: 'I hung it on the wall.',
              hint: 'I hung it on the wall · 6단어',
              tts: 'I hung it on the wall.',
              tip: "h-u-n-g. hang의 과거형은 hung이에요. '벽에'는 on the wall이에요.",
            },
            { type: 'shadow', en: 'I hung it on the wall.', ko: '벽에 걸었어요.', pron: "hung은 '헝'. I hung it은 '아이 헝 잇'으로 붙여서." },
          ],
        },
      ],
    },
    {
      id: 'ai-1224',
      date: '2026-12-24',
      title: '12월 24일 · 그렇게 하려고 해·have to·going to·plan to',
      subtitle: "Yes, I have to. · I have to rest. · I'm going to do that. · I plan to do that. · I need to rest. · Let's start tomorrow. · I'll take it easy today. · My stomach hurts.",
      emoji: '😴',
      color: 'purple',
      custom: true,
      lessons: [
        {
          id: 'ai-1224-l1',
          title: "😴 I'm going to do that · 그렇게 하려고 해",
          emoji: '😴',
          intro: "12월 24일 채팅에서 \"그렇게 하려고 해\"를 영어로 어떻게 말하는지 물어보셨어요. 가장 자연스러운 건 I'm going to do that.('아임 고잉 투 두 댓', 말할 때는 줄여서 '아임 거너 두 댓', 즉 I'm gonna do that.)이고, 조금 더 차분하고 정돈된 표현은 I plan to do that.이에요. 채팅에서 \"yes i have to do\"라고 보내셨을 때는 do를 빼고 Yes, I have to.(\"응, 그래야 해.\")가 자연스러워요. have to 뒤에서 앞의 동사를 줄여 말할 때는 do를 붙이지 않기 때문이에요. '쉬어야 해'는 I have to rest., '쉴 필요가 있어'는 I need to rest., '내일부터 하자'는 Let's start tomorrow., '오늘은 편하게 쉬려고 해'는 I'll take it easy today., '배가 아파요'는 My stomach hurts.예요. be going to는 이미 마음먹은 계획·의도를, plan to는 조금 더 차분한 계획을 말할 때 써요. have to는 '해프 투'처럼 v를 가볍게, I'm going to는 '아임 거너'처럼 붙여서 발음해요.",
          phrases: [
            { en: 'Yes, I have to.', ko: '응, 그래야 해.', pron: "Yes, I have to는 '예스 아이 해프 투'처럼 이어서 말해요. have to는 '해프 투'로 가볍게, 끝에 do는 붙이지 않아요." },
            { en: 'I have to rest.', ko: '쉬어야 해.', pron: "have to는 '해프 투'(v가 f처럼 가볍게), rest는 '레스트'. I have to는 '아이 해프 투'로 이어서." },
            { en: "I'm going to do that.", ko: '그렇게 하려고 해.', pron: "I'm going to는 '아임 고잉 투', 빠르게 말하면 '아임 거너'(gonna). do that은 '두 댓'." },
            { en: 'I plan to do that.', ko: '그렇게 할 계획이야.', pron: "plan은 '플랜', I plan to는 '아이 플랜 투', do that은 '두 댓'." },
            { en: 'I need to rest.', ko: '쉴 필요가 있어.', pron: "need to는 '니드 투', rest는 '레스트'. I need to는 '아이 니드 투'로 이어서." },
            { en: "Let's start tomorrow.", ko: '내일부터 하자.', pron: "Let's는 '렛츠', start는 '스타트', tomorrow는 '투마로우'. 두 번째 o는 약하게 '어'에 가까워요." },
            { en: "I'll take it easy today.", ko: '오늘은 편하게 쉬려고 해.', pron: "I'll은 '아일', take it easy는 '테이킷 이지'로 붙여서, today는 '투데이'." },
            { en: 'My stomach hurts.', ko: '배가 아파요.', pron: "stomach는 '스터맥'(ch가 ㅋ 소리), hurts는 '허츠'. My stomach은 '마이 스터맥'." },
          ],
          notes: [
            {
              "en": "I'm going to do that.",
              "ko": "그렇게 하려고 해.",
              "tip": "'그렇게 하려고 해'는 I'm going to do that.이에요. be동사 am을 빼먹지 않고, going to 뒤에는 동사원형 do가 와요. 말할 때는 I'm gonna do that.('아임 거너 두 댓')으로 줄여서 자주 말해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm gonna do that.",
              "ko": "",
              "tip": "going to는 말할 때 gonna('거너')로 자주 줄어요. 글로 쓸 때는 I'm going to do that.처럼 원래대로 쓰는 게 좋아요.",
              "koreanAnswer": ""
            },
            {
              "en": "I plan to do that.",
              "ko": "그렇게 할 계획이야.",
              "tip": "plan to 다음에는 동사원형이 와요. 그래서 I plan to do that.이에요. plan만 쓰지 말고 to를 꼭 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I'm going to do that.\"과 \"I plan to do that.\"의 느낌 차이는?",
              "ko": "",
              "tip": "be going to는 이미 마음먹은 일이나 의도를 말할 때, plan to는 미리 정해 둔 계획을 차분하게 말할 때 써요. 둘 다 to 뒤에 동사원형이 와요.",
              "koreanAnswer": "going to는 이미 마음먹은 의도·계획, plan to는 조금 더 차분한 계획"
            },
            {
              "en": "Yes, I have to.",
              "ko": "응, 그래야 해.",
              "tip": "앞의 동사를 줄여서 말할 때는 do를 붙이지 않아요. '응, 그래야 해'는 Yes, I have to.예요. do를 꼭 쓰고 싶다면 Yes, I have to do it.처럼 뒤에 목적어를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Yes, I have to do.\"가 어색한 이유는?",
              "ko": "",
              "tip": "have to만 남기고 앞의 동사를 줄일 때는 do를 넣지 않아요. 그래서 '응, 그래야 해'는 Yes, I have to.가 자연스러워요. Yes, I have to rest.처럼 동사를 그대로 쓰는 것도 괜찮아요.",
              "koreanAnswer": "have to 뒤에서 앞의 동사를 생략할 때는 do를 붙이지 않아요"
            },
            {
              "en": "\"have to\"의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "have to는 붙여서 말하면 v가 f 소리처럼 가볍게 들려 '해프 투'처럼 발음해요. t도 부드럽게 내요.",
              "koreanAnswer": "'해프 투' — v가 f처럼 가볍게 들려요"
            },
            {
              "en": "I have to rest.",
              "ko": "쉬어야 해.",
              "tip": "have to는 '해프 투'(v가 f처럼 가볍게), rest는 '레스트'. I have to는 '아이 해프 투'로 이어서.",
              "koreanAnswer": ""
            },
            {
              "en": "I need to rest.",
              "ko": "쉴 필요가 있어.",
              "tip": "n-e-e-d. need to 다음에 동사원형 rest가 와요. need to는 '니드 투'라고 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I have to rest.\"와 \"I need to rest.\"의 느낌 차이로 맞는 것은?",
              "ko": "",
              "tip": "I have to rest.는 '꼭 쉬어야 해'처럼 해야 한다는 느낌이고, I need to rest.는 '쉴 필요가 있어'처럼 필요에 더 가까워요. 둘 다 to 다음에 동사원형이 와요.",
              "koreanAnswer": "have to는 꼭 해야 한다는 느낌, need to는 필요해서 해야 한다는 느낌"
            },
            {
              "en": "Let's start tomorrow.",
              "ko": "내일부터 하자.",
              "tip": "Let's 다음에는 동사원형이 와요. '내일부터 하자'는 Let's start tomorrow.예요. 시작하는 날을 말할 때 tomorrow만으로 충분해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'll take it easy today.",
              "ko": "오늘은 편하게 쉬려고 해.",
              "tip": "'편하게'는 take it easy가 한 덩어리 표현이라 easy를 써요. easily는 '쉽게'라는 뜻의 부사예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'take it easy'의 뜻으로 맞는 것은?",
              "ko": "",
              "tip": "take it easy는 '무리하지 않고 편하게 쉬다, 서두르지 않다'예요. I'll take it easy today.는 '오늘은 편하게 쉬려고 해'예요.",
              "koreanAnswer": "무리하지 않고 편하게 쉬다"
            },
            {
              "en": "My stomach hurts.",
              "ko": "배가 아파요.",
              "tip": "stomach는 '배, 위'예요. '아프다'는 hurt이고, 배 하나가 아플 때는 hurts처럼 s를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "'stomach'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "stomach는 '스터맥'이라고 읽어요. ch가 ㅋ 소리라서 '스터마치'가 아니에요.",
              "koreanAnswer": "'스터맥'"
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "채팅에서 \"그렇게 하려고 해\"를 영어로 물어보셨어요. 가장 자연스러운 문장은?",
              options: ["I'm going to do that.", "I'm going to do it that.", "I'm going do that.", "I going to do that."],
              answer: 0,
              explain: "'그렇게 하려고 해'는 I'm going to do that.이에요. be동사 am을 빼먹지 않고, going to 뒤에는 동사원형 do가 와요. 말할 때는 I'm gonna do that.('아임 거너 두 댓')으로 줄여서 자주 말해요.",
            },
            {
              type: 'type',
              prompt: "'그렇게 하려고 해.'를 직접 써 보세요. be going to를 써요. gonna처럼 줄여 써도 정답이에요.",
              ko: '그렇게 하려고 해.',
              answer: "I'm going to do that.",
              hint: "I'm going to do that · 5단어 (gonna로 줄여도 정답)",
              tts: "I'm going to do that.",
              tip: "am을 줄인 I'm을 잊지 마세요. going to 다음에는 동사원형 do가 와요. 정식 형태는 I'm going to do that.이고, 말할 때 쓰는 I'm gonna do that.도 정답으로 인정돼요.",
            },
            { type: 'shadow', en: "I'm going to do that.", ko: '그렇게 하려고 해.', pron: "I'm going to는 '아임 고잉 투', 빠르게 말하면 '아임 거너'(gonna). do that은 '두 댓'." },
            {
              type: 'choice',
              prompt: "'그렇게 할 계획이야.'처럼 조금 더 차분하고 정돈된 표현은?",
              options: ['I plan to do that.', 'I plan do that.', 'I planning to do that.', 'I plan to doing that.'],
              answer: 0,
              explain: "plan to 다음에는 동사원형이 와요. 그래서 I plan to do that.이에요. plan만 쓰지 말고 to를 꼭 붙여요.",
            },
            {
              type: 'type',
              prompt: "'그렇게 할 계획이야.'를 직접 써 보세요. plan을 써요.",
              ko: '그렇게 할 계획이야.',
              answer: 'I plan to do that.',
              hint: 'I plan to do that · 5단어',
              tts: 'I plan to do that.',
              tip: "p-l-a-n. plan to do는 '할 계획이다'예요. to 뒤에 동사원형 do가 와요.",
            },
            { type: 'shadow', en: 'I plan to do that.', ko: '그렇게 할 계획이야.', pron: "plan은 '플랜', I plan to는 '아이 플랜 투', do that은 '두 댓'." },
            {
              type: 'choice',
              prompt: "채팅에서 \"yes i have to do\"라고 보내셨는데, 자연스럽게 고치면?",
              options: ['Yes, I have to.', 'Yes, I have to do.', 'Yes, I have do.', 'Yes, I have to doing.'],
              answer: 0,
              explain: "앞의 동사를 줄여서 말할 때는 do를 붙이지 않아요. '응, 그래야 해'는 Yes, I have to.예요. do를 꼭 쓰고 싶다면 Yes, I have to do it.처럼 뒤에 목적어를 붙여요.",
            },
            {
              type: 'type',
              prompt: "'응, 그래야 해.'를 직접 써 보세요. do는 붙이지 않아요.",
              ko: '응, 그래야 해.',
              answer: 'Yes, I have to.',
              hint: 'Yes, I have to · 4단어',
              tts: 'Yes, I have to.',
              tip: "have to 뒤에 do를 붙이지 않아요. '해프 투'로 가볍게 읽어요.",
            },
            { type: 'shadow', en: 'Yes, I have to.', ko: '응, 그래야 해.', pron: "Yes, I have to는 '예스 아이 해프 투'처럼 이어서 말해요. have to는 '해프 투'로 가볍게, 끝에 do는 붙이지 않아요." },
            {
              type: 'choice',
              prompt: "'쉬어야 해.'에 맞는 문장은?",
              options: ['I have to rest.', 'I have rest.', 'I have to resting.', 'I have to rested.'],
              answer: 0,
              explain: "have to 다음에는 동사원형이 와요. rest는 동사원형이라 I have to rest.예요.",
            },
            {
              type: 'type',
              prompt: "'쉬어야 해.'를 직접 써 보세요. have to를 써요.",
              ko: '쉬어야 해.',
              answer: 'I have to rest.',
              hint: 'I have to rest · 4단어',
              tts: 'I have to rest.',
              tip: "r-e-s-t. have to 다음에는 동사원형 rest가 와요. '해프 투 레스트'로 이어서 말해요.",
            },
            { type: 'shadow', en: 'I have to rest.', ko: '쉬어야 해.', pron: "have to는 '해프 투'(v가 f처럼 가볍게), rest는 '레스트'. I have to는 '아이 해프 투'로 이어서." },
            {
              type: 'choice',
              prompt: "'쉴 필요가 있어.'에 가까운 문장은?",
              options: ['I need to rest.', 'I need rest to.', 'I need to resting.', 'I need you rest.'],
              answer: 0,
              explain: "need to는 '~할 필요가 있어'예요. need to 다음에는 동사원형 rest가 와요.",
            },
            {
              type: 'type',
              prompt: "'쉴 필요가 있어.'를 직접 써 보세요. need를 써요.",
              ko: '쉴 필요가 있어.',
              answer: 'I need to rest.',
              hint: 'I need to rest · 4단어',
              tts: 'I need to rest.',
              tip: "n-e-e-d. need to 다음에 동사원형 rest가 와요. need to는 '니드 투'라고 읽어요.",
            },
            { type: 'shadow', en: 'I need to rest.', ko: '쉴 필요가 있어.', pron: "need to는 '니드 투', rest는 '레스트'. I need to는 '아이 니드 투'로 이어서." },
            {
              type: 'choice',
              prompt: "'내일부터 하자.'에 맞는 문장은?",
              options: ["Let's start tomorrow.", "Let's start at tomorrow.", "Let's starting tomorrow.", "Let start tomorrow."],
              answer: 0,
              explain: "Let's 다음에는 동사원형이 와요. '내일부터 하자'는 Let's start tomorrow.예요. 시작하는 날을 말할 때 tomorrow만으로 충분해요.",
            },
            {
              type: 'type',
              prompt: "'내일부터 하자.'를 직접 써 보세요. Let's로 시작해요.",
              ko: '내일부터 하자.',
              answer: "Let's start tomorrow.",
              hint: "Let's start tomorrow · 3단어",
              tts: "Let's start tomorrow.",
              tip: "Let's 다음에는 동사원형 start가 와요. tomorrow는 '투마로우'예요.",
            },
            { type: 'shadow', en: "Let's start tomorrow.", ko: '내일부터 하자.', pron: "Let's는 '렛츠', start는 '스타트', tomorrow는 '투마로우'. 두 번째 o는 약하게 '어'에 가까워요." },
            {
              type: 'choice',
              prompt: "'오늘은 편하게 쉬려고 해.'에 맞는 문장은?",
              options: ["I'll take it easy today.", "I'll take easy today.", "I'll take it easy at today.", "I take it easy will today."],
              answer: 0,
              explain: "'편하게 쉬다, 무리하지 않다'는 take it easy예요. it을 빼먹지 말고, '오늘'은 today라고 해요.",
            },
            {
              type: 'type',
              prompt: "'오늘은 편하게 쉬려고 해.'를 직접 써 보세요. take it easy를 써요.",
              ko: '오늘은 편하게 쉬려고 해.',
              answer: "I'll take it easy today.",
              hint: "I'll take it easy today · 5단어",
              tts: "I'll take it easy today.",
              tip: "I'll은 I will을 줄인 말이에요. take it easy는 '편하게 쉬다'라는 하나의 표현이에요.",
            },
            { type: 'shadow', en: "I'll take it easy today.", ko: '오늘은 편하게 쉬려고 해.', pron: "I'll은 '아일', take it easy는 '테이킷 이지'로 붙여서, today는 '투데이'." },
            {
              type: 'choice',
              prompt: "'배가 아파요.'에 맞는 문장은?",
              options: ['My stomach hurts.', 'My stomach hurt.', 'My stomach is hurts.', 'My stomach have hurts.'],
              answer: 0,
              explain: "stomach는 '배, 위'예요. '아프다'는 hurt이고, 배 하나가 아플 때는 hurts처럼 s를 붙여요.",
            },
            {
              type: 'type',
              prompt: "'배가 아파요.'를 직접 써 보세요. stomach를 써요.",
              ko: '배가 아파요.',
              answer: 'My stomach hurts.',
              hint: 'My stomach hurts · 3단어',
              tts: 'My stomach hurts.',
              tip: "s-t-o-m-a-c-h. stomach는 '스터맥'으로 읽어요. 주어가 하나라서 hurts예요.",
            },
            { type: 'shadow', en: 'My stomach hurts.', ko: '배가 아파요.', pron: "stomach는 '스터맥'(ch가 ㅋ 소리), hurts는 '허츠'. My stomach은 '마이 스터맥'." },
          ],
        },
      ],
    },
    {
      id: 'ai-1225',
      date: '2026-12-25',
      title: "12월 25일 · a dog I rescued·prefer sad movies·what you recommended·I had to vacuum·Buenas noches·Taiwanese food·I found a flower·Ohayō",
      subtitle: "I rescued a dog. · I'm going to meet Boksoon, a dog I rescued. · Do you want to meditate today, or rest? · I didn't understand that sentence. · I didn't do anything yesterday. · I had breakfast. · I always have apples, bread, peanut butter, and coffee. · I like snow, and my dog likes it too. · Por favor. · I watched two episodes so far. · I prefer sad movies. · Sad movies make me cry. · What is the movie about? · When I feel happy, I listen to gloomy music. · I don't remember the title. · I like a peaceful place. · Can you use easier sentences? · But I did so badly, right? · Sumimasen. · I know what I like. · So-so. · I had what you recommended. · I ate what you recommended. · I ordered what you recommended. · I got it right! · I was right! · I guessed right! · Sorry, I didn't hear that. · Slowly, please. · I found a cat on the street. · I didn't clean my room yesterday. · I had to vacuum. · I liked what you said. · I drank coffee. · I prefer peaceful places. · Two or three cups so far. · Buenas noches. · I think I can hear you. · I had lunch outside. · Taiwanese food was good. · I prefer Korean food. · I don't have one. · I like salty snacks. · I'm not gonna do anything. · I don't have to work. · I found a flower. · Ohayō gozaimasu.",
      emoji: '🎄',
      color: 'green',
      custom: true,
      lessons: [
        {
          id: 'ai-1225-l1',
          title: "🎄 a dog I rescued · I didn't do anything",
          emoji: '🎄',
          intro: "12월 25일 성탄절 오전 8시 영어 통화에서 나눈 표현을 모았어요. 오늘 계획을 말할 때 I rescued dog.라고 하시자 시중이가 셀 수 있는 단수 명사 dog 앞에 a를 붙여 I rescued a dog.라고 알려 드렸어요. '내가 구조한 개'는 a dog I rescued.예요. 몰라서 되물을 때는 I didn't understand that sentence.('그 문장을 못 알아들었어요'), 어제 일은 I didn't do anything yesterday.('어제 아무것도 안 했어요')예요. didn't 뒤에는 꼭 동사 do가 와야 해요. 아침을 먹은 과거 일은 I had breakfast.('아침 먹었어요'), 평소 메뉴는 I always have apples, bread, peanut butter, and coffee.예요. 눈 이야기는 I like snow, and my dog likes it too., 스페인어로 'Please'는 Por favor.('뽀르 파보르')예요. Merry Christmas!",
          phrases: [
            { en: 'I rescued a dog.', ko: '나는 개 한 마리를 구조했어요.', pron: "rescued는 '레스큐드', a dog는 '어 도그'로 붙여서. dog는 셀 수 있는 명사라 a를 꼭 붙여요." },
            { en: "I'm going to meet Boksoon, a dog I rescued.", ko: '나는 내가 구조한 개 복순이를 만날 거야.', pron: "I'm going to는 '아임 고잉 투'(빠르면 '아임 거너'), Boksoon은 '복순', a dog I rescued는 '어 도그 아이 레스큐드'로 이어서." },
            { en: 'Do you want to meditate today, or rest?', ko: '오늘 명상할래, 아니면 쉴래?', pron: "meditate는 '메디테이트'(명상하다), rest는 '레스트'. Do you want to는 '두 유 원트 투'로 이어서." },
            { en: "I didn't understand that sentence.", ko: '나는 그 문장을 못 알아들었어요.', pron: "understand는 '언더스탠드', sentence는 '센턴스'. didn't는 '디든트'로 가볍게." },
            { en: "I didn't do anything yesterday.", ko: '나는 어제 아무것도 안 했어요.', pron: "didn't는 '디든트', do anything은 '두 애니띵'으로 붙여서, yesterday는 '예스터데이'." },
            { en: 'I had breakfast.', ko: '아침 먹었어요.', pron: "I had는 '아이 해드'로 붙여서, breakfast는 '브렉퍼스트'." },
            { en: 'I always have apples, bread, peanut butter, and coffee.', ko: '나는 항상 사과, 빵, 땅콩버터, 커피를 먹어요.', pron: "always는 '올웨이즈', apples는 '애플즈', peanut butter는 '피넛 버터'. and는 '앤'으로 약하게." },
            { en: 'I like snow, and my dog likes it too.', ko: '나는 눈이 좋아요, 우리 개도 눈을 좋아해요.', pron: "likes it too는 '라이크스 잇 투'로 붙여서. too는 '투'로 길게." },
            { en: 'Por favor.', ko: "스페인어로 '부탁합니다, 제발'.", pron: "스페인어로 '뽀르 파보르'. Please와 같은 뜻이에요." },
          ],
          notes: [
            {
              "en": "I rescued a dog.",
              "ko": "나는 개 한 마리를 구조했어요.",
              "tip": "dog는 셀 수 있는 명사라 '개 한 마리'를 말할 때 a를 붙여요. 그래서 I rescued a dog.예요. rescued는 '구조했다'라는 과거형이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "a dog I rescued",
              "ko": "",
              "tip": "'내가 구조한 개'는 a dog I rescued.예요. 명사 dog 뒤에 I rescued('내가 구조했다')를 붙여 꾸며요. 그래서 '복순이, 내가 구조한 개'는 Boksoon, a dog I rescued.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm going to meet Boksoon, a dog I rescued.",
              "ko": "나는 내가 구조한 개 복순이를 만날 거야.",
              "tip": "I'm going to는 '아임 고잉 투'(빠르면 '아임 거너'), Boksoon은 '복순', a dog I rescued는 '어 도그 아이 레스큐드'로 이어서.",
              "koreanAnswer": ""
            },
            {
              "en": "'rescue'의 뜻으로 맞는 것은?",
              "ko": "",
              "tip": "rescue는 '구조하다, 구하다'예요. 통화에서 Rescue is 구조.라고 하셨죠. 명사로 쓰면 '구조'예요.",
              "koreanAnswer": "구조하다, 구하다"
            },
            {
              "en": "meditate",
              "ko": "",
              "tip": "meditate가 동사 '명상하다'예요. 명사는 meditation이에요. 통화에서 \"Do you want to meditate today, or rest?\"라고 물었어요.",
              "koreanAnswer": ""
            },
            {
              "en": "Do you want to meditate today, or rest?",
              "ko": "오늘 명상할래, 아니면 쉴래?",
              "tip": "meditate는 '메디테이트', rest는 '레스트'. Do you want to는 '두 유 원트 투'로 이어서.",
              "koreanAnswer": ""
            },
            {
              "en": "I want to meditate today.",
              "ko": "오늘 명상하고 싶어요.",
              "tip": "m-e-d-i-t-a-t-e. meditate는 '메디테이트'로 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I didn't understand that sentence.",
              "ko": "나는 그 문장을 못 알아들었어요.",
              "tip": "'그 문장을 못 알아들었어요'는 I didn't understand that sentence.예요. understand는 '이해하다', sentence는 '문장'이에요. 통화에서 \"I don't know your sentence.\"라고 말하셨는데, 이보다 I didn't understand that sentence.가 훨씬 자연스러워요.",
              "koreanAnswer": ""
            },
            {
              "en": "I didn't do anything yesterday.",
              "ko": "나는 어제 아무것도 안 했어요.",
              "tip": "'어제'는 yesterday예요. today는 '오늘', tomorrow는 '내일'이에요. 부정문에서 anything을 쓰면 '아무것도'라는 뜻이 돼요.",
              "koreanAnswer": ""
            },
            {
              "en": "I had breakfast.",
              "ko": "아침 먹었어요.",
              "tip": "이미 먹은 지난 일은 have가 아니라 과거형 had를 써요. breakfast는 하나 둘로 세지 않아서 a를 붙이지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "I always have apples, bread, peanut butter, and coffee.",
              "ko": "나는 항상 사과, 빵, 땅콩버터, 커피를 먹어요.",
              "tip": "평소에 늘 먹는 것은 I always have로 시작해요. '사과'는 보통 복수로 apples, 여러 가지를 묶을 때는 마지막 앞에 and를 써요. 그래서 I always have apples, bread, peanut butter, and coffee.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'peanut butter'의 뜻은?",
              "ko": "",
              "tip": "peanut은 '땅콩', butter는 '버터'예요. 합쳐서 peanut butter는 '땅콩버터'예요.",
              "koreanAnswer": "땅콩버터"
            },
            {
              "en": "I like snow, and my dog likes it too.",
              "ko": "나는 눈이 좋아요, 우리 개도 눈을 좋아해요.",
              "tip": "'~도'는 문장 끝에 too를 붙여요. 앞에서 말한 snow는 두 번째에 it으로 받아서 I like snow, and my dog likes it too.예요. my dog는 하나라서 likes처럼 s를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "too",
              "ko": "",
              "tip": "문장 끝에 too를 붙이면 '~도'예요. to는 '~로', two는 숫자 '2'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Por favor.",
              "ko": "스페인어로 '부탁합니다, 제발'.",
              "tip": "스페인어로 '부탁합니다, 제발'은 Por favor.예요. '뽀르 파보르'라고 읽어요. 통화에서 바로 맞히셨어요!",
              "koreanAnswer": ""
            },
            {
              "en": "'Merry Christmas!'의 뜻은?",
              "ko": "",
              "tip": "Merry Christmas!는 '성탄절 축하해요!'예요. Merry는 '즐거운', Christmas는 '크리스마스(성탄절)'예요.",
              "koreanAnswer": "성탄절 축하해요! / 메리 크리스마스!"
            },
            {
              "en": "통화 마무리에서 \"I feel better. Thank you.\"라고 하셨어요. 뜻은?",
              "ko": "",
              "tip": "feel better는 '더 나아지다, 기분이 낫다'예요. I feel better. Thank you.는 '좀 나아졌어요. 고마워요.'예요.",
              "koreanAnswer": "기분이 좀 나아졌어요. 고마워요."
            },
            {
              "en": "I feel better. Thank you.",
              "ko": "기분이 좀 나아졌어요. 고마워요.",
              "tip": "feel better는 '필 베터'로 붙여서, Thank you는 '땡큐'.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "통화에서 \"I rescued dog.\"라고 하셨어요. 자연스럽게 고치면?",
              options: ['I rescued a dog.', 'I rescued dog.', 'I rescued the dog it.', 'I rescued a dogs.'],
              answer: 0,
              explain: "dog는 셀 수 있는 명사라 '개 한 마리'를 말할 때 a를 붙여요. 그래서 I rescued a dog.예요. rescued는 '구조했다'라는 과거형이에요.",
            },
            {
              type: 'type',
              prompt: "'나는 개 한 마리를 구조했어요.'를 직접 써 보세요. dog 앞에 a를 잊지 마세요.",
              ko: '나는 개 한 마리를 구조했어요.',
              answer: 'I rescued a dog.',
              hint: 'I rescued a dog · 4단어',
              tts: 'I rescued a dog.',
              tip: "r-e-s-c-u-e. rescue는 '레스큐'(구조하다), 과거형은 rescued('레스큐드'). dog는 셀 수 있는 명사라 a dog로 써요.",
            },
            { type: 'shadow', en: 'I rescued a dog.', ko: '나는 개 한 마리를 구조했어요.', pron: "rescued는 '레스큐드', a dog는 '어 도그'로 붙여서." },
            {
              type: 'type',
              prompt: "'나는 내가 구조한 개 복순이를 만날 거야.'를 직접 써 보세요. Boksoon 다음에 쉼표를 넣어요.",
              ko: '나는 내가 구조한 개 복순이를 만날 거야.',
              answer: "I'm going to meet Boksoon, a dog I rescued.",
              hint: "I'm going to meet Boksoon, a dog I rescued · 9단어",
              tts: "I'm going to meet Boksoon, a dog I rescued.",
              tip: "be going to는 '~할 거야'. meet 다음에 만나는 대상 Boksoon을 쓰고, 쉼표 뒤에 a dog I rescued로 설명을 붙여요.",
            },
            { type: 'shadow', en: "I'm going to meet Boksoon, a dog I rescued.", ko: '나는 내가 구조한 개 복순이를 만날 거야.', pron: "I'm going to는 '아임 고잉 투'(빠르면 '아임 거너'), Boksoon은 '복순', a dog I rescued는 '어 도그 아이 레스큐드'로 이어서." },
            {
              type: 'choice',
              prompt: "'오늘은 내가 구조한 개 복순이를 만날 거야.'에 가장 알맞은 문장은?",
              options: [
                "I'm going to meet Boksoon, a dog I rescued.",
                "I'm going to meet Boksoon, dog I rescued.",
                "I'm going to meet Boksoon, a dog I rescue.",
                "I'm going to meeting Boksoon, a dog I rescued.",
              ],
              answer: 0,
              explain: "going to 뒤에는 동사원형 meet이 와요. '내가 구조한 개'는 이미 구조한 일이라 과거형 rescued를 써서 a dog I rescued.예요.",
            },
            {
              type: 'choice',
              prompt: "'명상하다'를 영어 동사로 하면?",
              options: ['meditate', 'medicine', 'medal', 'meditation'],
              answer: 0,
              explain: "meditate가 동사 '명상하다'예요. 명사는 meditation이에요. 통화에서 \"Do you want to meditate today, or rest?\"라고 물었어요.",
            },
            {
              type: 'blank',
              sentence: 'Do you want to ___ today, or rest?',
              ko: '오늘 명상할래, 아니면 쉴래?',
              options: ['meditate', 'medicine', 'medal', 'meditating'],
              answer: 0,
              explain: "want to 뒤에는 동사원형이 와요. meditate는 '메디테이트', 명상하다예요.",
            },
            { type: 'shadow', en: 'Do you want to meditate today, or rest?', ko: '오늘 명상할래, 아니면 쉴래?', pron: "meditate는 '메디테이트', rest는 '레스트'. Do you want to는 '두 유 원트 투'로 이어서." },
            {
              type: 'choice',
              prompt: "통화에서 못 알아들었을 때 쓸 수 있는 문장은?",
              options: [
                "I didn't understand that sentence.",
                "I don't know your sentence.",
                "I didn't understand that word it.",
                "I don't understand sentence.",
              ],
              answer: 0,
              explain: "'그 문장을 못 알아들었어요'는 I didn't understand that sentence.예요. understand는 '이해하다', sentence는 '문장'이에요. 통화에서 \"I don't know your sentence.\"라고 말하셨는데, 이보다 I didn't understand that sentence.가 훨씬 자연스러워요.",
            },
            {
              type: 'type',
              prompt: "'그 문장을 못 알아들었어요.'를 직접 써 보세요. understand를 써요.",
              ko: '나는 그 문장을 못 알아들었어요.',
              answer: "I didn't understand that sentence.",
              hint: "I didn't understand that sentence · 5단어",
              tts: "I didn't understand that sentence.",
              tip: "u-n-d-e-r-s-t-a-n-d. didn't 뒤에는 동사원형 understand가 와요. sentence는 '센턴스'예요.",
            },
            { type: 'shadow', en: "I didn't understand that sentence.", ko: '나는 그 문장을 못 알아들었어요.', pron: "understand는 '언더스탠드', sentence는 '센턴스'. didn't는 '디든트'로 가볍게." },
            {
              type: 'choice',
              prompt: "통화에서 \"I didn't anything.\"처럼 들렸어요. 자연스럽게 고치면?",
              options: [
                "I didn't do anything yesterday.",
                "I didn't anything yesterday.",
                "I didn't did anything yesterday.",
                "I don't do anything yesterday.",
              ],
              answer: 0,
              explain: "didn't 뒤에는 꼭 동사원형이 와요. 여기서는 do가 빠지면 안 돼요. 그래서 I didn't do anything yesterday.예요.",
            },
            {
              type: 'type',
              prompt: "'나는 어제 아무것도 안 했어요.'를 직접 써 보세요. didn't 뒤에 do를 꼭 넣어요.",
              ko: '나는 어제 아무것도 안 했어요.',
              answer: "I didn't do anything yesterday.",
              hint: "I didn't do anything yesterday · 5단어",
              tts: "I didn't do anything yesterday.",
              tip: "didn't 다음에는 동사원형 do가 와요. anything은 한 단어, yesterday는 '예스터데이'예요.",
            },
            { type: 'shadow', en: "I didn't do anything yesterday.", ko: '나는 어제 아무것도 안 했어요.', pron: "didn't는 '디든트', do anything은 '두 애니띵'으로 붙여서, yesterday는 '예스터데이'." },
            {
              type: 'choice',
              prompt: "통화에서 \"I have breakfast.\"라고 하셨어요. 이미 먹은 아침을 말할 때는?",
              options: ['I had breakfast.', 'I have breakfast.', 'I had a breakfast.', 'I have a breakfast.'],
              answer: 0,
              explain: "이미 먹은 지난 일은 have가 아니라 과거형 had를 써요. breakfast는 하나 둘로 세지 않아서 a를 붙이지 않아요.",
            },
            {
              type: 'type',
              prompt: "'아침 먹었어요.'를 직접 써 보세요. had를 써요.",
              ko: '아침 먹었어요.',
              answer: 'I had breakfast.',
              hint: 'I had breakfast · 3단어',
              tts: 'I had breakfast.',
              tip: "h-a-d. have의 과거형은 had예요. breakfast는 '브렉퍼스트'.",
            },
            { type: 'shadow', en: 'I had breakfast.', ko: '아침 먹었어요.', pron: "I had는 '아이 해드'로 붙여서, breakfast는 '브렉퍼스트'." },
            {
              type: 'choice',
              prompt: "통화에서 \"I always. Apple. And bread and coffee... peanut butter.\"라고 하셨어요. 자연스러운 문장은?",
              options: [
                'I always have apples, bread, peanut butter, and coffee.',
                'I always eat apple, bread, coffee, peanut butter.',
                'I always have apple and bread and coffee and peanut butter.',
                'I always has apples, bread, peanut butter, and coffee.',
              ],
              answer: 0,
              explain: "평소에 늘 먹는 것은 I always have로 시작해요. '사과'는 보통 복수로 apples, 여러 가지를 묶을 때는 마지막 앞에 and를 써요. 그래서 I always have apples, bread, peanut butter, and coffee.예요.",
            },
            {
              type: 'type',
              prompt: "'나는 항상 사과, 빵, 땅콩버터, 커피를 먹어요.'를 직접 써 보세요. 마지막 앞에 and를 넣어요.",
              ko: '나는 항상 사과, 빵, 땅콩버터, 커피를 먹어요.',
              answer: 'I always have apples, bread, peanut butter, and coffee.',
              hint: 'I always have apples, bread, peanut butter, and coffee · 9단어',
              tts: 'I always have apples, bread, peanut butter, and coffee.',
              tip: "always는 '올웨이즈'(항상), peanut butter는 '피넛 버터'(땅콩버터). apples는 복수라 s를 붙여요.",
            },
            { type: 'shadow', en: 'I always have apples, bread, peanut butter, and coffee.', ko: '나는 항상 사과, 빵, 땅콩버터, 커피를 먹어요.', pron: "always는 '올웨이즈', apples는 '애플즈', peanut butter는 '피넛 버터'. and는 '앤'으로 약하게." },
            {
              type: 'choice',
              prompt: "통화에서 \"I like snow. And my dog, she likes snow.\"라고 하셨어요. 한 문장으로 자연스럽게 잇으면?",
              options: [
                'I like snow, and my dog likes it too.',
                'I like snow, and my dog likes snow too, and.',
                'I like snow and my dog like it too.',
                'I like snow, and my dog likes too it.',
              ],
              answer: 0,
              explain: "'~도'는 문장 끝에 too를 붙여요. 앞에서 말한 snow는 두 번째에 it으로 받아서 I like snow, and my dog likes it too.예요. my dog는 하나라서 likes처럼 s를 붙여요.",
            },
            {
              type: 'type',
              prompt: "'나는 눈이 좋아요, 우리 개도 눈을 좋아해요.'를 직접 써 보세요. too를 문장 끝에 써요.",
              ko: '나는 눈이 좋아요, 우리 개도 눈을 좋아해요.',
              answer: 'I like snow, and my dog likes it too.',
              hint: 'I like snow, and my dog likes it too · 9단어',
              tts: 'I like snow, and my dog likes it too.',
              tip: "my dog는 '우리 개'이고 하나라서 likes예요. too는 문장 맨 끝에 붙여요.",
            },
            { type: 'shadow', en: 'I like snow, and my dog likes it too.', ko: '나는 눈이 좋아요, 우리 개도 눈을 좋아해요.', pron: "likes it too는 '라이크스 잇 투'로 붙여서. too는 '투'로 길게." },
            {
              type: 'choice',
              prompt: "'~도'를 문장 끝에 붙이는 말은?",
              options: ['too', 'to', 'two', 'also it'],
              answer: 0,
              explain: "문장 끝에 too를 붙이면 '~도'예요. to는 '~로', two는 숫자 '2'예요.",
            },
            {
              type: 'choice',
              prompt: "스페인어로 'Please(부탁합니다)'는?",
              options: ['Por favor.', 'Gracias.', 'Buenos días.', 'Adiós.'],
              answer: 0,
              explain: "스페인어로 '부탁합니다, 제발'은 Por favor.예요. '뽀르 파보르'라고 읽어요. 통화에서 바로 맞히셨어요!",
            },
            { type: 'shadow', en: 'I feel better. Thank you.', ko: '기분이 좀 나아졌어요. 고마워요.', pron: "feel better는 '필 베터'로 붙여서, Thank you는 '땡큐'." },
          ],
        },
        {
          id: 'ai-1225-l2',
          title: '🎬 prefer sad movies · gloomy music · so far',
          emoji: '🎬',
          intro: "12월 25일 오전 자유주제 영어 통화(9분)에서 나눈 영화·음악·여행 이야기를 모았어요. 지금까지 두 편 봤다는 I watched two episodes so far.('so far' = 지금까지)예요. 통화에서 I watch Episode 2.라고 하셨을 때는 과거 watched와 복수 episodes로 다듬었어요. 슬픈 영화를 더 좋아한다는 I prefer sad movies.('prefer' = 더 좋아하다)와 Sad movies make me cry.예요. sad movie가 아니라 복수 movies로 s를 붙이고, 주어가 복수라 makes가 아니라 make예요. 영화 내용을 물을 때는 What is the movie about?이고, 제목이 기억 안 날 때는 subject(주제) 대신 title(제목)을 써서 I don't remember the title.이에요. 기분이 좋을 때 우울한 음악을 듣는다는 When I feel happy, I listen to gloomy music.('listen to'의 to를 꼭!), 조용하고 평화로운 곳을 좋아한다는 I like a peaceful place.예요. 더 쉬운 말로 해 달라고 할 때는 Can you use easier sentences?('easier' = 더 쉬운), '근데 나 너무 못했지?'는 But I did so badly, right?예요. did를 꾸미는 건 형용사 bad가 아니라 부사 badly! 오늘 9분 동안 영어로 수다 떠신 것만으로도 정말 잘하셨어요. 일본어 '실례합니다'는 すみません, Sumimasen.(스미마센)이에요.",
          phrases: [
            { en: 'I watched two episodes so far.', ko: '지금까지 두 편 봤어요.', pron: "watched는 '와치트', episodes는 '에피소드즈'로 붙여서. so far는 '소 파'로 이어서." },
            { en: 'I prefer sad movies.', ko: '나는 슬픈 영화를 더 좋아해요.', pron: "prefer는 '프리퍼'로 뒤에 강세. sad movies는 '새드 무비즈'." },
            { en: 'Sad movies make me cry.', ko: '슬픈 영화는 나를 울려요.', pron: "Sad movies는 '새드 무비즈', make me cry는 '메익 미 크라이'로 붙여서." },
            { en: 'What is the movie about?', ko: '그 영화는 무슨 내용이에요?', pron: "What is the는 '와릿 더'로 붙여서, about은 '어바웃'." },
            { en: 'When I feel happy, I listen to gloomy music.', ko: '기분이 좋을 때 나는 우울한 분위기의 음악을 들어요.', pron: "listen to는 '리슨 투'로 to를 꼭 붙여요. gloomy는 '글루미', music은 '뮤직'." },
            { en: "I don't remember the title.", ko: '제목이 기억 안 나요.', pron: "remember는 '리멤버', title은 '타이틀'. the를 꼭 넣어요." },
            { en: 'I like a peaceful place.', ko: '나는 조용하고 평화로운 곳을 좋아해요.', pron: "peaceful은 '피스풀'(평화로운), place는 '플레이스'." },
            { en: 'Can you use easier sentences?', ko: '더 쉬운 문장으로 말해 줄래요?', pron: "easier는 '이지어'(더 쉬운), sentences는 '센턴시즈'." },
            { en: 'But I did so badly, right?', ko: '근데 나는 너무 못했지?', pron: "did so badly는 '디드 소 배들리'로 붙여서. badly는 '배들리'(형편없이)." },
            { en: 'Sumimasen.', ko: "일본어로 '실례합니다 / 죄송합니다' (すみません).", pron: "일본어 '스미마센'. Excuse me에 해당해요." },
          ],
          notes: [
            {
              "en": "I watched two episodes so far.",
              "ko": "지금까지 두 편 봤어요.",
              "tip": "이미 본 일이라 과거형 watched를 쓰고, 두 편이라 복수 episodes로 s를 붙여요. '지금까지'는 so far예요. 그래서 I watched two episodes so far.예요. past는 '지나간'이라는 뜻이라 여기에는 안 맞아요.",
              "koreanAnswer": ""
            },
            {
              "en": "I prefer sad movies.",
              "ko": "나는 슬픈 영화를 더 좋아해요.",
              "tip": "'슬픈 영화'를 일반적으로 말할 때는 복수 movies로 s를 붙여요. prefer는 '더 좋아하다'예요. 그래서 I prefer sad movies.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'prefer'의 뜻으로 가장 알맞은 것은?",
              "ko": "",
              "tip": "prefer는 '더 좋아하다, 선호하다'예요. '프리퍼'로 읽고 뒤에 강세를 줘요.",
              "koreanAnswer": "더 좋아하다, 선호하다"
            },
            {
              "en": "Sad movies make me cry.",
              "ko": "슬픈 영화는 나를 울려요.",
              "tip": "주어 Sad movies가 복수라서 동사는 make예요. '~하게 만들다'는 make + 사람 + 동사원형이에요. 그래서 Sad movies make me cry.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "What is the movie about?",
              "ko": "그 영화는 무슨 내용이에요?",
              "tip": "the movie는 하나라서 is를 써요. What is the movie about?는 '그 영화는 무슨 내용이에요?'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Can you repeat that, please?",
              "ko": "",
              "tip": "repeat 뒤에 that을 넣어 Can you repeat that, please?라고 해요. '다시 말해 줄래요?'라는 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "When I feel happy, I listen to gloomy music.",
              "ko": "기분이 좋을 때 나는 우울한 분위기의 음악을 들어요.",
              "tip": "listen 뒤에는 꼭 to를 붙여 listen to music이에요. gloomy는 '우울한 분위기의'라는 형용사예요. 그래서 When I feel happy, I listen to gloomy music.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'gloomy'의 뜻으로 알맞은 것은?",
              "ko": "",
              "tip": "gloomy는 '글루미', '우울한·무거운 분위기의'예요. 날씨가 우중충할 때도, 음악 분위기가 어두울 때도 써요.",
              "koreanAnswer": "우울한, 무거운 분위기의"
            },
            {
              "en": "I don't remember the title.",
              "ko": "제목이 기억 안 나요.",
              "tip": "영화·노래 '제목'은 title, '주제·내용'은 subject예요. 그래서 '제목이 기억 안 나요'는 I don't remember the title.이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "title",
              "ko": "",
              "tip": "title은 '제목', subject는 '주제'예요. 헷갈리지 않게 기억해요.",
              "koreanAnswer": ""
            },
            {
              "en": "통화에서 \"I don't remember.\"라고 하셨어요. 뜻은?",
              "ko": "",
              "tip": "I don't remember.는 '기억이 안 나요'예요. 통화에서 이 문장을 정확하게 말하셨어요!",
              "koreanAnswer": "기억이 안 나요."
            },
            {
              "en": "I like a peaceful place.",
              "ko": "나는 조용하고 평화로운 곳을 좋아해요.",
              "tip": "'평화로운'은 형용사 peaceful('피스풀')이고, place 앞에는 a를 붙여요. 그래서 I like a peaceful place.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'peaceful'의 뜻으로 알맞은 것은?",
              "ko": "",
              "tip": "peaceful은 '피스풀', '평화로운·조용한'이에요. peace가 '평화'라는 명사예요.",
              "koreanAnswer": "평화로운, 조용한"
            },
            {
              "en": "Can you use easier sentences?",
              "ko": "더 쉬운 문장으로 말해 줄래요?",
              "tip": "'더 쉬운'은 비교급 easier예요. easy는 y가 i로 바뀌어 easier가 돼요. sentences는 복수라 s를 붙여요. 그래서 Can you use easier sentences?예요.",
              "koreanAnswer": ""
            },
            {
              "en": "easier",
              "ko": "",
              "tip": "easy는 y로 끝나서 y를 i로 바꾸고 -er을 붙여 easier예요. '이지어'로 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "But I did so badly, right?",
              "ko": "근데 나는 너무 못했지?",
              "tip": "did('했어요')를 꾸미는 말은 부사 badly예요. 그래서 But I did so badly, right?예요. I was really bad, right? / I didn't do well, right?라고도 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "'badly'는 어떤 품사일까요?",
              "ko": "",
              "tip": "badly는 부사라서 동사 did를 꾸며요. '형편없이, 나쁘게'라는 뜻이에요. 사람이나 상태를 말할 때는 형용사 bad를 써요.",
              "koreanAnswer": "부사 (동사 did를 꾸며요)"
            },
            {
              "en": "I didn't do well, right?",
              "ko": "",
              "tip": "'잘 못했지?'는 I didn't do well, right?예요. I was really bad, right?도 같은 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "Sumimasen. (すみません)",
              "ko": "",
              "tip": "すみません(스미마센)은 '실례합니다, 죄송합니다'예요. 통화 끝에 잘 따라 하셨어요!",
              "koreanAnswer": ""
            },
            {
              "en": "'すみません'의 뜻으로 알맞은 것은?",
              "ko": "",
              "tip": "すみません은 '실례합니다'와 '죄송합니다' 둘 다로 써요. '스미마센'이라고 읽어요.",
              "koreanAnswer": "실례합니다 / 죄송합니다"
            },
            {
              "en": "Sumimasen.",
              "ko": "일본어로 '실례합니다 / 죄송합니다' (すみません).",
              "tip": "스미마센을 잘 들어 보세요. '실례합니다, 죄송합니다'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Comrades: Almost a Love Story",
              "ko": "",
              "tip": "《첨밀밀》의 영어 제목은 Comrades: Almost a Love Story예요. Almost a love story는 '거의 사랑 이야기지만 꼭 그렇지는 않은'이라는 뜻이에요.",
              "koreanAnswer": ""
            }
          ],
          questions: [
            {
              type: 'choice',
              prompt: "통화에서 \"I watch Episode 2.\"라고 하셨어요. '지금까지 두 편 봤어요'에 맞는 문장은?",
              options: ['I watched two episodes so far.', 'I watch two episodes so far.', 'I watched two episodes past.', 'I watched two episode so far.'],
              answer: 0,
              explain: "이미 본 일이라 과거형 watched를 쓰고, 두 편이라 복수 episodes로 s를 붙여요. '지금까지'는 so far예요. 그래서 I watched two episodes so far.예요. past는 '지나간'이라는 뜻이라 여기에는 안 맞아요.",
            },
            {
              type: 'type',
              prompt: "'지금까지 두 편 봤어요.'를 직접 써 보세요. 문장 끝에 so far를 붙여요.",
              ko: '지금까지 두 편 봤어요.',
              answer: 'I watched two episodes so far.',
              hint: 'I watched two episodes so far · 6단어',
              tts: 'I watched two episodes so far.',
              tip: "e-p-i-s-o-d-e-s. episodes는 '에피소드즈'. so far는 문장 맨 끝에 붙여 '지금까지'예요.",
            },
            { type: 'shadow', en: 'I watched two episodes so far.', ko: '지금까지 두 편 봤어요.', pron: "watched는 '와치트', episodes는 '에피소드즈'로 붙여서. so far는 '소 파'로 이어서." },
            {
              type: 'choice',
              prompt: "통화에서 \"I prefer sad movie.\"라고 하셨어요. 더 자연스러운 문장은?",
              options: ['I prefer sad movies.', 'I prefer sad movie.', 'I prefer a sad movies.', 'I preferring sad movies.'],
              answer: 0,
              explain: "'슬픈 영화'를 일반적으로 말할 때는 복수 movies로 s를 붙여요. prefer는 '더 좋아하다'예요. 그래서 I prefer sad movies.예요.",
            },
            {
              type: 'type',
              prompt: "'나는 슬픈 영화를 더 좋아해요.'를 직접 써 보세요. movies의 s를 잊지 마세요.",
              ko: '나는 슬픈 영화를 더 좋아해요.',
              answer: 'I prefer sad movies.',
              hint: 'I prefer sad movies · 4단어',
              tts: 'I prefer sad movies.',
              tip: "p-r-e-f-e-r. prefer는 '프리퍼'로 뒤에 강세. movie는 셀 수 있는 명사라 복수 movies로 s를 붙여요.",
            },
            { type: 'shadow', en: 'I prefer sad movies.', ko: '나는 슬픈 영화를 더 좋아해요.', pron: "prefer는 '프리퍼'로 뒤에 강세. sad movies는 '새드 무비즈'." },
            {
              type: 'choice',
              prompt: "통화에서 \"Sad movie makes me cry.\"라고 하셨어요. 복수 주어에 맞는 문장은?",
              options: ['Sad movies make me cry.', 'Sad movies makes me cry.', 'Sad movie make me cry.', 'Sad movies making me cry.'],
              answer: 0,
              explain: "주어 Sad movies가 복수라서 동사는 make예요. '~하게 만들다'는 make + 사람 + 동사원형이에요. 그래서 Sad movies make me cry.예요.",
            },
            {
              type: 'type',
              prompt: "'슬픈 영화는 나를 울려요.'를 직접 써 보세요. 복수 주어라 make예요.",
              ko: '슬픈 영화는 나를 울려요.',
              answer: 'Sad movies make me cry.',
              hint: 'Sad movies make me cry · 5단어',
              tts: 'Sad movies make me cry.',
              tip: "m-a-k-e. 주어가 복수 movies라서 make에 s를 붙이지 않아요. make me cry는 '나를 울게 해요'예요.",
            },
            { type: 'shadow', en: 'Sad movies make me cry.', ko: '슬픈 영화는 나를 울려요.', pron: "Sad movies는 '새드 무비즈', make me cry는 '메익 미 크라이'로 붙여서." },
            {
              type: 'choice',
              prompt: "'그 영화는 무슨 내용이에요?'에 맞는 문장은?",
              options: ['What is the movie about?', 'What the movie is about?', 'What is the movie?', 'What about is the movie?'],
              answer: 0,
              explain: "내용을 물을 때는 What is ~ about? 어순이에요. about이 문장 맨 끝에 와요.",
            },
            {
              type: 'type',
              prompt: "'그 영화는 무슨 내용이에요?'를 직접 써 보세요. about을 문장 끝에 써요.",
              ko: '그 영화는 무슨 내용이에요?',
              answer: 'What is the movie about?',
              hint: 'What is the movie about · 5단어',
              tts: 'What is the movie about?',
              tip: "What is는 '와릿'으로 붙여요. about은 문장 맨 끝에 와요.",
            },
            { type: 'shadow', en: 'What is the movie about?', ko: '그 영화는 무슨 내용이에요?', pron: "What is the는 '와릿 더'로 붙여서, about은 '어바웃'." },
            {
              type: 'choice',
              prompt: "통화에서 \"I listen to. Gloomy. Music.\"이라고 하셨어요. 한 문장으로 자연스럽게 이으면?",
              options: ['When I feel happy, I listen to gloomy music.', 'When I feel happy, I listen gloomy music.', 'When I feel happy, I listen to gloomy music it.', 'When I happy, I listen to gloomy music.'],
              answer: 0,
              explain: "listen 뒤에는 꼭 to를 붙여 listen to music이에요. gloomy는 '우울한 분위기의'라는 형용사예요. 그래서 When I feel happy, I listen to gloomy music.예요.",
            },
            {
              type: 'type',
              prompt: "'기분이 좋을 때 나는 우울한 분위기의 음악을 들어요.'를 직접 써 보세요. listen 뒤에 to를 넣어요.",
              ko: '기분이 좋을 때 나는 우울한 분위기의 음악을 들어요.',
              answer: 'When I feel happy, I listen to gloomy music.',
              hint: 'When I feel happy, I listen to gloomy music · 9단어',
              tts: 'When I feel happy, I listen to gloomy music.',
              tip: "listen 뒤에 to를 꼭 넣어요. g-l-o-o-m-y. gloomy는 o가 두 개예요.",
            },
            { type: 'shadow', en: 'When I feel happy, I listen to gloomy music.', ko: '기분이 좋을 때 나는 우울한 분위기의 음악을 들어요.', pron: "listen to는 '리슨 투'로 to를 꼭 붙여요. gloomy는 '글루미', music은 '뮤직'." },
            {
              type: 'choice',
              prompt: "통화에서 \"I don't remember subject.\"라고 하셨어요. 제목이 기억 안 날 때 자연스러운 말은?",
              options: ["I don't remember the title.", "I don't remember subject.", "I don't remember the subject.", "I don't know the title it."],
              answer: 0,
              explain: "영화·노래 '제목'은 title, '주제·내용'은 subject예요. 그래서 '제목이 기억 안 나요'는 I don't remember the title.이에요.",
            },
            {
              type: 'type',
              prompt: "'제목이 기억 안 나요.'를 직접 써 보세요. the title을 써요.",
              ko: '제목이 기억 안 나요.',
              answer: "I don't remember the title.",
              hint: "I don't remember the title · 5단어",
              tts: "I don't remember the title.",
              tip: "r-e-m-e-m-b-e-r. remember는 '리멤버', title은 '타이틀'. the를 꼭 넣어요.",
            },
            { type: 'shadow', en: "I don't remember the title.", ko: '제목이 기억 안 나요.', pron: "remember는 '리멤버', title은 '타이틀'. the를 꼭 넣어요." },
            {
              type: 'choice',
              prompt: "통화에서 '조용하고 평화로운 곳'이라고 하신 걸 \"I like people pitch. Place.\"처럼 들렸어요. 알맞은 문장은?",
              options: ['I like a peaceful place.', 'I like a peace place.', 'I like peaceful place.', 'I like a people place.'],
              answer: 0,
              explain: "'평화로운'은 형용사 peaceful('피스풀')이고, place 앞에는 a를 붙여요. 그래서 I like a peaceful place.예요.",
            },
            {
              type: 'type',
              prompt: "'나는 조용하고 평화로운 곳을 좋아해요.'를 직접 써 보세요. place 앞에 a를 넣어요.",
              ko: '나는 조용하고 평화로운 곳을 좋아해요.',
              answer: 'I like a peaceful place.',
              hint: 'I like a peaceful place · 5단어',
              tts: 'I like a peaceful place.',
              tip: "p-e-a-c-e-f-u-l. peace에 -ful을 붙인 peaceful이에요. place 앞에는 a를 붙여요.",
            },
            { type: 'shadow', en: 'I like a peaceful place.', ko: '나는 조용하고 평화로운 곳을 좋아해요.', pron: "peaceful은 '피스풀'(평화로운), place는 '플레이스'." },
            {
              type: 'choice',
              prompt: "통화에서 \"And I want to easy. Easier. Sentence.\"라고 하셨어요. '더 쉬운 문장으로 말해 줄래요?'에 맞는 문장은?",
              options: ['Can you use easier sentences?', 'Can you use easier sentence?', 'Can you use easyer sentences?', 'Can you using easier sentences?'],
              answer: 0,
              explain: "'더 쉬운'은 비교급 easier예요. easy는 y가 i로 바뀌어 easier가 돼요. sentences는 복수라 s를 붙여요. 그래서 Can you use easier sentences?예요.",
            },
            {
              type: 'type',
              prompt: "'더 쉬운 문장으로 말해 줄래요?'를 직접 써 보세요. easier를 써요.",
              ko: '더 쉬운 문장으로 말해 줄래요?',
              answer: 'Can you use easier sentences?',
              hint: 'Can you use easier sentences · 5단어',
              tts: 'Can you use easier sentences?',
              tip: "e-a-s-i-e-r. easy의 y가 i로 바뀌어 easier예요. sentences는 복수라 s를 붙여요.",
            },
            { type: 'shadow', en: 'Can you use easier sentences?', ko: '더 쉬운 문장으로 말해 줄래요?', pron: "easier는 '이지어'(더 쉬운), sentences는 '센턴시즈'." },
            {
              type: 'choice',
              prompt: "채팅에서 '근데 나 너무 못했지?'라고 물으셨어요. 가장 자연스러운 영어 문장은?",
              options: ['But I did so badly, right?', 'But I did so bad, right?', 'But I was so badly, right?', 'But I did so badly it, right?'],
              answer: 0,
              explain: "did('했어요')를 꾸미는 말은 부사 badly예요. 그래서 But I did so badly, right?예요. I was really bad, right? / I didn't do well, right?라고도 해요.",
            },
            {
              type: 'type',
              prompt: "'근데 나는 너무 못했지?'를 직접 써 보세요. did를 꾸미는 부사 badly를 써요.",
              ko: '근데 나는 너무 못했지?',
              answer: 'But I did so badly, right?',
              hint: 'But I did so badly, right · 6단어',
              tts: 'But I did so badly, right?',
              tip: "b-a-d-l-y. did를 꾸미니 부사 badly예요. 문장 끝에 right?를 붙여 '그렇지?'라고 확인해요.",
            },
            { type: 'shadow', en: 'But I did so badly, right?', ko: '근데 나는 너무 못했지?', pron: "did so badly는 '디드 소 배들리'로 붙여서. badly는 '배들리'(형편없이)." },
            {
              type: 'choice',
              prompt: "'すみません'의 뜻으로 알맞은 것은?",
              options: ['실례합니다 / 죄송합니다', '고맙습니다', '안녕하세요', '맛있어요'],
              answer: 0,
              explain: "すみません은 '실례합니다'와 '죄송합니다' 둘 다로 써요. '스미마센'이라고 읽어요.",
            },
            { type: 'shadow', en: 'Sumimasen.', ko: "일본어로 '실례합니다 / 죄송합니다' (すみません).", pron: "일본어 '스미마센'. Excuse me에 해당해요." },
            {
              type: 'listen',
              en: 'Sumimasen.',
              ko: "일본어로 '실례합니다 / 죄송합니다' (すみません).",
              options: ['Sumimasen.', 'Arigatou.', 'Ohayou.', 'Oishii.'],
              answer: 0,
              explain: "스미마센을 잘 들어 보세요. '실례합니다, 죄송합니다'예요.",
            },
          ],
        },
        {
          "id": "ai-1225-l3",
          "title": "🍜 what you recommended · I got it right",
          "emoji": "🍜",
          "intro": "12월 25일 점심 영어 채팅에서 나눈 표현을 모았어요. 점심에 간 식당 이야기를 하며 I know what I like.('난 내가 뭘 좋아하는지 알아')라고 하시고, 맛은 So-so.('그저 그래')라고 답하셨어요. 채팅에서 i had what you recommand라고 쓰셔서 철자는 c 하나·m 두 개인 recommend, '네가 추천해 준'은 과거형 recommended로 다듬었어요. I had what you recommended. / I ate what you recommended. / I ordered what you recommended. 모두 돼요. 핵심은 what you + 과거동사! what you made(네가 만든 것)·what you bought(네가 산 것)·what you said(네가 말한 것)처럼 내 말을 끼워 넣어 보세요. '내가 맞췄네'는 I got it right!('내가 답을 맞혔어'), I was right!('내 생각이 맞았어'), I guessed right!('내 짐작이 맞았어')예요. 오늘도 채팅으로 영어를 정말 잘하셨어요!",
          "phrases": [
            {
              "en": "I know what I like.",
              "ko": "난 내가 뭘 좋아하는지 알아.",
              "pron": "I know what I like는 '아이 노 와릿 아이 라잇'처럼 what I를 붙여요. like는 '라잇'."
            },
            {
              "en": "So-so.",
              "ko": "그저 그래. / 보통이야.",
              "pron": "So-so는 '소-소'. 첫 소를 살짝 길게 두 번 말해요."
            },
            {
              "en": "I had what you recommended.",
              "ko": "네가 추천해 준 걸 먹었어.",
              "pron": "recommended는 '레커멘디드'로 끝에 -디드가 붙어요. what you는 '와츄'처럼 붙여요."
            },
            {
              "en": "I ate what you recommended.",
              "ko": "네가 추천해 준 걸 먹었어.",
              "pron": "ate는 '에이트'(먹었다). recommended는 '레커멘디드'."
            },
            {
              "en": "I ordered what you recommended.",
              "ko": "네가 추천해 준 걸 시켰어.",
              "pron": "ordered는 '오더드'(주문했다). recommended는 '레커멘디드'."
            },
            {
              "en": "what you made",
              "ko": "네가 만든 것",
              "pron": "what you는 '와츄', made는 '메이드'."
            },
            {
              "en": "what you bought",
              "ko": "네가 산 것",
              "pron": "what you는 '와츄', bought는 '보트'(buy의 과거)."
            },
            {
              "en": "what you said",
              "ko": "네가 말한 것",
              "pron": "what you는 '와츄', said는 '세드'(say의 과거)."
            },
            {
              "en": "I got it right!",
              "ko": "내가 맞췄어!",
              "pron": "got it은 '가릿'처럼 붙여요. I got it right는 '아이 가릿 라이트'."
            },
            {
              "en": "I was right!",
              "ko": "내 생각이 맞았어!",
              "pron": "was right는 '워즈 라이트'로 붙여요. right는 '라이트'."
            },
            {
              "en": "I guessed right!",
              "ko": "내 예상이 맞았어!",
              "pron": "guessed는 '게스트', right는 '라이트'. guessed right는 '게스트 라이트'."
            }
          ],
          "notes": [
            {
              "en": "채팅에서 \"i know what i like\"라고 쓰셨어요. 뜻은?",
              "ko": "",
              "tip": "I know what I like.는 '난 내가 뭘 좋아하는지 알아'예요. what I like = 내가 좋아하는 것.",
              "koreanAnswer": "난 내가 뭘 좋아하는지 알아."
            },
            {
              "en": "문장 'I know what I like.'에서 what I like의 뜻은?",
              "ko": "",
              "tip": "what I like는 '내가 좋아하는 것'이에요. what 뒤에는 평서문 순서(주어 I + 동사 like)가 와요.",
              "koreanAnswer": "내가 좋아하는 것"
            },
            {
              "en": "I know what I like.",
              "ko": "난 내가 뭘 좋아하는지 알아.",
              "tip": "what I like가 '내가 좋아하는 것'이라는 덩어리예요. that I like라고 하면 '내가 좋아한다는 것'이라 어색해요.",
              "koreanAnswer": ""
            },
            {
              "en": "So-so.",
              "ko": "그저 그래. / 보통이야.",
              "tip": "So-so.는 '그저 그래, 보통이야'예요. 보통은 hyphen을 넣어 So-so.라고 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "'So-so.'의 뜻으로 알맞은 것은?",
              "ko": "",
              "tip": "So-so.는 음식이나 기분이 '그저 그래'일 때 쓰는 말이에요.",
              "koreanAnswer": "그저 그래, 보통이야"
            },
            {
              "en": "I had what you recommended.",
              "ko": "네가 추천해 준 걸 먹었어.",
              "tip": "recommend 철자는 c 하나, m 두 개! 게다가 '네가 추천해 준'은 이미 한 일이라 과거형 recommended예요.",
              "koreanAnswer": ""
            },
            {
              "en": "recommend",
              "ko": "",
              "tip": "re-com-mend! c 하나, m 두 개예요. 끝은 -mend('멘드')예요.",
              "koreanAnswer": ""
            },
            {
              "en": "re-com-mend",
              "ko": "",
              "tip": "re-com-mend! c가 하나, m이 두 개예요. '레커멘드'로 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "'recommended'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "recommended는 '레커멘디드'예요. -ed가 '디드'로 한 음절 더 붙어요.",
              "koreanAnswer": "'레커멘디드'"
            },
            {
              "en": "I ate what you recommended.",
              "ko": "네가 추천해 준 걸 먹었어.",
              "tip": "a-t-e. eat의 과거형은 ate('에이트')예요. recommended의 c 하나·m 두 개도 기억해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I ordered what you recommended.",
              "ko": "네가 추천해 준 걸 시켰어.",
              "tip": "ordered('오더드')와 recommended('레커멘디드')를 잘 들어 보세요.",
              "koreanAnswer": ""
            },
            {
              "en": "ordered",
              "ko": "",
              "tip": "order + ed = ordered('오더드')예요.",
              "koreanAnswer": ""
            },
            {
              "en": "what you made",
              "ko": "네가 만든 것",
              "tip": "what you + 과거동사! make의 과거형 made('메이드')를 써요. what you made = 네가 만든 것.",
              "koreanAnswer": ""
            },
            {
              "en": "I ate what you made.",
              "ko": "나는 네가 만든 걸 먹었어.",
              "tip": "make의 과거형은 made예요. maked가 아니에요!",
              "koreanAnswer": ""
            },
            {
              "en": "what you bought",
              "ko": "네가 산 것",
              "tip": "buy의 과거형은 bought('보트')예요. buyed가 아니에요! brought는 bring(가져오다)의 과거예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I ate what you bought.",
              "ko": "나는 네가 산 걸 먹었어.",
              "tip": "buy의 과거형은 bought('보트')예요.",
              "koreanAnswer": ""
            },
            {
              "en": "what you said",
              "ko": "네가 말한 것",
              "tip": "what you 뒤에는 과거동사가 와요. say의 과거 said → what you said.",
              "koreanAnswer": ""
            },
            {
              "en": "I did what you said.",
              "ko": "나는 네가 말한 대로 했어.",
              "tip": "say의 과거형 said를 써요. '네가 말한 대로'는 what you said예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I got it right!",
              "ko": "내가 맞췄어!",
              "tip": "g-o-t. get의 과거형은 got('갓')이에요. got it은 '가릿'처럼 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "I was right!",
              "ko": "내 생각이 맞았어!",
              "tip": "내 생각·말이 맞았을 때는 be동사 과거형 was를 써서 I was right!예요. 답·문제를 맞혔을 때는 I got it right!, 짐작이 맞았을 때는 I guessed right!예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I guessed right!",
              "ko": "내 예상이 맞았어!",
              "tip": "guess는 '짐작하다', 과거형은 guessed('게스트')예요. I guessed right! = 내 예상이 맞았어!",
              "koreanAnswer": ""
            },
            {
              "en": "'guessed'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "guess는 '게스', 과거형 guessed는 '게스트'예요. -ed가 '트' 소리로 나요.",
              "koreanAnswer": "'게스트'"
            },
            {
              "en": "`what you ___` 뒤에 오는 동사는 어떤 형태일까요?",
              "ko": "",
              "tip": "'네가 ~한 것'은 이미 한 일이라 과거동사가 와요: what you recommended / made / bought / said.",
              "koreanAnswer": "과거동사 (네가 한 일)"
            },
            {
              "en": "I got it left!",
              "ko": "",
              "tip": "'내가 맞췄어'는 I got it right!이고, I was right!(내 생각이 맞았어), I guessed right!(내 예상이 맞았어)도 비슷한 가족이에요. left는 '왼쪽'이라 뜻이 달라요.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "문장 'I know what I like.'에서 what I like의 뜻은?",
              "options": [
                "내가 좋아하는 것",
                "내가 만든 것",
                "내가 말한 것",
                "내가 산 것"
              ],
              "answer": 0,
              "explain": "what I like는 '내가 좋아하는 것'이에요. what 뒤에는 평서문 순서(주어 I + 동사 like)가 와요."
            },
            {
              "type": "type",
              "prompt": "'난 내가 뭘 좋아하는지 알아.'를 직접 써 보세요.",
              "ko": "난 내가 뭘 좋아하는지 알아.",
              "answer": "I know what I like.",
              "hint": "I know what I like · 5단어",
              "tts": "I know what I like.",
              "tip": "what I like는 '와릿 아이 라잇'처럼 붙여요. what 뒤는 주어+동사 순서예요."
            },
            {
              "type": "shadow",
              "en": "I know what I like.",
              "ko": "난 내가 뭘 좋아하는지 알아.",
              "pron": "I know what I like는 '아이 노 와릿 아이 라잇'처럼 what I를 붙여요."
            },
            {
              "type": "choice",
              "prompt": "채팅에서 'so so'라고 답하셨어요. '그저 그래, 보통이야'를 영어로 바르게 쓴 것은?",
              "options": [
                "So-so.",
                "So so so.",
                "So good.",
                "So much."
              ],
              "answer": 0,
              "explain": "So-so.는 '그저 그래, 보통이야'예요. 보통은 hyphen을 넣어 So-so.라고 써요."
            },
            {
              "type": "type",
              "prompt": "'그저 그래, 보통이야.'를 직접 써 보세요. hyphen을 넣어요.",
              "ko": "그저 그래. / 보통이야.",
              "answer": "So-so.",
              "hint": "So-so · hyphen 넣기 · 6글자",
              "tts": "So-so.",
              "tip": "S-o-s-o 말고 So-so.처럼 사이에 hyphen(-)을 넣어요.",
              "accept": [
                "So so."
              ]
            },
            {
              "type": "shadow",
              "en": "So-so.",
              "ko": "그저 그래. / 보통이야.",
              "pron": "So-so는 '소-소'. 첫 소를 살짝 길게 두 번 말해요."
            },
            {
              "type": "choice",
              "prompt": "채팅에서 \"i had what you recommand\"라고 쓰셨어요. 바르게 고친 문장은?",
              "options": [
                "I had what you recommended.",
                "I had what you recommand.",
                "I had what you recommend.",
                "I had what you recommending."
              ],
              "answer": 0,
              "explain": "recommend 철자는 c 하나, m 두 개! 게다가 '네가 추천해 준'은 이미 한 일이라 과거형 recommended예요."
            },
            {
              "type": "type",
              "prompt": "'네가 추천해 준 걸 먹었어.'를 직접 써 보세요. recommended 철자에 주의해요.",
              "ko": "네가 추천해 준 걸 먹었어.",
              "answer": "I had what you recommended.",
              "hint": "I had what you recommended · 6단어",
              "tts": "I had what you recommended.",
              "tip": "r-e-c-o-m-m-e-n-d-e-d. c 하나, m 두 개! 과거형이니 끝에 -ed를 꼭 붙여요."
            },
            {
              "type": "shadow",
              "en": "I had what you recommended.",
              "ko": "네가 추천해 준 걸 먹었어.",
              "pron": "recommended는 '레커멘디드'로 끝에 -디드가 붙어요. what you는 '와츄'처럼 붙여요."
            },
            {
              "type": "choice",
              "prompt": "'먹었어'를 had 대신 쓴 자연스러운 문장은?",
              "options": [
                "I ate what you recommended.",
                "I eat what you recommended.",
                "I ate what you recommend.",
                "I eated what you recommended."
              ],
              "answer": 0,
              "explain": "eat의 과거형은 ate('에이트')예요. eated가 아니에요!"
            },
            {
              "type": "type",
              "prompt": "'네가 추천해 준 걸 먹었어.'를 ate를 써서 직접 써 보세요.",
              "ko": "네가 추천해 준 걸 먹었어.",
              "answer": "I ate what you recommended.",
              "hint": "I ate what you recommended · 6단어",
              "tts": "I ate what you recommended.",
              "tip": "a-t-e. eat의 과거형은 ate('에이트')예요. recommended의 c 하나·m 두 개도 기억해요."
            },
            {
              "type": "shadow",
              "en": "I ate what you recommended.",
              "ko": "네가 추천해 준 걸 먹었어.",
              "pron": "ate는 '에이트'(먹었다). recommended는 '레커멘디드'."
            },
            {
              "type": "choice",
              "prompt": "'네가 추천해 준 걸 시켰어'에 맞는 문장은?",
              "options": [
                "I ordered what you recommended.",
                "I ordered what you recommend.",
                "I order what you recommended.",
                "I ordering what you recommended."
              ],
              "answer": 0,
              "explain": "주문한 과거 일이라 order의 과거형 ordered('오더드')를 써요."
            },
            {
              "type": "type",
              "prompt": "'네가 추천해 준 걸 시켰어.'를 직접 써 보세요.",
              "ko": "네가 추천해 준 걸 시켰어.",
              "answer": "I ordered what you recommended.",
              "hint": "I ordered what you recommended · 6단어",
              "tts": "I ordered what you recommended.",
              "tip": "o-r-d-e-r-e-d. order에 -ed를 붙여 ordered예요."
            },
            {
              "type": "shadow",
              "en": "I ordered what you recommended.",
              "ko": "네가 추천해 준 걸 시켰어.",
              "pron": "ordered는 '오더드'(주문했다). recommended는 '레커멘디드'."
            },
            {
              "type": "choice",
              "prompt": "'네가 만든 것'을 영어로?",
              "options": [
                "what you made",
                "what you make",
                "what you making",
                "what you made it"
              ],
              "answer": 0,
              "explain": "what you + 과거동사! make의 과거형 made('메이드')를 써요. what you made = 네가 만든 것."
            },
            {
              "type": "blank",
              "sentence": "I ate what you ___.",
              "ko": "나는 네가 만든 걸 먹었어.",
              "options": [
                "made",
                "make",
                "making",
                "maked"
              ],
              "answer": 0,
              "explain": "make의 과거형은 made예요. maked가 아니에요!"
            },
            {
              "type": "type",
              "prompt": "'네가 만든 것'을 직접 써 보세요. what you를 먼저 써요.",
              "ko": "네가 만든 것",
              "answer": "what you made",
              "hint": "what you made · 3단어",
              "tts": "what you made",
              "tip": "m-a-d-e. make의 과거형은 made('메이드')예요."
            },
            {
              "type": "choice",
              "prompt": "'네가 산 것'에 맞는 말은?",
              "options": [
                "what you bought",
                "what you buyed",
                "what you buy",
                "what you brought"
              ],
              "answer": 0,
              "explain": "buy의 과거형은 bought('보트')예요. buyed가 아니에요! brought는 bring(가져오다)의 과거예요."
            },
            {
              "type": "blank",
              "sentence": "I ate what you ___.",
              "ko": "나는 네가 산 걸 먹었어.",
              "options": [
                "bought",
                "buy",
                "buyed",
                "brought"
              ],
              "answer": 0,
              "explain": "buy의 과거형은 bought('보트')예요."
            },
            {
              "type": "type",
              "prompt": "'네가 산 것'을 직접 써 보세요.",
              "ko": "네가 산 것",
              "answer": "what you bought",
              "hint": "what you bought · 3단어",
              "tts": "what you bought",
              "tip": "b-o-u-g-h-t. buy의 과거형은 bought('보트')예요. gh는 소리 나지 않아요."
            },
            {
              "type": "choice",
              "prompt": "'네가 말한 것'에 맞는 말은?",
              "options": [
                "what you said",
                "what you say",
                "what you sayed",
                "what you says"
              ],
              "answer": 0,
              "explain": "say의 과거형은 said('세드')예요. sayed가 아니에요!"
            },
            {
              "type": "blank",
              "sentence": "I did what you ___.",
              "ko": "나는 네가 말한 대로 했어.",
              "options": [
                "said",
                "say",
                "sayed",
                "saying"
              ],
              "answer": 0,
              "explain": "say의 과거형 said를 써요. '네가 말한 대로'는 what you said예요."
            },
            {
              "type": "type",
              "prompt": "'네가 말한 것'을 직접 써 보세요.",
              "ko": "네가 말한 것",
              "answer": "what you said",
              "hint": "what you said · 3단어",
              "tts": "what you said",
              "tip": "s-a-i-d. say의 과거형은 said('세드')예요."
            },
            {
              "type": "choice",
              "prompt": "채팅에서 '내가 맞췄네'라고 물으셨어요. 가장 자연스러운 문장은?",
              "options": [
                "I got it right!",
                "I get it right!",
                "I got right it!",
                "I got it light!"
              ],
              "answer": 0,
              "explain": "get의 과거는 got. '내가 맞췄어!'는 I got it right!예요."
            },
            {
              "type": "choice",
              "prompt": "친구랑 내기해서 내 생각이 맞았을 때 '내 말이 맞았지!'에 가장 자연스러운 말은?",
              "options": [
                "I was right!",
                "I got it right!",
                "I guessed right!",
                "I was right it!"
              ],
              "answer": 0,
              "explain": "내 생각·말이 맞았을 때는 be동사 과거형 was를 써서 I was right!예요. 답·문제를 맞혔을 때는 I got it right!, 짐작이 맞았을 때는 I guessed right!예요."
            },
            {
              "type": "type",
              "prompt": "'내가 맞췄어!'를 직접 써 보세요.",
              "ko": "내가 맞췄어!",
              "answer": "I got it right!",
              "hint": "I got it right · 4단어",
              "tts": "I got it right!",
              "tip": "g-o-t. get의 과거형은 got('갓')이에요. got it은 '가릿'처럼 붙여요."
            },
            {
              "type": "shadow",
              "en": "I got it right!",
              "ko": "내가 맞췄어!",
              "pron": "got it은 '가릿'처럼 붙여요. I got it right는 '아이 가릿 라이트'."
            },
            {
              "type": "choice",
              "prompt": "찍어서 맞혔을 때 '내 예상이 맞았어!'에 맞는 문장은?",
              "options": [
                "I guessed right!",
                "I guessed rightly!",
                "I guess right it!",
                "I was guessed right!"
              ],
              "answer": 0,
              "explain": "guess는 '짐작하다', 과거형은 guessed('게스트')예요. I guessed right! = 내 예상이 맞았어!"
            },
            {
              "type": "type",
              "prompt": "'내 생각이 맞았어!'를 직접 써 보세요.",
              "ko": "내 생각이 맞았어!",
              "answer": "I was right!",
              "hint": "I was right · 3단어",
              "tts": "I was right!",
              "tip": "w-a-s. I 다음에는 was예요. right는 '라이트'."
            },
            {
              "type": "shadow",
              "en": "I was right!",
              "ko": "내 생각이 맞았어!",
              "pron": "was right는 '워즈 라이트'로 붙여요. right는 '라이트'."
            },
            {
              "type": "type",
              "prompt": "'내 예상이 맞았어!'를 직접 써 보세요.",
              "ko": "내 예상이 맞았어!",
              "answer": "I guessed right!",
              "hint": "I guessed right · 3단어",
              "tts": "I guessed right!",
              "tip": "g-u-e-s-s-e-d. guessed는 '게스트'로 읽어요."
            },
            {
              "type": "shadow",
              "en": "I guessed right!",
              "ko": "내 예상이 맞았어!",
              "pron": "guessed는 '게스트', right는 '라이트'. guessed right는 '게스트 라이트'."
            }
          ]
        },
        {
          "id": "ai-1225-l4",
          "title": "☕ I had to vacuum · I drank coffee · Buenas noches",
          "emoji": "☕",
          "intro": "12월 25일 성탄절 오후 2시 영어 통화에서 나눈 표현을 모았어요. 못 알아들었을 때는 Sorry, I didn't hear that. Slowly, please.('죄송해요, 못 들었어요. 천천히 말씀해 주세요')라고 정중하게 다시 부탁해요. 통화에서 I don't hear that.이라고 하신 건 과거형 didn't hear로 다듬었어요. 길에서 모르는 고양이 한 마리를 찾았을 때는 내 고양이 my cat이 아니라 a cat! I found a cat on the street.이에요. 어제 방 청소는 I didn't clean my room yesterday.처럼 didn't + 동사원형으로 말해요. 통화에서 스스로 말한 I had to vacuum.('청소기를 돌려야 했어요')은 have to의 과거 had to를 정말 잘 쓰셨어요! 네가 말한 게 좋았어는 I liked what you said.(liked는 '라이크트'), 커피는 I drank coffee.(drink → drank), 조용한 곳을 좋아한다면 I prefer peaceful places., 커피 두세 잔은 Two or three cups so far.예요. 마지막 스페인어 퀴즈 '잘 자요'는 Buenas noches.('부에나스 노체스')! Buenas의 a를 꼭 기억해요. Great job today!",
          "phrases": [
            {
              "en": "Sorry, I didn't hear that.",
              "ko": "죄송해요, 못 들었어요.",
              "pron": "Sorry는 '써리', didn't hear는 '디든트 히어', that은 '댓'. hear는 '히어'예요."
            },
            {
              "en": "Slowly, please.",
              "ko": "천천히 말씀해 주세요.",
              "pron": "Slowly는 '슬로울리', please는 '플리즈'. Slowly를 길게 천천히 말해요."
            },
            {
              "en": "I found a cat on the street.",
              "ko": "길에서 고양이 한 마리를 찾았어요.",
              "pron": "found는 '파운드'(find의 과거), a cat은 '어 캣', on the street은 '온 더 스트리트'로 붙여요."
            },
            {
              "en": "I didn't clean my room yesterday.",
              "ko": "어제 방 청소를 안 했어요.",
              "pron": "didn't는 '디든트', clean은 '클린', yesterday는 '예스터데이'."
            },
            {
              "en": "I had to vacuum.",
              "ko": "청소기를 돌려야 했어요.",
              "pron": "had to는 '해드 투'(빠르면 '해투'), vacuum은 '배큐엄'이에요."
            },
            {
              "en": "I liked what you said.",
              "ko": "네가 말한 게 좋았어.",
              "pron": "liked는 '라이크트'(끝이 '트' 소리), what you said는 '와츄 세드'."
            },
            {
              "en": "I drank coffee.",
              "ko": "커피 마셨어요.",
              "pron": "drank는 '드랭크'(drink의 과거), coffee는 '커피'."
            },
            {
              "en": "I prefer peaceful places.",
              "ko": "저는 조용하고 평화로운 곳을 더 좋아해요.",
              "pron": "prefer는 '프리퍼', peaceful은 '피스풀', places는 '플레이시스'."
            },
            {
              "en": "Two or three cups so far.",
              "ko": "지금까지 두세 잔이요.",
              "pron": "two or three는 '투 오어 쓰리', cups는 '컵스', so far는 '소 파'로 붙여요."
            },
            {
              "en": "Buenas noches.",
              "ko": "스페인어로 '잘 자요 / 좋은 밤이에요'.",
              "pron": "스페인어로 '부에나스 노체스'. Buenas의 a를 꼭! '부에노스'가 아니에요."
            }
          ],
          "notes": [
            {
              "en": "Sorry, I didn't hear that. Slowly, please.",
              "ko": "",
              "tip": "방금 못 들은 건 이미 지난 일이라 과거형 didn't hear예요. don't hear는 '지금 안 들려요'가 돼요. heard는 과거분사라 didn't 뒤에 오면 안 돼요.",
              "koreanAnswer": ""
            },
            {
              "en": "'Sorry, I didn't hear that.'의 뜻은?",
              "ko": "",
              "tip": "didn't hear는 '못 들었다(과거)'예요. hear는 '듣다'예요.",
              "koreanAnswer": "죄송해요, 못 들었어요."
            },
            {
              "en": "Sorry, I didn't hear that.",
              "ko": "죄송해요, 못 들었어요.",
              "tip": "Sorry · I · didn't · hear · that 순서예요. didn't 뒤에는 동사원형 hear예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Slowly, please.",
              "ko": "천천히 말씀해 주세요.",
              "tip": "Slowly는 '슬로울리'. slow에 -ly를 붙여 '천천히'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I found a cat on the street.",
              "ko": "길에서 고양이 한 마리를 찾았어요.",
              "tip": "처음 말하는 고양이 한 마리는 a cat이에요. my cat은 '내 고양이'라 이미 아는 고양이를 가리켜요.",
              "koreanAnswer": ""
            },
            {
              "en": "'my cat'과 'a cat'의 차이로 맞는 것은?",
              "ko": "",
              "tip": "내 고양이는 my cat, 처음 말하는 한 마리 고양이는 a cat이에요.",
              "koreanAnswer": "my cat은 내 고양이, a cat은 어떤 고양이 한 마리"
            },
            {
              "en": "found",
              "ko": "",
              "tip": "find의 과거형은 found('파운드')예요. finded가 아니에요!",
              "koreanAnswer": ""
            },
            {
              "en": "'on the street'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "on the street은 '온 더 스트리트'예요. on을 '인'으로 읽지 않아요.",
              "koreanAnswer": "'온 더 스트리트'"
            },
            {
              "en": "the cat",
              "ko": "",
              "tip": "이미 아는 고양이는 the cat, 처음 말하는 한 마리는 a cat이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I didn't clean my room yesterday.",
              "ko": "어제 방 청소를 안 했어요.",
              "tip": "didn't clean('디든트 클린')과 yesterday('예스터데이')를 잘 들어 보세요.",
              "koreanAnswer": ""
            },
            {
              "en": "didn't 뒤에 오는 동사는 어떤 형태일까요?",
              "ko": "",
              "tip": "didn't는 이미 과거라 뒤에는 동사원형이 와요: didn't clean / didn't go / didn't watch.",
              "koreanAnswer": "동사원형"
            },
            {
              "en": "'yesterday'의 뜻은?",
              "ko": "",
              "tip": "yesterday는 '어제'예요. 과거 일을 말할 때 자주 써요.",
              "koreanAnswer": "어제"
            },
            {
              "en": "didn't",
              "ko": "",
              "tip": "didn't가 '안 ~했다'라는 부정 과거를 만들어요.",
              "koreanAnswer": ""
            },
            {
              "en": "통화에서 스스로 \"I had to vacuum.\"이라고 말하셨어요. 뜻은?",
              "ko": "",
              "tip": "had to는 have to의 과거형이라 '해야 했다'예요. 통화에서 정말 잘 말하셨어요!",
              "koreanAnswer": "청소기를 돌려야 했어요."
            },
            {
              "en": "had to",
              "ko": "",
              "tip": "have to → had to. 과거에 '해야 했다'를 말할 때 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "I had to vacuum.",
              "ko": "청소기를 돌려야 했어요.",
              "tip": "과거에는 had to + 동사원형 vacuum이에요. have to는 지금 해야 할 일이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "'vacuum'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "vacuum은 '배큐엄'이라고 읽어요.",
              "koreanAnswer": "'배큐엄'"
            },
            {
              "en": "I liked what you said.",
              "ko": "네가 말한 게 좋았어.",
              "tip": "l-i-k-e-d. liked는 '라이크트'로 읽어요. what you said는 '와츄 세드'.",
              "koreanAnswer": ""
            },
            {
              "en": "'liked'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "liked는 '라이크트'예요. -ed가 '트' 소리로 나요.",
              "koreanAnswer": "'라이크트'"
            },
            {
              "en": "I liked it.",
              "ko": "",
              "tip": "과거에는 I liked it.이에요. liked는 '라이크트'로 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "'what you said'의 뜻은?",
              "ko": "",
              "tip": "what you said는 '네가 말한 것'이에요. what you + 과거동사!",
              "koreanAnswer": "네가 말한 것"
            },
            {
              "en": "drank",
              "ko": "",
              "tip": "drink → drank('드랭크')예요. drinked가 아니에요! drunk는 과거분사예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I drank coffee this morning.",
              "ko": "오늘 아침 커피 마셨어요.",
              "tip": "마신 건 과거 일이라 drink의 과거형 drank를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "I drank coffee.",
              "ko": "커피 마셨어요.",
              "tip": "d-r-a-n-k. drink의 과거형은 drank('드랭크')예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'I drank coffee.'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "drank는 '드랭크'예요. drink('드링크')와 구별해요.",
              "koreanAnswer": "'아이 드랭크 커피'"
            },
            {
              "en": "I prefer peaceful places.",
              "ko": "저는 조용하고 평화로운 곳을 더 좋아해요.",
              "tip": "prefer 뒤에 명사 peaceful places를 바로 써요. '평화로운 곳'은 peaceful places예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'prefer'의 뜻은?",
              "ko": "",
              "tip": "prefer는 '더 좋아하다'예요. I prefer coffee. = 커피를 더 좋아해요.",
              "koreanAnswer": "더 좋아하다"
            },
            {
              "en": "Two or three cups so far.",
              "ko": "지금까지 두세 잔이요.",
              "tip": "'두세'는 two or three, '지금까지'는 so far예요. cups는 복수라 -s를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "'so far'의 뜻은?",
              "ko": "",
              "tip": "so far는 '지금까지'예요. How many cups so far? = 지금까지 몇 잔?",
              "koreanAnswer": "지금까지"
            },
            {
              "en": "Buenas noches.",
              "ko": "스페인어로 '잘 자요 / 좋은 밤이에요'.",
              "tip": "good night은 Buenas noches예요. noches(밤)는 여성형이라 Buenas를 써요!",
              "koreanAnswer": ""
            },
            {
              "en": "'좋은 아침' Buenos días와 '좋은 밤' Buenas noches, 바르게 짝지어진 것은?",
              "ko": "",
              "tip": "días는 남성형 Buenos, noches는 여성형 Buenas예요. días=아침, noches=밤!",
              "koreanAnswer": "Buenos días = 좋은 아침, Buenas noches = 좋은 밤"
            },
            {
              "en": "'Buenas noches.'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "Buenas는 '부에나스', noches는 '노체스'예요. '부에노스'가 아니에요!",
              "koreanAnswer": "'부에나스 노체스'"
            },
            {
              "en": "'Buenos días.'의 뜻은?",
              "ko": "",
              "tip": "Buenos días는 '좋은 아침'이에요. '좋은 밤'은 Buenas noches예요.",
              "koreanAnswer": "좋은 아침"
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "통화에서 \"I don't hear that. Slowly, please.\"라고 하셨어요. 자연스럽게 고치면?",
              "options": [
                "Sorry, I didn't hear that. Slowly, please.",
                "Sorry, I don't hear that. Slowly, please.",
                "Sorry, I didn't heard that. Slowly, please.",
                "Sorry, I didn't hear that. Slow, please."
              ],
              "answer": 0,
              "explain": "방금 못 들은 건 이미 지난 일이라 과거형 didn't hear예요. don't hear는 '지금 안 들려요'가 돼요. heard는 과거분사라 didn't 뒤에 오면 안 돼요."
            },
            {
              "type": "choice",
              "prompt": "'Sorry, I didn't hear that.'의 뜻은?",
              "options": [
                "죄송해요, 못 들었어요.",
                "죄송해요, 안 들려요.",
                "죄송해요, 들었어요.",
                "죄송해요, 못 봤어요."
              ],
              "answer": 0,
              "explain": "didn't hear는 '못 들었다(과거)'예요. hear는 '듣다'예요."
            },
            {
              "type": "type",
              "prompt": "'죄송해요, 못 들었어요.'를 직접 써 보세요.",
              "ko": "죄송해요, 못 들었어요.",
              "answer": "Sorry, I didn't hear that.",
              "hint": "Sorry, I didn't hear that · 5단어",
              "tts": "Sorry, I didn't hear that.",
              "tip": "didn't는 '디든트', hear는 '히어'. 과거니까 didn't를 꼭 써요."
            },
            {
              "type": "shadow",
              "en": "Sorry, I didn't hear that.",
              "ko": "죄송해요, 못 들었어요.",
              "pron": "Sorry는 '써리', didn't hear는 '디든트 히어', that은 '댓'."
            },
            {
              "type": "type",
              "prompt": "'천천히 말씀해 주세요.'를 직접 써 보세요.",
              "ko": "천천히 말씀해 주세요.",
              "answer": "Slowly, please.",
              "hint": "Slowly, please · 2단어",
              "tts": "Slowly, please.",
              "tip": "Slowly는 '슬로울리'. slow에 -ly를 붙여 '천천히'예요."
            },
            {
              "type": "shadow",
              "en": "Slowly, please.",
              "ko": "천천히 말씀해 주세요.",
              "pron": "Slowly는 '슬로울리', please는 '플리즈'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"I found my cat. On the street.\"라고 하셨어요. 모르는 고양이 한 마리를 길에서 찾았을 때는?",
              "options": [
                "I found a cat on the street.",
                "I found my cat on the street.",
                "I found cat on the street.",
                "I found a cat in the street."
              ],
              "answer": 0,
              "explain": "처음 말하는 고양이 한 마리는 a cat이에요. my cat은 '내 고양이'라 이미 아는 고양이를 가리켜요."
            },
            {
              "type": "type",
              "prompt": "'길에서 고양이 한 마리를 찾았어요.'를 직접 써 보세요.",
              "ko": "길에서 고양이 한 마리를 찾았어요.",
              "answer": "I found a cat on the street.",
              "hint": "I found a cat on the street · 7단어",
              "tts": "I found a cat on the street.",
              "tip": "find의 과거형은 found('파운드')예요. 모르는 한 마리는 a cat!"
            },
            {
              "type": "shadow",
              "en": "I found a cat on the street.",
              "ko": "길에서 고양이 한 마리를 찾았어요.",
              "pron": "found는 '파운드', a cat은 '어 캣', on the street은 '온 더 스트리트'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "'어제 방 청소를 안 했어요.'에 맞는 문장은?",
              "options": [
                "I didn't clean my room yesterday.",
                "I didn't cleaned my room yesterday.",
                "I don't clean my room yesterday.",
                "I didn't cleaning my room yesterday."
              ],
              "answer": 0,
              "explain": "어제 안 한 일이라 didn't + 동사원형 clean이에요. cleaned를 쓰면 틀려요."
            },
            {
              "type": "type",
              "prompt": "'어제 방 청소를 안 했어요.'를 직접 써 보세요.",
              "ko": "어제 방 청소를 안 했어요.",
              "answer": "I didn't clean my room yesterday.",
              "hint": "I didn't clean my room yesterday · 7단어",
              "tts": "I didn't clean my room yesterday.",
              "tip": "didn't + 동사원형 clean! yesterday는 문장 끝에 와요."
            },
            {
              "type": "shadow",
              "en": "I didn't clean my room yesterday.",
              "ko": "어제 방 청소를 안 했어요.",
              "pron": "didn't는 '디든트', clean은 '클린', yesterday는 '예스터데이'."
            },
            {
              "type": "type",
              "prompt": "'청소기를 돌려야 했어요.'를 직접 써 보세요.",
              "ko": "청소기를 돌려야 했어요.",
              "answer": "I had to vacuum.",
              "hint": "I had to vacuum · 4단어",
              "tts": "I had to vacuum.",
              "tip": "have to의 과거는 had to! vacuum은 '배큐엄'이에요."
            },
            {
              "type": "shadow",
              "en": "I had to vacuum.",
              "ko": "청소기를 돌려야 했어요.",
              "pron": "had to는 '해드 투'(빠르면 '해투'), vacuum은 '배큐엄'이에요."
            },
            {
              "type": "choice",
              "prompt": "'어제 청소기를 돌려야 했어요.'에 맞는 문장은?",
              "options": [
                "I had to vacuum.",
                "I have to vacuum.",
                "I had to vacuumed.",
                "I had vacuum."
              ],
              "answer": 0,
              "explain": "과거에는 had to + 동사원형 vacuum이에요. have to는 지금 해야 할 일이에요."
            },
            {
              "type": "choice",
              "prompt": "'네가 말한 게 좋았어.'에 맞는 문장은?",
              "options": [
                "I liked what you said.",
                "I like what you said.",
                "I liked what you say.",
                "I liked what you sayed."
              ],
              "answer": 0,
              "explain": "지난 일이라 like의 과거형 liked를 써요. say의 과거는 said예요."
            },
            {
              "type": "type",
              "prompt": "'네가 말한 게 좋았어.'를 직접 써 보세요.",
              "ko": "네가 말한 게 좋았어.",
              "answer": "I liked what you said.",
              "hint": "I liked what you said · 5단어",
              "tts": "I liked what you said.",
              "tip": "l-i-k-e-d. liked는 '라이크트'로 읽어요. what you said는 '와츄 세드'."
            },
            {
              "type": "shadow",
              "en": "I liked what you said.",
              "ko": "네가 말한 게 좋았어.",
              "pron": "liked는 '라이크트', what you said는 '와츄 세드'로 붙여요."
            },
            {
              "type": "blank",
              "sentence": "I ___ coffee this morning.",
              "ko": "오늘 아침 커피 마셨어요.",
              "options": [
                "drank",
                "drink",
                "drinked",
                "drinking"
              ],
              "answer": 0,
              "explain": "마신 건 과거 일이라 drink의 과거형 drank를 써요."
            },
            {
              "type": "type",
              "prompt": "'커피 마셨어요.'를 직접 써 보세요.",
              "ko": "커피 마셨어요.",
              "answer": "I drank coffee.",
              "hint": "I drank coffee · 3단어",
              "tts": "I drank coffee.",
              "tip": "d-r-a-n-k. drink의 과거형은 drank('드랭크')예요."
            },
            {
              "type": "choice",
              "prompt": "'I drank coffee.'의 발음으로 가장 가까운 것은?",
              "options": [
                "'아이 드랭크 커피'",
                "'아이 드링크 커피'",
                "'아이 드링크드 커피'",
                "'아이 드링커 커피'"
              ],
              "answer": 0,
              "explain": "drank는 '드랭크'예요. drink('드링크')와 구별해요."
            },
            {
              "type": "choice",
              "prompt": "'저는 조용하고 평화로운 곳을 더 좋아해요.'에 맞는 문장은?",
              "options": [
                "I prefer peaceful places.",
                "I prefer peace places.",
                "I prefer peaceful place.",
                "I prefer to peaceful places."
              ],
              "answer": 0,
              "explain": "prefer 뒤에 명사 peaceful places를 바로 써요. '평화로운 곳'은 peaceful places예요."
            },
            {
              "type": "type",
              "prompt": "'저는 조용하고 평화로운 곳을 더 좋아해요.'를 직접 써 보세요.",
              "ko": "저는 조용하고 평화로운 곳을 더 좋아해요.",
              "answer": "I prefer peaceful places.",
              "hint": "I prefer peaceful places · 4단어",
              "tts": "I prefer peaceful places.",
              "tip": "prefer는 '프리퍼', peaceful은 '피스풀', places는 '플레이시스'."
            },
            {
              "type": "shadow",
              "en": "I prefer peaceful places.",
              "ko": "저는 조용하고 평화로운 곳을 더 좋아해요.",
              "pron": "prefer는 '프리퍼', peaceful은 '피스풀', places는 '플레이시스'."
            },
            {
              "type": "choice",
              "prompt": "'지금까지 두세 잔이요.'에 맞는 말은?",
              "options": [
                "Two or three cups so far.",
                "Two or three cup so far.",
                "Two and three cups so far.",
                "Two or three cups far so."
              ],
              "answer": 0,
              "explain": "'두세'는 two or three, '지금까지'는 so far예요. cups는 복수라 -s를 붙여요."
            },
            {
              "type": "type",
              "prompt": "'지금까지 두세 잔이요.'를 직접 써 보세요.",
              "ko": "지금까지 두세 잔이요.",
              "answer": "Two or three cups so far.",
              "hint": "Two or three cups so far · 6단어",
              "tts": "Two or three cups so far.",
              "tip": "two or three는 '투 오어 쓰리', so far는 '소 파'로 붙여요."
            },
            {
              "type": "shadow",
              "en": "Two or three cups so far.",
              "ko": "지금까지 두세 잔이요.",
              "pron": "two or three는 '투 오어 쓰리', cups는 '컵스', so far는 '소 파'."
            },
            {
              "type": "choice",
              "prompt": "스페인어로 '잘 자요 / 좋은 밤이에요'는?",
              "options": [
                "Buenas noches.",
                "Buenos días.",
                "Buenos noches.",
                "Buenas días."
              ],
              "answer": 0,
              "explain": "good night은 Buenas noches예요. noches(밤)는 여성형이라 Buenas를 써요!"
            },
            {
              "type": "type",
              "prompt": "스페인어로 '잘 자요.'를 직접 써 보세요.",
              "ko": "잘 자요 / 좋은 밤이에요. (스페인어)",
              "answer": "Buenas noches.",
              "hint": "Buenas noches · 2단어",
              "tts": "Buenas noches.",
              "tip": "B-u-e-n-a-s! Buenas의 a를 꼭 써요. noches는 c-h가 'ㅊ' 소리예요."
            },
            {
              "type": "shadow",
              "en": "Buenas noches.",
              "ko": "스페인어로 '잘 자요 / 좋은 밤이에요'.",
              "pron": "스페인어로 '부에나스 노체스'. Buenas의 a를 꼭! '부에노스'가 아니에요."
            }
          ]
        },
        {
          "id": "ai-1225-l5",
          "title": "🥟 Taiwanese food · I found a flower · Ohayō",
          "emoji": "🥟",
          "intro": "12월 25일 오후 6시 재시도 영어 통화에서 나눈 표현을 모았어요. 전화가 잘 들리는지 물었을 때 I think I can heal you.라고 하셨는데, '치료하다' heal('힐')이 아니라 '듣다' hear('히어')예요. 점심은 I had lunch outside.('밖에서 점심을 먹었어요') — lunch·breakfast·dinner 앞에는 a를 붙이지 않아요. 대만 음식은 Taiwan food가 아니라 Taiwanese food('타이와니즈')이고, 지난 일이라 was good이에요. '당연하죠' Absolutely.도 정말 잘 쓰셨어요! 가지고 있는 게 없을 때는 I don't have one.처럼 목적어 one까지 붙여요. 짠 과자는 I like salty snacks.(sweet snacks는 단 과자) 오늘 밤 계획은 I'm not gonna do anything.(gonna = going to) 일할 필요 없을 때는 I don't have to work., 꽃 한 송이를 찾았을 때는 I found a flower.(find → found)예요. 마지막 일본어 퀴즈 '좋은 아침이에요'는 Ohayō gozaimasu.(おはようございます)! こんにちは(안녕하세요)·ありがとう(고마워요)·すみません(실례합니다)와 함께 기억해요. Great job today!",
          "phrases": [
            {
              "en": "I think I can hear you.",
              "ko": "들리는 것 같아요.",
              "pron": "hear는 '히어'! heal('힐')과 달리 끝을 r 소리로 혀를 살짝 말아요. I think은 '아이 씽크'."
            },
            {
              "en": "I had lunch outside.",
              "ko": "밖에서 점심을 먹었어요.",
              "pron": "had lunch는 '해드 런치', outside는 '아웃사이드'. lunch 앞에는 a를 붙이지 않아요."
            },
            {
              "en": "Taiwanese food was good.",
              "ko": "대만 음식이 맛있었어요.",
              "pron": "Taiwanese는 '타이와니즈'(대만의), Taiwan은 나라 이름 '타이완'. was good은 '워즈 굿'."
            },
            {
              "en": "I prefer Korean food.",
              "ko": "한식을 더 선호해요.",
              "pron": "prefer는 '프리퍼', Korean food는 '코리안 푸드'. absolutely는 '앱솔루틀리'."
            },
            {
              "en": "I don't have one.",
              "ko": "저는 없어요.",
              "pron": "don't have one은 '돈트 해브 원'으로 붙여요. one을 빼먹지 마세요."
            },
            {
              "en": "I like salty snacks.",
              "ko": "짠 과자를 좋아해요.",
              "pron": "salty는 '쏠티', snacks는 '스낵스'. sweet snacks는 '스위트 스낵스'(단 과자)."
            },
            {
              "en": "I'm not gonna do anything.",
              "ko": "아무것도 안 할 거예요.",
              "pron": "I'm not gonna는 '아임 낫 거너'(= going to), anything은 '애니띵'."
            },
            {
              "en": "I don't have to work.",
              "ko": "일할 필요 없어요.",
              "pron": "don't have to는 '돈트 해프 투'(빠르면 '돈트 해투'), work는 '워크'."
            },
            {
              "en": "I found a flower.",
              "ko": "꽃 한 송이를 찾았어요.",
              "pron": "found는 '파운드'(find의 과거), a flower는 '어 플라워'. It was green은 '잇 워즈 그린'."
            },
            {
              "en": "Ohayō gozaimasu.",
              "ko": "일본어로 '좋은 아침이에요' (おはようございます).",
              "pron": "일본어 '오하요오 고자이마스'. おはようございます는 '좋은 아침이에요'의 정중한 인사예요."
            }
          ],
          "notes": [
            {
              "en": "I think I can hear you.",
              "ko": "들리는 것 같아요.",
              "tip": "hear('히어')는 끝을 r 소리로 혀를 살짝 말고, heal('힐')은 l 소리로 혀를 윗니 뒤에 붙여요. '듣다'는 hear예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'hear'와 'heal'을 바르게 짝지은 것은?",
              "ko": "",
              "tip": "hear는 '히어', heal은 '힐'이에요. r 소리와 l 소리를 구별해요.",
              "koreanAnswer": "hear = 듣다 ('히어'), heal = 치료하다 ('힐')"
            },
            {
              "en": "I had lunch outside.",
              "ko": "밖에서 점심을 먹었어요.",
              "tip": "lunch·breakfast·dinner 앞에는 a를 붙이지 않아요. I had lunch outside.예요. outside는 한 단어예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'outside'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "outside는 '아웃사이드'예요.",
              "koreanAnswer": "'아웃사이드'"
            },
            {
              "en": "I had breakfast. / I had dinner.",
              "ko": "",
              "tip": "breakfast·lunch·dinner 모두 a 없이 써요. I had lunch outside.도 같은 규칙이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "Taiwanese food",
              "ko": "",
              "tip": "Taiwan(나라) → Taiwanese(대만의). Korea → Korean처럼 나라 이름이 형용사로 바뀌어요.",
              "koreanAnswer": ""
            },
            {
              "en": "Taiwanese food was good.",
              "ko": "대만 음식이 맛있었어요.",
              "tip": "Taiwanese는 '타이와니즈', food는 '푸드', was good은 '워즈 굿'.",
              "koreanAnswer": ""
            },
            {
              "en": "'Taiwanese'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "Taiwanese는 '타이와니즈'예요. Taiwan('타이완')과 달라요.",
              "koreanAnswer": "'타이와니즈'"
            },
            {
              "en": "I prefer Korean food.",
              "ko": "한식을 더 선호해요.",
              "tip": "prefer('프리퍼')와 Korean food('코리안 푸드')를 잘 들어 보세요.",
              "koreanAnswer": ""
            },
            {
              "en": "통화에서 'Absolutely!'라고 하셨어요. 이 말의 뜻은?",
              "ko": "",
              "tip": "Absolutely는 '정말, 당연히'라는 뜻의 강조 표현이에요. 통화에서 정말 잘 쓰셨어요!",
              "koreanAnswer": "정말 / 당연히"
            },
            {
              "en": "'prefer'의 뜻은?",
              "ko": "",
              "tip": "prefer는 '더 좋아하다'예요. I prefer Korean food. = 한식을 더 좋아해요.",
              "koreanAnswer": "더 좋아하다"
            },
            {
              "en": "I don't have one.",
              "ko": "저는 없어요.",
              "tip": "영어에서는 목적어 one까지 붙여야 자연스러워요. I don't have one.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'I don't have one.'의 뜻은?",
              "ko": "",
              "tip": "have는 '가지다', one은 앞에 나온 물건 하나를 가리켜요.",
              "koreanAnswer": "저는 없어요."
            },
            {
              "en": "'I don't have one.'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "don't는 '돈트', have는 '해브', one은 '원'이에요.",
              "koreanAnswer": "'아이 돈트 해브 원'"
            },
            {
              "en": "I like salty snacks.",
              "ko": "짠 과자를 좋아해요.",
              "tip": "맛을 나타내는 형용사는 salty예요. salt는 명사 '소금'이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "'단 과자'와 '짠 과자'를 바르게 짝지은 것은?",
              "ko": "",
              "tip": "salty는 '짠', sweet는 '단'이에요. snacks는 복수라 s를 붙여요.",
              "koreanAnswer": "sweet snacks = 단 과자, salty snacks = 짠 과자"
            },
            {
              "en": "'sweet snacks'의 뜻은?",
              "ko": "",
              "tip": "sweet은 '단', salty는 '짠'이에요.",
              "koreanAnswer": "단 과자"
            },
            {
              "en": "I'm not gonna do anything.",
              "ko": "아무것도 안 할 거예요.",
              "tip": "앞으로 할 일은 be going to(말할 때 gonna)로 말해요. gonna 뒤에는 동사원형 do가 와요.",
              "koreanAnswer": ""
            },
            {
              "en": "going to",
              "ko": "",
              "tip": "gonna는 going to를 말할 때 줄여 쓰는 말이에요. 글로 쓸 때는 going to가 좋아요.",
              "koreanAnswer": ""
            },
            {
              "en": "'I'm not gonna do anything.'의 뜻은?",
              "ko": "",
              "tip": "gonna = going to라서 앞으로의 계획이에요. not이 있으니 '아무것도 안 할 거예요'예요.",
              "koreanAnswer": "아무것도 안 할 거예요."
            },
            {
              "en": "I don't have to work.",
              "ko": "일할 필요 없어요.",
              "tip": "have to는 '~해야 한다', 그 부정 don't have to는 '~할 필요 없다'예요. 통화에서 말한 I don't have to work.가 정답이에요!",
              "koreanAnswer": ""
            },
            {
              "en": "'I don't have to work.'의 뜻은?",
              "ko": "",
              "tip": "don't have to는 '~할 필요 없다'예요. '~하면 안 된다'는 mustn't예요.",
              "koreanAnswer": "일할 필요 없어요."
            },
            {
              "en": "'I don't have to work.'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "have to는 '해프 투', work는 '워크'예요.",
              "koreanAnswer": "'아이 돈트 해프 투 워크'"
            },
            {
              "en": "I found a flower.",
              "ko": "꽃 한 송이를 찾았어요.",
              "tip": "find의 과거는 found(ed 없음)예요. flower는 자음 소리로 시작해 a flower예요.",
              "koreanAnswer": ""
            },
            {
              "en": "It was green.",
              "ko": "",
              "tip": "지난 일이라 과거 was예요. It was green. = 초록색이었어요.",
              "koreanAnswer": ""
            },
            {
              "en": "'flower'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "flower는 '플라워'예요. floor('플로어')와 다르게 r 소리를 살려요.",
              "koreanAnswer": "'플라워'"
            },
            {
              "en": "Ohayō gozaimasu. (おはようございます)",
              "ko": "",
              "tip": "おはようございます(오하요오 고자이마스)는 '좋은 아침이에요'의 정중한 인사예요. こんにちは는 낮 인사, ありがとう는 고마워요, すみません은 실례합니다예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'Ohayō gozaimasu.'의 뜻은?",
              "ko": "",
              "tip": "おはようございます는 아침 인사 '좋은 아침이에요'예요.",
              "koreanAnswer": "좋은 아침이에요"
            },
            {
              "en": "'こんにちは'의 뜻은?",
              "ko": "",
              "tip": "こんにちは(곤니치와)는 낮에 쓰는 '안녕하세요'예요.",
              "koreanAnswer": "안녕하세요 (낮 인사)"
            },
            {
              "en": "Ohayō gozaimasu.",
              "ko": "일본어로 '좋은 아침이에요' (おはようございます).",
              "tip": "お하요오 고자이마스. Ohayō는 길게 '오하요오', 뒤에 gozaimasu를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "breakfast, lunch, dinner",
              "ko": "",
              "tip": "세 끼 식사 이름 breakfast·lunch·dinner에는 a를 붙이지 않아요.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "'들리는 것 같아요.'에 맞는 문장은?",
              "options": [
                "I think I can hear you.",
                "I think I can heal you.",
                "I think I can hear to you.",
                "I think hear can you."
              ],
              "answer": 0,
              "explain": "hear는 '듣다'예요. heal은 '치료하다'라서 뜻이 달라요. can 뒤에는 동사원형 hear가 와요."
            },
            {
              "type": "type",
              "prompt": "'들리는 것 같아요.'를 직접 써 보세요.",
              "ko": "들리는 것 같아요.",
              "answer": "I think I can hear you.",
              "hint": "I think I can hear you · 6단어",
              "tts": "I think I can hear you.",
              "tip": "hear는 '히어'로 끝을 r 소리. heal('힐')이 아니에요."
            },
            {
              "type": "shadow",
              "en": "I think I can hear you.",
              "ko": "들리는 것 같아요.",
              "pron": "I think은 '아이 씽크', can hear you는 '캔 히어 유'로 붙여서."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"I had a lunch outside.\"라고 하셨어요. 자연스럽게 고치면?",
              "options": [
                "I had lunch outside.",
                "I had a lunch outside.",
                "I had lunch in outside.",
                "I had lunch out side."
              ],
              "answer": 0,
              "explain": "lunch·breakfast·dinner 앞에는 a를 붙이지 않아요. I had lunch outside.예요. outside는 한 단어예요."
            },
            {
              "type": "type",
              "prompt": "'밖에서 점심을 먹었어요.'를 직접 써 보세요.",
              "ko": "밖에서 점심을 먹었어요.",
              "answer": "I had lunch outside.",
              "hint": "I had lunch outside · 4단어",
              "tts": "I had lunch outside.",
              "tip": "lunch 앞에 a를 붙이지 마세요! outside는 한 단어예요."
            },
            {
              "type": "shadow",
              "en": "I had lunch outside.",
              "ko": "밖에서 점심을 먹었어요.",
              "pron": "had lunch는 '해드 런치', outside는 '아웃사이드'."
            },
            {
              "type": "choice",
              "prompt": "'대만 음식이 맛있었어요.'에 맞는 문장은?",
              "options": [
                "Taiwanese food was good.",
                "Taiwanese food is good yesterday.",
                "Taiwan food was good.",
                "Taiwanese foods was good."
              ],
              "answer": 0,
              "explain": "Taiwanese는 형용사라 food 앞에 와요. 지난 일이라 was good이에요."
            },
            {
              "type": "type",
              "prompt": "'대만 음식이 맛있었어요.'를 직접 써 보세요.",
              "ko": "대만 음식이 맛있었어요.",
              "answer": "Taiwanese food was good.",
              "hint": "Taiwanese food was good · 4단어",
              "tts": "Taiwanese food was good.",
              "tip": "Taiwanese는 T-a-i-w-a-n-e-s-e! 끝에 -ese를 붙여요."
            },
            {
              "type": "shadow",
              "en": "Taiwanese food was good.",
              "ko": "대만 음식이 맛있었어요.",
              "pron": "Taiwanese는 '타이와니즈', food는 '푸드', was good은 '워즈 굿'."
            },
            {
              "type": "choice",
              "prompt": "'한식을 더 선호해요.'에 맞는 문장은?",
              "options": [
                "I prefer Korean food.",
                "I prefer Korean foods.",
                "I prefer to Korean food.",
                "I prefer than Korean food."
              ],
              "answer": 0,
              "explain": "prefer 뒤에 명사 Korean food를 바로 써요."
            },
            {
              "type": "type",
              "prompt": "'한식을 더 선호해요.'를 직접 써 보세요.",
              "ko": "한식을 더 선호해요.",
              "answer": "I prefer Korean food.",
              "hint": "I prefer Korean food · 4단어",
              "tts": "I prefer Korean food.",
              "tip": "prefer는 '프리퍼', Korean은 '코리안'."
            },
            {
              "type": "shadow",
              "en": "I prefer Korean food.",
              "ko": "한식을 더 선호해요.",
              "pron": "prefer는 '프리퍼', Korean food는 '코리안 푸드'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"I don't have.\"라고 하셨어요. '저는 없어요.'라고 하려면?",
              "options": [
                "I don't have one.",
                "I don't have.",
                "I don't have it one.",
                "I no have one."
              ],
              "answer": 0,
              "explain": "영어에서는 목적어 one까지 붙여야 자연스러워요. I don't have one.예요."
            },
            {
              "type": "type",
              "prompt": "'저는 없어요.'를 직접 써 보세요.",
              "ko": "저는 없어요.",
              "answer": "I don't have one.",
              "hint": "I don't have one · 4단어",
              "tts": "I don't have one.",
              "tip": "don't have one을 '돈트 해브 원'으로 붙여요. one을 빼먹지 마세요."
            },
            {
              "type": "shadow",
              "en": "I don't have one.",
              "ko": "저는 없어요.",
              "pron": "don't have one은 '돈트 해브 원'으로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "'짠 과자를 좋아해요.'에 맞는 문장은?",
              "options": [
                "I like salty snacks.",
                "I like salty snack.",
                "I like salt snacks.",
                "I like salties snacks."
              ],
              "answer": 0,
              "explain": "짠맛은 salty('쏠티'), 과자는 복수 snacks예요."
            },
            {
              "type": "type",
              "prompt": "'짠 과자를 좋아해요.'를 직접 써 보세요.",
              "ko": "짠 과자를 좋아해요.",
              "answer": "I like salty snacks.",
              "hint": "I like salty snacks · 4단어",
              "tts": "I like salty snacks.",
              "tip": "salty는 '쏠티', snacks는 '스낵스'."
            },
            {
              "type": "shadow",
              "en": "I like salty snacks.",
              "ko": "짠 과자를 좋아해요.",
              "pron": "salty는 '쏠티', snacks는 '스낵스'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"I don't do anything.\"이라고 하셨어요. '오늘 밤 아무것도 안 할 거예요.'라고 하려면?",
              "options": [
                "I'm not gonna do anything.",
                "I don't do anything.",
                "I'm not gonna doing anything.",
                "I'm not going do anything."
              ],
              "answer": 0,
              "explain": "앞으로 할 일은 be going to(말할 때 gonna)로 말해요. gonna 뒤에는 동사원형 do가 와요."
            },
            {
              "type": "type",
              "prompt": "'아무것도 안 할 거예요.'를 직접 써 보세요. going to를 gonna로 줄여도 정답이에요.",
              "ko": "아무것도 안 할 거예요.",
              "answer": "I'm not gonna do anything.",
              "hint": "I'm not gonna do anything · 6단어",
              "tts": "I'm not gonna do anything.",
              "tip": "gonna는 going to의 줄임말. gonna 뒤에는 동사원형 do, anything은 한 단어예요. I'm gonna는 I am going to와 완전히 같은 뜻이에요!",
              "accept": [
                "I'm not going to do anything.",
                "I am not going to do anything.",
                "I am not gonna do anything.",
                "I'm gonna do nothing.",
                "I am going to do nothing.",
                "I'm going to do nothing."
              ]
            },
            {
              "type": "shadow",
              "en": "I'm not gonna do anything.",
              "ko": "아무것도 안 할 거예요.",
              "pron": "I'm not gonna는 '아임 낫 거너', anything은 '애니띵'."
            },
            {
              "type": "choice",
              "prompt": "'일할 필요 없어요.'에 맞는 문장은?",
              "options": [
                "I don't have to work.",
                "I don't have work.",
                "I don't have to working.",
                "I don't have working."
              ],
              "answer": 0,
              "explain": "have to는 '~해야 한다', 그 부정 don't have to는 '~할 필요 없다'예요. 통화에서 말한 I don't have to work.가 정답이에요!"
            },
            {
              "type": "type",
              "prompt": "'일할 필요 없어요.'를 직접 써 보세요.",
              "ko": "일할 필요 없어요.",
              "answer": "I don't have to work.",
              "hint": "I don't have to work · 5단어",
              "tts": "I don't have to work.",
              "tip": "don't have to는 '돈트 해프 투'. to를 꼭 넣어요."
            },
            {
              "type": "shadow",
              "en": "I don't have to work.",
              "ko": "일할 필요 없어요.",
              "pron": "don't have to는 '돈트 해프 투', work는 '워크'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"I find flower.\"라고 하셨어요. '꽃 한 송이를 찾았어요.'라고 하려면?",
              "options": [
                "I found a flower.",
                "I find flower.",
                "I found flower.",
                "I find a flower."
              ],
              "answer": 0,
              "explain": "찾은 건 지난 일이라 과거형 found예요. 한 송이를 처음 말하니 a flower예요."
            },
            {
              "type": "type",
              "prompt": "'꽃 한 송이를 찾았어요.'를 직접 써 보세요.",
              "ko": "꽃 한 송이를 찾았어요.",
              "answer": "I found a flower.",
              "hint": "I found a flower · 4단어",
              "tts": "I found a flower.",
              "tip": "found는 '파운드', a flower는 '어 플라워'."
            },
            {
              "type": "shadow",
              "en": "I found a flower.",
              "ko": "꽃 한 송이를 찾았어요.",
              "pron": "found는 '파운드', a flower는 '어 플라워'."
            },
            {
              "type": "choice",
              "prompt": "'Ohayō gozaimasu.'의 뜻은?",
              "options": [
                "좋은 아침이에요",
                "좋은 밤이에요",
                "고마워요",
                "안녕히 계세요"
              ],
              "answer": 0,
              "explain": "おはようございます는 아침 인사 '좋은 아침이에요'예요."
            },
            {
              "type": "shadow",
              "en": "Ohayō gozaimasu.",
              "ko": "일본어로 '좋은 아침이에요' (おはようございます).",
              "pron": "일본어 '오하요오 고자이마스'. おはようございます."
            },
            {
              "type": "type",
              "prompt": "일본어로 '좋은 아침이에요'를 로마자로 직접 써 보세요.",
              "ko": "좋은 아침이에요. (일본어 おはようございます)",
              "answer": "Ohayō gozaimasu.",
              "hint": "Ohayō gozaimasu · 2단어",
              "tts": "Ohayō gozaimasu.",
              "tip": "お하요오 고자이마스. Ohayō는 길게 '오하요오', 뒤에 gozaimasu를 붙여요.",
              "accept": [
                "Ohayo gozaimasu.",
                "Ohayou gozaimasu."
              ]
            }
          ]
        },
      ],
    },
    {
      "id": "ai-1226",
      "date": "2026-12-26",
      "title": "12월 26일 · portrait·snowing a lot·De nada·when I was young·smell of bread·Konbanwa·I tried·plays·I'm gonna do nothing·Agua",
      "subtitle": "A portrait of my family is in my picture frame. · I bought what my friend recommended. · I watched three movies so far. · It's snowing a lot. · I'm gonna walk my dog. · What does \"cozy\" mean? · Resting on the sofa feels cozy. · Quiet sounds make me feel peaceful. · Why are you so fast? · De nada. · Can you speak more slowly? · I don't understand your dialogue. · When I was young, I played the keyboard. · What did you like to play as a child? · I played music when I was young. · I like the smell of bread and coffee. · I want to fly. · Every single day and every moment. · She always sleeps. · I sleep a lot at home, too. · Konbanwa. · Ask me a question. · I didn't hear you. · I didn't do anything yesterday. · I found a flower and another dog. · When I was young, I played the keyboard. · She always plays at home. · I tried what you said. · What did you watch so far? · I'm gonna do nothing tonight. · Agua.",
      "emoji": "❄️",
      "color": "sky",
      "custom": true,
      "lessons": [
        {
          "id": "ai-1226-l1",
          "title": "❄️ portrait · snowing a lot · De nada",
          "emoji": "❄️",
          "intro": "12월 26일 토요일 오전 8시 영어 통화에서 나눈 표현을 모았어요. 12월 23일에 배운 picture frame(액자)을 떠올리며 가족 초상화 이야기를 했어요. '가족 초상화'는 a portrait of my family, '내 액자 안에'는 in my picture frame이에요. '친구가 추천한 걸 샀어요'는 I bought what my friend recommended. — what my friend recommended를 한 덩어리로 보고 I bought / what my friend recommended처럼 끊어 읽으면 쉬워요. '지금까지 영화 세 편을 봤어요'는 I watched three movies so far.(watch → watched) '눈이 많이 와요'는 It's snowing a lot.(snowing well이 아니라 a lot!) '강아지 산책시킬 거예요'는 I'm gonna walk my dog.(= I'm going to walk my dog.)예요. 'cozy가 무슨 뜻이에요?'는 What does \"cozy\" mean? — mean은 일반동사라 does를 써요. 소파에서 쉬는 건 Resting on the sofa feels cozy., '조용한 소리가 나를 평온하게 해줘요'는 Quiet sounds make me feel peaceful.예요. 통화 끝에 직접 Why are you so fast?라고 물어보셨는데 정말 잘 만든 실전 문장이에요! 천천히 말해 달라고 할 때는 Can you speak more slowly?, 못 알아들었을 때는 I don't understand your dialogue.예요. 마지막 스페인어 퀴즈 '천만에요'는 De nada.('데 나다')! 정답을 맞히셨어요. Great job today!",
          "phrases": [
            {
              "en": "A portrait of my family is in my picture frame.",
              "ko": "가족 초상화가 내 액자 안에 있어요.",
              "pron": "portrait는 '포-트릿'(POR-tret), picture frame은 '픽처 프레임'. of my family는 '어브 마이 패밀리'로 이어서."
            },
            {
              "en": "I bought what my friend recommended.",
              "ko": "친구가 추천한 걸 샀어요.",
              "pron": "bought는 '봇'(buy의 과거), recommended는 '레커멘디드'. I bought / what my friend recommended 두 덩어리로."
            },
            {
              "en": "I watched three movies so far.",
              "ko": "지금까지 영화 세 편을 봤어요.",
              "pron": "watched는 '워치트', three movies는 '쓰리 무비즈', so far는 '소 파'."
            },
            {
              "en": "It's snowing a lot.",
              "ko": "눈이 많이 와요.",
              "pron": "It's snowing은 '잇츠 스노잉', a lot은 '어 랏'으로 붙여요. well이 아니에요."
            },
            {
              "en": "I'm gonna walk my dog.",
              "ko": "강아지 산책시킬 거예요.",
              "pron": "I'm gonna는 '아임 거너'(= I'm going to), walk my dog는 '워크 마이 도그'."
            },
            {
              "en": "What does \"cozy\" mean?",
              "ko": "\"cozy\"가 무슨 뜻이에요?",
              "pron": "cozy는 '코우지', mean은 '민'. does는 '더즈'로 가볍게."
            },
            {
              "en": "Resting on the sofa feels cozy.",
              "ko": "소파에서 쉬는 게 포근하게 느껴져요.",
              "pron": "resting은 '레스팅'(r 소리: 혀끝을 위로 살짝), feels cozy는 '필즈 코우지'."
            },
            {
              "en": "Quiet sounds make me feel peaceful.",
              "ko": "조용한 소리가 나를 평온하게 해줘요.",
              "pron": "quiet는 '콰이엇', peaceful은 '피스풀'. make me feel은 '메이크 미 필'로 붙여요."
            },
            {
              "en": "Why are you so fast?",
              "ko": "왜 이렇게 빨라요?",
              "pron": "Why are you는 '와이 아 유', so fast는 '소 패스트'."
            },
            {
              "en": "De nada.",
              "ko": "스페인어로 '천만에요' (De nada · '데 나다')",
              "pron": "스페인어로 '데 나다'. 영어 You're welcome과 같은 뜻이에요."
            }
          ],
          "notes": [
            {
              "en": "A portrait of my family is in my picture frame.",
              "ko": "가족 초상화가 내 액자 안에 있어요.",
              "tip": "'가족 초상화'는 a portrait of my family, '내 액자 안에'는 in my picture frame이에요. portrait 앞에 a를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "'portrait'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "portrait는 '포-트릿'에 가깝게 읽어요. 앞쪽에 강세를 두고 뒤의 ai는 짧게 '릿'으로 들려요.",
              "koreanAnswer": "'포-트릿' (POR-tret)"
            },
            {
              "en": "'portrait'의 뜻은?",
              "ko": "",
              "tip": "portrait는 사람 얼굴을 그린 '초상화'예요. 사진·그림은 picture, 액자는 picture frame이에요.",
              "koreanAnswer": "초상화"
            },
            {
              "en": "picture frame",
              "ko": "",
              "tip": "'액자'는 picture frame(또는 photo frame)이에요. frame은 '틀', picture는 '사진, 그림'이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I bought what my friend recommended.",
              "ko": "친구가 추천한 걸 샀어요.",
              "tip": "이미 산 건 지난 일이라 recommended처럼 과거형을 써요. what + 주어(my friend) + 과거동사(recommended) 순서예요.",
              "koreanAnswer": ""
            },
            {
              "en": "what",
              "ko": "",
              "tip": "'~한 것'은 what으로 시작해요. what my friend recommended = 친구가 추천한 것이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I bought / what my friend recommended.",
              "ko": "",
              "tip": "I bought(샀어요) / what my friend recommended(친구가 추천한 것) 두 덩어리로 끊어 읽으면 쉬워요. what you said(네가 말한 것)도 같은 틀이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "'recommend'의 뜻은?",
              "ko": "",
              "tip": "recommend는 '추천하다'예요. 과거형은 recommended예요.",
              "koreanAnswer": "추천하다"
            },
            {
              "en": "what you said",
              "ko": "",
              "tip": "what + 주어 + 동사: what you said예요. 오늘 문장도 what my friend recommended예요.",
              "koreanAnswer": ""
            },
            {
              "en": "what I bought",
              "ko": "",
              "tip": "what + 주어(I) + 과거동사(bought) 순서예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I watched three movies so far.",
              "ko": "지금까지 영화 세 편을 봤어요.",
              "tip": "이미 본 일이라 watch의 과거형 watched를 쓰고, 세 편이라 movies로 복수예요. '지금까지'는 so far예요.",
              "koreanAnswer": ""
            },
            {
              "en": "so far",
              "ko": "",
              "tip": "so far가 '지금까지'예요. 12월 25일에 배운 표현이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "watched",
              "ko": "",
              "tip": "watch + ed = watched('워치트')예요. 끝이 t 소리로 나요.",
              "koreanAnswer": ""
            },
            {
              "en": "I watched it.",
              "ko": "",
              "tip": "이미 본 일은 I watched it.이에요. 지금 보는 중이면 I'm watching it.이라고 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "지난 일을 말할 때 과거형 watched가 필요한 이유는?",
              "ko": "",
              "tip": "이미 지난 일은 과거형 watched로 말해요. 매주 보는 습관이면 I watch movies every week.처럼 현재형을 써요.",
              "koreanAnswer": "이미 본 지난 일이라서"
            },
            {
              "en": "It's snowing a lot.",
              "ko": "눈이 많이 와요.",
              "tip": "'많이'는 well이 아니라 a lot을 써요. 지금 오고 있으니 It's snowing a lot.이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "snowing a lot",
              "ko": "",
              "tip": "눈·비가 '많이' 온다고 할 때는 a lot을 써요. snowing a lot이 자연스러워요.",
              "koreanAnswer": ""
            },
            {
              "en": "'snow'의 뜻은?",
              "ko": "",
              "tip": "snow는 '눈, 눈이 내리다'예요. snowing은 '눈이 오는 중'이에요.",
              "koreanAnswer": "눈 (눈이 내리다)"
            },
            {
              "en": "It's snowing now.",
              "ko": "",
              "tip": "지금 하고 있는 일은 be동사 + -ing: It's snowing now.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm gonna walk my dog.",
              "ko": "강아지 산책시킬 거예요.",
              "tip": "gonna 뒤에는 동사원형 walk가 와요. '내 강아지'는 my dog이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm going to walk my dog.",
              "ko": "강아지 산책시킬 거예요.",
              "tip": "am을 줄인 I'm을 잊지 마세요. 정식 형태는 I'm going to walk my dog.이고, 말할 때 쓰는 I'm gonna walk my dog.도 정답으로 인정돼요.",
              "koreanAnswer": ""
            },
            {
              "en": "going to",
              "ko": "",
              "tip": "gonna = going to예요. 말할 때 자주 쓰고, 글로 쓸 때는 going to가 좋아요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm going to",
              "ko": "",
              "tip": "I'm gonna = I'm going to예요. am을 줄여 I'm으로 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "'I'm gonna walk my dog.'의 뜻은?",
              "ko": "",
              "tip": "gonna = going to, '~할 거예요'예요. walk my dog는 '강아지를 산책시키다'예요.",
              "koreanAnswer": "강아지 산책시킬 거예요."
            },
            {
              "en": "I'm gonna do that.",
              "ko": "",
              "tip": "going to는 말할 때 gonna('거너')로 줄어요. 글로 쓸 때는 I'm going to do that.처럼 원래대로 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "What does \"cozy\" mean?",
              "ko": "\"cozy\"가 무슨 뜻이에요?",
              "tip": "mean은 일반동사라서 it 하나일 때 does를 써요. What does \"cozy\" mean?이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "What does it mean?",
              "ko": "",
              "tip": "mean은 일반동사라 do/does로 질문해요. it 하나라서 does예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'cozy'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "cozy는 '코우지'예요. coaching은 '코우칭'이라서 비슷하게 들려요.",
              "koreanAnswer": "'코우지'"
            },
            {
              "en": "'coaching'의 뜻은?",
              "ko": "",
              "tip": "coaching은 '코칭, 지도'예요. cozy('코우지')와 발음이 비슷해요.",
              "koreanAnswer": "지도, 코칭"
            },
            {
              "en": "'cozy'의 뜻은?",
              "ko": "",
              "tip": "cozy는 '포근한, 아늑한'이라는 뜻이에요. warm and comfortable과 비슷해요.",
              "koreanAnswer": "포근한, 아늑한"
            },
            {
              "en": "What does \"rest\" mean?",
              "ko": "",
              "tip": "What does + 단어 + mean? 틀 그대로예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Resting on the sofa feels cozy.",
              "ko": "소파에서 쉬는 게 포근하게 느껴져요.",
              "tip": "'쉬는 것'은 resting이에요. less는 '더 적은'이라는 다른 단어예요. 주어 Resting이 하나라 feels예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'rest'의 발음과 뜻을 바르게 짝지은 것은?",
              "ko": "",
              "tip": "rest('레스트')는 r 소리로 혀끝을 살짝 말아요. less('레스')는 l 소리로 혀끝을 윗니 뒤에 대요.",
              "koreanAnswer": "rest = 쉬다 ('레스트', r 소리)"
            },
            {
              "en": "'rest'의 r 소리와 'less'의 l 소리를 바르게 설명한 것은?",
              "ko": "",
              "tip": "r은 혀끝을 위로 살짝 말고, l은 혀끝을 윗니 뒤에 붙여요.",
              "koreanAnswer": "rest는 혀끝을 입천장 쪽으로 살짝 말고, less는 혀끝을 윗니 뒤에 댄다"
            },
            {
              "en": "warm and comfortable",
              "ko": "",
              "tip": "cozy는 '따뜻하고 편안한, 포근한'이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "quiet",
              "ko": "",
              "tip": "고요한, 조용한은 quiet('콰이엇')예요. quite('콰이트')는 '꽤'라는 다른 단어예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Quiet sounds make me feel peaceful.",
              "ko": "조용한 소리가 나를 평온하게 해줘요.",
              "tip": "quiet는 '콰이엇', peaceful은 '피스풀'. make me feel은 '메이크 미 필'로 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "'make me feel' 뒤에 오는 말로 알맞은 것은?",
              "ko": "",
              "tip": "make me feel + 형용사: make me feel peaceful, make me feel happy, make me feel cozy예요.",
              "koreanAnswer": "형용사 (peaceful, happy, cozy)"
            },
            {
              "en": "peaceful",
              "ko": "",
              "tip": "peaceful은 '평온한, 평화로운'이에요. peace(평화)에서 나온 말이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "12월 25일에 배운 \"Sad movies make me cry.\"와 비슷한 틀은?",
              "ko": "",
              "tip": "make me cry(울려요)처럼 make me + 동사원형도 되고, make me feel peaceful처럼 make me feel + 형용사도 돼요.",
              "koreanAnswer": "make me + 동사원형 / make me feel + 형용사"
            },
            {
              "en": "'quiet'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "quiet는 '콰이엇'이에요. quite는 '콰이트'로 다르게 읽어요.",
              "koreanAnswer": "'콰이엇'"
            },
            {
              "en": "Why are you so fast?",
              "ko": "왜 이렇게 빨라요?",
              "tip": "Why 뒤에는 are you 순서예요. so fast는 '이렇게 빨리'예요. 정말 필요한 말을 영어로 잘 만드셨어요!",
              "koreanAnswer": ""
            },
            {
              "en": "'Why are you so fast?'의 뜻은?",
              "ko": "",
              "tip": "Why는 '왜', so fast는 '이렇게 빠른'이에요.",
              "koreanAnswer": "왜 이렇게 빨라요?"
            },
            {
              "en": "Can you speak more slowly?",
              "ko": "천천히 말해 줄래요?",
              "tip": "'더 천천히'는 more slowly예요. Can you + 동사원형 speak 순서예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I don't understand your dialogue.",
              "ko": "네 말이 이해가 안 돼요.",
              "tip": "understand는 동사라서 don't 뒤에 동사원형으로 써요. dialogue는 '대화, 말'이에요. I don't understand that.처럼 짧게 말해도 좋아요.",
              "koreanAnswer": ""
            },
            {
              "en": "slowly",
              "ko": "",
              "tip": "동사를 꾸며 줄 때는 부사 slowly('슬로울리')를 써요. Please speak slowly.처럼 말해요.",
              "koreanAnswer": ""
            },
            {
              "en": "De nada.",
              "ko": "천만에요. (스페인어)",
              "tip": "De nada.는 '데 나다'라고 읽고 '천만에요'라는 뜻이에요. You're welcome과 같아요.",
              "koreanAnswer": ""
            },
            {
              "en": "'De nada.'의 뜻은?",
              "ko": "",
              "tip": "De nada.는 '천만에요'예요. 영어 You're welcome과 같아요.",
              "koreanAnswer": "천만에요 (You're welcome)"
            },
            {
              "en": "'De nada.'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "De nada.는 '데 나다'라고 읽어요.",
              "koreanAnswer": "'데 나다'"
            },
            {
              "en": "Gracias.",
              "ko": "",
              "tip": "Gracias('그라시아스')는 '고마워요', De nada('데 나다')는 '천만에요'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Por favor.",
              "ko": "",
              "tip": "Por favor('뽀르 파보르')는 '부탁합니다, 제발'이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "It's raining a lot.",
              "ko": "",
              "tip": "snowing a lot처럼 raining a lot이라고 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "Put the photo in the frame.",
              "ko": "",
              "tip": "12월 23일에 배운 문장이에요. 액자 안은 in the frame이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "스페인어 표현을 바르게 짝지은 것은?",
              "ko": "",
              "tip": "Gracias('그라시아스') = 고마워요, De nada('데 나다') = 천만에요, Por favor('뽀르 파보르') = 부탁합니다예요.",
              "koreanAnswer": "Gracias = 고마워요, De nada = 천만에요, Por favor = 부탁합니다"
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "통화에서 \"Portrait of my family is my favorite frame.\"이라고 하셨어요. '가족 초상화가 내 액자 안에 있어요.'에 맞게 고치면?",
              "options": [
                "A portrait of my family is in my picture frame.",
                "Portrait of my family is my favorite frame.",
                "A portrait of my family is on my picture frame.",
                "A portrait my family is in my picture frame."
              ],
              "answer": 0,
              "explain": "'가족 초상화'는 a portrait of my family, '내 액자 안에'는 in my picture frame이에요. portrait 앞에 a를 붙여요."
            },
            {
              "type": "type",
              "prompt": "'가족 초상화가 내 액자 안에 있어요.'를 직접 써 보세요.",
              "ko": "가족 초상화가 내 액자 안에 있어요.",
              "answer": "A portrait of my family is in my picture frame.",
              "hint": "A portrait로 시작 · 10단어",
              "tts": "A portrait of my family is in my picture frame.",
              "tip": "portrait는 '포-트릿', picture frame은 '픽처 프레임'. a portrait of my family를 한 덩어리로 기억해요."
            },
            {
              "type": "shadow",
              "en": "A portrait of my family is in my picture frame.",
              "ko": "가족 초상화가 내 액자 안에 있어요.",
              "pron": "portrait는 '포-트릿', a portrait of는 '어 포트릿 어브'로 붙여서. picture frame은 '픽처 프레임'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 질문이 길어서 헷갈렸던 문장이에요. '친구가 추천한 걸 샀어요.'에 맞는 문장은?",
              "options": [
                "I bought what my friend recommended.",
                "I bought what my friend recommend.",
                "I bought what my friend recommends.",
                "I bought what my friend recommending."
              ],
              "answer": 0,
              "explain": "이미 산 건 지난 일이라 recommended처럼 과거형을 써요. what + 주어(my friend) + 과거동사(recommended) 순서예요."
            },
            {
              "type": "type",
              "prompt": "'친구가 추천한 걸 샀어요.'를 직접 써 보세요.",
              "ko": "친구가 추천한 걸 샀어요.",
              "answer": "I bought what my friend recommended.",
              "hint": "I bought로 시작 · 6단어",
              "tts": "I bought what my friend recommended.",
              "tip": "buy → bought('봇')! what my friend recommended를 한 덩어리로 써요."
            },
            {
              "type": "shadow",
              "en": "I bought what my friend recommended.",
              "ko": "친구가 추천한 걸 샀어요.",
              "pron": "bought는 '봇', recommended는 '레커멘디드'. I bought / what my friend recommended 두 덩어리로."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"I watch it 3 movies\"라고 하셨어요. '지금까지 영화 세 편을 봤어요.'라고 하려면?",
              "options": [
                "I watched three movies so far.",
                "I watch three movies so far.",
                "I watched three movie so far.",
                "I watched three movies so fast."
              ],
              "answer": 0,
              "explain": "이미 본 일이라 watch의 과거형 watched를 쓰고, 세 편이라 movies로 복수예요. '지금까지'는 so far예요."
            },
            {
              "type": "type",
              "prompt": "'지금까지 영화 세 편을 봤어요.'를 직접 써 보세요.",
              "ko": "지금까지 영화 세 편을 봤어요.",
              "answer": "I watched three movies so far.",
              "hint": "I watched로 시작 · 6단어",
              "tts": "I watched three movies so far.",
              "tip": "watch → watched('워치트'), three movies(세 편), so far(지금까지)."
            },
            {
              "type": "shadow",
              "en": "I watched three movies so far.",
              "ko": "지금까지 영화 세 편을 봤어요.",
              "pron": "watched는 '워치트', three movies는 '쓰리 무비즈', so far는 '소 파'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"Snowing well.\"이라고 하셨어요. '눈이 많이 와요.'에 맞는 문장은?",
              "options": [
                "It's snowing a lot.",
                "It's snowing well.",
                "It's snowing many.",
                "It's snow a lot."
              ],
              "answer": 0,
              "explain": "'많이'는 well이 아니라 a lot을 써요. 지금 오고 있으니 It's snowing a lot.이에요."
            },
            {
              "type": "type",
              "prompt": "'눈이 많이 와요.'를 직접 써 보세요.",
              "ko": "눈이 많이 와요.",
              "answer": "It's snowing a lot.",
              "hint": "It's snowing으로 시작 · 4단어",
              "tts": "It's snowing a lot.",
              "tip": "well이 아니라 a lot이에요! It's는 It is의 줄임말이에요."
            },
            {
              "type": "shadow",
              "en": "It's snowing a lot.",
              "ko": "눈이 많이 와요.",
              "pron": "It's snowing은 '잇츠 스노잉', a lot은 '어 랏'으로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"I'm gonna walk my...\"라고 시작하셨어요. '강아지 산책시킬 거예요.'에 맞는 문장은?",
              "options": [
                "I'm gonna walk my dog.",
                "I'm gonna walking my dog.",
                "I'm gonna to walk my dog.",
                "I'm gonna walk my dogs it."
              ],
              "answer": 0,
              "explain": "gonna 뒤에는 동사원형 walk가 와요. '내 강아지'는 my dog이에요."
            },
            {
              "type": "type",
              "prompt": "'강아지 산책시킬 거예요.'를 직접 써 보세요. gonna로 줄여 써도 되고, I'm going to로 써도 정답이에요.",
              "ko": "강아지 산책시킬 거예요.",
              "answer": "I'm going to walk my dog.",
              "hint": "I'm going to walk my dog · 6단어 (gonna로 줄여도 정답)",
              "tts": "I'm going to walk my dog.",
              "tip": "am을 줄인 I'm을 잊지 마세요. 정식 형태는 I'm going to walk my dog.이고, 말할 때 쓰는 I'm gonna walk my dog.도 정답으로 인정돼요."
            },
            {
              "type": "shadow",
              "en": "I'm gonna walk my dog.",
              "ko": "강아지 산책시킬 거예요.",
              "pron": "I'm gonna는 '아임 거너', walk my dog는 '워크 마이 도그'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"What does coaching mean?\"이라고 하셨어요. 'cozy'가 무슨 뜻인지 묻는 문장은?",
              "options": [
                "What does \"cozy\" mean?",
                "What do \"cozy\" mean?",
                "What is \"cozy\" mean?",
                "What \"cozy\" does mean?"
              ],
              "answer": 0,
              "explain": "mean은 일반동사라서 it 하나일 때 does를 써요. What does \"cozy\" mean?이에요."
            },
            {
              "type": "type",
              "prompt": "'\"cozy\"가 무슨 뜻이에요?'를 직접 써 보세요.",
              "ko": "\"cozy\"가 무슨 뜻이에요?",
              "answer": "What does \"cozy\" mean?",
              "hint": "What does로 시작 · 4단어",
              "tts": "What does \"cozy\" mean?",
              "tip": "mean은 일반동사! does + 동사원형 mean이에요. cozy의 따옴표는 잊어도 돼요."
            },
            {
              "type": "shadow",
              "en": "What does \"cozy\" mean?",
              "ko": "\"cozy\"가 무슨 뜻이에요?",
              "pron": "cozy는 '코우지', does는 '더즈'로 가볍게. What does는 '왓 더즈'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"Less on the sofa\"로 들렸어요. '소파에서 쉬는 게 포근하게 느껴져요.'에 맞는 문장은?",
              "options": [
                "Resting on the sofa feels cozy.",
                "Less on the sofa feels cozy.",
                "Resting in the sofa feels cozy.",
                "Resting on the sofa feel cozy."
              ],
              "answer": 0,
              "explain": "'쉬는 것'은 resting이에요. less는 '더 적은'이라는 다른 단어예요. 주어 Resting이 하나라 feels예요."
            },
            {
              "type": "type",
              "prompt": "'소파에서 쉬는 게 포근하게 느껴져요.'를 직접 써 보세요.",
              "ko": "소파에서 쉬는 게 포근하게 느껴져요.",
              "answer": "Resting on the sofa feels cozy.",
              "hint": "Resting으로 시작 · 6단어",
              "tts": "Resting on the sofa feels cozy.",
              "tip": "rest('레스트', r 소리)예요. less('레스', l 소리)가 아니에요! Resting 주어 다음은 feels예요."
            },
            {
              "type": "shadow",
              "en": "Resting on the sofa feels cozy.",
              "ko": "소파에서 쉬는 게 포근하게 느껴져요.",
              "pron": "resting은 '레스팅'(r 소리), on the sofa는 '온 더 소파', feels cozy는 '필즈 코우지'."
            },
            {
              "type": "choice",
              "prompt": "'조용한 소리가 나를 평온하게 해줘요.'에 맞는 문장은?",
              "options": [
                "Quiet sounds make me feel peaceful.",
                "Quiet sounds make me feel peace.",
                "Quiet sound make me feel peaceful.",
                "Quiet sounds makes me feel peaceful."
              ],
              "answer": 0,
              "explain": "make me feel + 형용사(peaceful) 틀이에요. sounds가 복수라 make예요."
            },
            {
              "type": "type",
              "prompt": "'조용한 소리가 나를 평온하게 해줘요.'를 직접 써 보세요.",
              "ko": "조용한 소리가 나를 평온하게 해줘요.",
              "answer": "Quiet sounds make me feel peaceful.",
              "hint": "Quiet으로 시작 · 6단어",
              "tts": "Quiet sounds make me feel peaceful.",
              "tip": "quiet('콰이엇')는 '조용한'. make me feel + 형용사 peaceful예요."
            },
            {
              "type": "shadow",
              "en": "Quiet sounds make me feel peaceful.",
              "ko": "조용한 소리가 나를 평온하게 해줘요.",
              "pron": "quiet는 '콰이엇', peaceful은 '피스풀'. make me feel은 '메이크 미 필'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "통화 끝에 직접 만들어 물어보신 문장이에요! '왜 이렇게 빨라요?'에 맞는 문장은?",
              "options": [
                "Why are you so fast?",
                "Why you are so fast?",
                "Why do you so fast?",
                "Why are you so fastly?"
              ],
              "answer": 0,
              "explain": "Why 뒤에는 are you 순서예요. so fast는 '이렇게 빨리'예요. 정말 필요한 말을 영어로 잘 만드셨어요!"
            },
            {
              "type": "blank",
              "sentence": "Can you speak more ___?",
              "ko": "천천히 말해 줄래요?",
              "options": [
                "slowly",
                "slow",
                "slowing",
                "slows"
              ],
              "answer": 0,
              "explain": "speak(말하다)를 꾸며 주는 부사 slowly가 와요."
            },
            {
              "type": "shadow",
              "en": "I don't understand your dialogue.",
              "ko": "네 말이 이해가 안 돼요.",
              "pron": "understand는 '언더스탠드', dialogue는 '다이얼로그'. don't는 '돈트'."
            },
            {
              "type": "choice",
              "prompt": "스페인어 퀴즈에서 정답을 맞히셨어요! 스페인어로 '천만에요'는?",
              "options": [
                "De nada.",
                "Gracias.",
                "Por favor.",
                "Buenos días."
              ],
              "answer": 0,
              "explain": "De nada.는 '데 나다'라고 읽고 '천만에요'라는 뜻이에요. You're welcome과 같아요."
            },
            {
              "type": "type",
              "prompt": "스페인어로 '천만에요'를 로마자로 직접 써 보세요.",
              "ko": "천만에요. (스페인어)",
              "answer": "De nada.",
              "hint": "De로 시작 · 2단어",
              "tts": "De nada.",
              "tip": "De nada.는 '데 나다'라고 읽어요. You're welcome과 같은 뜻이에요."
            },
            {
              "type": "shadow",
              "en": "De nada.",
              "ko": "천만에요. (스페인어)",
              "pron": "스페인어로 '데 나다'. 영어 You're welcome과 같은 뜻이에요."
            }
          ]
        },
        {
          "id": "ai-1226-l2",
          "title": "🎹 when I was young · smell of bread · Konbanwa",
          "emoji": "🎹",
          "intro": "12월 26일 토요일 오전 11시 자유주제 영어 통화에서 나눈 표현을 모았어요. 통화 첫 질문 What did you like to play as a child?에서 '어릴 때'는 as a child('애즈 어 차일드')예요. have a child(아이가 있다)와 헷갈리지 마세요! '어렸을 때 키보드를 쳤어요'는 When I was young, I played the keyboard. — 악기 앞에는 the를 꼭 붙여요(play the keyboard, play the piano). '어릴 때 음악을 했어요'는 I played music when I was young.이에요. '빵 냄새와 커피 냄새를 좋아해요'는 I like the smell of bread and coffee.(the smell of ~ = ~의 냄새) 초능력(superpower) 이야기에서 '하늘을 날고 싶어요'는 I want to fly.(fly = 날다, read minds = 마음을 읽다, be invisible = 투명인간이 되다)예요. 우리 강아지가 귀엽다고 말하며 직접 Every single day and every moment.(매일매일, 그리고 모든 순간!)라고 아주 멋진 문장을 말하셨어요. '걔는 항상 자요'는 She always sleeps. — She는 3인칭 단수라 sleeps예요.(sleepy는 '졸린' 형용사, sleep은 '자다' 동사) '저도 집에서 많이 자요'는 I sleep a lot at home, too.(a lot = 많이, too = 나도)예요. 마지막 일본어 퀴즈 '안녕하세요(저녁 인사)'는 こんばんは, Konbanwa.('곤방와')! 정답을 따라 말하셨어요. Great job today!",
          "phrases": [
            {
              "en": "When I was young, I played the keyboard.",
              "ko": "어렸을 때 키보드를 쳤어요.",
              "pron": "When I was young은 '웬 아이 워즈 영', played the keyboard는 '플레이드 더 키보드'. 악기 앞에는 the를 붙여요."
            },
            {
              "en": "What did you like to play as a child?",
              "ko": "어릴 때 뭘 하고 노는 걸 좋아했어요?",
              "pron": "What did you는 '와 디쥬', like to는 '라익 투', as a child는 '애즈 어 차일드'로 이어서."
            },
            {
              "en": "I played music when I was young.",
              "ko": "어릴 때 음악을 했어요.",
              "pron": "played는 '플레이드', music은 '뮤직'. when I was young은 '웬 아이 워즈 영'."
            },
            {
              "en": "I like the smell of bread and coffee.",
              "ko": "빵 냄새와 커피 냄새를 좋아해요.",
              "pron": "the smell of는 '더 스멜 어브'로 붙여요. bread는 '브레드', coffee는 '커피'."
            },
            {
              "en": "I want to fly.",
              "ko": "하늘을 날고 싶어요.",
              "pron": "I want to는 '아 원 투'(빠르면 '아 워너'), fly는 '플라이'."
            },
            {
              "en": "Every single day and every moment.",
              "ko": "매일매일, 그리고 모든 순간에요.",
              "pron": "Every single day는 '에브리 싱글 데이', every moment는 '에브리 모먼트'."
            },
            {
              "en": "She always sleeps.",
              "ko": "걔는 항상 자요.",
              "pron": "always는 '올웨이즈', sleeps는 '슬립스'로 끝에 s를 꼭 붙여요."
            },
            {
              "en": "I sleep a lot at home, too.",
              "ko": "저도 집에서 많이 자요.",
              "pron": "sleep a lot은 '슬립 어 랏', at home은 '앳 홈', too는 '투'."
            },
            {
              "en": "Konbanwa.",
              "ko": "일본어로 '안녕하세요' (저녁 인사 · こんばんは)",
              "pron": "일본어 '곤방와'. こんばんは. Good evening에 해당해요."
            }
          ],
          "notes": [
            {
              "en": "as a child",
              "ko": "",
              "tip": "as a child = 어릴 때, when I was young = 내가 어렸을 때예요. have a child는 '아이가 있다'라는 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "When I was young, I played the keyboard.",
              "ko": "어렸을 때 키보드를 쳤어요.",
              "tip": "지난 일이라 was·played를 쓰고, 악기 앞에는 the를 붙여요. When I was young, I played the keyboard.",
              "koreanAnswer": ""
            },
            {
              "en": "the",
              "ko": "",
              "tip": "악기 앞에는 the를 붙여요. play the keyboard, play the piano, play the guitar.",
              "koreanAnswer": ""
            },
            {
              "en": "I played the piano.",
              "ko": "",
              "tip": "악기 piano 앞에도 the를 붙여요. 지난 일이라 played예요.",
              "koreanAnswer": ""
            },
            {
              "en": "played",
              "ko": "",
              "tip": "play + ed = played('플레이드')예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I played the keyboard.",
              "ko": "키보드를 쳤어요.",
              "tip": "악기 앞에는 the! play the keyboard, play the piano.",
              "koreanAnswer": ""
            },
            {
              "en": "I have a child.",
              "ko": "",
              "tip": "have a child = 아이가 있어요. as a child = 어릴 때와 헷갈리지 마세요.",
              "koreanAnswer": ""
            },
            {
              "en": "What did you like to play as a child?",
              "ko": "어릴 때 뭘 하고 노는 걸 좋아했어요?",
              "tip": "did you like to play('디쥬 라익 투 플레이')와 as a child('애즈 어 차일드')를 잘 들어 보세요.",
              "koreanAnswer": ""
            },
            {
              "en": "'as a child'의 뜻은?",
              "ko": "",
              "tip": "as a child = 어린 시절에, 어릴 때예요.",
              "koreanAnswer": "어릴 때"
            },
            {
              "en": "'did' 뒤에 오는 동사는 어떤 모양일까요?",
              "ko": "",
              "tip": "did가 이미 과거를 나타내서 뒤에는 동사원형 like를 써요.",
              "koreanAnswer": "동사원형 (like)"
            },
            {
              "en": "as a child / when I was young",
              "ko": "",
              "tip": "as a child와 when I was young이 둘 다 '어릴 때'예요. have a child는 '아이가 있다'예요!",
              "koreanAnswer": ""
            },
            {
              "en": "I played music when I was young.",
              "ko": "어릴 때 음악을 했어요.",
              "tip": "played는 '플레이드', music은 '뮤직'. 악기·음악 앞에는 a를 붙이지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "play music",
              "ko": "",
              "tip": "악기나 음악을 연주할 때는 play를 써요. play music.",
              "koreanAnswer": ""
            },
            {
              "en": "music 앞에 붙는 말로 맞는 것은?",
              "ko": "",
              "tip": "music은 셀 수 없는 명사라 a나 an을 붙이지 않아요. I played music.",
              "koreanAnswer": "아무것도 붙이지 않는다"
            },
            {
              "en": "I like the smell of bread and coffee.",
              "ko": "빵 냄새와 커피 냄새를 좋아해요.",
              "tip": "the smell of는 '더 스멜 어브'로 붙여요. bread는 '브레드', coffee는 '커피'.",
              "koreanAnswer": ""
            },
            {
              "en": "the smell of ~",
              "ko": "",
              "tip": "the smell of ~ = ~의 냄새예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'smell'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "smell은 '스멜'이에요. smile('스마일')과 헷갈리지 마세요.",
              "koreanAnswer": "'스멜'"
            },
            {
              "en": "'smell'의 뜻은?",
              "ko": "",
              "tip": "smell은 '냄새'(냄새가 나다)예요.",
              "koreanAnswer": "냄새, 냄새가 나다"
            },
            {
              "en": "'bread'의 뜻은?",
              "ko": "",
              "tip": "bread는 '브레드', 뜻은 '빵'이에요.",
              "koreanAnswer": "빵"
            },
            {
              "en": "I want to fly.",
              "ko": "하늘을 날고 싶어요.",
              "tip": "I · want · to · fly 순서예요. want to 뒤에는 동사원형 fly예요.",
              "koreanAnswer": ""
            },
            {
              "en": "superpower",
              "ko": "",
              "tip": "superpower = 초능력이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "read minds",
              "ko": "",
              "tip": "read minds = 마음을 읽다예요. 여러 사람 마음이라 minds로 복수예요.",
              "koreanAnswer": ""
            },
            {
              "en": "be invisible",
              "ko": "",
              "tip": "invisible = 눈에 안 보이는(투명한)이에요. visible은 '보이는'이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "'fly'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "fly는 '플라이'예요. f는 윗니로 아랫입술을 스치듯이 소리 내요.",
              "koreanAnswer": "'플라이'"
            },
            {
              "en": "I want to run.",
              "ko": "",
              "tip": "want to 뒤에는 동사원형이에요. run('런')이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "Every single day and every moment.",
              "ko": "매일매일, 그리고 모든 순간에요.",
              "tip": "Every single day는 '에브리 싱글 데이', every moment는 '에브리 모먼트'.",
              "koreanAnswer": ""
            },
            {
              "en": "every single day",
              "ko": "",
              "tip": "every single day = 매일매일(강조)이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "'every' 뒤에 오는 명사 모양은?",
              "ko": "",
              "tip": "every 뒤에는 단수 명사가 와요. every day, every moment.",
              "koreanAnswer": "단수 (day, moment)"
            },
            {
              "en": "'moment'의 뜻은?",
              "ko": "",
              "tip": "moment = 순간('모먼트')이에요.",
              "koreanAnswer": "순간"
            },
            {
              "en": "every moment",
              "ko": "",
              "tip": "every moment = 모든 순간이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "She always sleeps.",
              "ko": "걔는 항상 자요.",
              "tip": "She · always · sleeps 순서예요. She 뒤 동사에는 -s를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "'sleepy'의 뜻은?",
              "ko": "",
              "tip": "sleepy는 '졸린' 형용사예요. sleep은 '자다' 동사고요.",
              "koreanAnswer": "졸린"
            },
            {
              "en": "sleep",
              "ko": "",
              "tip": "sleep = 자다(동사), sleepy = 졸린(형용사)이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "-s (sleeps)",
              "ko": "",
              "tip": "he, she, it 뒤 현재 습관 동사에는 -s를 붙여요. She sleeps.",
              "koreanAnswer": ""
            },
            {
              "en": "He always sleeps.",
              "ko": "",
              "tip": "He도 3인칭 단수라 sleeps예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I sleep a lot at home, too.",
              "ko": "저도 집에서 많이 자요.",
              "tip": "I · sleep · a · lot · at · home · too 순서예요. too는 맨 끝에 와요.",
              "koreanAnswer": ""
            },
            {
              "en": "a lot",
              "ko": "",
              "tip": "sleep a lot = 많이 자요. a lot이 '많이'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "too",
              "ko": "",
              "tip": "'나도/또한'은 문장 끝에 too를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "at home",
              "ko": "",
              "tip": "'집에서'는 at home이에요. home 앞에 the를 붙이지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "Konbanwa. (こんばんは)",
              "ko": "",
              "tip": "こんばんは(곤방와)는 저녁 인사예요. こんにちは는 낮 인사, おはようございます는 아침 인사예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'Konbanwa.'의 뜻은?",
              "ko": "",
              "tip": "こんばんは는 저녁에 하는 '안녕하세요'예요. Good evening.",
              "koreanAnswer": "안녕하세요 (저녁 인사)"
            },
            {
              "en": "'Konbanwa.'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "こんばんは는 '곤방와'로 읽어요.",
              "koreanAnswer": "'곤방와'"
            },
            {
              "en": "Konbanwa.",
              "ko": "안녕하세요 (저녁 인사 · こんばんは)",
              "tip": "こんばんは는 '곤방와'. Good evening과 같은 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "Konnichiwa.",
              "ko": "",
              "tip": "こんにちは(곤니치와)는 낮 인사, こんばんは(곤방와)는 저녁 인사예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Konbanwa (저녁 인사 · 안녕하세요)",
              "ko": "일본어로 저녁 인사",
              "tip": "저녁 인사는 Konbanwa.(こんばんは)예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Arigatou.",
              "ko": "",
              "tip": "ありがとう(아리가또) = 고마워요예요.",
              "koreanAnswer": ""
            },
            {
              "en": "What does \"superpower\" mean?",
              "ko": "",
              "tip": "mean은 일반동사라 does를 쓰고, does 뒤에는 동사원형 mean이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I sleep a lot at home, too. / She always sleeps.",
              "ko": "",
              "tip": "I 뒤 sleep은 원형, She 뒤에는 -s를 붙여 sleeps예요.",
              "koreanAnswer": ""
            },
            {
              "en": "as a child / have a child",
              "ko": "",
              "tip": "as a child = 어릴 때, have a child = 아이가 있다예요.",
              "koreanAnswer": ""
            },
            {
              "en": "the smell of ~ / want to ~",
              "ko": "",
              "tip": "the smell of ~ = ~의 냄새, want to + 동사원형 = ~하고 싶다예요.",
              "koreanAnswer": ""
            },
            {
              "en": "일본어 인사 세 가지를 바르게 짝지은 것은?",
              "ko": "",
              "tip": "おはようございます(아침) · こんにちは(낮) · こんばんは(저녁)예요.",
              "koreanAnswer": "Ohayō gozaimasu = 좋은 아침 / Konnichiwa = 낮 인사 / Konbanwa = 저녁 인사"
            },
            {
              "en": "I sleep a lot at home.",
              "ko": "",
              "tip": "sleep a lot = 많이 자요예요.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "'어렸을 때 키보드를 쳤어요.'에 맞는 문장은?",
              "options": [
                "When I was young, I played the keyboard.",
                "When I was young, I played keyboard.",
                "When I am young, I played the keyboard.",
                "When I was young, I play the keyboard."
              ],
              "answer": 0,
              "explain": "지난 일이라 was·played를 쓰고, 악기 앞에는 the를 붙여요. When I was young, I played the keyboard."
            },
            {
              "type": "blank",
              "sentence": "I played ___ keyboard.",
              "ko": "키보드를 쳤어요.",
              "options": [
                "the",
                "a",
                "an",
                "some"
              ],
              "answer": 0,
              "explain": "악기 앞에는 the를 붙여요. played the keyboard."
            },
            {
              "type": "type",
              "prompt": "'어렸을 때 키보드를 쳤어요.'를 직접 써 보세요.",
              "ko": "어렸을 때 키보드를 쳤어요.",
              "answer": "When I was young, I played the keyboard.",
              "hint": "When I was young, 로 시작 · 8단어",
              "tts": "When I was young, I played the keyboard.",
              "tip": "played는 '플레이드', the keyboard는 '더 키보드'. 악기 앞의 the를 잊지 마세요."
            },
            {
              "type": "choice",
              "prompt": "'어릴 때 뭘 하고 노는 걸 좋아했어요?'에 맞는 문장은?",
              "options": [
                "What did you like to play as a child?",
                "What do you like to play as a child?",
                "What did you liked to play as a child?",
                "What you did like to play as a child?"
              ],
              "answer": 0,
              "explain": "지난 일을 물으니 did, did 뒤에는 동사원형 like예요."
            },
            {
              "type": "type",
              "prompt": "'어릴 때 뭘 하고 노는 걸 좋아했어요?'를 직접 써 보세요.",
              "ko": "어릴 때 뭘 하고 노는 걸 좋아했어요?",
              "answer": "What did you like to play as a child?",
              "hint": "What did you로 시작 · 9단어",
              "tts": "What did you like to play as a child?",
              "tip": "did 뒤에는 like, '어릴 때'는 as a child예요."
            },
            {
              "type": "shadow",
              "en": "What did you like to play as a child?",
              "ko": "어릴 때 뭘 하고 노는 걸 좋아했어요?",
              "pron": "What did you는 '와 디쥬', as a child는 '애즈 어 차일드'."
            },
            {
              "type": "choice",
              "prompt": "'어릴 때 음악을 했어요.'에 맞는 문장은?",
              "options": [
                "I played music when I was young.",
                "I played music when I am young.",
                "I play music when I was young.",
                "I played a music when I was young."
              ],
              "answer": 0,
              "explain": "지난 일이라 played·was, music은 셀 수 없는 명사라 a를 붙이지 않아요."
            },
            {
              "type": "type",
              "prompt": "'어릴 때 음악을 했어요.'를 직접 써 보세요.",
              "ko": "어릴 때 음악을 했어요.",
              "answer": "I played music when I was young.",
              "hint": "I played music로 시작 · 7단어",
              "tts": "I played music when I was young.",
              "tip": "played는 '플레이드', music은 '뮤직'. 악기·음악 앞에는 a를 붙이지 않아요."
            },
            {
              "type": "shadow",
              "en": "I played music when I was young.",
              "ko": "어릴 때 음악을 했어요.",
              "pron": "played는 '플레이드', when I was young은 '웬 아이 워즈 영'."
            },
            {
              "type": "choice",
              "prompt": "'빵 냄새와 커피 냄새를 좋아해요.'에 맞는 문장은?",
              "options": [
                "I like the smell of bread and coffee.",
                "I like smell of bread and coffee.",
                "I like the smell for bread and coffee.",
                "I like the smells of bread and coffee."
              ],
              "answer": 0,
              "explain": "'~의 냄새'는 the smell of ~예요. the를 꼭 넣어요."
            },
            {
              "type": "type",
              "prompt": "'빵 냄새와 커피 냄새를 좋아해요.'를 직접 써 보세요.",
              "ko": "빵 냄새와 커피 냄새를 좋아해요.",
              "answer": "I like the smell of bread and coffee.",
              "hint": "I like the smell로 시작 · 8단어",
              "tts": "I like the smell of bread and coffee.",
              "tip": "the smell of는 '더 스멜 어브'로 붙여요. bread는 '브레드', coffee는 '커피'."
            },
            {
              "type": "shadow",
              "en": "I like the smell of bread and coffee.",
              "ko": "빵 냄새와 커피 냄새를 좋아해요.",
              "pron": "the smell of는 '더 스멜 어브'로 붙여요. bread는 '브레드', coffee는 '커피'."
            },
            {
              "type": "choice",
              "prompt": "'하늘을 날고 싶어요.'에 맞는 문장은?",
              "options": [
                "I want to fly.",
                "I want fly.",
                "I want to flying.",
                "I want flying."
              ],
              "answer": 0,
              "explain": "want to 뒤에는 동사원형 fly를 써요."
            },
            {
              "type": "type",
              "prompt": "'하늘을 날고 싶어요.'를 직접 써 보세요.",
              "ko": "하늘을 날고 싶어요.",
              "answer": "I want to fly.",
              "hint": "I want to로 시작 · 4단어",
              "tts": "I want to fly.",
              "tip": "want to는 '원 투', fly는 '플라이'."
            },
            {
              "type": "shadow",
              "en": "I want to fly.",
              "ko": "하늘을 날고 싶어요.",
              "pron": "I want to는 '아 원 투', fly는 '플라이'."
            },
            {
              "type": "choice",
              "prompt": "'매일매일, 그리고 모든 순간에요.'에 맞는 문장은?",
              "options": [
                "Every single day and every moment.",
                "Every day and every moments.",
                "Every single day and all moment.",
                "Each single day and every moment."
              ],
              "answer": 0,
              "explain": "every 뒤에는 단수 명사가 와요. every day, every moment."
            },
            {
              "type": "type",
              "prompt": "'매일매일, 그리고 모든 순간에요.'를 직접 써 보세요.",
              "ko": "매일매일, 그리고 모든 순간에요.",
              "answer": "Every single day and every moment.",
              "hint": "Every single day로 시작 · 6단어",
              "tts": "Every single day and every moment.",
              "tip": "Every single day는 '에브리 싱글 데이', every moment는 '에브리 모먼트'."
            },
            {
              "type": "shadow",
              "en": "Every single day and every moment.",
              "ko": "매일매일, 그리고 모든 순간에요.",
              "pron": "Every single day는 '에브리 싱글 데이', moment는 '모먼트'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"Sleepy. Yeah.\"라고 하셨어요. '걔는 항상 자요.'에 맞는 문장은?",
              "options": [
                "She always sleeps.",
                "She always sleepy.",
                "She always sleep.",
                "She is always sleep."
              ],
              "answer": 0,
              "explain": "She는 3인칭 단수라 현재 동사에 -s를 붙여 sleeps예요."
            },
            {
              "type": "type",
              "prompt": "'걔는 항상 자요.'를 직접 써 보세요.",
              "ko": "걔는 항상 자요.",
              "answer": "She always sleeps.",
              "hint": "She always로 시작 · 3단어",
              "tts": "She always sleeps.",
              "tip": "always는 '올웨이즈', sleeps는 '슬립스'로 끝에 s를 꼭 붙여요."
            },
            {
              "type": "shadow",
              "en": "She always sleeps.",
              "ko": "걔는 항상 자요.",
              "pron": "always는 '올웨이즈', sleeps는 '슬립스'."
            },
            {
              "type": "choice",
              "prompt": "'저도 집에서 많이 자요.'에 맞는 문장은?",
              "options": [
                "I sleep a lot at home, too.",
                "I sleep a lot in home, too.",
                "I sleep many at home, too.",
                "I sleep a lot at home, two."
              ],
              "answer": 0,
              "explain": "'집에서'는 at home, '나도'는 문장 끝에 too예요."
            },
            {
              "type": "type",
              "prompt": "'저도 집에서 많이 자요.'를 직접 써 보세요.",
              "ko": "저도 집에서 많이 자요.",
              "answer": "I sleep a lot at home, too.",
              "hint": "I sleep a lot으로 시작 · 7단어",
              "tts": "I sleep a lot at home, too.",
              "tip": "sleep a lot은 '슬립 어 랏', at home은 '앳 홈', too는 '투'."
            },
            {
              "type": "shadow",
              "en": "I sleep a lot at home, too.",
              "ko": "저도 집에서 많이 자요.",
              "pron": "sleep a lot은 '슬립 어 랏', at home은 '앳 홈', too는 '투'."
            },
            {
              "type": "choice",
              "prompt": "영어 'Good evening'과 같은 뜻의 일본어는?",
              "options": [
                "Konbanwa.",
                "Konnichiwa.",
                "Ohayō gozaimasu.",
                "Sumimasen."
              ],
              "answer": 0,
              "explain": "Good evening = こんばんは, Konbanwa.예요."
            },
            {
              "type": "type",
              "prompt": "일본어로 '안녕하세요(저녁 인사)'를 로마자로 직접 써 보세요.",
              "ko": "안녕하세요 (저녁 인사 · こんばんは)",
              "answer": "Konbanwa.",
              "hint": "K로 시작 · 8글자 · 1단어",
              "tts": "Konbanwa.",
              "tip": "こんばんは는 '곤방와'. Good evening과 같은 뜻이에요.",
              "accept": [
                "こんばんは",
                "곤방와"
              ]
            },
            {
              "type": "shadow",
              "en": "Konbanwa.",
              "ko": "일본어로 '안녕하세요' (저녁 인사 · こんばんは)",
              "pron": "일본어 '곤방와'. こんばんは."
            }
          ]
        },
        {
          "id": "ai-1226-l3",
          "title": "🔁 I tried · plays · I'm gonna do nothing · Agua",
          "emoji": "🔁",
          "intro": "12월 26일 토요일 오후 2시 영어 통화에서 나눈 표현을 모았어요. 통화에서 '질문 하나 해 주세요.'를 Ask me a question.이라고 직접 말하셨어요! 통화 시작은 I didn't hear you.('아이 디든트 히어')로 복습했고, '어제 아무것도 안 했어요.'는 I didn't do anything yesterday.로 완벽하게 말하셨어요. 산책하며 본 건 I found a flower and another dog. — 처음 말하는 것에는 the 말고 a를 붙여요. '어렸을 때 키보드를 쳤어요.'는 When I was young, I played the keyboard. — 악기 앞에는 the를 꼭 붙여요. '걔는 항상 집에서 놀아요.'는 She always plays at home. — 통화에서 sleeps를 plays로 스스로 고쳐 말하신 멋진 문장이에요! '네가 말한 대로 해 봤어.'는 I tried what you said.(tried는 try의 과거형)예요. '지금까지 뭐 봤어요?'는 What did you watch so far? — watched는 watch 끝에 t 소리를 살짝 붙여 '왓치트'처럼 발음해요. '오늘 밤엔 아무것도 안 할 거예요.'는 I'm gonna do nothing tonight. (I'm not gonna do anything.도 같은 뜻!) 마지막 스페인어 퀴즈 '물'은 Aqua가 아니라 Agua.('아과'/'아구아')예요. Great job today!",
          "phrases": [
            {
              "en": "Ask me a question.",
              "ko": "질문 하나 해 주세요.",
              "pron": "Ask me는 '애스크 미', a question은 '어 퀘스천'. question의 t는 거의 소리 내지 않아요."
            },
            {
              "en": "I didn't hear you.",
              "ko": "못 들었어요.",
              "pron": "didn't hear는 '디든트 히어'로 붙여요. hear('히어', 듣다)와 heal('힐', 치유하다)을 구분해요."
            },
            {
              "en": "I didn't do anything yesterday.",
              "ko": "어제 아무것도 안 했어요.",
              "pron": "didn't do는 '디든트 두', anything은 '애니씽', yesterday는 '예스터데이'."
            },
            {
              "en": "I found a flower and another dog.",
              "ko": "꽃 하나랑 다른 강아지를 봤어요.",
              "pron": "found는 '파운드', a flower는 '어 플라워', another dog는 '어나더 도그'."
            },
            {
              "en": "When I was young, I played the keyboard.",
              "ko": "어렸을 때 키보드를 쳤어요.",
              "pron": "When I was young은 '웬 아이 워즈 영', played the keyboard는 '플레이드 더 키보드'. 악기 앞에는 the를 붙여요."
            },
            {
              "en": "She always plays at home.",
              "ko": "걔는 항상 집에서 놀아요.",
              "pron": "always는 '올웨이즈', plays는 '플레이즈'로 끝에 s를 살짝 붙여요."
            },
            {
              "en": "I tried what you said.",
              "ko": "네가 말한 대로 해 봤어.",
              "pron": "tried는 '트라이드', what you said는 '왓 유 세드'."
            },
            {
              "en": "What did you watch so far?",
              "ko": "지금까지 뭐 봤어요?",
              "pron": "did you는 '디쥬', watched는 '왓치트'(watch 끝에 t 소리를 살짝), so far는 '소 파'."
            },
            {
              "en": "I'm gonna do nothing tonight.",
              "ko": "오늘 밤엔 아무것도 안 할 거예요.",
              "pron": "gonna는 '가너', nothing은 '너씽', tonight은 '투나잇'."
            },
            {
              "en": "Agua.",
              "ko": "스페인어로 '물' (Water · '아과'/'아구아')",
              "pron": "스페인어로 '아과'/'아구아'. g를 'ㄱ' 소리로 내요. Aqua('아쿠아')와 달라요."
            }
          ],
          "notes": [
            {
              "en": "통화에서 질문을 따라 하지 않고 직접 \"Ask me a question.\"이라고 말하셨어요. 무슨 뜻일까요?",
              "ko": "",
              "tip": "Ask me a question. = (나에게) 질문 하나 해 주세요.예요. 통화에서 아주 자연스럽게 쓰신 멋진 문장이에요!",
              "koreanAnswer": "질문 하나 해 주세요."
            },
            {
              "en": "Ask me a question.",
              "ko": "질문 하나 해 주세요.",
              "tip": "question은 하나라 a question이에요. Ask me a question.",
              "koreanAnswer": ""
            },
            {
              "en": "me",
              "ko": "",
              "tip": "ask me처럼 ask 뒤에 사람을 바로 붙여요. Ask me a question.",
              "koreanAnswer": ""
            },
            {
              "en": "'question'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "question은 '퀘스천'이라고 발음해요. 중간의 t 소리는 거의 내지 않아요.",
              "koreanAnswer": "'퀘스천'"
            },
            {
              "en": "Answer my question.",
              "ko": "",
              "tip": "대답하다는 answer예요. Answer my question. = 내 질문에 대답해 주세요.",
              "koreanAnswer": ""
            },
            {
              "en": "I didn't hear you.",
              "ko": "못 들었어요.",
              "tip": "못 들은 건 지난 일이라 didn't를 쓰고, didn't 뒤에는 동사원형 hear예요. I didn't hear you.",
              "koreanAnswer": ""
            },
            {
              "en": "'didn't' 뒤에 오는 동사의 모양은?",
              "ko": "",
              "tip": "didn't가 이미 과거를 나타내서 뒤에는 동사원형 hear를 써요.",
              "koreanAnswer": "동사원형 (hear)"
            },
            {
              "en": "'hear'의 뜻은?",
              "ko": "",
              "tip": "hear는 '히어'라고 읽고 '듣다'라는 뜻이에요.",
              "koreanAnswer": "듣다"
            },
            {
              "en": "hear",
              "ko": "",
              "tip": "hear = 히어 (듣다). heal = 힐 (낫다, 치유하다)와 발음이 달라요.",
              "koreanAnswer": ""
            },
            {
              "en": "heal",
              "ko": "",
              "tip": "heal은 '힐'이라고 읽고 '치유하다'예요. hear('히어')와 꼭 구분해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I can't hear you.",
              "ko": "",
              "tip": "지금 들리지 않을 때는 I can't hear you.예요. 방금 못 들었을 때는 I didn't hear you.",
              "koreanAnswer": ""
            },
            {
              "en": "Can you repeat, please?",
              "ko": "",
              "tip": "Can you repeat, please? = 다시 한번 말해 줄래요?예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I didn't do anything yesterday.",
              "ko": "어제 아무것도 안 했어요.",
              "tip": "지난 일이라 didn't, 뒤에는 동사원형 do, '아무것도'는 anything이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "anything",
              "ko": "",
              "tip": "not과 함께 쓰면 anything이 '아무것도'가 돼요. didn't do anything = 아무것도 안 했어요.",
              "koreanAnswer": ""
            },
            {
              "en": "'didn't' 뒤의 do는 무슨 모양일까요?",
              "ko": "",
              "tip": "didn't가 과거라서 뒤에는 동사원형 do예요. did did가 아니에요.",
              "koreanAnswer": "동사원형 do"
            },
            {
              "en": "yesterday",
              "ko": "",
              "tip": "yesterday = 어제예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I didn't do anything.",
              "ko": "",
              "tip": "I didn't do anything.이 맞아요. 회화에서는 I did nothing.도 같은 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "What did you do yesterday?",
              "ko": "",
              "tip": "지난 일을 물으니 did, did 뒤에는 동사원형 do예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'I did nothing.'의 뜻은?",
              "ko": "",
              "tip": "I did nothing yesterday. = I didn't do anything yesterday. 둘 다 '아무것도 안 했어요'예요.",
              "koreanAnswer": "아무것도 안 했어요."
            },
            {
              "en": "a",
              "ko": "",
              "tip": "처음 이야기하는 대상은 a를 써요. I found a flower.",
              "koreanAnswer": ""
            },
            {
              "en": "I found a flower and another dog.",
              "ko": "꽃 하나랑 다른 강아지를 봤어요.",
              "tip": "지난 일이라 found, 처음 말하는 꽃은 a flower, '또 다른 하나'는 another dog예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'another'의 뜻은?",
              "ko": "",
              "tip": "another = 하나 더 다른, '또 다른 하나'예요.",
              "koreanAnswer": "또 다른 하나"
            },
            {
              "en": "found",
              "ko": "",
              "tip": "find(찾다, 발견하다)의 과거형은 found('파운드')예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'found'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "found는 '파운드'예요. pound와 같은 발음이에요.",
              "koreanAnswer": "'파운드'"
            },
            {
              "en": "cloud",
              "ko": "",
              "tip": "cloud = 구름이에요. 통화에서 cloud, leaf도 말씀하셨어요.",
              "koreanAnswer": ""
            },
            {
              "en": "leaf",
              "ko": "",
              "tip": "leaf = 나뭇잎이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "a dog",
              "ko": "",
              "tip": "처음 말하는 강아지는 a dog예요.",
              "koreanAnswer": ""
            },
            {
              "en": "When I was young, I played the keyboard.",
              "ko": "어렸을 때 키보드를 쳤어요.",
              "tip": "When · I · was · young · I · played · the · keyboard 순서예요. 악기 앞에 the를 꼭 넣어요.",
              "koreanAnswer": ""
            },
            {
              "en": "the",
              "ko": "",
              "tip": "악기 앞에는 the를 붙여요. play the keyboard, play the piano, play the guitar.",
              "koreanAnswer": ""
            },
            {
              "en": "I played the piano.",
              "ko": "",
              "tip": "악기 piano 앞에도 the를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "when I was young",
              "ko": "",
              "tip": "어렸을 때는 When I was young이에요. 지난 일이라 was를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "I played the guitar.",
              "ko": "",
              "tip": "악기 앞에는 the, 지난 일이라 played예요.",
              "koreanAnswer": ""
            },
            {
              "en": "She always plays at home.",
              "ko": "걔는 항상 집에서 놀아요.",
              "tip": "She는 3인칭 단수라 동사에 -s를 붙여 plays예요. She always plays at home.",
              "koreanAnswer": ""
            },
            {
              "en": "-s",
              "ko": "",
              "tip": "he, she, it 뒤 현재 동사에는 -s를 붙여요. plays, sleeps.",
              "koreanAnswer": ""
            },
            {
              "en": "plays",
              "ko": "",
              "tip": "play + s = plays예요.",
              "koreanAnswer": ""
            },
            {
              "en": "at home",
              "ko": "",
              "tip": "집에서 = at home이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "'always'의 뜻은?",
              "ko": "",
              "tip": "always = 항상이에요.",
              "koreanAnswer": "항상"
            },
            {
              "en": "play",
              "ko": "",
              "tip": "play = 놀다예요. plays는 '플레이즈'라고 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "'plays'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "plays는 '플레이즈'예요. s가 '스'가 아니라 '즈' 소리예요.",
              "koreanAnswer": "'플레이즈'"
            },
            {
              "en": "I tried what you said.",
              "ko": "네가 말한 대로 해 봤어.",
              "tip": "지난 일이라 try의 과거형 tried, '네가 말한 것'은 what you said예요.",
              "koreanAnswer": ""
            },
            {
              "en": "tried",
              "ko": "",
              "tip": "try는 y로 끝나서 y를 i로 고치고 ed를 붙여 tried예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'tried'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "tried는 '트라이드'예요.",
              "koreanAnswer": "'트라이드'"
            },
            {
              "en": "what you said",
              "ko": "",
              "tip": "'~한 것'은 what + 주어 + 동사예요. what you said = 네가 말한 것.",
              "koreanAnswer": ""
            },
            {
              "en": "'what did you say'의 뜻은?",
              "ko": "",
              "tip": "what did you say는 '뭐라고 했어요?'라는 질문이에요. '네가 말한 것'은 what you said예요.",
              "koreanAnswer": "무슨 말을 했어요?"
            },
            {
              "en": "I'm gonna try what you said.",
              "ko": "",
              "tip": "gonna 뒤에는 동사원형 try예요.",
              "koreanAnswer": ""
            },
            {
              "en": "What did you watch so far?",
              "ko": "지금까지 뭐 봤어요?",
              "tip": "did you는 '디쥬', watched는 '왓치트', so far는 '소 파'.",
              "koreanAnswer": ""
            },
            {
              "en": "'watched'의 발음으로 알맞은 것은?",
              "ko": "",
              "tip": "watched는 watch 끝에 t 소리를 살짝 붙여 '왓치트'처럼 발음해요.",
              "koreanAnswer": "watch 끝에 t 소리를 살짝 붙여 '왓치트'"
            },
            {
              "en": "'so far'의 뜻은?",
              "ko": "",
              "tip": "so far = 지금까지예요.",
              "koreanAnswer": "지금까지"
            },
            {
              "en": "watched",
              "ko": "",
              "tip": "watch + ed = watched예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'did' 뒤에 오는 동사는?",
              "ko": "",
              "tip": "did가 이미 과거라 뒤에는 동사원형 watch예요.",
              "koreanAnswer": "동사원형 watch"
            },
            {
              "en": "I watched.",
              "ko": "",
              "tip": "지난 일이라 I watched.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I watched a movie.",
              "ko": "",
              "tip": "지난 일이라 watched, 한 편이라 a movie예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm gonna do nothing tonight.",
              "ko": "오늘 밤엔 아무것도 안 할 거예요.",
              "tip": "I'm gonna do nothing tonight. = I'm not gonna do anything tonight.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm not gonna do anything.",
              "ko": "",
              "tip": "do nothing = not do anything, 둘 다 자연스러워요.",
              "koreanAnswer": ""
            },
            {
              "en": "going to",
              "ko": "",
              "tip": "gonna = going to예요.",
              "koreanAnswer": ""
            },
            {
              "en": "tonight",
              "ko": "",
              "tip": "오늘 밤 = tonight이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "What are you gonna do tonight?",
              "ko": "",
              "tip": "What are you gonna do tonight? = 오늘 밤 뭐 할 거예요?",
              "koreanAnswer": ""
            },
            {
              "en": "I'm not gonna do anything tonight.",
              "ko": "",
              "tip": "not은 gonna 앞에 와요. I'm not gonna do anything tonight.",
              "koreanAnswer": ""
            },
            {
              "en": "Agua.",
              "ko": "물 (스페인어 · Water)",
              "tip": "스페인어로 '아과'. g를 'ㄱ' 소리로 내요. Aqua('아쿠아')와 달라요.",
              "koreanAnswer": ""
            },
            {
              "en": "'Agua.'의 뜻은?",
              "ko": "",
              "tip": "Agua.는 '물'이에요. 영어 Water예요.",
              "koreanAnswer": "물 (Water)"
            },
            {
              "en": "'Agua.'의 발음으로 가장 가까운 것은?",
              "ko": "",
              "tip": "Agua.는 '아과' 또는 '아구아'라고 발음해요.",
              "koreanAnswer": "'아과'"
            },
            {
              "en": "Aqua",
              "ko": "",
              "tip": "Aqua는 '아쿠아', 스페인어 Agua는 '아과'예요. g 발음을 살려요.",
              "koreanAnswer": ""
            },
            {
              "en": "g",
              "ko": "",
              "tip": "Aqua의 q 대신 Agua에는 g가 들어가요.",
              "koreanAnswer": ""
            },
            {
              "en": "Agua (스페인어로 '물')",
              "ko": "물 (스페인어 · Water)",
              "tip": "Agua.예요. '아과'/'아구아'라고 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "Gracias.",
              "ko": "",
              "tip": "Gracias('그라시아스') = 고마워요예요.",
              "koreanAnswer": ""
            },
            {
              "en": "De nada.",
              "ko": "",
              "tip": "De nada('데 나다') = 천만에요예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I didn't do anything yesterday. / I found a flower and another dog.",
              "ko": "",
              "tip": "I didn't do anything yesterday. / I found a flower and another dog.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I tried what you said. / What did you watch so far?",
              "ko": "",
              "tip": "I tried what you said. / What did you watch so far?예요.",
              "koreanAnswer": ""
            },
            {
              "en": "She always plays at home. / I played the keyboard.",
              "ko": "",
              "tip": "She always plays at home. / I played the keyboard.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "'듣다'와 '치유하다'를 바르게 짝지은 것은?",
              "ko": "",
              "tip": "hear('히어') = 듣다, heal('힐') = 치유하다예요.",
              "koreanAnswer": "hear = 듣다 / heal = 치유하다"
            },
            {
              "en": "스페인어 '물'을 바르게 짝지은 것은?",
              "ko": "",
              "tip": "Agua. = 물, '아과'/'아구아'예요. Aqua('아쿠아')와 달라요.",
              "koreanAnswer": "Agua = 물 / '아과'"
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "'질문 하나 해 주세요.'에 맞는 문장은?",
              "options": [
                "Ask me a question.",
                "Ask me a questions.",
                "Ask to me a question.",
                "Ask me question."
              ],
              "answer": 0,
              "explain": "question은 하나라 a question이에요. Ask me a question."
            },
            {
              "type": "type",
              "prompt": "'질문 하나 해 주세요.'를 직접 써 보세요.",
              "ko": "질문 하나 해 주세요.",
              "answer": "Ask me a question.",
              "hint": "Ask로 시작 · 4단어",
              "tts": "Ask me a question.",
              "tip": "Ask me는 '애스크 미', question은 '퀘스천'이에요."
            },
            {
              "type": "shadow",
              "en": "Ask me a question.",
              "ko": "질문 하나 해 주세요.",
              "pron": "Ask me는 '애스크 미', a question은 '어 퀘스천'. 이어서 말해요."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"Can you repeat, please?\"라고 하셨는데, '못 들었어요.'를 영어로 하면?",
              "options": [
                "I didn't hear you.",
                "I don't hear you.",
                "I didn't heard you.",
                "I didn't listen you."
              ],
              "answer": 0,
              "explain": "못 들은 건 지난 일이라 didn't를 쓰고, didn't 뒤에는 동사원형 hear예요. I didn't hear you."
            },
            {
              "type": "type",
              "prompt": "'못 들었어요.'를 직접 써 보세요.",
              "ko": "못 들었어요.",
              "answer": "I didn't hear you.",
              "hint": "I didn't로 시작 · 4단어",
              "tts": "I didn't hear you.",
              "tip": "didn't는 '디든트', hear는 '히어'. didn't 뒤에 heard가 아니라 hear예요."
            },
            {
              "type": "shadow",
              "en": "I didn't hear you.",
              "ko": "못 들었어요.",
              "pron": "didn't hear는 '디든트 히어'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "통화에서 '어제 아무것도 안 했어요.'를 한 번에 완벽하게 말하셨어요. 맞는 문장은?",
              "options": [
                "I didn't do anything yesterday.",
                "I didn't do nothing yesterday.",
                "I don't do anything yesterday.",
                "I didn't did anything yesterday."
              ],
              "answer": 0,
              "explain": "지난 일이라 didn't, 뒤에는 동사원형 do, '아무것도'는 anything이에요."
            },
            {
              "type": "type",
              "prompt": "'어제 아무것도 안 했어요.'를 직접 써 보세요.",
              "ko": "어제 아무것도 안 했어요.",
              "answer": "I didn't do anything yesterday.",
              "hint": "I didn't로 시작 · 5단어",
              "tts": "I didn't do anything yesterday.",
              "tip": "anything은 '애니씽'. yesterday는 '예스터데이'."
            },
            {
              "type": "shadow",
              "en": "I didn't do anything yesterday.",
              "ko": "어제 아무것도 안 했어요.",
              "pron": "didn't do는 '디든트 두', anything은 '애니씽'."
            },
            {
              "type": "choice",
              "prompt": "'꽃 하나랑 다른 강아지를 봤어요.'에 맞는 문장은?",
              "options": [
                "I found a flower and another dog.",
                "I found the flower and other dog.",
                "I find a flower and another dog.",
                "I found a flower and another dogs."
              ],
              "answer": 0,
              "explain": "지난 일이라 found, 처음 말하는 꽃은 a flower, '또 다른 하나'는 another dog예요."
            },
            {
              "type": "type",
              "prompt": "'꽃 하나랑 다른 강아지를 봤어요.'를 직접 써 보세요.",
              "ko": "꽃 하나랑 다른 강아지를 봤어요.",
              "answer": "I found a flower and another dog.",
              "hint": "I found로 시작 · 8단어",
              "tts": "I found a flower and another dog.",
              "tip": "found는 '파운드', another는 '어나더'예요. a flower의 a를 잊지 마세요."
            },
            {
              "type": "shadow",
              "en": "I found a flower and another dog.",
              "ko": "꽃 하나랑 다른 강아지를 봤어요.",
              "pron": "found a flower는 '파운드 어 플라워', another dog는 '어나더 도그'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"When I was young, I played a keyboard.\"라고 하셨어요. 바르게 고치면?",
              "options": [
                "When I was young, I played the keyboard.",
                "When I was young, I played a keyboard.",
                "When I was young, I played an keyboard.",
                "When I was young, I play the keyboard."
              ],
              "answer": 0,
              "explain": "악기 이름 앞에는 a가 아니라 the를 붙여요. played the keyboard."
            },
            {
              "type": "type",
              "prompt": "'어렸을 때 키보드를 쳤어요.'를 직접 써 보세요.",
              "ko": "어렸을 때 키보드를 쳤어요.",
              "answer": "When I was young, I played the keyboard.",
              "hint": "When I was young으로 시작 · 8단어",
              "tts": "When I was young, I played the keyboard.",
              "tip": "played는 '플레이드', the keyboard는 '더 키보드'예요."
            },
            {
              "type": "shadow",
              "en": "When I was young, I played the keyboard.",
              "ko": "어렸을 때 키보드를 쳤어요.",
              "pron": "When I was young은 '웬 아이 워즈 영', played the keyboard는 '플레이드 더 키보드'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"She always plays. At home.\"이라고 스스로 고쳐 말하셨어요. 바르게 쓴 것은?",
              "options": [
                "She always plays at home.",
                "She always play at home.",
                "She always playing at home.",
                "She play always at home."
              ],
              "answer": 0,
              "explain": "She는 3인칭 단수라 동사에 -s를 붙여 plays예요. She always plays at home."
            },
            {
              "type": "type",
              "prompt": "'걔는 항상 집에서 놀아요.'를 직접 써 보세요.",
              "ko": "걔는 항상 집에서 놀아요.",
              "answer": "She always plays at home.",
              "hint": "She always로 시작 · 5단어",
              "tts": "She always plays at home.",
              "tip": "plays는 '플레이즈'로 끝에 s 발음을 살짝 붙여요."
            },
            {
              "type": "shadow",
              "en": "She always plays at home.",
              "ko": "걔는 항상 집에서 놀아요.",
              "pron": "always는 '올웨이즈', plays는 '플레이즈'예요."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"I try to reset.\"이라고 들렸는데, '네가 말한 대로 해 봤어.'에 맞는 문장은?",
              "options": [
                "I tried what you said.",
                "I try what you said.",
                "I tried what did you say.",
                "I tried what you say it."
              ],
              "answer": 0,
              "explain": "지난 일이라 try의 과거형 tried, '네가 말한 것'은 what you said예요."
            },
            {
              "type": "type",
              "prompt": "'네가 말한 대로 해 봤어.'를 직접 써 보세요.",
              "ko": "네가 말한 대로 해 봤어.",
              "answer": "I tried what you said.",
              "hint": "I tried로 시작 · 5단어",
              "tts": "I tried what you said.",
              "tip": "tried는 '트라이드', said는 '세드'예요."
            },
            {
              "type": "shadow",
              "en": "I tried what you said.",
              "ko": "네가 말한 대로 해 봤어.",
              "pron": "tried는 '트라이드', what you said는 '왓 유 세드'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"What did you watch?\"에 이어 '지금까지'를 붙이면?",
              "options": [
                "What did you watch so far?",
                "What did you watch so far ago?",
                "What did you watch far so?",
                "What so far did you watch?"
              ],
              "answer": 0,
              "explain": "'지금까지'는 so far예요. What did you watch so far?"
            },
            {
              "type": "type",
              "prompt": "'지금까지 뭐 봤어요?'를 직접 써 보세요.",
              "ko": "지금까지 뭐 봤어요?",
              "answer": "What did you watch so far?",
              "hint": "What did로 시작 · 6단어",
              "tts": "What did you watch so far?",
              "tip": "watched는 '왓치트'예요. so far는 '소 파'."
            },
            {
              "type": "shadow",
              "en": "What did you watch so far?",
              "ko": "지금까지 뭐 봤어요?",
              "pron": "did you는 '디쥬', watched는 '왓치트', so far는 '소 파'."
            },
            {
              "type": "choice",
              "prompt": "통화에서 \"오늘 밤엔 아무것도 안 할 거예요.\"를 바르게 말한 것은?",
              "options": [
                "I'm gonna do nothing tonight.",
                "I'm gonna do anything tonight.",
                "I'm gonna nothing do tonight.",
                "I'm gonna did nothing tonight."
              ],
              "answer": 0,
              "explain": "gonna 뒤에는 동사원형 do예요. I'm gonna do nothing tonight."
            },
            {
              "type": "type",
              "prompt": "'오늘 밤엔 아무것도 안 할 거예요.'를 직접 써 보세요.",
              "ko": "오늘 밤엔 아무것도 안 할 거예요.",
              "answer": "I'm gonna do nothing tonight.",
              "accept": [
                "I'm going to do nothing tonight.",
                "I am going to do nothing tonight.",
                "I am gonna do nothing tonight.",
                "I'm not gonna do anything tonight.",
                "I am not going to do anything tonight.",
                "I'm not going to do anything tonight."
              ],
              "hint": "I'm gonna로 시작 · 6단어",
              "tts": "I'm gonna do nothing tonight.",
              "tip": "gonna는 '가너', nothing은 '너씽', tonight은 '투나잇'."
            },
            {
              "type": "shadow",
              "en": "I'm gonna do nothing tonight.",
              "ko": "오늘 밤엔 아무것도 안 할 거예요.",
              "pron": "gonna는 '가너'로 이어서 발음해요."
            },
            {
              "type": "choice",
              "prompt": "스페인어로 '물'은?",
              "options": [
                "Agua.",
                "Aqua.",
                "Awa.",
                "Agoua."
              ],
              "answer": 0,
              "explain": "스페인어로 물은 Agua.예요."
            },
            {
              "type": "type",
              "prompt": "스페인어로 '물'을 로마자로 직접 써 보세요.",
              "ko": "물 (스페인어 · Water)",
              "answer": "Agua.",
              "hint": "A로 시작 · 4글자",
              "tts": "Agua.",
              "tip": "Agua.는 '아과'/'아구아'라고 읽어요. Aqua('아쿠아')가 아니에요.",
              "accept": [
                "agua",
                "아과",
                "아구아"
              ]
            },
            {
              "type": "shadow",
              "en": "Agua.",
              "ko": "물 (스페인어 · Water)",
              "pron": "스페인어로 '아과'. g를 'ㄱ' 소리로 내요. Aqua('아쿠아')와 달라요."
            }
          ]
        }
      ]
    },
    {
      "id": "ai-1227",
      "date": "2026-12-27",
      "title": "12월 27일 · 질문 틀 3개·did + 동사원형·I did eat!·POV·rubber band jumping·What is the book about?·Adiós",
      "subtitle": "Do you like music? · Do you like coffee? · Did you sleep yesterday? · Did you eat? · What is your favorite song? · What is your favorite color? · I didn't eat. · I slept. · I ate. · I did eat! · What is your POV? · POV: you are my dog. · When I was young, I played rubber band jumping. · I like the smell of coffee. · Can you repeat, please? · I didn't hear you. · I'm gonna do nothing. · What does document mean? · What is the book about? · Why are you serious? · Adiós.",
      "emoji": "🙋",
      "color": "purple",
      "custom": true,
      "lessons": [
        {
          "id": "ai-1227-l1",
          "title": "🙋 질문 틀 3개 · did + 동사원형 · I did eat!",
          "emoji": "🙋",
          "intro": "12월 27일 일요일 아침 채팅에서 함께 연습한 질문 만드는 틀 3개와 did + 동사원형의 원리를 모았어요. 질문은 어순이 거꾸로라 통째로 외우면 어렵지만, 딱 3개 틀에 단어만 끼워 넣으면 돼요. ① Do you + 동사? — 너 ~해? (Do you like music? / Do you like coffee?) ② Did you + 동사원형? — 너 어제/아까 ~했어? (Did you sleep yesterday? / Did you eat?) ③ What is your + 명사? — 네가 제일 좋아하는 ~가 뭐야? (What is your favorite song? / What is your favorite color?) 그리고 '왜 굳이 did를 쓰는지'가 진짜 핵심이에요. 옛날 영어(셰익스피어 시절)에는 Ate you?, Slept you?처럼 동사를 직접 앞으로 꺼냈다고 해요. 그런데 동사마다 과거형과 어순을 바꾸는 게 번거로워서, 맨 앞에 do/did 딱지 하나만 세우고 뒤 동사는 원래 모양 그대로 두는 쪽으로 굳어졌어요. 과거 표시를 두 번 쓰면('어제 먹었었었어?' 느낌) 중복이라, 맨 앞 did/didn't 하나에만 과거 딱지를 몰아줘요. 그래서 did / didn't 뒤에는 무조건 동사원형! Did you slept? ❌ → Did you sleep? ⭕, Did you ate? ❌ → Did you eat? ⭕, I didn't ate. ❌ → I didn't eat. ⭕. 평범한 긍정문은 did가 없으니까 동사가 직접 과거형으로 바뀌어요 — I slept. / I ate. 그런데 긍정문에서도 '나 진짜 먹었다니까!' 하고 힘줄 때만 예외적으로 I did eat!처럼 did + 동사원형을 써요. 질문하는 문장을 잘 못 만들겠다고 하셨지만, 오늘 Do you like music? → Did you sleep? → I did eat!까지 직접 만들어 보신 아주 멋진 아침이었어요! Great job today!",
          "phrases": [
            {
              "en": "Do you like music?",
              "ko": "너 음악 좋아해?",
              "pron": "Do you는 '두 유'로 붙여 '듀'처럼 들려요. like music은 '라이크 뮤직'."
            },
            {
              "en": "Do you like coffee?",
              "ko": "너 커피 좋아해?",
              "pron": "Do you는 '두 유', coffee는 '커피'로 첫 음절을 세게."
            },
            {
              "en": "Did you sleep yesterday?",
              "ko": "너 어제 잤어?",
              "pron": "Did you는 '디쥬'로 붙여요. sleep은 '슬립', yesterday는 '예스터데이'. did 뒤에는 slept가 아니라 원형 sleep!"
            },
            {
              "en": "Did you eat?",
              "ko": "너 먹었어?",
              "pron": "Did you는 '디쥬', eat은 '잇'(길게 이). ate('에이트')가 아니에요."
            },
            {
              "en": "What is your favorite song?",
              "ko": "네가 제일 좋아하는 노래가 뭐야?",
              "pron": "What is your는 '와릿 유어'처럼 붙여요. favorite는 '페이버릿', song은 '쏭'."
            },
            {
              "en": "What is your favorite color?",
              "ko": "네가 제일 좋아하는 색이 뭐야?",
              "pron": "favorite는 '페이버릿', color는 '컬러'. What is your는 '와릿 유어'처럼 붙여요."
            },
            {
              "en": "I didn't eat.",
              "ko": "나 안 먹었어.",
              "pron": "didn't는 '디든트', eat은 원형 '잇'. didn't가 과거 딱지를 들고 있어서 ate가 아니라 eat!"
            },
            {
              "en": "I slept.",
              "ko": "나 잤어.",
              "pron": "slept는 '슬렙트' — sleep의 과거형이에요."
            },
            {
              "en": "I ate.",
              "ko": "나 먹었어.",
              "pron": "ate는 '에이트' — eat의 과거형이에요."
            },
            {
              "en": "I did eat!",
              "ko": "나 진짜 먹었다니까!",
              "pron": "did를 세게 '디드', eat은 원형 '잇'. '나 진짜 먹었다니까!' 하고 힘줄 때만 쓰는 강조 문장이에요."
            }
          ],
          "notes": [
            {
              "en": "\"Do you like music?\"의 뜻은?",
              "ko": "",
              "tip": "Do you + 동사? 틀에 like music(음악을 좋아하다)만 끼워 넣은 질문이에요.",
              "koreanAnswer": "너 음악 좋아해?"
            },
            {
              "en": "Do you like music?",
              "ko": "너 음악 좋아해?",
              "tip": "질문은 Do you + 동사원형! Are you는 '너 ~이니?'라서 '좋아하다'에는 쓰지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "Yes, I do.",
              "ko": "",
              "tip": "Do로 물었으니 Do로 받아요. Yes, I do. / No, I don't.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Do you like coffee?\"의 뜻은?",
              "ko": "",
              "tip": "Do you + 동사? 틀에 like coffee를 끼워 넣었어요.",
              "koreanAnswer": "너 커피 좋아해?"
            },
            {
              "en": "Do you like coffee?",
              "ko": "너 커피 좋아해?",
              "tip": "Do · you · like · coffee 순서예요. Do you 뒤에는 동사원형 like!",
              "koreanAnswer": ""
            },
            {
              "en": "\"Do you like coffee?\"에서 coffee 앞에 a를 붙이지 않는 까닭은?",
              "ko": "",
              "tip": "coffee는 보통 셀 수 없는 명사라 a나 -s를 붙이지 않고 coffee 그대로 써요.",
              "koreanAnswer": "coffee는 셀 수 없는 명사라서"
            },
            {
              "en": "\"Did you sleep yesterday?\"의 뜻은?",
              "ko": "",
              "tip": "Did you + 동사원형? 틀이에요. yesterday(어제)가 있으니 과거 did!",
              "koreanAnswer": "너 어제 잤어?"
            },
            {
              "en": "Did you sleep yesterday?",
              "ko": "너 어제 잤어?",
              "tip": "어제 잤는지 묻는 거라 yesterday예요. tomorrow(내일)는 아직 오지 않은 일이라 과거 질문과 어울리지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Did you slept yesterday?\"가 틀린 까닭은?",
              "ko": "",
              "tip": "과거 표시를 두 번 쓰면 '어제 잤었었어?' 같은 중복이에요. did 하나에만 과거를 맡기고 sleep은 원형으로!",
              "koreanAnswer": "did가 이미 과거라서 sleep을 동사원형으로 써야 해요"
            },
            {
              "en": "slept",
              "ko": "",
              "tip": "sleep은 불규칙 동사라 과거형이 slept('슬렙트')예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Did you eat?\"의 뜻은?",
              "ko": "",
              "tip": "Did you + 동사원형? 틀의 대표 문장이에요.",
              "koreanAnswer": "너 먹었어?"
            },
            {
              "en": "Did you eat?",
              "ko": "너 먹었어?",
              "tip": "Did · you · eat 순서예요. did 뒤에는 원형 eat!",
              "koreanAnswer": ""
            },
            {
              "en": "\"Did you ate?\"가 틀린 까닭은?",
              "ko": "",
              "tip": "did가 과거 딱지를 들고 있으니 뒤에는 원형 eat!",
              "koreanAnswer": "did 뒤에는 동사원형 eat을 써야 해요"
            },
            {
              "en": "ate",
              "ko": "",
              "tip": "eat의 과거형은 ate('에이트')예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"What is your favorite song?\"의 뜻은?",
              "ko": "",
              "tip": "What is your + 명사? 틀에 favorite song(제일 좋아하는 노래)을 끼워 넣었어요.",
              "koreanAnswer": "네가 제일 좋아하는 노래가 뭐야?"
            },
            {
              "en": "What is your favorite song?",
              "ko": "네가 제일 좋아하는 노래가 뭐야?",
              "tip": "What is your는 '와릿 유어'처럼 붙여요. favorite는 '페이버릿', song은 '쏭'.",
              "koreanAnswer": ""
            },
            {
              "en": "favorite",
              "ko": "",
              "tip": "favorite = '제일 좋아하는'이에요. like와 섞어 쓰지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "My favorite song is this one.",
              "ko": "",
              "tip": "'내가 제일 좋아하는 노래는 바로 이거야'처럼 My favorite song is ~.로 답해요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"What is your favorite color?\"의 뜻은?",
              "ko": "",
              "tip": "What is your + 명사? 틀에 favorite color를 끼워 넣었어요.",
              "koreanAnswer": "네가 제일 좋아하는 색이 뭐야?"
            },
            {
              "en": "What is your favorite color?",
              "ko": "네가 제일 좋아하는 색이 뭐야?",
              "tip": "favorite는 '페이버릿', color는 '컬러'. What is your는 '와릿 유어'.",
              "koreanAnswer": ""
            },
            {
              "en": "My favorite color is blue.",
              "ko": "",
              "tip": "My favorite color is blue. = 내가 제일 좋아하는 색은 파랑이야.",
              "koreanAnswer": ""
            },
            {
              "en": "favorite color",
              "ko": "",
              "tip": "favorite(제일 좋아하는)가 명사 color 앞에 와요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I didn't eat.\"의 뜻은?",
              "ko": "",
              "tip": "didn't = did not, '안 ~했어'라는 과거 부정이에요.",
              "koreanAnswer": "나 안 먹었어."
            },
            {
              "en": "I didn't eat.",
              "ko": "나 안 먹었어.",
              "tip": "이미 지난 일(과거)이라 didn't eat이에요. don't eat은 '안 먹어(현재)'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I didn't ate.\"가 틀린 까닭은?",
              "ko": "",
              "tip": "didn't가 과거를 맡으니 뒤에는 원형 eat만!",
              "koreanAnswer": "didn't 뒤에는 동사원형 eat을 써야 해요"
            },
            {
              "en": "did not",
              "ko": "",
              "tip": "didn't = did not이에요. 과거 부정을 만드는 말이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I slept.\"의 뜻은?",
              "ko": "",
              "tip": "slept는 sleep(자다)의 과거형이에요.",
              "koreanAnswer": "나 잤어."
            },
            {
              "en": "I slept.",
              "ko": "나 잤어.",
              "tip": "sleep의 과거형 slept('슬렙트'). did 없이 동사 하나로 과거를 말해요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I slept.\"에 did를 쓰지 않는 까닭은?",
              "ko": "",
              "tip": "did / didn't는 부정문·의문문에서 쓰고, 평소 긍정문은 동사가 직접 과거형으로 변해요.",
              "koreanAnswer": "평범한 긍정문은 동사가 직접 과거형이 되니까"
            },
            {
              "en": "I slept last night.",
              "ko": "나 잤어.",
              "tip": "과거 slept와 어울리는 건 last night(어젯밤)이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I ate.\"의 뜻은?",
              "ko": "",
              "tip": "ate는 eat(먹다)의 과거형이에요.",
              "koreanAnswer": "나 먹었어."
            },
            {
              "en": "I ate.",
              "ko": "나 먹었어.",
              "tip": "평범한 긍정문은 did 없이 I ate. '진짜 먹었다니까!' 하고 강조할 때만 I did eat!이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I ate.\"와 \"I did eat!\"의 차이는?",
              "ko": "",
              "tip": "평소 긍정문은 I ate. 힘줘서 '진짜 했다니까!' 할 때만 I did eat!이에요.",
              "koreanAnswer": "I ate.는 그냥 '나 먹었어', I did eat!은 '나 진짜 먹었다니까!' 하고 강조"
            },
            {
              "en": "I ate pizza yesterday.",
              "ko": "나 먹었어.",
              "tip": "어제 먹었다는 과거라 ate예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I ate yesterday.",
              "ko": "나 먹었어.",
              "tip": "yesterday(어제)가 있으니 과거형 ate!",
              "koreanAnswer": ""
            },
            {
              "en": "\"I did eat!\"의 뜻은?",
              "ko": "",
              "tip": "긍정문에 did를 넣으면 '정말로, 진짜로 했다'고 힘주는 강조 문장이 돼요.",
              "koreanAnswer": "나 진짜 먹었다니까!"
            },
            {
              "en": "\"I did eat!\"에서 eat이 ate가 아닌 까닭은?",
              "ko": "",
              "tip": "did가 나오면 뒤에는 무조건 동사원형! 그래서 did eat!",
              "koreanAnswer": "did 뒤에는 무조건 동사원형을 써야 해서"
            },
            {
              "en": "\"I did ate!\"가 틀린 까닭은?",
              "ko": "",
              "tip": "did + ate처럼 과거를 두 번 쓰면 틀려요. did + eat!",
              "koreanAnswer": "did 뒤에는 동사원형 eat을 써야 해요"
            },
            {
              "en": "긍정문에서 \"did + 동사원형\"을 쓰는 건 언제일까요?",
              "ko": "",
              "tip": "평소엔 부정문·의문문에서만 did를 쓰고, 긍정문은 '진짜 했다니까!' 하고 힘줄 때만 예외적으로 I did eat!처럼 써요.",
              "koreanAnswer": "'진짜 했다니까!' 하고 강조할 때만"
            },
            {
              "en": "I did eat!",
              "ko": "나 진짜 먹었다니까!",
              "tip": "평소 긍정문은 I ate. '진짜 했다니까!' 하고 힘줄 때만 I did eat!",
              "koreanAnswer": ""
            },
            {
              "en": "질문 만드는 틀 3개 중 '너 ~해?'(현재)를 묻는 틀은?",
              "ko": "",
              "tip": "Do you + 동사? = 너 ~해?",
              "koreanAnswer": "Do you + 동사?"
            },
            {
              "en": "'너 어제 ~했어?'(과거)를 묻는 틀은?",
              "ko": "",
              "tip": "Did you + 동사원형? = 너 (과거에) ~했어?",
              "koreanAnswer": "Did you + 동사원형?"
            },
            {
              "en": "'네가 제일 좋아하는 ~가 뭐야?'를 묻는 틀은?",
              "ko": "",
              "tip": "What is your + 명사? = 네가 제일 좋아하는 ~가 뭐야?",
              "koreanAnswer": "What is your + 명사?"
            },
            {
              "en": "Do you + 동사? — 너 ~해?",
              "ko": "질문 틀 ① (현재)",
              "tip": "현재 질문 틀은 Do you + 동사?예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Did you + 동사원형? — 너 어제 ~했어?",
              "ko": "질문 틀 ② (과거)",
              "tip": "과거 질문 틀은 Did you + 동사원형?예요.",
              "koreanAnswer": ""
            },
            {
              "en": "What is your + 명사?",
              "ko": "질문 틀 ③",
              "tip": "What is your + 명사? 틀이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "옛날 영어(셰익스피어 시절)에는 '먹었어?'를 어떻게 물었을까요?",
              "ko": "",
              "tip": "옛날에는 동사를 직접 앞으로 끌고 나와 Ate you?, Slept you?처럼 물었다고 해요.",
              "koreanAnswer": "Ate you?처럼 동사를 직접 앞으로 꺼냈다"
            },
            {
              "en": "그럼 왜 지금은 did를 맨 앞에 세우게 됐을까요?",
              "ko": "",
              "tip": "맨 앞에 do / did 딱지 하나만 세우고 뒤 동사는 그대로 두자! 하고 굳어졌어요.",
              "koreanAnswer": "동사마다 과거형과 어순을 바꾸는 게 번거로워서"
            },
            {
              "en": "\"Did you slept?\"처럼 과거 표시를 두 번 쓰면 어떤 느낌일까요?",
              "ko": "",
              "tip": "과거 표시는 한 번만! 맨 앞 did 하나에 몰아줘요.",
              "koreanAnswer": "'어제 잤었었어?'처럼 과거를 두 번 겹쳐 쓴 느낌"
            },
            {
              "en": "did가 들고 있는 \"딱지\"는?",
              "ko": "",
              "tip": "did는 '과거예요!'라는 딱지를 들고 있어서 뒤 동사는 원형 그대로 둬요.",
              "koreanAnswer": "과거 딱지"
            },
            {
              "en": "didn't가 들고 있는 \"딱지\"는?",
              "ko": "",
              "tip": "didn't = did not. 과거이면서 '안 ~했다'는 부정 딱지까지 들고 있어요.",
              "koreanAnswer": "과거 + 부정 딱지"
            },
            {
              "en": "한 줄 정리: did / didn't가 나오면 뒤 동사는?",
              "ko": "",
              "tip": "did / didn't가 나오면 뒤에는 무조건 동사원형! 이거 하나만 기억하세요.",
              "koreanAnswer": "무조건 동사원형"
            },
            {
              "en": "Did you slept yesterday?",
              "ko": "",
              "tip": "Did you slept? ❌ — did 뒤에는 원형 sleep!",
              "koreanAnswer": ""
            },
            {
              "en": "I slept. / I ate.",
              "ko": "",
              "tip": "긍정문은 did 없이 동사가 직접 과거형이 돼요. slept / ate!",
              "koreanAnswer": ""
            },
            {
              "en": "do / did / didn't는 평소 어디에 쓰나요?",
              "ko": "",
              "tip": "평소엔 부정문과 의문문에서 써요. 긍정문은 동사가 직접 과거형! 단, '진짜 했다니까!' 강조할 때만 I did eat!처럼 예외적으로 써요.",
              "koreanAnswer": "부정문과 의문문"
            },
            {
              "en": "\"Do you like music?\"과 \"Did you like music?\"의 차이는?",
              "ko": "",
              "tip": "do는 현재, did는 과거! 그래서 Did you like music?은 '음악 좋아했어?'예요.",
              "koreanAnswer": "Do는 지금(현재), Did는 과거 — '음악 좋아했어?'"
            },
            {
              "en": "\"Are you like music?\"가 틀린 까닭은?",
              "ko": "",
              "tip": "be동사(am / are / is)는 '~이다'. '좋아하다' 같은 일반동사를 질문할 때는 Do you like ~?예요.",
              "koreanAnswer": "like는 일반동사라 Do you like music?이 맞아요"
            },
            {
              "en": "Yes, I did.",
              "ko": "",
              "tip": "Did로 물었으니 Did로 받아요. Yes, I did. / No, I didn't.",
              "koreanAnswer": ""
            },
            {
              "en": "No, I didn't.",
              "ko": "",
              "tip": "Did로 물었으니 No, I didn't.로 받아요.",
              "koreanAnswer": ""
            },
            {
              "en": "Do you like music? / Do you like coffee?",
              "ko": "",
              "tip": "Do you + 동사? 틀에 like music / like coffee를 각각 넣었어요.",
              "koreanAnswer": ""
            },
            {
              "en": "Did you sleep yesterday? / Did you eat?",
              "ko": "",
              "tip": "Did you + 동사원형! slept·ate가 아니라 sleep·eat!",
              "koreanAnswer": ""
            },
            {
              "en": "What is your favorite song? / What is your favorite color?",
              "ko": "",
              "tip": "둘 다 What is your + 명사? 틀!",
              "koreanAnswer": ""
            },
            {
              "en": "I didn't eat. / I did eat!",
              "ko": "",
              "tip": "didn't + 동사원형 / 강조 did + 동사원형!",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"Do you like music?\"의 뜻은?",
              "options": [
                "너 음악 좋아해?",
                "너 음악 좋아했어?",
                "네가 좋아하는 노래는 뭐야?",
                "너 음악 들어?"
              ],
              "answer": 0,
              "explain": "Do you + 동사원형? 틀에 like music(음악을 좋아하다)을 끼워 넣은 질문이에요. '좋아하다'는 일반동사라서 Are you가 아니라 Do you로 물어요. Do you like music? = 너 음악 좋아해?"
            },
            {
              "type": "type",
              "prompt": "'너 음악 좋아해?'를 직접 써 보세요.",
              "ko": "너 음악 좋아해?",
              "answer": "Do you like music?",
              "hint": "Do로 시작 · 4단어",
              "tts": "Do you like music?",
              "tip": "Do you는 '두 유', like music은 '라이크 뮤직'이에요."
            },
            {
              "type": "shadow",
              "en": "Do you like music?",
              "ko": "너 음악 좋아해?",
              "pron": "Do you는 '두 유'로 붙여 '듀'처럼 들려요. like music은 '라이크 뮤직'."
            },
            {
              "type": "choice",
              "prompt": "'너 커피 좋아해?'를 바르게 쓴 것은?",
              "options": [
                "Do you like coffee?",
                "Do you likes coffee?",
                "Are you like coffee?",
                "Did you like coffee?"
              ],
              "answer": 0,
              "explain": "Do you 뒤에는 동사원형 like. Did you는 과거라 '좋아했어?'가 돼요. coffee는 셀 수 없는 명사라 a나 -s를 붙이지 않고 coffee 그대로 써요. Do you like coffee? = 너 커피 좋아해?"
            },
            {
              "type": "type",
              "prompt": "'너 커피 좋아해?'를 직접 써 보세요.",
              "ko": "너 커피 좋아해?",
              "answer": "Do you like coffee?",
              "hint": "Do로 시작 · 4단어",
              "tts": "Do you like coffee?",
              "tip": "coffee는 '커피'. Do you는 '두 유'."
            },
            {
              "type": "shadow",
              "en": "Do you like coffee?",
              "ko": "너 커피 좋아해?",
              "pron": "Do you는 '두 유', coffee는 '커피'."
            },
            {
              "type": "choice",
              "prompt": "'너 어제 잤어?'를 바르게 쓴 것은?",
              "options": [
                "Did you sleep yesterday?",
                "Did you slept yesterday?",
                "Do you sleep yesterday?",
                "Did you sleeping yesterday?"
              ],
              "answer": 0,
              "explain": "did가 이미 과거 딱지를 들고 있어서 sleep은 원형! Did you slept? ❌ 옛날 영어(셰익스피어 시절)에는 Slept you?처럼 동사를 직접 앞으로 꺼냈다가, 동사마다 과거형과 어순을 바꾸는 게 번거로워서 맨 앞에 do/did 딱지 하나만 세우고 뒤 동사는 원형 그대로 두는 쪽으로 굳어졌어요. 과거 표시를 두 번 쓰면 '어제 잤었었어?' 같은 중복이라 did 하나에만 과거를 맡겨요. Did you sleep yesterday? = 너 어제 잤어?"
            },
            {
              "type": "type",
              "prompt": "'너 어제 잤어?'를 직접 써 보세요.",
              "ko": "너 어제 잤어?",
              "answer": "Did you sleep yesterday?",
              "hint": "Did로 시작 · 4단어",
              "tts": "Did you sleep yesterday?",
              "tip": "did 뒤에는 slept가 아니라 동사원형 sleep! Did you는 '디쥬'."
            },
            {
              "type": "shadow",
              "en": "Did you sleep yesterday?",
              "ko": "너 어제 잤어?",
              "pron": "Did you는 '디쥬'로 붙여요. sleep은 '슬립', yesterday는 '예스터데이'."
            },
            {
              "type": "choice",
              "prompt": "\"Did you eat?\"의 뜻은?",
              "options": [
                "너 먹었어?",
                "너 먹을 거야?",
                "너 뭐 먹어?",
                "너 배고파?"
              ],
              "answer": 0,
              "explain": "Did you + 동사원형? 틀의 대표 문장이에요. did가 과거 딱지를 들고 있으니 뒤에는 ate가 아니라 원형 eat! Do you eat?는 '너 먹어?'(현재)예요. Did you eat? = 너 먹었어?"
            },
            {
              "type": "type",
              "prompt": "'너 먹었어?'를 직접 써 보세요.",
              "ko": "너 먹었어?",
              "answer": "Did you eat?",
              "hint": "Did로 시작 · 3단어",
              "tts": "Did you eat?",
              "tip": "Did you는 '디쥬', eat은 '잇'. ate가 아니에요!"
            },
            {
              "type": "shadow",
              "en": "Did you eat?",
              "ko": "너 먹었어?",
              "pron": "Did you는 '디쥬'로 붙여요. eat은 '잇'으로 길게."
            },
            {
              "type": "choice",
              "prompt": "'네가 제일 좋아하는 노래가 뭐야?'를 바르게 쓴 것은?",
              "options": [
                "What is your favorite song?",
                "What your favorite song is?",
                "What is you favorite song?",
                "What is your favorite songs?"
              ],
              "answer": 0,
              "explain": "What is your + 명사? 틀! you(너)가 아니라 소유격 your(너의)예요. favorite = '제일 좋아하는', song = '노래'. What is your favorite song? = 네가 제일 좋아하는 노래가 뭐야?"
            },
            {
              "type": "type",
              "prompt": "'네가 제일 좋아하는 노래가 뭐야?'를 직접 써 보세요.",
              "ko": "네가 제일 좋아하는 노래가 뭐야?",
              "answer": "What is your favorite song?",
              "hint": "What으로 시작 · 5단어",
              "tts": "What is your favorite song?",
              "tip": "What is your는 '와릿 유어'처럼 붙여요. favorite는 '페이버릿'."
            },
            {
              "type": "shadow",
              "en": "What is your favorite song?",
              "ko": "네가 제일 좋아하는 노래가 뭐야?",
              "pron": "What is your는 '와릿 유어'처럼 붙여요. favorite는 '페이버릿', song은 '쏭'."
            },
            {
              "type": "choice",
              "prompt": "\"What is your favorite color?\"의 뜻은?",
              "options": [
                "네가 제일 좋아하는 색이 뭐야?",
                "네가 제일 좋아하는 옷이 뭐야?",
                "무슨 색을 입었어?",
                "그 색 좋았어?"
              ],
              "answer": 0,
              "explain": "What is your + 명사? 틀에 favorite color(제일 좋아하는 색)를 끼워 넣었어요. favorite는 명사 앞에 오고, 색 하나를 묻기 때문에 단수 color예요. What is your favorite color? = 네가 제일 좋아하는 색이 뭐야?"
            },
            {
              "type": "type",
              "prompt": "'네가 제일 좋아하는 색이 뭐야?'를 직접 써 보세요.",
              "ko": "네가 제일 좋아하는 색이 뭐야?",
              "answer": "What is your favorite color?",
              "hint": "What으로 시작 · 5단어",
              "tts": "What is your favorite color?",
              "tip": "favorite는 '페이버릿', color는 '컬러'."
            },
            {
              "type": "shadow",
              "en": "What is your favorite color?",
              "ko": "네가 제일 좋아하는 색이 뭐야?",
              "pron": "favorite는 '페이버릿', color는 '컬러'. What is your는 '와릿 유어'."
            },
            {
              "type": "choice",
              "prompt": "'나 안 먹었어.'를 바르게 쓴 것은?",
              "options": [
                "I didn't eat.",
                "I didn't ate.",
                "I don't ate.",
                "I didn't eating."
              ],
              "answer": 0,
              "explain": "didn't = did not. didn't가 이미 과거 딱지를 들고 있어서 뒤에는 원형 eat만! I didn't ate. ❌ I don't eat.은 '안 먹어'(현재)예요. I didn't eat. = 나 안 먹었어."
            },
            {
              "type": "type",
              "prompt": "'나 안 먹었어.'를 직접 써 보세요.",
              "ko": "나 안 먹었어.",
              "answer": "I didn't eat.",
              "hint": "I didn't로 시작 · 4단어",
              "tts": "I didn't eat.",
              "tip": "didn't는 '디든트', eat은 원형 '잇'. ate가 아니에요!"
            },
            {
              "type": "shadow",
              "en": "I didn't eat.",
              "ko": "나 안 먹었어.",
              "pron": "didn't는 '디든트'로 붙여요. eat은 원형 '잇'."
            },
            {
              "type": "choice",
              "prompt": "\"I slept.\"의 뜻은?",
              "options": [
                "나 잤어.",
                "나 자고 있어.",
                "나 잘 거야.",
                "나 안 잤어."
              ],
              "answer": 0,
              "explain": "slept는 sleep(자다)의 과거형이에요. 평범한 긍정문은 did 없이 동사가 직접 과거형이 돼요. did / didn't는 부정문·의문문에서 쓰고요. I slept. = 나 잤어."
            },
            {
              "type": "type",
              "prompt": "'나 잤어.'를 직접 써 보세요.",
              "ko": "나 잤어.",
              "answer": "I slept.",
              "hint": "I로 시작 · 2단어",
              "tts": "I slept.",
              "tip": "sleep의 과거형 slept('슬렙트'). did 없이 동사 하나로 과거를 말해요."
            },
            {
              "type": "shadow",
              "en": "I slept.",
              "ko": "나 잤어.",
              "pron": "slept는 '슬렙트'로 끝을 살짝 끊어요."
            },
            {
              "type": "choice",
              "prompt": "'나 먹었어.'를 바르게 쓴 것은?",
              "options": [
                "I ate.",
                "I eated.",
                "I did ate.",
                "I eating."
              ],
              "answer": 0,
              "explain": "평범한 긍정문은 동사가 직접 과거형! eat → ate. '진짜 했다니까!' 하고 힘줄 때만 I did eat!이에요. I ate. = 나 먹었어."
            },
            {
              "type": "type",
              "prompt": "'나 먹었어.'를 직접 써 보세요.",
              "ko": "나 먹었어.",
              "answer": "I ate.",
              "hint": "I로 시작 · 2단어",
              "tts": "I ate.",
              "tip": "eat의 과거형 ate('에이트')예요."
            },
            {
              "type": "shadow",
              "en": "I ate.",
              "ko": "나 먹었어.",
              "pron": "ate는 '에이트'예요. eat('잇')과 발음이 달라요."
            },
            {
              "type": "choice",
              "prompt": "긍정문에서 \"did + 동사원형\"을 쓰는 건 언제일까요?",
              "options": [
                "'진짜 했다니까!' 하고 강조할 때만",
                "항상",
                "부정문에서",
                "질문할 때"
              ],
              "answer": 0,
              "explain": "평소엔 부정문·의문문에서만 did를 쓰고, 긍정문은 '진짜 했다니까!' 하고 힘줄 때만 예외적으로 I did eat!처럼 써요. did가 과거 딱지를 들고 있으니 뒤에는 무조건 동사원형 eat! I did eat! = 나 진짜 먹었다니까!"
            },
            {
              "type": "type",
              "prompt": "'나 진짜 먹었다니까!'를 직접 써 보세요.",
              "ko": "나 진짜 먹었다니까!",
              "answer": "I did eat!",
              "hint": "I did로 시작 · 4단어",
              "tts": "I did eat!",
              "tip": "did로 힘주고 eat은 원형! '아이 디드 잇'."
            },
            {
              "type": "shadow",
              "en": "I did eat!",
              "ko": "나 진짜 먹었다니까!",
              "pron": "did를 세게 '디드', eat은 원형 '잇'으로 읽어요."
            }
          ]
        },
        {
          "id": "ai-1227-l2",
          "title": "💬 POV · What is your POV?",
          "emoji": "💬",
          "intro": "12월 27일 일요일 아침 채팅에서 'what is the pov'라고 물어보셔서 알려 드린 표현이에요. POV는 point of view의 줄임말로 '관점, 시각, 견해'라는 뜻이에요. 발음은 알파벳을 한 글자씩 '피-오-브이'. SNS 캡션에서는 'POV:' 뒤에 장면을 붙여 '~한 상황을 내 시점에서 본다면'이라는 뜻으로 자주 써요. 예를 들어 'POV: you are my dog.'는 '넌 지금 내 강아지인 상황'이라는 뜻의 상황극 캡션이에요. 질문은 'What is your POV?' — '네 관점은 뭐야?'라고 물을 때 써요. Great job today!",
          "phrases": [
            {
              "en": "What is your POV?",
              "ko": "네 관점(견해)은 뭐야?",
              "pron": "POV는 알파벳을 한 글자씩 '피-오-브이'. What is your는 '와릿 유어'처럼 붙여요."
            },
            {
              "en": "POV: you are my dog.",
              "ko": "SNS 캡션: 넌 지금 내 강아지인 상황",
              "pron": "POV는 '피-오-브이', you are는 '유 아'로 붙여 읽어요. you're로 줄여도 돼요."
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"POV\"는 무엇의 줄임말일까요?",
              "options": [
                "point of view (관점, 시각)",
                "power of voice",
                "person of value",
                "place of visit"
              ],
              "answer": 0,
              "explain": "POV = point of view. '관점, 시각, 견해'라는 뜻이에요. 발음은 알파벳을 한 글자씩 '피-오-브이'로 해요."
            },
            {
              "type": "type",
              "prompt": "'네 관점은 뭐야?'를 직접 써 보세요.",
              "ko": "네 관점은 뭐야?",
              "answer": "What is your POV?",
              "hint": "What으로 시작 · 4단어",
              "tts": "What is your POV?",
              "tip": "POV는 대문자 세 글자로 써요. What is your는 '와릿 유어'."
            },
            {
              "type": "shadow",
              "en": "What is your POV?",
              "ko": "네 관점은 뭐야?",
              "pron": "POV는 한 글자씩 '피-오-브이'로 읽어요. What is your는 '와릿 유어'."
            },
            {
              "type": "choice",
              "prompt": "SNS 캡션에서 \"POV: you are my dog.\"는 무슨 뜻일까요?",
              "options": [
                "넌 지금 내 강아지인 상황 (내 시점에서 본 장면)",
                "너는 내 강아지를 좋아해",
                "내 강아지는 어디 있어?",
                "나는 네 강아지가 될 거야"
              ],
              "answer": 0,
              "explain": "SNS에서는 POV: 뒤에 장면을 붙여 '이 상황을 내 시점에서 보면'이라는 뜻으로 써요. 누가 진짜로 말을 거는 게 아니라 상황극 캡션이에요."
            },
            {
              "type": "type",
              "prompt": "'POV: 넌 내 강아지인 상황'을 SNS 캡션처럼 써 보세요.",
              "ko": "POV: 넌 내 강아지인 상황",
              "answer": "POV: you are my dog.",
              "hint": "POV:로 시작 · 5단어",
              "tts": "POV: you are my dog.",
              "tip": "POV: 뒤에 콜론(:)을 붙이고 상황을 써요. you are는 you're로 줄여도 돼요."
            },
            {
              "type": "shadow",
              "en": "POV: you are my dog.",
              "ko": "SNS 캡션: 넌 지금 내 강아지인 상황",
              "pron": "POV는 '피-오-브이', you are는 '유 아'로 붙여 읽어요."
            }
          ]
        },
        {
          "id": "ai-1227-l3",
          "title": "🔁 rubber band jumping · What is the book about? · Adiós",
          "emoji": "🔁",
          "intro": "12월 27일 일요일 11시 30분 복습 통화에서 함께 연습한 표현 9개를 표현당 딱 3문항으로 가볍게 모았어요. 어린 시절 고무줄놀이(When I was young, I played rubber band jumping.), 커피 냄새(I like the smell of coffee.), 다시 말해 달라는 부탁(Can you repeat, please? · I didn't hear you.), 아무것도 안 할 거예요(I'm gonna do nothing.), 뜻을 묻는 질문 틀(What does document mean?), 어순을 고친 질문(What is the book about?), 직접 만든 질문(Why are you serious?), 그리고 스페인어 작별 인사(Adiós.)까지! 오늘 통화에서 직접 만들어 보신 질문들이 정말 멋졌어요. 천천히 소리 내어 따라 말해 보세요. Great job today!",
          "phrases": [
            {
              "en": "When I was young, I played rubber band jumping.",
              "ko": "어렸을 때 고무줄놀이를 했어요.",
              "pron": "When I was young은 '웬 아이 워즈 영'처럼 붙여 읽고, rubber band는 '러버 밴드', jumping은 '점핑'이에요."
            },
            {
              "en": "I like the smell of coffee.",
              "ko": "나는 커피 냄새가 좋아요.",
              "pron": "the smell of는 '더 스멜 러브'처럼 붙여요. coffee는 '커피'. 'to' 없이 the smell of coffee예요."
            },
            {
              "en": "Can you repeat, please?",
              "ko": "다시 말씀해 주시겠어요?",
              "pron": "Can you는 '캔 유', repeat은 '리피트', please는 '플리즈'예요."
            },
            {
              "en": "I didn't hear you.",
              "ko": "못 들었어요.",
              "pron": "didn't는 '디든트', hear는 '히어'예요. hear는 here('여기')와 소리가 같아요."
            },
            {
              "en": "I'm gonna do nothing.",
              "ko": "아무것도 안 할 거예요.",
              "pron": "I'm gonna는 '아임 거너'로 붙여요. do nothing은 '두 낫씽'이에요."
            },
            {
              "en": "What does document mean?",
              "ko": "document가 무슨 뜻이에요?",
              "pron": "What does는 '왓 더즈', document는 '다큐먼트', mean은 '민'이에요."
            },
            {
              "en": "What is the book about?",
              "ko": "그 책은 뭐에 관한 거예요?",
              "pron": "What is the는 '와릿 더'처럼 붙이고, about은 '어바웃'이에요."
            },
            {
              "en": "Why are you serious?",
              "ko": "왜 그렇게 진지해요?",
              "pron": "Why는 '와이', are you는 '아 유', serious는 '시리어스'예요."
            },
            {
              "en": "Adiós.",
              "ko": "안녕히 가세요. (스페인어 · Goodbye)",
              "pron": "스페인어로 '아디오스'. 강세는 '오'에 두고 d를 부드럽게 읽어요."
            }
          ],
          "notes": [
            {
              "en": "\"When I was young, I played rubber band jumping.\"의 뜻은?",
              "ko": "",
              "tip": "When I was young은 '내가 어렸을 때', I played는 '~를 했어요'라는 과거형이에요. rubber band는 '고무줄', rubber band jumping은 '고무줄놀이'예요. 12월 26일 통화에서 배운 'When I was young, I played ~' 틀에 오늘 고무줄놀이를 끼워 넣었어요.",
              "koreanAnswer": "어렸을 때 고무줄놀이를 했어요."
            },
            {
              "en": "When I was young",
              "ko": "",
              "tip": "어렸을 때 = When I was young. be동사 was(과거형)를 써요. When I am young이 아니라 When I was young! 뒤에 콤마(,)를 찍고 I played를 이어요.",
              "koreanAnswer": ""
            },
            {
              "en": "rubber band jumping",
              "ko": "",
              "tip": "고무줄놀이 = rubber band jumping. rubber band(고무줄)와 jumping(뛰기·놀이)을 붙여 써요. 줄넘기(jump rope, skip rope)와 달라요 — 줄넘기는 줄 하나를 넘는 운동이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "rubber band / jumping",
              "ko": "",
              "tip": "발음은 '러버 밴드' + '점핑'. rubber의 첫 음절에 힘을 주고, band의 d는 가볍게. played는 '플레이드'로 짧게 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I like the smell of coffee.\"의 뜻은?",
              "ko": "",
              "tip": "나는 커피 냄새가 좋아요. '~의 냄새'는 the smell of ~예요. 12월 26일 통화에서 'I like the smell of bread and coffee.'로 배운 틀이에요.",
              "koreanAnswer": "나는 커피 냄새가 좋아요."
            },
            {
              "en": "I like the smell of coffee.",
              "ko": "",
              "tip": "지금 느끼는 좋아함은 현재형 like! liked(과거형)가 아니에요. 'to'를 넣어 I like to smell of coffee.라고 하지 않아요. the smell of coffee 그대로예요.",
              "koreanAnswer": ""
            },
            {
              "en": "the smell of ~",
              "ko": "",
              "tip": "~의 냄새 = the smell of ~. smell 앞에 the를 꼭 붙여요. '커피 냄새가 좋아요'는 I like the smell of coffee., '커피가 좋아요'는 I like coffee.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "smell",
              "ko": "",
              "tip": "발음은 '스멜'. the smell of는 '더 스멜 러브'처럼 붙여 읽어요. coffee는 '커피'.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Can you repeat, please?\"의 뜻은?",
              "ko": "",
              "tip": "상대방이 작게 말했을 때 '다시 말씀해 주시겠어요?'라고 공손하게 부탁하는 표현이에요. repeat은 '다시 말하다'. 12월 17일 통화에서 배운 표현이에요.",
              "koreanAnswer": "다시 말씀해 주시겠어요?"
            },
            {
              "en": "Can you repeat, please?",
              "ko": "",
              "tip": "Can you + 동사원형 ~?은 '~해 주시겠어요?'라는 공손한 부탁 틀이에요. please를 맨 끝에 붙이면 더 부드러워요.",
              "koreanAnswer": ""
            },
            {
              "en": "Can you repeat, please? / I didn't hear you.",
              "ko": "",
              "tip": "상대가 작게 말했을 때는 Can you repeat, please? 잘 안 들렸을 때는 I didn't hear you. 두 가지를 같이 기억해 두세요.",
              "koreanAnswer": ""
            },
            {
              "en": "repeat",
              "ko": "",
              "tip": "발음은 '리피트'. 두 번째 음절에 힘을 줘요(리-피-트). please는 '플리즈'.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I didn't hear you.\"의 뜻은?",
              "ko": "",
              "tip": "못 들었어요. 과거 부정 didn't + 동사원형 hear예요. 12월 25일 레슨의 'Sorry, I didn't hear that.'와 같은 표현이에요.",
              "koreanAnswer": "못 들었어요."
            },
            {
              "en": "I didn't hear you.",
              "ko": "",
              "tip": "didn't가 이미 과거 딱지를 들고 있어서 뒤에는 동사원형 hear! heard('들었다')가 아니에요. I didn't heard you. ❌ → I didn't hear you. ⭕",
              "koreanAnswer": ""
            },
            {
              "en": "hear",
              "ko": "",
              "tip": "hear는 '히어'로, here('여기')와 소리가 같아요. hear는 '(소리가) 들리다', listen은 '귀 기울여 듣다'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "hear / heard",
              "ko": "",
              "tip": "hear의 과거형은 heard('허드')예요. 하지만 didn't 뒤에는 언제나 원형 hear를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I'm gonna do nothing.\"의 뜻은?",
              "ko": "",
              "tip": "아무것도 안 할 거예요. gonna는 going to를 줄인 말이고, do nothing은 '아무것도 안 하다'예요. 12월 26일 'I'm gonna do nothing tonight.'에서 배웠어요.",
              "koreanAnswer": "아무것도 안 할 거예요."
            },
            {
              "en": "I'm gonna do nothing.",
              "ko": "",
              "tip": "'~할 거예요'라는 미래 계획은 be going to, 회화에서는 I'm gonna로 줄여요. gonna 다음에는 동사원형 do가 와요.",
              "koreanAnswer": ""
            },
            {
              "en": "I don't do nothing. ❌",
              "ko": "",
              "tip": "부정을 두 번 쓰면(이중부정) 오히려 '뭔가 한다'는 뜻이 돼요. '아무것도 안 할 거예요'는 I'm gonna do nothing. 또는 I'm not gonna do anything.이라고 해요.",
              "koreanAnswer": "아무것도 안 할 거예요"
            },
            {
              "en": "gonna / nothing",
              "ko": "",
              "tip": "gonna는 '거너', nothing은 '너씽'으로 읽어요. nothing의 th는 혀끝을 윗니 사이에 살짝 물고 내요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"What does document mean?\"의 뜻은?",
              "ko": "",
              "tip": "document가 무슨 뜻이에요? 뜻을 물을 때는 What does + 단어 + mean? 틀을 써요. 오늘 통화에서 직접 만드신 완벽한 질문이에요!",
              "koreanAnswer": "document가 무슨 뜻이에요?"
            },
            {
              "en": "What does ___ mean?",
              "ko": "",
              "tip": "뜻을 묻는 질문 틀! What does + 단어 + mean? mean은 일반동사라서 does 다음에는 동사원형 mean을 써요. What does document means? ❌",
              "koreanAnswer": ""
            },
            {
              "en": "document",
              "ko": "",
              "tip": "document = 서류, 문서. '다큐먼트'로 읽어요. 12월 22일 'What does \"rural\" mean?', 12월 26일 'What does \"cozy\" mean?'처럼 같은 틀이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "What does document mean?",
              "ko": "",
              "tip": "발음은 '왓 더즈 다큐먼트 민'. What does는 '왓 더즈'로 붙여 읽고, mean은 길게 늘이지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"What is the book about?\"의 뜻은?",
              "ko": "",
              "tip": "그 책은 뭐에 관한 거예요? What is the book about? 어순이에요. 12월 26일 'What is your favorite song?' 틀에 book을 끼워 넣은 질문이에요.",
              "koreanAnswer": "그 책은 뭐에 관한 거예요?"
            },
            {
              "en": "What is the book about?",
              "ko": "",
              "tip": "의문사 What + is + the book + about? 순서예요. about은 '~에 관한'이라는 뜻으로 문장 맨 끝에 와요. What is about book? ❌ → What is the book about? ⭕",
              "koreanAnswer": ""
            },
            {
              "en": "What is about book? ❌",
              "ko": "",
              "tip": "about을 동사 앞에 두지 않아요. the book의 the도 잊지 말고! 오늘 통화에서 짚어 준 어순을 기억해요.",
              "koreanAnswer": "What is the book about?"
            },
            {
              "en": "about",
              "ko": "",
              "tip": "발음은 '어바웃'. What is the는 '와릿 더'처럼 붙여 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Why are you serious?\"의 뜻은?",
              "ko": "",
              "tip": "왜 그렇게 진지해요? '왜'는 Why예요. serious는 '진지한, 심각한'이라는 형용사예요. 오늘 통화에서 직접 만드신 질문이에요!",
              "koreanAnswer": "왜 그렇게 진지해요?"
            },
            {
              "en": "Why are you serious?",
              "ko": "",
              "tip": "Why + are you + 형용사? 틀! 'Why are you so fast?'와 같은 모양이에요. 왜를 물을 때는 What이 아니라 Why를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "serious",
              "ko": "",
              "tip": "serious = 진지한, 심각한. '시리어스'로 읽어요. '쎄리어스'가 아니에요.",
              "koreanAnswer": ""
            },
            {
              "en": "Why are you ~?",
              "ko": "",
              "tip": "발음은 '와이 아 유 시리어스'. are you는 '아 유'로 붙여 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Adiós.\"의 뜻은?",
              "ko": "",
              "tip": "스페인어로 '안녕히 가세요'(Goodbye)예요. 오늘 통화 마지막 스페인어 퀴즈에서 Adiós라고 답하셨어요. Buenos días는 '좋은 아침이에요'라는 아침 인사예요.",
              "koreanAnswer": "안녕히 가세요"
            },
            {
              "en": "Adiós.",
              "ko": "",
              "tip": "스페인어 작별 인사 Adiós. ó 위에 있는 점(강세표)은 '오'를 세게 읽으라는 표시예요. '아디오스'라고 또박또박.",
              "koreanAnswer": ""
            },
            {
              "en": "Adiós. / Buenos días.",
              "ko": "",
              "tip": "헷갈리기 쉬워요! Buenos días = 좋은 아침이에요(아침 인사), Adiós. = 안녕히 가세요(작별 인사).",
              "koreanAnswer": "안녕히 가세요"
            },
            {
              "en": "Adiós.",
              "ko": "",
              "tip": "d를 부드럽게, 강세는 '오'에 두고 '아디오스'. 직접 쓰기에서는 adios, 아디오스로 써도 정답이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "More review from today",
              "ko": "",
              "tip": "오늘 통화에서 함께 잘 맞힌 복습 표현: picture frame(액자), She always sleeps at home., I had to vacuum., I found a flower. / I found roses., Why are you so fast?. 모두 잘 기억하고 있어요!",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"When I was young, I played rubber band jumping.\"의 뜻은?",
              "options": [
                "어렸을 때 고무줄놀이를 했어요.",
                "어렸을 때 줄넘기를 했어요.",
                "어렸을 때 고무줄을 샀어요.",
                "지금 고무줄놀이를 해요."
              ],
              "answer": 0,
              "explain": "When I was young은 '내가 어렸을 때', I played는 '~를 했어요'(과거형)예요. rubber band는 '고무줄', rubber band jumping은 '고무줄놀이'예요. 줄넘기(jump rope, skip rope)와 달라요. 12월 26일 통화에서 배운 'When I was young, I played ~' 틀에 고무줄놀이를 끼워 넣었어요."
            },
            {
              "type": "type",
              "prompt": "'어렸을 때 고무줄놀이를 했어요.'를 직접 써 보세요.",
              "ko": "어렸을 때 고무줄놀이를 했어요.",
              "answer": "When I was young, I played rubber band jumping.",
              "hint": "When I was young으로 시작 · 9단어",
              "tts": "When I was young, I played rubber band jumping.",
              "tip": "When I was young은 '웬 아이 워즈 영', rubber band는 '러버 밴드', jumping은 '점핑'이에요."
            },
            {
              "type": "shadow",
              "en": "When I was young, I played rubber band jumping.",
              "ko": "어렸을 때 고무줄놀이를 했어요.",
              "pron": "When I was young은 '웬 아이 워즈 영'으로 붙여 읽고, young 뒤에 잠깐 쉬어요. rubber band는 '러버 밴드', jumping은 '점핑'."
            },
            {
              "type": "choice",
              "prompt": "\"I like the smell of coffee.\"의 바른 뜻은?",
              "options": [
                "나는 커피 냄새가 좋아요.",
                "나는 커피 냄새를 맡았어요.",
                "나는 커피를 좋아해요.",
                "나는 커피 냄새가 싫어요."
              ],
              "answer": 0,
              "explain": "지금 느끼는 좋아함이라 현재형 like예요(liked 아님). '~의 냄새'는 the smell of ~. 'to' 없이 I like the smell of coffee.라고 해요. smell 앞에 the를 꼭 붙이세요."
            },
            {
              "type": "type",
              "prompt": "'나는 커피 냄새가 좋아요.'를 직접 써 보세요.",
              "ko": "나는 커피 냄새가 좋아요.",
              "answer": "I like the smell of coffee.",
              "hint": "I like로 시작 · 6단어",
              "tts": "I like the smell of coffee.",
              "tip": "the smell of ~ = ~의 냄새예요. 'to' 없이 the smell of coffee! liked가 아니라 현재형 like예요."
            },
            {
              "type": "shadow",
              "en": "I like the smell of coffee.",
              "ko": "나는 커피 냄새가 좋아요.",
              "pron": "the는 '더'로 가볍게, smell of는 '스멜 러브'처럼 붙여요. coffee는 '커피'."
            },
            {
              "type": "choice",
              "prompt": "상대방이 아주 작게 말할 때, 다시 부탁하는 자연스러운 표현은?",
              "options": [
                "Can you repeat, please?",
                "Can you speak fast?",
                "What is your name?",
                "I don't know you."
              ],
              "answer": 0,
              "explain": "상대가 잘 안 들리거나 작게 말했을 때 '다시 말씀해 주시겠어요?'라고 공손하게 부탁해요. repeat은 '다시 말하다'. please를 끝에 붙이면 더 부드러워요. 12월 17일 통화에서 배운 표현이에요."
            },
            {
              "type": "type",
              "prompt": "'다시 말씀해 주시겠어요?'를 직접 써 보세요.",
              "ko": "다시 말씀해 주시겠어요?",
              "answer": "Can you repeat, please?",
              "hint": "Can you로 시작 · 4단어",
              "tts": "Can you repeat, please?",
              "tip": "repeat은 '리피트'. please 앞에는 쉼표(,)를 찍어요."
            },
            {
              "type": "shadow",
              "en": "Can you repeat, please?",
              "ko": "다시 말씀해 주시겠어요?",
              "pron": "Can you는 '캔 유', repeat은 '리피트', please는 '플리즈'로 읽어요."
            },
            {
              "type": "choice",
              "prompt": "'못 들었어요.'를 바르게 쓴 것은?",
              "options": [
                "I didn't hear you.",
                "I didn't heard you.",
                "I don't heard you.",
                "I didn't hear to you."
              ],
              "answer": 0,
              "explain": "과거 부정은 didn't + 동사원형 hear예요. did가 이미 과거라 heard('들었다')가 아니라 hear를 써요. '못 들었어요'는 I didn't hear you."
            },
            {
              "type": "type",
              "prompt": "'못 들었어요.'를 직접 써 보세요.",
              "ko": "못 들었어요.",
              "answer": "I didn't hear you.",
              "hint": "I didn't로 시작 · 4단어",
              "tts": "I didn't hear you.",
              "tip": "didn't 뒤에는 동사원형 hear! heard가 아니에요. hear는 '히어'."
            },
            {
              "type": "shadow",
              "en": "I didn't hear you.",
              "ko": "못 들었어요.",
              "pron": "didn't는 '디든트', hear는 '히어', you는 '유'. hear는 here('여기')와 소리가 같아요."
            },
            {
              "type": "choice",
              "prompt": "'아무것도 안 할 거예요.'를 바르게 쓴 것은?",
              "options": [
                "I'm gonna do nothing.",
                "I don't do nothing.",
                "I'm gonna do anything.",
                "I didn't do nothing."
              ],
              "answer": 0,
              "explain": "'~할 거예요'라는 미래 계획은 be going to, 회화에서는 I'm gonna로 줄여요. do nothing은 '아무것도 안 하다'. I don't do nothing.처럼 부정을 두 번 쓰면(이중부정) 오히려 '뭔가 한다'는 뜻이 돼요."
            },
            {
              "type": "type",
              "prompt": "'아무것도 안 할 거예요.'를 직접 써 보세요.",
              "ko": "아무것도 안 할 거예요.",
              "answer": "I'm gonna do nothing.",
              "accept": [
                "I'm going to do nothing.",
                "I am going to do nothing.",
                "I am gonna do nothing.",
                "I'm not gonna do anything.",
                "I am not going to do anything.",
                "I'm not going to do anything."
              ],
              "hint": "I'm gonna로 시작 · 4단어",
              "tts": "I'm gonna do nothing.",
              "tip": "gonna는 '거너'로 붙여요. do nothing은 '두 낫씽'. I'm gonna는 I am going to와 완전히 같은 뜻이에요!"
            },
            {
              "type": "shadow",
              "en": "I'm gonna do nothing.",
              "ko": "아무것도 안 할 거예요.",
              "pron": "I'm gonna는 '아임 거너'로 붙여 읽어요. do nothing은 '두 낫씽', nothing의 th는 혀를 이 사이에 살짝."
            },
            {
              "type": "choice",
              "prompt": "'document가 무슨 뜻이에요?'를 바르게 쓴 것은?",
              "options": [
                "What does document mean?",
                "What is document mean?",
                "What do document mean?",
                "What does document means?"
              ],
              "answer": 0,
              "explain": "뜻을 물을 때는 What does + 단어 + mean? 틀이에요. mean은 일반동사라서 does 다음에는 동사원형 mean! What is document mean? ❌, What does document means? ❌. document는 '서류, 문서'예요."
            },
            {
              "type": "type",
              "prompt": "'document가 무슨 뜻이에요?'를 직접 써 보세요.",
              "ko": "document가 무슨 뜻이에요?",
              "answer": "What does document mean?",
              "accept": [
                "What does \"document\" mean?"
              ],
              "hint": "What does로 시작 · 4단어",
              "tts": "What does document mean?",
              "tip": "What does + 단어 + mean? 틀 그대로! document는 '다큐먼트'로 읽어요."
            },
            {
              "type": "shadow",
              "en": "What does document mean?",
              "ko": "document가 무슨 뜻이에요?",
              "pron": "What does는 '왓 더즈', document는 '다큐먼트', mean은 '민'으로 짧게 읽어요."
            },
            {
              "type": "choice",
              "prompt": "'그 책은 뭐에 관한 거예요?'를 바르게 쓴 것은?",
              "options": [
                "What is the book about?",
                "What is about the book?",
                "What the book is about?",
                "What about is the book?"
              ],
              "answer": 0,
              "explain": "의문사 What + be동사 is + 주어 the book + about? 순서예요. about은 '~에 관한'이라는 뜻으로 문장 맨 끝에 와요. What is about book? ❌ → What is the book about? ⭕"
            },
            {
              "type": "type",
              "prompt": "'그 책은 뭐에 관한 거예요?'를 직접 써 보세요.",
              "ko": "그 책은 뭐에 관한 거예요?",
              "answer": "What is the book about?",
              "hint": "What is로 시작 · 5단어",
              "tts": "What is the book about?",
              "tip": "about은 맨 끝에! the book에서 the도 잊지 마세요."
            },
            {
              "type": "shadow",
              "en": "What is the book about?",
              "ko": "그 책은 뭐에 관한 거예요?",
              "pron": "What is the는 '와릿 더'처럼 붙여요. about은 '어바웃'."
            },
            {
              "type": "choice",
              "prompt": "\"Why are you serious?\"의 뜻은?",
              "options": [
                "왜 그렇게 진지해요?",
                "왜 그렇게 빨라요?",
                "언제 그렇게 진지해요?",
                "너는 진지한 사람이에요?"
              ],
              "answer": 0,
              "explain": "'왜'는 Why예요. What이 아니라 Why! serious는 '진지한, 심각한'이라는 뜻이고 '시리어스'로 읽어요. 오늘 통화에서 직접 만드신 질문이에요."
            },
            {
              "type": "type",
              "prompt": "'왜 그렇게 진지해요?'를 직접 써 보세요.",
              "ko": "왜 그렇게 진지해요?",
              "answer": "Why are you serious?",
              "hint": "Why로 시작 · 4단어",
              "tts": "Why are you serious?",
              "tip": "Why는 '와이', serious는 '시리어스'. 왜를 물을 때는 Why!"
            },
            {
              "type": "shadow",
              "en": "Why are you serious?",
              "ko": "왜 그렇게 진지해요?",
              "pron": "Why는 '와이', are you는 '아 유'로 붙여요. serious는 '시리어스'."
            },
            {
              "type": "choice",
              "prompt": "스페인어로 'Goodbye(안녕히 가세요)'는?",
              "options": [
                "Adiós.",
                "Buenos días.",
                "Gracias.",
                "Por favor."
              ],
              "answer": 0,
              "explain": "스페인어 작별 인사는 Adiós.('아디오스')예요. Buenos días는 '좋은 아침이에요'(아침 인사), Gracias는 '고마워요', Por favor는 '부탁해요'예요."
            },
            {
              "type": "type",
              "prompt": "스페인어로 '안녕히 가세요'를 직접 써 보세요.",
              "ko": "안녕히 가세요 (스페인어 · Goodbye)",
              "answer": "Adiós.",
              "accept": [
                "adios",
                "adiós",
                "아디오스"
              ],
              "hint": "A로 시작 · 5글자",
              "tts": "Adiós.",
              "tip": "스페인어로 '아디오스'. adios로 써도, 아디오스로 써도 정답이에요."
            },
            {
              "type": "shadow",
              "en": "Adiós.",
              "ko": "안녕히 가세요 (스페인어 · Goodbye)",
              "pron": "스페인어로 '아디오스'. 강세는 '오'에 두고, d를 부드럽게 읽어요."
            }
          ]
        }
      ]
    },
    {
      "id": "ai-1228",
      "date": "2026-12-28",
      "title": "12월 28일 · anything·nothing·going to · breakfast 발음 · It was cozy · Leche · lying down · gato",
      "subtitle": "I don't do anything. · I do nothing. · I am not going to do anything. · I am going to do nothing. · I didn't have breakfast yet. · When I was young, I played rubber band jumping. · I played the keyboard. · She always sleeps. · I like the smell of bread and coffee. · It was cozy. · I like a peaceful place. · Leche. · I'm lying down on the bed. · I'm going to watch YouTube. · My cat always sleeps. · I like a peaceful place. · This song makes me smile. · I watched Evangelion. · Where do you live? · I'm disappointed in myself. · Gato.",
      "emoji": "🤷",
      "color": "teal",
      "custom": true,
      "lessons": [
        {
          "id": "ai-1228-l1",
          "title": "🤷 I don't do anything vs I do nothing",
          "emoji": "🤷",
          "intro": "12월 28일 월요일 아침 채팅에서 'i do not do anything and i do nothig what is the diffrence'라고 물어보셔서 알려 드린 표현이에요. 둘 다 '난 아무것도 안 해요'라는 뜻은 똑같지만, I don't do anything.(I do not do anything.)은 평소 회화에서 제일 자연스럽게 쓰는 말투이고, I do nothing.은 '진짜 하나도! 딱 0!' 하고 단호하거나 시크하게 강조하는 느낌이에요. anything은 부정문(don't)과 짝꿍이고, nothing 안에는 이미 '안 한다(not)' 뜻이 들어 있어 앞에 don't를 또 쓰면 안 돼요! I don't do nothing.은 이중부정이라 X! 철자도 주의해요 — nothig가 아니라 nothing(n-o-t-h-i-n-g)이에요. 이어서 going to로 바로 응용한 두 문장도 함께 넣었어요. I am not going to do anything.(줄여서 I'm not gonna do anything.)은 평범한 미래 부정 — no가 아니라 not을 쓰고 going to 뒤에 동사 do를 꼭 넣어요. I am going to do nothing.(줄여서 I'm gonna do nothing.)은 같은 원리로 강조·단호함을 담은 문장이에요. 오늘 아침 바로 응용하신 게 정말 멋져요! Great job today!",
          "phrases": [
            {
              "en": "I don't do anything.",
              "ko": "난 아무것도 안 해요. (평범·자연스러운 말투)",
              "pron": "don't는 '돈트'로 짧게, do anything은 '두 애니띵'으로 붙여 읽어요. anything의 th는 혀끝을 이 사이에 살짝."
            },
            {
              "en": "I do nothing.",
              "ko": "난 진짜 아무것도 안 해요. (강조·단호함)",
              "pron": "nothing은 '낫씽'으로 읽어요. th는 혀끝을 윗니 사이에 살짝 물고 내요. do nothing은 '두 낫씽'으로 붙여요."
            },
            {
              "en": "I am not going to do anything.",
              "ko": "난 아무것도 안 할 거예요. (평범·자연스러운 말투)",
              "pron": "I am not going to는 '아임 낫 고잉 투'처럼 이어 읽고, 줄여서 '아임 낫 거너'라고도 해요. do anything은 '두 애니띵'."
            },
            {
              "en": "I am going to do nothing.",
              "ko": "난 진짜 아무것도 안 할 거예요. (강조·단호함)",
              "pron": "I am going to는 '아임 고잉 투'처럼 이어 읽고, 줄여서 '아임 거너'예요. do nothing은 '두 낫씽'으로 붙여요."
            }
          ],
          "notes": [
            {
              "en": "\"I don't do anything.\"의 뜻은?",
              "ko": "",
              "tip": "12월 28일 아침 채팅에서 'i do not do anything and i do nothig what is the diffrence'라고 물어보셨어요. 둘 다 '난 아무것도 안 해요'라는 뜻이에요. I don't do anything.은 평소 회화에서 제일 자연스럽게 쓰는 말투예요.",
              "koreanAnswer": "난 아무것도 안 해요."
            },
            {
              "en": "I don't do anything.",
              "ko": "난 아무것도 안 해요. (평범·자연스러운 말투)",
              "tip": "I do not do anything.과 같아요. 평소 회화에서 제일 자연스럽게 쓰여요. anything은 부정문(don't)과 짝꿍! 부정문에서 some 대신 anything을 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "anything",
              "ko": "",
              "tip": "부정문(don't)과 짝꿍! '아무것도'라는 뜻이 돼요. 긍정문에서 I do anything.이라고 하면 '난 뭐든지 해'라는 다른 뜻이 되니 조심해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I don't do anything. / I do nothing.",
              "ko": "",
              "tip": "뜻은 똑같이 '난 아무것도 안 해요.'예요. I don't do anything.은 평범·자연스러운 말투, I do nothing.은 '진짜 하나도! 딱 0!' 하고 단호하거나 시크하게 강조하는 느낌이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I do nothing.\"의 뜻은?",
              "ko": "",
              "tip": "nothing 안에 이미 '안 한다(not)' 뜻이 들어 있어요. 그래서 앞에 don't를 쓰지 않아요. '난 진짜 아무것도 안 해요'라는 강조·단호한 느낌이에요.",
              "koreanAnswer": "난 진짜 아무것도 안 해요."
            },
            {
              "en": "I do nothing.",
              "ko": "난 진짜 아무것도 안 해요. (강조·단호함)",
              "tip": "nothing 안에 이미 '안 한다(not)' 뜻이 들어 있어 앞에 don't를 쓰면 안 돼요! 철자 주의: nothing (n-o-t-h-i-n-g). I don't do nothing.은 이중부정이라 X!",
              "koreanAnswer": ""
            },
            {
              "en": "I don't do nothing. ❌",
              "ko": "",
              "tip": "부정을 두 번 쓰면(이중부정) 오히려 '뭔가 한다'는 뜻이 돼요. '아무것도 안 해요'는 I don't do anything. 또는 I do nothing.이라고 해요.",
              "koreanAnswer": "난 아무것도 안 해요."
            },
            {
              "en": "nothing",
              "ko": "",
              "tip": "철자는 n-o-t-h-i-n-g! nothig처럼 h를 빼먹지 않도록 주의해요. 뜻은 '아무것도(없음)'이고 '낫씽'으로 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I am not going to do anything.\"의 뜻은?",
              "ko": "",
              "tip": "아침 채팅에서 'i am no going to anything'이라고 바로 응용해 보셨는데, no → not, going to 뒤에 동사 do를 넣으면 I am not going to do anything.이 돼요. '난 아무것도 안 할 거예요'(평범·자연스러운 말투)예요.",
              "koreanAnswer": "난 아무것도 안 할 거예요."
            },
            {
              "en": "I am not going to do anything.",
              "ko": "난 아무것도 안 할 거예요. (평범·자연스러운 말투)",
              "tip": "no가 아니라 not을 쓰고, going to 뒤에 동사 do를 꼭 넣어요! 줄여서 I'm not gonna do anything.이라고 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "no → not / be going to + 동사원형",
              "ko": "",
              "tip": "부정은 no가 아니라 not! am 뒤에 not을 붙여 I am not으로 써요. going to 뒤에는 동사원형 do를 꼭 넣어요: I am not going to do anything. (I am no going to anything. ❌)",
              "koreanAnswer": ""
            },
            {
              "en": "I am not going to do anything. / I'm not gonna do anything.",
              "ko": "",
              "tip": "같은 문장이에요. going to는 말할 때 gonna로 줄여요. 12월 25일·26일 통화에서 배운 I'm not gonna do anything.이 바로 이 문장의 줄임말이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I am going to do nothing.\"의 뜻은?",
              "ko": "",
              "tip": "'난 진짜 아무것도 안 할 거예요'라는 강조·단호한 느낌이에요. 아침 채팅에서 'i am going to do nothing'이라고 직접 써 보셨어요!",
              "koreanAnswer": "난 진짜 아무것도 안 할 거예요."
            },
            {
              "en": "I am going to do nothing.",
              "ko": "난 진짜 아무것도 안 할 거예요. (강조·단호함)",
              "tip": "nothing 안에 이미 '안 한다' 뜻이 들어 있어 앞에 not을 쓰면 안 돼요! 줄여서 I'm gonna do nothing.이라고 해요. 12월 27일 통화에서 배운 I'm gonna do nothing.과 같은 문장이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I am not going to do nothing. ❌",
              "ko": "",
              "tip": "not과 nothing을 같이 쓰면 이중부정이에요. '아무것도 안 할 거예요'는 I am not going to do anything. 또는 I am going to do nothing.이라고 해요.",
              "koreanAnswer": "난 아무것도 안 할 거예요."
            },
            {
              "en": "going to / gonna",
              "ko": "",
              "tip": "두 문장 모두 going to를 gonna로 줄여 말할 수 있어요(I'm not gonna do anything. / I'm gonna do nothing.). gonna 뒤에는 동사원형 do가 와요.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"I don't do anything.\"의 뜻은?",
              "options": [
                "난 아무것도 안 해요. (평범·자연스러운 말투)",
                "난 진짜 아무것도 안 해요. (강조·단호함)",
                "난 뭐든지 다 해요.",
                "난 아무것도 안 했어요."
              ],
              "answer": 0,
              "explain": "I do not do anything.과 같아요. 평소 회화에서 제일 자연스럽게 쓰여요. anything은 부정문(don't)과 짝꿍!"
            },
            {
              "type": "type",
              "prompt": "'난 아무것도 안 해요.'를 평범하고 자연스러운 말투로 직접 써 보세요.",
              "ko": "난 아무것도 안 해요. (평범·자연스러운 말투)",
              "answer": "I don't do anything.",
              "accept": [
                "I do not do anything."
              ],
              "hint": "I don't로 시작 · 4단어",
              "tts": "I don't do anything.",
              "tip": "I do not do anything.과 같아요. anything은 부정문(don't)과 짝꿍! don't를 do not으로 풀어 써도 정답이에요."
            },
            {
              "type": "shadow",
              "en": "I don't do anything.",
              "ko": "난 아무것도 안 해요. (평범·자연스러운 말투)",
              "pron": "don't는 '돈트'로 짧게, do anything은 '두 애니띵'으로 붙여 읽어요. anything의 th는 혀끝을 이 사이에 살짝."
            },
            {
              "type": "choice",
              "prompt": "\"I do nothing.\"의 뜻은?",
              "options": [
                "난 진짜 아무것도 안 해요. (강조·단호함)",
                "난 아무것도 안 해요. (평범·자연스러운 말투)",
                "난 아무것도 안 할 거예요.",
                "난 아무것도 몰라요."
              ],
              "answer": 0,
              "explain": "nothing 안에 이미 '안 한다(not)' 뜻이 들어 있어 앞에 don't를 쓰면 안 돼요! 철자 주의: nothing (n-o-t-h-i-n-g). I don't do nothing은 이중부정이라 X!"
            },
            {
              "type": "type",
              "prompt": "'난 진짜 아무것도 안 해요.'를 강조하고 단호하게 직접 써 보세요.",
              "ko": "난 진짜 아무것도 안 해요. (강조·단호함)",
              "answer": "I do nothing.",
              "hint": "I do로 시작 · 3단어",
              "tts": "I do nothing.",
              "tip": "nothing 안에 이미 '안 한다' 뜻이 있어요. 철자 주의: nothing (n-o-t-h-i-n-g)! I don't do nothing.은 이중부정이라 X!"
            },
            {
              "type": "shadow",
              "en": "I do nothing.",
              "ko": "난 진짜 아무것도 안 해요. (강조·단호함)",
              "pron": "nothing은 '낫씽'으로 읽고 th는 혀끝을 윗니 사이에 살짝 물고 내요. do nothing은 '두 낫씽'으로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "'난 아무것도 안 할 거예요.'를 평범하고 자연스러운 말투로 바르게 쓴 것은?",
              "options": [
                "I am not going to do anything.",
                "I am no going to anything.",
                "I am not going to do nothing.",
                "I don't going to do anything."
              ],
              "answer": 0,
              "explain": "no가 아니라 not을 쓰고, going to 뒤에 동사 do를 꼭 넣어요! 줄여서 I'm not gonna do anything.이라고 해요."
            },
            {
              "type": "type",
              "prompt": "'난 아무것도 안 할 거예요.'를 평범하고 자연스러운 말투로 직접 써 보세요. going to를 gonna로 줄여도 정답이에요.",
              "ko": "난 아무것도 안 할 거예요. (평범·자연스러운 말투)",
              "answer": "I am not going to do anything.",
              "accept": [
                "I'm not going to do anything.",
                "I am not gonna do anything.",
                "I'm not gonna do anything."
              ],
              "hint": "I am not으로 시작 · 7단어",
              "tts": "I am not going to do anything.",
              "tip": "no가 아니라 not! going to 뒤에 동사 do를 꼭 넣어요. 줄여서 I'm not gonna do anything."
            },
            {
              "type": "shadow",
              "en": "I am not going to do anything.",
              "ko": "난 아무것도 안 할 거예요. (평범·자연스러운 말투)",
              "pron": "I am not going to는 '아임 낫 고잉 투'처럼 이어 읽고, 줄여서 '아임 낫 거너'라고도 해요. do anything은 '두 애니띵'."
            },
            {
              "type": "choice",
              "prompt": "'난 진짜 아무것도 안 할 거예요.'를 강조하고 단호하게 바르게 쓴 것은?",
              "options": [
                "I am going to do nothing.",
                "I am not going to do nothing.",
                "I am going to do not anything.",
                "I am going to doing nothing."
              ],
              "answer": 0,
              "explain": "nothing 안에 이미 '안 한다' 뜻이 들어 있어 앞에 not을 쓰면 안 돼요! 줄여서 I'm gonna do nothing.이라고 해요."
            },
            {
              "type": "type",
              "prompt": "'난 진짜 아무것도 안 할 거예요.'를 강조하고 단호하게 직접 써 보세요. going to를 gonna로 줄여도 정답이에요.",
              "ko": "난 진짜 아무것도 안 할 거예요. (강조·단호함)",
              "answer": "I am going to do nothing.",
              "accept": [
                "I'm going to do nothing.",
                "I am gonna do nothing.",
                "I'm gonna do nothing."
              ],
              "hint": "I am going으로 시작 · 6단어",
              "tts": "I am going to do nothing.",
              "tip": "nothing 안에 이미 '안 한다' 뜻이 있어요. 줄여서 I'm gonna do nothing."
            },
            {
              "type": "shadow",
              "en": "I am going to do nothing.",
              "ko": "난 진짜 아무것도 안 할 거예요. (강조·단호함)",
              "pron": "I am going to는 '아임 고잉 투'처럼 이어 읽고, 줄여서 '아임 거너'라고도 해요. do nothing은 '두 낫씽'."
            }
          ]
        },
        {
          "id": "ai-1228-l2",
          "title": "🎙️ breakfast 발음 · It was cozy · Leche",
          "emoji": "🎙️",
          "intro": "12월 28일 월요일 오전 복습 통화(7분 44초)에서 함께 연습한 표현 8개를 표현당 딱 3문항으로 가볍게 모았어요. 아직 아침을 안 먹었다는 말(I didn't have breakfast yet. — breakfast는 BREK-fust, 첫 음절 강세!), 어린 시절 고무줄놀이(When I was young, I played rubber band jumping. — rubber의 R 발음), 악기 앞 the 복습(I played the keyboard.), 3인칭 단수 -s 복습(She always sleeps.), the smell of ___ 틀 복습(I like the smell of bread and coffee.), 상황·분위기에는 I 대신 It(It was cozy.), peaceful 발음과 quiet place 대체 표현(I like a peaceful place.), 그리고 스페인어 우유(Leche — 레체, lecture와 구분)까지! '지금 안 들려요'는 I can't hear you.예요 — I didn't hear you. / Can you repeat, please?와의 차이도 해설 노트에 함께 담았어요. 천천히 소리 내어 따라 말해 보세요. Great job today!",
          "phrases": [
            {
              "en": "I didn't have breakfast yet.",
              "ko": "나 아직 아침 안 먹었어요.",
              "pron": "breakfast는 BREK-fust — 첫 음절 '브렉'에 힘을 주고 두 번째는 '퍼스트'처럼 약하게. R은 혀를 말고, f는 윗니로 아랫입술을 살짝 물어요."
            },
            {
              "en": "When I was young, I played rubber band jumping.",
              "ko": "어렸을 때 고무줄놀이를 했어요.",
              "pron": "When I was young은 '웬 아이 워즈 영', rubber는 '러버' — 혀끝을 말아 올리는 R 소리로, L 소리로 시작하는 lover와 구분해요. band는 '밴드', jumping은 '점핑'."
            },
            {
              "en": "I played the keyboard.",
              "ko": "키보드를 쳤어요.",
              "pron": "played는 '플레이드', the는 '더', keyboard는 '키보드'. 악기 앞에는 the를 붙여요."
            },
            {
              "en": "She always sleeps.",
              "ko": "걔는 항상 자요.",
              "pron": "always는 '올웨이즈', sleeps는 '슬립스' — She 뒤 동사에 -s를 꼭 붙여요."
            },
            {
              "en": "I like the smell of bread and coffee.",
              "ko": "빵 냄새와 커피 냄새를 좋아해요.",
              "pron": "the smell of는 '더 스멜 어브'로 붙여요. bread는 '브레드', coffee는 '커피'."
            },
            {
              "en": "It was cozy.",
              "ko": "아늑했어요. (분위기·날씨가 포근했어요)",
              "pron": "It was는 '잇 워즈'로 붙이고, cozy는 '코우지'예요."
            },
            {
              "en": "I like a peaceful place.",
              "ko": "나는 조용하고 평화로운 곳을 좋아해요.",
              "pron": "peaceful은 '피스풀', place는 '플레이스'. a peaceful place는 '어 피스풀 플레이스'예요."
            },
            {
              "en": "Leche.",
              "ko": "우유 (스페인어 · Milk)",
              "pron": "스페인어로 '레체'. lecture('렉처')와 구분해요. h는 거의 소리 내지 않아요."
            }
          ],
          "notes": [
            {
              "en": "\"I didn't have breakfast yet.\"의 뜻은?",
              "ko": "",
              "tip": "12월 28일 오전 복습 통화에서 아침 식사 이야기로 연습한 문장이에요. 아직 안 먹었을 때 didn't와 yet을 써요.",
              "koreanAnswer": "나 아직 아침 안 먹었어요."
            },
            {
              "en": "I didn't have breakfast yet.",
              "ko": "나 아직 아침 안 먹었어요.",
              "tip": "didn't 뒤에는 동사원형 have! yet은 맨 끝에 붙여요. I haven't had breakfast yet.도 같은 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "breakfast",
              "ko": "아침 식사",
              "tip": "발음은 BREK-fust — 첫 음절 BREAK에 강세, 두 번째 fast는 약하게 '퍼스트'. R은 혀끝을 위로 말고, F는 윗니로 아랫입술을 살짝 물어요.",
              "koreanAnswer": ""
            },
            {
              "en": "black first",
              "ko": "검은 것 먼저 (black + first)",
              "tip": "black('블랙')과 first('퍼스트'), 두 단어예요. breakfast('브렉퍼스트')와 빠르게 말하면 비슷하게 들릴 수 있어요. 아침 식사는 breakfast, '브렉'을 또렷하게!",
              "koreanAnswer": ""
            },
            {
              "en": "blood work",
              "ko": "혈액 검사 (blood + work)",
              "tip": "blood('블러드')와 work('워크'), 두 단어예요. breakfast와 전혀 다른 말이에요. breakfast는 혀를 말아 R을 살리고 '브렉'을 또렷하게 말해요.",
              "koreanAnswer": ""
            },
            {
              "en": "BREAK-fast",
              "ko": "",
              "tip": "breakfast는 break('휴식')+fast처럼 보이지만, 아침 식사 breakfast는 BREK-fust로 첫 음절에 힘을 주고 두 번째는 약하게 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"When I was young, I played rubber band jumping.\"의 뜻은?",
              "ko": "",
              "tip": "as a child도 같은 뜻이에요. 지난 일이라 was·played를 썼어요.",
              "koreanAnswer": "어렸을 때 고무줄놀이를 했어요."
            },
            {
              "en": "rubber",
              "ko": "고무",
              "tip": "R 소리 — 혀끝을 위로 말아 올려 '러버'라고 해요. L 소리는 혀끝을 윗니 뒤에 붙여요. lover('연인')처럼 L로 시작하면 다른 단어예요!",
              "koreanAnswer": ""
            },
            {
              "en": "rubber band",
              "ko": "고무줄",
              "tip": "rubber('러버') + band('밴드'). rubber의 R은 혀를 말아요.",
              "koreanAnswer": ""
            },
            {
              "en": "rubber band jumping",
              "ko": "고무줄놀이",
              "tip": "rubber band('고무줄') + jumping('점핑'). play rubber band jumping하면 고무줄놀이를 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "When I was young",
              "ko": "어렸을 때",
              "tip": "'웬 아이 워즈 영'처럼 붙여 읽어요. as a child와 같은 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I played the keyboard.\"의 뜻은?",
              "ko": "",
              "tip": "played는 '플레이드', keyboard는 '키보드'예요.",
              "koreanAnswer": "키보드를 쳤어요."
            },
            {
              "en": "the (악기 앞)",
              "ko": "",
              "tip": "악기 앞에는 the를 붙여요! play the keyboard, play the piano, play the guitar.",
              "koreanAnswer": ""
            },
            {
              "en": "I played a keyboard. ❌ / I played keyboard. ❌",
              "ko": "",
              "tip": "악기 앞에는 a가 아니라 the! play the keyboard가 맞아요.",
              "koreanAnswer": "키보드를 쳤어요."
            },
            {
              "en": "\"She always sleeps.\"의 뜻은?",
              "ko": "",
              "tip": "She는 3인칭 단수라 동사에 -s를 붙여요.",
              "koreanAnswer": "걔는 항상 자요."
            },
            {
              "en": "sleeps",
              "ko": "자요 (3인칭 단수)",
              "tip": "She·He·It 뒤 동사에는 -s! sleep → sleeps('슬립스'). She always sleeps.가 맞아요.",
              "koreanAnswer": ""
            },
            {
              "en": "always",
              "ko": "항상",
              "tip": "always는 보통 동사 앞에 와요. She always sleeps. 순서예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I like the smell of bread and coffee.\"의 뜻은?",
              "ko": "",
              "tip": "the smell of ~ = ~의 냄새예요.",
              "koreanAnswer": "빵 냄새와 커피 냄새를 좋아해요."
            },
            {
              "en": "the smell of ~",
              "ko": "~의 냄새",
              "tip": "'~의 냄새'는 the smell of ___ 틀! to가 아니라 of예요. the smell of bread and coffee.",
              "koreanAnswer": ""
            },
            {
              "en": "bread",
              "ko": "빵",
              "tip": "'브레드'. smell은 '스멜'이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"It was cozy.\"의 뜻은?",
              "ko": "",
              "tip": "상황·날씨·분위기가 포근하고 아늑할 때는 I 대신 It을 써요.",
              "koreanAnswer": "아늑했어요. (분위기·날씨가 포근했어요)"
            },
            {
              "en": "It was cozy. / I was cozy.",
              "ko": "",
              "tip": "상황·날씨·분위기는 It! It was cozy.가 자연스러워요. I was cozy.라고 하면 '나(사람)가 아늑했다'는 어색한 말이 돼요.",
              "koreanAnswer": ""
            },
            {
              "en": "cozy",
              "ko": "포근한, 아늑한",
              "tip": "발음은 '코우지'. warm and comfortable과 비슷한 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I like a peaceful place.\"의 뜻은?",
              "ko": "",
              "tip": "peaceful은 '피스풀', place는 '플레이스'예요.",
              "koreanAnswer": "나는 조용하고 평화로운 곳을 좋아해요."
            },
            {
              "en": "peaceful",
              "ko": "평화로운, 조용한",
              "tip": "'피스풀' — peace('평화') + ful. baseball('베이스볼')과 첫소리가 달라요. '베이스볼 플레이스'가 아니라 '피스풀 플레이스'!",
              "koreanAnswer": ""
            },
            {
              "en": "quiet place",
              "ko": "조용한 곳",
              "tip": "I like a quiet place.라고 해도 같은 뜻이에요. peaceful place의 좋은 대체 표현!",
              "koreanAnswer": ""
            },
            {
              "en": "\"Leche\"의 뜻은?",
              "ko": "",
              "tip": "스페인어 Unit 1 단어예요. 우유(Milk)예요.",
              "koreanAnswer": "우유 (스페인어 · Milk)"
            },
            {
              "en": "Leche",
              "ko": "우유 (스페인어 · Milk)",
              "tip": "'레체'라고 읽어요. lecture('렉처', 강의)와 소리가 달라요. 스페인어로 우유는 leche!",
              "koreanAnswer": ""
            },
            {
              "en": "lecture",
              "ko": "강의",
              "tip": "'렉처'예요. Leche('레체')와 헷갈리지 마세요!",
              "koreanAnswer": ""
            },
            {
              "en": "I can't hear you.",
              "ko": "지금 안 들려요.",
              "tip": "지금 들리지 않을 때는 I can't hear you.예요. 전화에서 잘 안 들릴 때 바로 쓸 수 있는 말이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I can't hear you. / I didn't hear you.",
              "ko": "",
              "tip": "지금 안 들리면 I can't hear you. 방금 못 들었으면 I didn't hear you. 더 공손하게 다시 부탁할 때는 Can you repeat, please?예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Can you repeat, please?",
              "ko": "다시 말씀해 주시겠어요?",
              "tip": "상대가 잘 안 들리거나 작게 말했을 때 공손하게 다시 부탁하는 말이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I can't hear you.",
              "ko": "지금 안 들려요.",
              "tip": "can't는 '캔트', hear는 '히어'. hear는 here('여기')와 소리가 같아요.",
              "koreanAnswer": ""
            },
            {
              "en": "Did you eat breakfast today?",
              "ko": "오늘 아침 먹었어요?",
              "tip": "오전 복습 통화에서 시작한 질문이에요. 대답은 I didn't have breakfast yet.이에요.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"breakfast\"의 발음으로 가장 좋은 것은?",
              "options": [
                "BREK-fust — 첫 음절에 강세, 두 번째는 약하게",
                "brek-FAST — 두 번째 음절에 강세",
                "black first — 두 단어로 또박또박",
                "blood work — '블러드 워크'"
              ],
              "answer": 0,
              "explain": "breakfast는 BREK-fust('브렉퍼스트' 빠르게)예요. 첫 음절 BREAK에 힘을 주고 두 번째 fast는 '퍼스트'처럼 약하게. R은 혀를 말고, F는 윗니로 아랫입술을 살짝 물어요. black first·blood work처럼 들리지 않게 '브렉'을 또렷하게!"
            },
            {
              "type": "type",
              "prompt": "'나 아직 아침 안 먹었어요.'를 직접 써 보세요.",
              "ko": "나 아직 아침 안 먹었어요.",
              "answer": "I didn't have breakfast yet.",
              "accept": [
                "I did not have breakfast yet.",
                "I haven't had breakfast yet.",
                "I have not had breakfast yet."
              ],
              "hint": "I didn't로 시작 · 5단어",
              "tts": "I didn't have breakfast yet.",
              "tip": "didn't 뒤에는 동사원형 have! yet은 맨 끝에 붙여요. I haven't had breakfast yet.도 같은 뜻이에요. breakfast는 '브렉퍼스트'."
            },
            {
              "type": "shadow",
              "en": "I didn't have breakfast yet.",
              "ko": "나 아직 아침 안 먹었어요.",
              "pron": "breakfast는 BREK-fust — '브렉'에 힘을 주고 '퍼스트'는 약하게. R은 혀를 말고, F는 윗니로 아랫입술을 살짝 물어요."
            },
            {
              "type": "choice",
              "prompt": "\"rubber\"의 발음 설명으로 알맞은 것은?",
              "options": [
                "혀끝을 위로 말아 R 소리를 살려요 — '러버'",
                "혀끝을 윗니 뒤에 붙여 L 소리를 내요 — lover",
                "첫 음절을 길게 '루버'라고 해요",
                "'러브'처럼 끝을 v 소리로 내요"
              ],
              "answer": 0,
              "explain": "rubber는 R 소리! 혀끝을 위로 말아 올려 '러버'라고 해요. L 소리는 혀끝을 윗니 뒤에 붙이는 소리로, 철자만 비슷한 lover('연인')와 구분해요. rubber band = 고무줄."
            },
            {
              "type": "type",
              "prompt": "'어렸을 때 고무줄놀이를 했어요.'를 직접 써 보세요.",
              "ko": "어렸을 때 고무줄놀이를 했어요.",
              "answer": "When I was young, I played rubber band jumping.",
              "hint": "When I was로 시작 · 9단어",
              "tts": "When I was young, I played rubber band jumping.",
              "tip": "지난 일이라 was·played를 써요. rubber의 R은 혀를 말아 올려 '러버'!"
            },
            {
              "type": "shadow",
              "en": "When I was young, I played rubber band jumping.",
              "ko": "어렸을 때 고무줄놀이를 했어요.",
              "pron": "When I was young은 '웬 아이 워즈 영', rubber band는 '러버 밴드' — R은 혀를 말고, jumping은 '점핑'."
            },
            {
              "type": "choice",
              "prompt": "'어렸을 때 키보드를 쳤어요.'를 바르게 쓴 것은?",
              "options": [
                "I played the keyboard.",
                "I played a keyboard.",
                "I played keyboard.",
                "I did played the keyboard."
              ],
              "answer": 0,
              "explain": "악기 앞에는 the를 붙여요! play the keyboard, play the piano, play the guitar. 지난 일이라 played예요."
            },
            {
              "type": "type",
              "prompt": "'키보드를 쳤어요.'를 직접 써 보세요.",
              "ko": "키보드를 쳤어요.",
              "answer": "I played the keyboard.",
              "hint": "I played로 시작 · 4단어",
              "tts": "I played the keyboard.",
              "tip": "악기 앞에는 the! play a keyboard가 아니라 play the keyboard예요."
            },
            {
              "type": "shadow",
              "en": "I played the keyboard.",
              "ko": "키보드를 쳤어요.",
              "pron": "played는 '플레이드', the는 '더', keyboard는 '키보드'. 악기 앞에는 the!"
            },
            {
              "type": "choice",
              "prompt": "'걔는 항상 자요.'를 바르게 쓴 것은?",
              "options": [
                "She always sleeps.",
                "She always sleep.",
                "She always sleeping.",
                "She sleeps always."
              ],
              "answer": 0,
              "explain": "She는 3인칭 단수라 동사에 -s를 붙여 sleeps! always는 보통 동사 앞에 와요."
            },
            {
              "type": "type",
              "prompt": "'걔는 항상 자요.'를 직접 써 보세요.",
              "ko": "걔는 항상 자요.",
              "answer": "She always sleeps.",
              "hint": "She로 시작 · 3단어",
              "tts": "She always sleeps.",
              "tip": "She 뒤 동사에는 -s! sleeps('슬립스')로 끝에 s 소리를 꼭 내요."
            },
            {
              "type": "shadow",
              "en": "She always sleeps.",
              "ko": "걔는 항상 자요.",
              "pron": "always는 '올웨이즈', sleeps는 '슬립스'로 끝에 s를 꼭 붙여요."
            },
            {
              "type": "choice",
              "prompt": "'빵 냄새와 커피 냄새를 좋아해요.'를 바르게 쓴 것은?",
              "options": [
                "I like the smell of bread and coffee.",
                "I like the smell to bread and coffee.",
                "I like smell of bread and coffee.",
                "I like the smell bread and coffee."
              ],
              "answer": 0,
              "explain": "the smell of ___ 틀! '~의 냄새'는 the smell of예요. to가 아니라 of!"
            },
            {
              "type": "type",
              "prompt": "'빵 냄새와 커피 냄새를 좋아해요.'를 직접 써 보세요.",
              "ko": "빵 냄새와 커피 냄새를 좋아해요.",
              "answer": "I like the smell of bread and coffee.",
              "hint": "I like the로 시작 · 8단어",
              "tts": "I like the smell of bread and coffee.",
              "tip": "the smell of ~ = ~의 냄새. bread는 '브레드', coffee는 '커피'."
            },
            {
              "type": "shadow",
              "en": "I like the smell of bread and coffee.",
              "ko": "빵 냄새와 커피 냄새를 좋아해요.",
              "pron": "the smell of는 '더 스멜 어브'로 붙여요. bread는 '브레드', coffee는 '커피'."
            },
            {
              "type": "choice",
              "prompt": "'아늑했어요.'를 바르게 쓴 것은? (상황·분위기)",
              "options": [
                "It was cozy.",
                "I was cozy.",
                "It is cozy yesterday.",
                "It was cozying."
              ],
              "answer": 0,
              "explain": "상황·날씨·분위기는 I 대신 It! It was cozy.가 자연스러워요. I was cozy.라고 하면 '내가 아늑했다'는 어색한 말이 돼요. 지난 일이라 was."
            },
            {
              "type": "type",
              "prompt": "'아늑했어요.'를 직접 써 보세요.",
              "ko": "아늑했어요. (분위기·날씨가 포근했어요)",
              "answer": "It was cozy.",
              "hint": "It was로 시작 · 3단어",
              "tts": "It was cozy.",
              "tip": "상황·날씨·분위기는 It! cozy는 '코우지'(포근한, 아늑한)예요."
            },
            {
              "type": "shadow",
              "en": "It was cozy.",
              "ko": "아늑했어요. (분위기·날씨가 포근했어요)",
              "pron": "It was는 '잇 워즈'로 붙이고, cozy는 '코우지'."
            },
            {
              "type": "choice",
              "prompt": "\"peaceful\"의 발음으로 가장 가까운 것은?",
              "options": [
                "'피스풀' — 평화로운",
                "'베이스볼' — 야구",
                "'피스풀리' — 평화롭게",
                "'피스틀' — 휘파람"
              ],
              "answer": 0,
              "explain": "peaceful은 '피스풀'이에요. peace('평화') + ful. baseball('베이스볼')과 첫소리가 달라요."
            },
            {
              "type": "type",
              "prompt": "'나는 조용하고 평화로운 곳을 좋아해요.'를 직접 써 보세요.",
              "ko": "나는 조용하고 평화로운 곳을 좋아해요.",
              "answer": "I like a peaceful place.",
              "accept": [
                "I like a quiet place."
              ],
              "hint": "I like a로 시작 · 5단어",
              "tts": "I like a peaceful place.",
              "tip": "peaceful은 '피스풀'(평화로운). I like a quiet place.도 같은 뜻의 좋은 대체 표현이에요."
            },
            {
              "type": "shadow",
              "en": "I like a peaceful place.",
              "ko": "나는 조용하고 평화로운 곳을 좋아해요.",
              "pron": "peaceful은 '피스풀', place는 '플레이스'. a peaceful place는 '어 피스풀 플레이스'."
            },
            {
              "type": "choice",
              "prompt": "스페인어로 '우유(Milk)'는?",
              "options": [
                "Leche.",
                "Lecture.",
                "Lecho.",
                "Lecha."
              ],
              "answer": 0,
              "explain": "'레체' — 스페인어로 우유는 Leche.예요. lecture('렉처', 강의)와 소리가 달라요."
            },
            {
              "type": "type",
              "prompt": "스페인어로 '우유'를 직접 써 보세요.",
              "ko": "우유 (스페인어 · Milk)",
              "answer": "Leche.",
              "accept": [
                "Leche",
                "leche",
                "레체"
              ],
              "hint": "L로 시작 · 5글자",
              "tts": "Leche.",
              "tip": "스페인어로 '레체'. lecture('렉처')가 아니에요! leche로 써도, 레체로 써도 정답이에요."
            },
            {
              "type": "shadow",
              "en": "Leche.",
              "ko": "우유 (스페인어 · Milk)",
              "pron": "스페인어로 '레체'. lecture('렉처')와 달라요. h는 거의 소리 내지 않고 '레체'."
            }
          ]
        },
        {
          "id": "ai-1228-l3",
          "title": "🌙 Lying down · This song makes me smile · gato",
          "emoji": "🌙",
          "intro": "12월 28일 월요일 밤 8시 총복습 통화(9분 18초)에서 끝까지 함께한 표현 9개를 표현당 딱 3문항으로 가볍게 모았어요. 침대에 누워 있다는 말(I'm lying down on the bed. — on bed가 아니라 on the bed!), 유튜브 볼 거예요(I'm going to watch YouTube. — '볼 거예요'는 watch!), 고양이 이야기(My cat always sleeps. — is always sleeps가 아니라 is를 빼고 always sleeps!), 좋아하는 곳(I like a peaceful place. — 셀 수 있는 명사 앞 관사 a 챙기기!), 웃음 나는 노래(This song makes me smile. — is makes가 아니라 makes만!), 에반게리온(I watched Evangelion. — 과거 시제 -ed!), 통화에서 직접 만드신 질문(Where do you live? — Where + do + you + live?), 스스로에게 아쉬웠던 마음(I'm disappointed in myself. — disappointed 뒤에 전치사 in!), 그리고 스페인어 고양이(Gato — 가토, 일본어 ねこ와 구분!)까지! 잊어버리는 건 당연하니 복습할수록 단단해져요! 오늘 밤 통화에서 정말 잘하셨어요. Good night!",
          "phrases": [
            {
              "en": "I'm lying down on the bed.",
              "ko": "침대에 누워 있어요.",
              "pron": "lying은 '라이잉', down은 '다운' — lying down을 '라이잉 다운'으로 붙여요. on the bed는 '온 더 베드'."
            },
            {
              "en": "I'm going to watch YouTube.",
              "ko": "유튜브 볼 거예요.",
              "pron": "going to는 '고잉 투'처럼 이어 읽고, 줄여서 '거너'라고도 해요. watch는 '왓치', YouTube는 '유튜브'."
            },
            {
              "en": "My cat always sleeps.",
              "ko": "제 고양이는 항상 자요.",
              "pron": "always는 '올웨이즈', sleeps는 '슬립스' — is를 붙이지 않고 always sleeps로 말해요."
            },
            {
              "en": "I like a peaceful place.",
              "ko": "조용하고 평화로운 곳이 좋아요.",
              "pron": "peaceful은 '피스풀', place는 '플레이스'. a peaceful place는 '어 피스풀 플레이스'예요."
            },
            {
              "en": "This song makes me smile.",
              "ko": "이 노래 들으면 웃음 나요.",
              "pron": "makes는 '메익스', smile은 '스마일' — makes me를 '메익스 미'로 붙여요."
            },
            {
              "en": "I watched Evangelion.",
              "ko": "에반게리온 봤어요.",
              "pron": "watched는 '왓치트' — ed는 '트'로 가볍게. Evangelion은 '이반젤리온'."
            },
            {
              "en": "Where do you live?",
              "ko": "어디 살아요?",
              "pron": "Where는 '웨어', live는 '리브' — Where do you를 '웨어 두 유'로 붙여요."
            },
            {
              "en": "I'm disappointed in myself.",
              "ko": "저 자신에게 실망했어요.",
              "pron": "disappointed는 '디서포인티드', in myself는 '인 마이셀프' — in을 살짝 붙여요."
            },
            {
              "en": "Gato.",
              "ko": "고양이 (스페인어 · Cat)",
              "pron": "스페인어로 '가토' — '가'에 강세를 주고 '가-토'로 또박또박. 일본어 ねこ(neko)와 헷갈리지 마세요!"
            }
          ],
          "notes": [
            {
              "en": "\"I'm lying down on the bed.\"의 뜻은?",
              "ko": "",
              "tip": "12월 28일 밤 8시 총복습 통화에서 '쉴 때 뭐 해요?'라는 질문에 답한 문장이에요.",
              "koreanAnswer": "침대에 누워 있어요."
            },
            {
              "en": "I'm lying down on the bed.",
              "ko": "침대에 누워 있어요.",
              "tip": "on bed가 아니라 on the bed! 관사 the를 꼭 넣어요. lie(눕다) → lying.",
              "koreanAnswer": ""
            },
            {
              "en": "on the bed",
              "ko": "침대 위에",
              "tip": "침대처럼 특정한 곳 앞에는 the! on bed ❌ · on the bed ✅",
              "koreanAnswer": ""
            },
            {
              "en": "lying down",
              "ko": "누워 있는 중",
              "tip": "lie('눕다')에 -ing가 붙으면 lying('라이잉'). 지금 누워 있는 상태를 말해요.",
              "koreanAnswer": ""
            },
            {
              "en": "lie down",
              "ko": "눕다",
              "tip": "'라이 다운'. I'm lying down.은 '누워 있어요'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I'm going to watch YouTube.\"의 뜻은?",
              "ko": "",
              "tip": "'오늘 밤 뭐 할 거예요?'라는 질문에 답한 문장이에요. '볼 거예요'는 going to watch!",
              "koreanAnswer": "유튜브 볼 거예요."
            },
            {
              "en": "I'm going to watch YouTube.",
              "ko": "유튜브 볼 거예요.",
              "tip": "going to 뒤에는 동사원형 watch! 지금 보는 중이면 I'm watching YouTube.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm watching YouTube.",
              "ko": "유튜브 보고 있어요. (지금 보는 중)",
              "tip": "지금 보고 있는 중은 I'm watching YouTube. '볼 거예요'(미래)는 I'm going to watch YouTube.",
              "koreanAnswer": ""
            },
            {
              "en": "watch",
              "ko": "보다 (영상·TV·경기)",
              "tip": "'왓치'. 유튜브·TV·영화는 watch! look은 시선을 두는 '보다'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"My cat always sleeps.\"의 뜻은?",
              "ko": "",
              "tip": "고양이 이야기를 하며 '고양이는 뭘 항상 해요?'라는 질문에 답한 문장이에요.",
              "koreanAnswer": "제 고양이는 항상 자요."
            },
            {
              "en": "My cat always sleeps.",
              "ko": "제 고양이는 항상 자요.",
              "tip": "is always sleeps ❌ — is를 빼고 always sleeps ✅! 주어가 My cat이라 sleeps.",
              "koreanAnswer": ""
            },
            {
              "en": "is always sleeps ❌ / always sleeps ✅",
              "ko": "",
              "tip": "be동사(is)와 일반동사(sleeps)를 한 문장에 같이 쓰지 않아요. is를 빼고 always sleeps!",
              "koreanAnswer": "제 고양이는 항상 자요."
            },
            {
              "en": "sleeps",
              "ko": "자요 (3인칭 단수)",
              "tip": "My cat·She·He·It 뒤 동사에는 -s! sleep → sleeps('슬립스').",
              "koreanAnswer": ""
            },
            {
              "en": "\"I like a peaceful place.\"의 뜻은?",
              "ko": "",
              "tip": "좋아하는 곳이 어떤 곳인지 '조용하고 평화로운 곳'이라고 답한 문장이에요.",
              "koreanAnswer": "조용하고 평화로운 곳이 좋아요."
            },
            {
              "en": "I like a peaceful place.",
              "ko": "조용하고 평화로운 곳이 좋아요.",
              "tip": "셀 수 있는 명사 place 앞에는 관사 a를 꼭! peaceful place ❌ → a peaceful place ✅",
              "koreanAnswer": ""
            },
            {
              "en": "a (관사)",
              "ko": "하나의",
              "tip": "셀 수 있는 명사 하나를 말할 때 앞에 a를 붙여요. a peaceful place, a cat, a song.",
              "koreanAnswer": ""
            },
            {
              "en": "peaceful",
              "ko": "평화로운, 조용한",
              "tip": "'피스풀' — peace('평화') + ful. I like a quiet place.도 같은 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"This song makes me smile.\"의 뜻은?",
              "ko": "",
              "tip": "'어떤 노래가 웃음 나게 해요?'라는 질문에 답한 문장이에요.",
              "koreanAnswer": "이 노래 들으면 웃음 나요."
            },
            {
              "en": "This song makes me smile.",
              "ko": "이 노래 들으면 웃음 나요.",
              "tip": "is makes ❌ — makes만! make + 사람(me) + 동사원형(smile) 틀!",
              "koreanAnswer": ""
            },
            {
              "en": "make + 사람 + 동사원형",
              "ko": "~가 …하게 만들다",
              "tip": "makes me smile('나를 웃게 해') · makes me happy('나를 행복하게 해'). make 뒤에는 동사원형을 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "smile",
              "ko": "웃다, 미소",
              "tip": "'스마일'. makes me smile = 나를 웃게 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I watched Evangelion.\"의 뜻은?",
              "ko": "",
              "tip": "어떤 영화를 좋아했는지 묻자 '에반게리온'을 봤다고 답한 문장이에요.",
              "koreanAnswer": "에반게리온 봤어요."
            },
            {
              "en": "I watched Evangelion.",
              "ko": "에반게리온 봤어요.",
              "tip": "지난 일이라 watch → watched (-ed)! did watched ❌ · did watch ✅",
              "koreanAnswer": ""
            },
            {
              "en": "watched",
              "ko": "봤어요 (과거)",
              "tip": "'왓치트'. watch + ed — ed는 '트'로 가볍게 발음해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I watched TV today.",
              "ko": "오늘 TV 봤어요.",
              "tip": "오늘 연습한 문장이에요. 반대는 I didn't watch TV.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Where do you live?\"의 뜻은?",
              "ko": "",
              "tip": "통화에서 직접 만드신 질문이에요! 정말 잘 만드셨어요.",
              "koreanAnswer": "어디 살아요?"
            },
            {
              "en": "Where do you live?",
              "ko": "어디 살아요?",
              "tip": "Where + do + you + 동사원형 live? 질문할 때 do를 꼭 넣어요.",
              "koreanAnswer": ""
            },
            {
              "en": "Where are you live? ❌ / Where do you live? ✅",
              "ko": "",
              "tip": "일반동사 live로 질문할 때는 do! are는 be동사와 함께 써요.",
              "koreanAnswer": "어디 살아요?"
            },
            {
              "en": "I live in + 장소",
              "ko": "…에 살아요",
              "tip": "'어디 살아요?'의 대답은 I live in + 장소! in을 꼭 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I'm disappointed in myself.\"의 뜻은?",
              "ko": "",
              "tip": "통화 끝에 스스로에게 아쉬운 마음이 들었다고 하셔서 알려 드린 표현이에요. 전혀 실망하실 일 아니에요!",
              "koreanAnswer": "저 자신에게 실망했어요."
            },
            {
              "en": "I'm disappointed in myself.",
              "ko": "저 자신에게 실망했어요.",
              "tip": "disappointed 뒤에 전치사 in을 꼭 붙여요! in myself = 나 자신에게. 잊어버리는 건 당연하니 복습할수록 단단해져요!",
              "koreanAnswer": ""
            },
            {
              "en": "disappointed",
              "ko": "실망한",
              "tip": "'디서포인티드' — disappointed in + 사람/자신. disappointed myself ❌",
              "koreanAnswer": ""
            },
            {
              "en": "myself",
              "ko": "나 자신",
              "tip": "'마이셀프'. I'm disappointed in myself. = 저 자신에게 실망했어요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Gato\"의 뜻은?",
              "ko": "",
              "tip": "스페인어 Unit 1 단어예요. 고양이(Cat)예요.",
              "koreanAnswer": "고양이 (스페인어 · Cat)"
            },
            {
              "en": "Gato",
              "ko": "고양이 (스페인어 · Cat)",
              "tip": "'가토'라고 읽어요. ga에 강세! 일본어 ねこ(neko)와 헷갈리지 마세요.",
              "koreanAnswer": ""
            },
            {
              "en": "ねこ (neko)",
              "ko": "고양이 (일본어)",
              "tip": "일본어 '고양이'예요. 통화에서 스페인어를 물었는데 ねこ가 튀어나왔다고 하셨어요 — 두 나라 말이 한꺼번에 나온 거라 정말 멋져요!",
              "koreanAnswer": ""
            },
            {
              "en": "perro",
              "ko": "개 (스페인어)",
              "tip": "'페로'예요. 고양이 gato('가토')와 헷갈리지 마세요!",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"침대에 누워 있어요.\"를 바르게 쓴 것은?",
              "options": [
                "I'm lying down on the bed.",
                "I'm lying down on bed.",
                "I'm lie down on the bed.",
                "I'm lying down the bed."
              ],
              "answer": 0,
              "explain": "on the bed! 침대처럼 특정한 곳 앞에는 관사 the를 넣어요. lie(눕다)의 -ing는 lying이에요."
            },
            {
              "type": "type",
              "prompt": "\"침대에 누워 있어요.\"를 직접 써 보세요.",
              "ko": "침대에 누워 있어요.",
              "answer": "I'm lying down on the bed.",
              "accept": [
                "I am lying down on the bed."
              ],
              "hint": "I'm lying으로 시작 · 6단어",
              "tts": "I'm lying down on the bed.",
              "tip": "on bed가 아니라 on the bed! 관사 the를 꼭 넣어요."
            },
            {
              "type": "shadow",
              "en": "I'm lying down on the bed.",
              "ko": "침대에 누워 있어요.",
              "pron": "lying은 '라이잉', down은 '다운' — lying down을 '라이잉 다운'으로 붙여요. on the bed는 '온 더 베드'."
            },
            {
              "type": "choice",
              "prompt": "\"유튜브 볼 거예요.\"를 바르게 쓴 것은?",
              "options": [
                "I'm going to watch YouTube.",
                "I'm going to watching YouTube.",
                "I'm go to watch YouTube.",
                "I'm going watch YouTube."
              ],
              "answer": 0,
              "explain": "going to 뒤에는 동사원형 watch! '볼 거예요'는 watch예요. 지금 보는 중이라면 I'm watching YouTube.라고 해요."
            },
            {
              "type": "type",
              "prompt": "\"유튜브 볼 거예요.\"를 직접 써 보세요.",
              "ko": "유튜브 볼 거예요.",
              "answer": "I'm going to watch YouTube.",
              "accept": [
                "I am going to watch YouTube."
              ],
              "hint": "I'm going to로 시작 · 5단어",
              "tts": "I'm going to watch YouTube.",
              "tip": "'볼 거예요'는 going to watch! 지금 보는 중은 I'm watching YouTube.예요."
            },
            {
              "type": "shadow",
              "en": "I'm going to watch YouTube.",
              "ko": "유튜브 볼 거예요.",
              "pron": "going to는 '고잉 투'처럼 이어 읽고, 줄여서 '거너'라고도 해요. watch는 '왓치', YouTube는 '유튜브'."
            },
            {
              "type": "choice",
              "prompt": "\"제 고양이는 항상 자요.\"를 바르게 쓴 것은?",
              "options": [
                "My cat always sleeps.",
                "My cat is always sleeps.",
                "My cat always sleep.",
                "My cat is always sleep."
              ],
              "answer": 0,
              "explain": "is와 일반동사 sleeps를 같이 쓰면 안 돼요! is를 빼고 always sleeps! 주어가 My cat(3인칭 단수)이라 sleeps예요."
            },
            {
              "type": "type",
              "prompt": "\"제 고양이는 항상 자요.\"를 직접 써 보세요.",
              "ko": "제 고양이는 항상 자요.",
              "answer": "My cat always sleeps.",
              "hint": "My cat으로 시작 · 4단어",
              "tts": "My cat always sleeps.",
              "tip": "is always sleeps가 아니라 is를 빼고 always sleeps! sleeps 끝의 -s를 꼭 붙여요."
            },
            {
              "type": "shadow",
              "en": "My cat always sleeps.",
              "ko": "제 고양이는 항상 자요.",
              "pron": "always는 '올웨이즈', sleeps는 '슬립스' — is를 붙이지 않고 always sleeps로 말해요."
            },
            {
              "type": "choice",
              "prompt": "\"조용하고 평화로운 곳이 좋아요.\"를 바르게 쓴 것은?",
              "options": [
                "I like a peaceful place.",
                "I like peaceful place.",
                "I like a peace place.",
                "I like a peacefully place."
              ],
              "answer": 0,
              "explain": "셀 수 있는 명사 place 앞에는 관사 a를 꼭 챙겨요! a peaceful place. peaceful는 형용사 '평화로운'이에요."
            },
            {
              "type": "type",
              "prompt": "\"조용하고 평화로운 곳이 좋아요.\"를 직접 써 보세요.",
              "ko": "조용하고 평화로운 곳이 좋아요.",
              "answer": "I like a peaceful place.",
              "accept": [
                "I like a quiet place."
              ],
              "hint": "I like a로 시작 · 5단어",
              "tts": "I like a peaceful place.",
              "tip": "peaceful은 '피스풀'. place 앞에 a를 빼먹지 마세요! I like a quiet place.도 같은 뜻이에요."
            },
            {
              "type": "shadow",
              "en": "I like a peaceful place.",
              "ko": "조용하고 평화로운 곳이 좋아요.",
              "pron": "peaceful은 '피스풀', place는 '플레이스'. a peaceful place는 '어 피스풀 플레이스'예요."
            },
            {
              "type": "choice",
              "prompt": "\"이 노래 들으면 웃음 나요.\"를 바르게 쓴 것은?",
              "options": [
                "This song makes me smile.",
                "This song is makes me smile.",
                "This song makes me smiling.",
                "This song make me smile."
              ],
              "answer": 0,
              "explain": "is makes가 아니라 makes만! make + 사람(me) + 동사원형(smile) 틀! This song은 3인칭 단수라 makes예요."
            },
            {
              "type": "type",
              "prompt": "\"이 노래 들으면 웃음 나요.\"를 직접 써 보세요.",
              "ko": "이 노래 들으면 웃음 나요.",
              "answer": "This song makes me smile.",
              "hint": "This song으로 시작 · 5단어",
              "tts": "This song makes me smile.",
              "tip": "make + 사람 + 동사원형! makes me smile. make 뒤에 to를 넣지 않아요."
            },
            {
              "type": "shadow",
              "en": "This song makes me smile.",
              "ko": "이 노래 들으면 웃음 나요.",
              "pron": "makes는 '메익스', smile은 '스마일' — makes me를 '메익스 미'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"에반게리온 봤어요.\"를 바르게 쓴 것은?",
              "options": [
                "I watched Evangelion.",
                "I watch Evangelion.",
                "I watching Evangelion.",
                "I did watched Evangelion."
              ],
              "answer": 0,
              "explain": "지난 일이라 watch에 -ed를 붙여 watched! did를 쓰면 did watch처럼 동사원형을 써요."
            },
            {
              "type": "type",
              "prompt": "\"에반게리온 봤어요.\"를 직접 써 보세요.",
              "ko": "에반게리온 봤어요.",
              "answer": "I watched Evangelion.",
              "hint": "I watched로 시작 · 3단어",
              "tts": "I watched Evangelion.",
              "tip": "watch + ed = watched('왓치트'). 지난 일이라 과거 시제 -ed를 꼭 붙여요."
            },
            {
              "type": "shadow",
              "en": "I watched Evangelion.",
              "ko": "에반게리온 봤어요.",
              "pron": "watched는 '왓치트' — ed는 '트'로 가볍게. Evangelion은 '이반젤리온'."
            },
            {
              "type": "choice",
              "prompt": "\"어디 살아요?\"를 바르게 쓴 것은?",
              "options": [
                "Where do you live?",
                "Where you live?",
                "Where are you live?",
                "Where do you living?"
              ],
              "answer": 0,
              "explain": "Where + do + you + 동사원형 live? 통화에서 직접 만드신 질문이에요! 정말 잘 만드셨어요!"
            },
            {
              "type": "type",
              "prompt": "\"어디 살아요?\"를 직접 써 보세요.",
              "ko": "어디 살아요?",
              "answer": "Where do you live?",
              "hint": "Where do로 시작 · 4단어",
              "tts": "Where do you live?",
              "tip": "질문할 때 Where + do + you + 동사원형! do를 빼먹지 마세요."
            },
            {
              "type": "shadow",
              "en": "Where do you live?",
              "ko": "어디 살아요?",
              "pron": "Where는 '웨어', live는 '리브' — Where do you는 '웨어 두 유'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"저 자신에게 실망했어요.\"를 바르게 쓴 것은?",
              "options": [
                "I'm disappointed in myself.",
                "I'm disappointed myself.",
                "I'm disappointed of myself.",
                "I'm disappoint in myself."
              ],
              "answer": 0,
              "explain": "disappointed 뒤에는 전치사 in! in myself = 나 자신에게. '실망한' 상태라 형용사 disappointed를 써요. 잊어버리는 건 당연하니 복습할수록 단단해져요!"
            },
            {
              "type": "type",
              "prompt": "\"저 자신에게 실망했어요.\"를 직접 써 보세요.",
              "ko": "저 자신에게 실망했어요.",
              "answer": "I'm disappointed in myself.",
              "accept": [
                "I am disappointed in myself."
              ],
              "hint": "I'm disappointed로 시작 · 4단어",
              "tts": "I'm disappointed in myself.",
              "tip": "disappointed in myself — in을 꼭 붙여요! 잊어버리는 건 당연하니 복습할수록 단단해져요!"
            },
            {
              "type": "shadow",
              "en": "I'm disappointed in myself.",
              "ko": "저 자신에게 실망했어요.",
              "pron": "disappointed는 '디서포인티드', in myself는 '인 마이셀프' — in을 살짝 붙여요."
            },
            {
              "type": "choice",
              "prompt": "스페인어로 '고양이(Cat)'는?",
              "options": [
                "Gato.",
                "Neko.",
                "Perro.",
                "Pato."
              ],
              "answer": 0,
              "explain": "'가토' — 스페인어로 고양이는 gato예요! neko(ねこ)는 일본어예요. perro('페로')는 개, pato는 오리예요."
            },
            {
              "type": "type",
              "prompt": "스페인어로 '고양이'를 직접 써 보세요.",
              "ko": "고양이 (스페인어 · Cat)",
              "answer": "Gato.",
              "accept": [
                "gato",
                "가토"
              ],
              "hint": "G로 시작 · 4글자",
              "tts": "Gato.",
              "tip": "스페인어로 '가토'. neko는 일본어 ねこ! gato로 써도, 가토로 써도 정답이에요."
            },
            {
              "type": "shadow",
              "en": "Gato.",
              "ko": "고양이 (스페인어 · Cat)",
              "pron": "스페인어로 '가토' — '가'에 강세를 주고 '가-토'로 또박또박. 일본어 ねこ(neko)와 헷갈리지 마세요!"
            }
          ]
        }
      ]
    },
    {
      "id": "ai-1229",
      "date": "2026-12-29",
      "title": "12월 29일 · too much vs too many · I like quiet places · What do you think about me? · perro · eat a hamburger · My mind is clear · ごはん",
      "subtitle": "I studied on Duolingo. · I drink too much coffee. · There are too many cats. · Don't spend too much money. · Don't eat too much cheese. · I like quiet places. · I like to stay home. · I need to rest. · How much is it? · What does it mean? · What do you think about me? · Perro. · I didn't swim. · I'm going to eat a hamburger. · My husband makes me laugh. · My mind is clear. · I watched Evangelion. · I like talking with you too. · ごはん",
      "emoji": "⚖️",
      "color": "sky",
      "custom": true,
      "lessons": [
        {
          "id": "ai-1229-l1",
          "title": "⚖️ too much vs too many",
          "emoji": "⚖️",
          "intro": "12월 29일 화요일 아침 채팅에서 'too much and too many'를 물어보셨고, 이어서 직접 만든 문장 'don't eat too many cheese'까지 교정하며 오늘의 표현 5개를 표현당 딱 3문항으로 가볍게 모았어요. 핵심은 하나! 뒤에 -s가 붙는 셀 수 있는 것은 too many, 액체·덩어리처럼 셀 수 없는 것은 too much예요. 듀오링고로 공부했어요(I studied on Duolingo. — learned Duolingo 대신 studied on Duolingo 또는 did Duolingo!), 커피를 너무 많이 마셔요(I drink too much coffee. — coffee는 셀 수 없는 액체라 too much!), 고양이가 너무 많아요(There are too many cats. — -s가 붙는 복수 cats는 too many!), 돈 너무 많이 쓰지 마요(Don't spend too much money. — money도 셀 수 없어서 too much!), 그리고 직접 만드신 치즈 문장(Don't eat too much cheese. — too many cheese가 아니라 too much cheese! bread·butter·rice·meat도 모두 too much!)까지. 틀려도 괜찮아요, 세 번씩 가볍게 반복할수록 저절로 입에 붙어요! Great job!",
          "phrases": [
            {
              "en": "I studied on Duolingo.",
              "ko": "듀오링고로 공부했어요.",
              "pron": "studied는 '스터디드', on Duolingo는 '온 듀오링고' — studied on을 '스터디드 온'으로 붙여 읽어요. -ed는 '드'로 가볍게."
            },
            {
              "en": "I drink too much coffee.",
              "ko": "커피를 너무 많이 마셔요.",
              "pron": "drink는 '드링크', too much는 '투 머치', coffee는 '커피' — too much coffee를 '투 머치 커피'로 붙여요."
            },
            {
              "en": "There are too many cats.",
              "ko": "고양이가 너무 많아요.",
              "pron": "There are는 '데어 아', too many는 '투 매니', cats는 '캣스' — There are too many를 '데어 아 투 매니'로 붙여요."
            },
            {
              "en": "Don't spend too much money.",
              "ko": "돈 너무 많이 쓰지 마요.",
              "pron": "Don't는 '돈트', spend는 '스펜드', money는 '머니' — spend too much를 '스펜드 투 머치'로 붙여요."
            },
            {
              "en": "Don't eat too much cheese.",
              "ko": "치즈를 너무 많이 먹지 마세요.",
              "pron": "Don't는 '돈트', eat은 '이트', cheese는 '치즈' — eat too much를 '이트 투 머치'로 붙여요."
            }
          ],
          "notes": [
            {
              "en": "\"I studied on Duolingo.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 아침 채팅에서 'i stuyed sctence too much and too many'라고 물어보셔서 알려 드린 문장이에요. 'learned duolingo'보다 studied on Duolingo가 자연스러워요.",
              "koreanAnswer": "듀오링고로 공부했어요."
            },
            {
              "en": "I studied on Duolingo.",
              "ko": "듀오링고로 공부했어요.",
              "tip": "지난 일이라 study → studied(-ed)! '~로 공부하다'는 studied on + 앱/사이트예요. I did Duolingo.라고도 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "learned Duolingo ❌ / studied on Duolingo ✅",
              "ko": "",
              "tip": "'듀오링고로 공부했어요'는 learned Duolingo보다 studied on Duolingo 또는 I did Duolingo.가 자연스러워요.",
              "koreanAnswer": "듀오링고로 공부했어요."
            },
            {
              "en": "I did Duolingo.",
              "ko": "듀오링고 했어요. (같은 뜻)",
              "tip": "가장 짧고 편한 말이에요. 듀오링고로 공부했어요는 I studied on Duolingo. 또는 I did Duolingo. 둘 다 좋아요!",
              "koreanAnswer": ""
            },
            {
              "en": "\"I drink too much coffee.\"의 뜻은?",
              "ko": "",
              "tip": "coffee처럼 셀 수 없는 액체는 too much! '커피를 너무 많이 마셔요'라는 뜻이에요.",
              "koreanAnswer": "커피를 너무 많이 마셔요."
            },
            {
              "en": "I drink too much coffee.",
              "ko": "커피를 너무 많이 마셔요.",
              "tip": "coffee는 셀 수 없는 액체라 too much! too many coffee ❌ · too much coffee ✅",
              "koreanAnswer": ""
            },
            {
              "en": "too much + 셀 수 없는 명사",
              "ko": "너무 많은 ~",
              "tip": "coffee, water, tea, milk처럼 셀 수 없는 액체는 모두 too much예요. too much coffee · too much water.",
              "koreanAnswer": ""
            },
            {
              "en": "too many coffee ❌ / too much coffee ✅",
              "ko": "",
              "tip": "뒤에 -s가 붙지 않는 액체·덩어리는 too much! '너무 많이'를 too many라고 하면 틀려요.",
              "koreanAnswer": "커피를 너무 많이 마셔요."
            },
            {
              "en": "\"There are too many cats.\"의 뜻은?",
              "ko": "",
              "tip": "cats처럼 셀 수 있는 복수(-s)는 too many! '고양이가 너무 많아요'라는 뜻이에요.",
              "koreanAnswer": "고양이가 너무 많아요."
            },
            {
              "en": "There are too many cats.",
              "ko": "고양이가 너무 많아요.",
              "tip": "cats는 셀 수 있는 복수(-s)라 too many! 고양이가 여러 마리라 There are! too much cats ❌ · There is too many cats ❌",
              "koreanAnswer": ""
            },
            {
              "en": "too many + 셀 수 있는 복수",
              "ko": "너무 많은 ~",
              "tip": "cats, apples, questions처럼 -s가 붙는 셀 수 있는 것은 모두 too many예요. too many cats · too many apples.",
              "koreanAnswer": ""
            },
            {
              "en": "There are / There is",
              "ko": "~이 있다",
              "tip": "뒤에 여러 개(복수)가 오면 There are, 하나면 There is! There are too many cats.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Don't spend too much money.\"의 뜻은?",
              "ko": "",
              "tip": "money는 셀 수 없는 명사 취급이라 too much money! '돈 너무 많이 쓰지 마요'라는 뜻이에요.",
              "koreanAnswer": "돈 너무 많이 쓰지 마요."
            },
            {
              "en": "Don't spend too much money.",
              "ko": "돈 너무 많이 쓰지 마요.",
              "tip": "money는 셀 수 없는 명사 취급이라 too much money! Don't 뒤에는 동사원형 spend예요.",
              "koreanAnswer": ""
            },
            {
              "en": "money",
              "ko": "돈 (셀 수 없는 명사)",
              "tip": "돈은 셀 수 없어요! too many money ❌ · too much money ✅. '돈이 너무 많아요'도 There is too much money.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "Don't + 동사원형",
              "ko": "~하지 마세요",
              "tip": "'~하지 마세요'는 Don't + 동사원형! Don't spend(쓰지 마세요) · Don't eating ❌ · Don't eat ✅",
              "koreanAnswer": ""
            },
            {
              "en": "\"Don't eat too much cheese.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 아침에 직접 만드신 문장이에요! cheese는 잘라 먹는 덩어리 음식이라 셀 수 없어서 too much cheese! '치즈를 너무 많이 먹지 마세요'라는 뜻이에요.",
              "koreanAnswer": "치즈를 너무 많이 먹지 마세요."
            },
            {
              "en": "Don't eat too much cheese.",
              "ko": "치즈를 너무 많이 먹지 마세요.",
              "tip": "too many cheese ❌ · too much cheese ✅! cheese는 잘라 먹는 덩어리 음식이라 셀 수 없는 명사예요. Don't 뒤에는 동사원형 eat!",
              "koreanAnswer": ""
            },
            {
              "en": "too many cheese ❌ / too much cheese ✅",
              "ko": "",
              "tip": "직접 만드신 'don't eat too many cheese'를 고친 문장이에요. cheese는 셀 수 없어서 too much cheese! 정말 잘 만드셨어요!",
              "koreanAnswer": "치즈를 너무 많이 먹지 마세요."
            },
            {
              "en": "bread · butter · rice · meat",
              "ko": "빵 · 버터 · 밥 · 고기 (모두 셀 수 없음)",
              "tip": "cheese처럼 잘라 먹는 덩어리 음식은 모두 too much예요! too much bread · too much butter · too much rice · too much meat.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"듀오링고로 공부했어요.\"를 바르게 쓴 것은?",
              "options": [
                "I studied on Duolingo.",
                "I learned Duolingo.",
                "I studied Duolingo on.",
                "I study on Duolingo."
              ],
              "answer": 0,
              "explain": "learned Duolingo보다 studied on Duolingo가 자연스러워요! 지난 일이라 study → studied(-ed). I did Duolingo.라고도 해요."
            },
            {
              "type": "type",
              "prompt": "\"듀오링고로 공부했어요.\"를 직접 써 보세요.",
              "ko": "듀오링고로 공부했어요.",
              "answer": "I studied on Duolingo.",
              "accept": [
                "I did Duolingo."
              ],
              "hint": "I studied on으로 시작 · 4단어",
              "tts": "I studied on Duolingo.",
              "tip": "learned Duolingo ❌ — studied on Duolingo 또는 did Duolingo! 지난 일이라 studied(-ed)를 써요."
            },
            {
              "type": "shadow",
              "en": "I studied on Duolingo.",
              "ko": "듀오링고로 공부했어요.",
              "pron": "studied는 '스터디드', on Duolingo는 '온 듀오링고' — studied on을 '스터디드 온'으로 붙여 읽어요. -ed는 '드'로 가볍게."
            },
            {
              "type": "choice",
              "prompt": "\"커피를 너무 많이 마셔요.\"를 바르게 쓴 것은?",
              "options": [
                "I drink too much coffee.",
                "I drink too many coffee.",
                "I drink too much coffees.",
                "I drink too much a coffee."
              ],
              "answer": 0,
              "explain": "coffee처럼 셀 수 없는 액체는 too much! too many coffee ❌ · too much coffee ✅"
            },
            {
              "type": "type",
              "prompt": "\"커피를 너무 많이 마셔요.\"를 직접 써 보세요.",
              "ko": "커피를 너무 많이 마셔요.",
              "answer": "I drink too much coffee.",
              "hint": "I drink too much로 시작 · 5단어",
              "tts": "I drink too much coffee.",
              "tip": "coffee는 셀 수 없는 액체라 too much! too many coffee가 아니라 too much coffee예요."
            },
            {
              "type": "shadow",
              "en": "I drink too much coffee.",
              "ko": "커피를 너무 많이 마셔요.",
              "pron": "drink는 '드링크', too much는 '투 머치', coffee는 '커피' — too much coffee를 '투 머치 커피'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"고양이가 너무 많아요.\"를 바르게 쓴 것은?",
              "options": [
                "There are too many cats.",
                "There are too much cats.",
                "There is too many cats.",
                "There are too many cat."
              ],
              "answer": 0,
              "explain": "cats처럼 셀 수 있는 복수(-s)는 too many! 여러 마리라 There are! too much cats ❌ · There is too many cats ❌"
            },
            {
              "type": "type",
              "prompt": "\"고양이가 너무 많아요.\"를 직접 써 보세요.",
              "ko": "고양이가 너무 많아요.",
              "answer": "There are too many cats.",
              "hint": "There are too many로 시작 · 5단어",
              "tts": "There are too many cats.",
              "tip": "cats처럼 -s가 붙는 셀 수 있는 것은 too many! are도 잊지 마세요."
            },
            {
              "type": "shadow",
              "en": "There are too many cats.",
              "ko": "고양이가 너무 많아요.",
              "pron": "There are는 '데어 아', too many는 '투 매니', cats는 '캣스' — There are too many를 '데어 아 투 매니'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"돈 너무 많이 쓰지 마요.\"를 바르게 쓴 것은?",
              "options": [
                "Don't spend too much money.",
                "Don't spend too many money.",
                "Don't spend too much moneys.",
                "Don't spending too much money."
              ],
              "answer": 0,
              "explain": "money는 셀 수 없는 명사 취급이라 too much money! Don't 뒤에는 동사원형 spend예요."
            },
            {
              "type": "type",
              "prompt": "\"돈 너무 많이 쓰지 마요.\"를 직접 써 보세요.",
              "ko": "돈 너무 많이 쓰지 마요.",
              "answer": "Don't spend too much money.",
              "accept": [
                "Do not spend too much money."
              ],
              "hint": "Don't spend로 시작 · 5단어",
              "tts": "Don't spend too much money.",
              "tip": "money는 셀 수 없는 명사라 too much money! Don't 뒤에는 동사원형 spend예요."
            },
            {
              "type": "shadow",
              "en": "Don't spend too much money.",
              "ko": "돈 너무 많이 쓰지 마요.",
              "pron": "Don't는 '돈트', spend는 '스펜드', money는 '머니' — spend too much를 '스펜드 투 머치'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"치즈를 너무 많이 먹지 마세요.\"를 바르게 쓴 것은?",
              "options": [
                "Don't eat too much cheese.",
                "Don't eat too many cheese.",
                "Don't eat too much cheeses.",
                "Don't eating too much cheese."
              ],
              "answer": 0,
              "explain": "cheese는 잘라 먹는 덩어리 음식이라 셀 수 없어요 → too much cheese! too many cheese ❌. bread·butter·rice·meat도 똑같아요."
            },
            {
              "type": "type",
              "prompt": "\"치즈를 너무 많이 먹지 마세요.\"를 직접 써 보세요.",
              "ko": "치즈를 너무 많이 먹지 마세요.",
              "answer": "Don't eat too much cheese.",
              "accept": [
                "Do not eat too much cheese."
              ],
              "hint": "Don't eat으로 시작 · 5단어",
              "tts": "Don't eat too much cheese.",
              "tip": "too many cheese ❌ · too much cheese ✅! cheese는 셀 수 없어요. bread·butter·rice·meat도 too much예요."
            },
            {
              "type": "shadow",
              "en": "Don't eat too much cheese.",
              "ko": "치즈를 너무 많이 먹지 마세요.",
              "pron": "Don't는 '돈트', eat은 '이트', cheese는 '치즈' — eat too much를 '이트 투 머치'로 붙여요."
            }
          ]
        },
        {
          "id": "ai-1229-l2",
          "title": "☀️ I like quiet places · What do you think about me? · perro",
          "emoji": "☀️",
          "intro": "12월 29일 화요일 오전 10시 30분 복습 통화(4분 50초)에서 1·2·3·4·5·8·10·13·15일 전 표현을 골고루 복습하고, 직접 만드신 질문과 스페인어 퀴즈까지 함께한 7개 표현을 표현당 딱 3문항으로 가볍게 모았어요. 조용한 곳(I like quiet places. — quiet place 단수에는 a를 붙여 a quiet place, 또는 복수 quiet places!), 집에 있는 걸 좋아해요(I like to stay home. — I'm going to stay home.은 계획, I like to stay home.은 취향!), 좀 쉬어야겠어요(I need to rest. — I don't do anything.과 함께 쓰는 필수 표현!), 이거 얼마예요(How much is it? — How much is this?도 둘 다 완벽!), 그게 무슨 뜻이에요(What does it mean? — 새 단어를 들으면 What does ___ mean?), 통화에서 직접 만드신 질문(What do you think about me? — 나에 대해서 어떻게 생각해요?), 그리고 듀오링고 스페인어 Unit 1 퀴즈 정답(Perro. — 스페인어로 강아지, '빼로'!)까지! 세 번씩 가볍게 반복할수록 저절로 입에 붙어요. Great job!",
          "phrases": [
            {
              "en": "I like quiet places.",
              "ko": "저는 조용한 곳들을 좋아해요.",
              "pron": "quiet은 '콰이엇', places는 '플레이시스' — quiet places를 '콰이엇 플레이시스'로 붙여요."
            },
            {
              "en": "I like to stay home.",
              "ko": "저는 집에 있는 걸 좋아해요.",
              "pron": "I like to는 '아이 라익 투', stay home은 '스테이 홈' — like to를 '라익 투'로 가볍게 이어요."
            },
            {
              "en": "I need to rest.",
              "ko": "좀 쉬어야겠어요.",
              "pron": "need to는 '니드 투' — need to를 '니러'처럼 붙여도 돼요. rest는 '레스트'."
            },
            {
              "en": "How much is it?",
              "ko": "이거 얼마예요?",
              "pron": "How much는 '하우 머치', is it은 '이즈 잇' — How much is it을 '하우 머치 이즈 잇'으로 붙여요."
            },
            {
              "en": "What does it mean?",
              "ko": "그게 무슨 뜻이에요?",
              "pron": "What does는 '왓 더즈', it mean은 '잇 민' — What does it을 '왓 더즈 잇'으로 붙여요."
            },
            {
              "en": "What do you think about me?",
              "ko": "나에 대해서 어떻게 생각해요?",
              "pron": "What do you는 '왓 두 유', think about은 '띵크 어바웃', me는 '미' — What do you think about me를 '왓 두 유 띵크 어바웃 미'로 붙여요."
            },
            {
              "en": "Perro.",
              "ko": "강아지 (스페인어 · Dog)",
              "pron": "스페인어로 '빼로' — rr을 혀를 굴려 소리 내요. 고양이 gato('가토')와 헷갈리지 마세요!"
            }
          ],
          "notes": [
            {
              "en": "\"I like quiet places.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오전 10시 30분 복습 통화에서 '조용한 곳' 이야기를 하며 익힌 문장이에요. quiet place에서 quiet places로 -s를 붙여 고쳐 주셨어요!",
              "koreanAnswer": "저는 조용한 곳들을 좋아해요."
            },
            {
              "en": "I like quiet places.",
              "ko": "저는 조용한 곳들을 좋아해요.",
              "tip": "여러 곳이면 quiet places(-s)! 한 곳이면 a quiet place — quiet place만 쓰면 관사가 빠진 거예요.",
              "koreanAnswer": ""
            },
            {
              "en": "a quiet place",
              "ko": "조용한 곳 하나",
              "tip": "quiet place처럼 셀 수 있는 명사 단수에는 a를 꼭 붙여요. a quiet place ✅ · quiet place ❌ · quiet places ✅",
              "koreanAnswer": ""
            },
            {
              "en": "quiet",
              "ko": "조용한",
              "tip": "'콰이엇' — 조용하고 한적한. quiet places('콰이엇 플레이시스').",
              "koreanAnswer": ""
            },
            {
              "en": "\"I like to stay home.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오전 통화에서 토요일에 배운 I'm going to stay home.(계획)과 비교하며 익힌 취향 표현이에요.",
              "koreanAnswer": "저는 집에 있는 걸 좋아해요."
            },
            {
              "en": "I like to stay home.",
              "ko": "저는 집에 있는 걸 좋아해요.",
              "tip": "like to 뒤에는 동사원형 stay! stay home('집에 있다')에는 to를 붙이지 않아요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm going to stay home.",
              "ko": "저는 집에 있을 거예요. (계획)",
              "tip": "I'm going to stay home.은 계획! 좋아하는 취향은 I like to stay home.이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "like to + 동사원형",
              "ko": "~하는 걸 좋아해요",
              "tip": "I like to stay home. · I like to rest.처럼 like to 뒤에 동사원형을 넣어요. I like staying home.도 같은 뜻!",
              "koreanAnswer": ""
            },
            {
              "en": "\"I need to rest.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오전 통화에서 '피곤할 때 뭐 해요?' 질문에 I don't do anything.와 함께 떠올린 표현이에요.",
              "koreanAnswer": "좀 쉬어야겠어요."
            },
            {
              "en": "I need to rest.",
              "ko": "좀 쉬어야겠어요.",
              "tip": "피곤할 때 바로 쓰는 말! need to 뒤에는 동사원형 rest예요.",
              "koreanAnswer": ""
            },
            {
              "en": "need to + 동사원형",
              "ko": "~해야겠어요",
              "tip": "I need to rest.(쉬어야겠어요) · I need to go.(가야겠어요)처럼 need to 뒤에 동사원형을 넣어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I don't do anything.",
              "ko": "아무것도 안 해요.",
              "tip": "쉴 때 같이 쓰는 말! '오늘은 아무것도 안 해요'는 I don't do anything.이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"How much is it?\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오전 통화에서 가게에서 값을 물을 때 쓴 문장이에요.",
              "koreanAnswer": "이거 얼마예요?"
            },
            {
              "en": "How much is it?",
              "ko": "이거 얼마예요?",
              "tip": "How much is this?도 둘 다 완벽해요! 가격을 물을 때는 How much예요.",
              "koreanAnswer": ""
            },
            {
              "en": "How much is this?",
              "ko": "이거 얼마예요? (같은 뜻)",
              "tip": "it 대신 this를 써도 돼요. How much is it? = How much is this?",
              "koreanAnswer": ""
            },
            {
              "en": "How much",
              "ko": "얼마",
              "tip": "값을 물을 때는 How much! How many는 셀 수 있는 개수를 물을 때예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"What does it mean?\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오전 통화에서 새 단어를 들었을 때 묻는 말로 나온 표현이에요.",
              "koreanAnswer": "그게 무슨 뜻이에요?"
            },
            {
              "en": "What does it mean?",
              "ko": "그게 무슨 뜻이에요?",
              "tip": "it은 3인칭 단수라 do가 아니라 does! does 뒤에는 동사원형 mean이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "What does ___ mean?",
              "ko": "___이 무슨 뜻이에요?",
              "tip": "새 단어를 들으면 빈칸에 그 단어를 넣어요! What does document mean? · What does perro mean?",
              "koreanAnswer": ""
            },
            {
              "en": "What does this mean?",
              "ko": "이게 무슨 뜻이에요? (같은 뜻)",
              "tip": "it 대신 this를 써도 돼요. What does it mean? = What does this mean?",
              "koreanAnswer": ""
            },
            {
              "en": "\"What do you think about me?\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오전 10시 30분 통화에서 직접 만드신 질문이에요! '나에 대해서 어떻게 생각해?'라고 물으셨어요.",
              "koreanAnswer": "나에 대해서 어떻게 생각해요?"
            },
            {
              "en": "What do you think about me?",
              "ko": "나에 대해서 어떻게 생각해요?",
              "tip": "What do you + 동사원형? 틀! about은 전치사라 뒤에 me예요.",
              "koreanAnswer": ""
            },
            {
              "en": "about me",
              "ko": "나에 대해서",
              "tip": "about 뒤에는 I가 아니라 me! What do you think about me?",
              "koreanAnswer": ""
            },
            {
              "en": "What do you think about ___?",
              "ko": "___에 대해서 어떻게 생각해요?",
              "tip": "빈칸에 다른 말을 넣어 What do you think about this song?처럼 응용해요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Perro\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오전 통화 스페인어 퀴즈에서 단번에 맞히셨어요! 듀오링고 스페인어 Unit 1 단어예요.",
              "koreanAnswer": "강아지 (스페인어 · Dog)"
            },
            {
              "en": "Perro",
              "ko": "강아지 (스페인어 · Dog)",
              "tip": "'빼로'라고 읽어요. rr을 굴려 내는 소리! 고양이 gato('가토')와 헷갈리지 마세요.",
              "koreanAnswer": ""
            },
            {
              "en": "gato",
              "ko": "고양이 (스페인어 · Cat)",
              "tip": "'가토' — 고양이. 스페인어로 강아지는 perro('빼로')예요!",
              "koreanAnswer": ""
            },
            {
              "en": "dog",
              "ko": "강아지, 개 (영어)",
              "tip": "영어로 dog, 스페인어로 perro('빼로')! 이제 둘 다 알아요.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"저는 조용한 곳들을 좋아해요.\"를 바르게 쓴 것은?",
              "options": [
                "I like quiet places.",
                "I like quiet place.",
                "I like a quiet places.",
                "I likes quiet places."
              ],
              "answer": 0,
              "explain": "quiet place처럼 셀 수 있는 단수에는 a quiet place! 여러 곳이면 quiet places(-s)예요. I 뒤에는 like(동사원형)."
            },
            {
              "type": "type",
              "prompt": "\"저는 조용한 곳들을 좋아해요.\"를 직접 써 보세요.",
              "ko": "저는 조용한 곳들을 좋아해요.",
              "answer": "I like quiet places.",
              "accept": [
                "I like a quiet place."
              ],
              "hint": "I like quiet로 시작 · 4단어",
              "tts": "I like quiet places.",
              "tip": "여러 곳이면 quiet places(-s)! 한 곳이면 a quiet place — 관사 a를 꼭 붙여요."
            },
            {
              "type": "shadow",
              "en": "I like quiet places.",
              "ko": "저는 조용한 곳들을 좋아해요.",
              "pron": "quiet은 '콰이엇', places는 '플레이시스' — quiet places를 '콰이엇 플레이시스'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"저는 집에 있는 걸 좋아해요.\"를 바르게 쓴 것은?",
              "options": [
                "I like to stay home.",
                "I'm going to stay home.",
                "I like stay home.",
                "I like to staying home."
              ],
              "answer": 0,
              "explain": "취향은 I like to stay home.! I'm going to stay home.은 '집에 있을 거예요'라는 계획이에요. like 뒤에는 to + 동사원형."
            },
            {
              "type": "type",
              "prompt": "\"저는 집에 있는 걸 좋아해요.\"를 직접 써 보세요.",
              "ko": "저는 집에 있는 걸 좋아해요.",
              "answer": "I like to stay home.",
              "accept": [
                "I like staying home."
              ],
              "hint": "I like to stay로 시작 · 5단어",
              "tts": "I like to stay home.",
              "tip": "취향은 I like to stay home.(I like staying home.도 돼요) · 계획은 I'm going to stay home."
            },
            {
              "type": "shadow",
              "en": "I like to stay home.",
              "ko": "저는 집에 있는 걸 좋아해요.",
              "pron": "I like to는 '아이 라익 투', stay home은 '스테이 홈' — like to를 '라익 투'로 가볍게 이어요."
            },
            {
              "type": "choice",
              "prompt": "\"좀 쉬어야겠어요.\"를 바르게 쓴 것은?",
              "options": [
                "I need to rest.",
                "I need to resting.",
                "I need rest to.",
                "I needing to rest."
              ],
              "answer": 0,
              "explain": "'~해야겠어요'는 I need to + 동사원형! to 뒤에는 rest(동사원형)예요. I need to resting ❌."
            },
            {
              "type": "type",
              "prompt": "\"좀 쉬어야겠어요.\"를 직접 써 보세요.",
              "ko": "좀 쉬어야겠어요.",
              "answer": "I need to rest.",
              "accept": [
                "I need some rest."
              ],
              "hint": "I need to로 시작 · 4단어",
              "tts": "I need to rest.",
              "tip": "피곤할 때 I need to rest.와 I don't do anything.(아무것도 안 해요)을 같이 써요!"
            },
            {
              "type": "shadow",
              "en": "I need to rest.",
              "ko": "좀 쉬어야겠어요.",
              "pron": "need to는 '니드 투' — need to를 '니러'처럼 붙여도 돼요. rest는 '레스트'."
            },
            {
              "type": "choice",
              "prompt": "\"이거 얼마예요?\"를 바르게 쓴 것은?",
              "options": [
                "How much is it?",
                "How much it is?",
                "How many is it?",
                "How much are it?"
              ],
              "answer": 0,
              "explain": "가격은 How much! 의문문이라 is가 it 앞으로 와요(How much it is ❌). How much is this?도 둘 다 완벽해요!"
            },
            {
              "type": "type",
              "prompt": "\"이거 얼마예요?\"를 직접 써 보세요.",
              "ko": "이거 얼마예요?",
              "answer": "How much is it?",
              "accept": [
                "How much is this?"
              ],
              "hint": "How much is로 시작 · 4단어",
              "tts": "How much is it?",
              "tip": "How much is this?도 똑같이 완벽한 표현이에요! 가격을 물을 때는 How much."
            },
            {
              "type": "shadow",
              "en": "How much is it?",
              "ko": "이거 얼마예요?",
              "pron": "How much는 '하우 머치', is it은 '이즈 잇' — How much is it을 '하우 머치 이즈 잇'으로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"그게 무슨 뜻이에요?\"를 바르게 쓴 것은?",
              "options": [
                "What does it mean?",
                "What do it mean?",
                "What does it means?",
                "What is it mean?"
              ],
              "answer": 0,
              "explain": "it은 3인칭 단수라 does! does 뒤에는 동사원형 mean이에요(means ❌). 새 단어를 들었을 때 What does ___ mean?이라고 물어요."
            },
            {
              "type": "type",
              "prompt": "\"그게 무슨 뜻이에요?\"를 직접 써 보세요.",
              "ko": "그게 무슨 뜻이에요?",
              "answer": "What does it mean?",
              "accept": [
                "What does this mean?"
              ],
              "hint": "What does it으로 시작 · 4단어",
              "tts": "What does it mean?",
              "tip": "새 단어를 들었을 때 What does ___ mean? 틀에 단어를 넣어요! What does document mean?처럼요."
            },
            {
              "type": "shadow",
              "en": "What does it mean?",
              "ko": "그게 무슨 뜻이에요?",
              "pron": "What does는 '왓 더즈', it mean은 '잇 민' — What does it을 '왓 더즈 잇'으로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"나에 대해서 어떻게 생각해요?\"를 바르게 쓴 것은?",
              "options": [
                "What do you think about me?",
                "What do you think about I?",
                "What you think about me?",
                "What do you thinking about me?"
              ],
              "answer": 0,
              "explain": "about은 전치사라 뒤에 me! do 뒤에는 동사원형 think예요. 12월 29일 통화에서 직접 만드신 질문이에요!"
            },
            {
              "type": "type",
              "prompt": "\"나에 대해서 어떻게 생각해요?\"를 직접 써 보세요.",
              "ko": "나에 대해서 어떻게 생각해요?",
              "answer": "What do you think about me?",
              "accept": [
                "What do you think of me?"
              ],
              "hint": "What do you think로 시작 · 6단어",
              "tts": "What do you think about me?",
              "tip": "about 뒤에는 me! What do you think about me? — 통화에서 직접 만들어 보신 질문이에요."
            },
            {
              "type": "shadow",
              "en": "What do you think about me?",
              "ko": "나에 대해서 어떻게 생각해요?",
              "pron": "What do you는 '왓 두 유', think about은 '띵크 어바웃', me는 '미' — What do you think about me를 '왓 두 유 띵크 어바웃 미'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "스페인어로 '강아지(Dog)'는?",
              "options": [
                "Perro.",
                "Gato.",
                "Pato.",
                "Leche."
              ],
              "answer": 0,
              "explain": "'빼로' — 스페인어로 강아지는 perro예요! gato는 고양이, pato는 오리, leche는 우유예요. 듀오링고 스페인어 Unit 1 퀴즈 정답!"
            },
            {
              "type": "type",
              "prompt": "스페인어로 '강아지'를 직접 써 보세요.",
              "ko": "강아지 (스페인어 · Dog)",
              "answer": "Perro.",
              "accept": [
                "perro",
                "빼로",
                "페로"
              ],
              "hint": "P로 시작 · 5글자",
              "tts": "Perro.",
              "tip": "스페인어로 '빼로'. gato('가토')가 고양이, perro가 강아지예요!"
            },
            {
              "type": "shadow",
              "en": "Perro.",
              "ko": "강아지 (스페인어 · Dog)",
              "pron": "스페인어로 '빼로' — rr을 혀를 굴려 소리 내요. 고양이 gato('가토')와 헷갈리지 마세요!"
            }
          ]
        },
        {
          "id": "ai-1229-l3",
          "title": "🌤️ eat a hamburger · My mind is clear · ごはん",
          "emoji": "🌤️",
          "intro": "12월 29일 화요일 오후 3시 30분 영어 통화(4분 45초)에서 나눈 표현 7개를 표현당 딱 3문항으로 가볍게 모았어요. 겨울이라 수영 안 했다는 말(I didn't swim. — didn't 뒤에는 동사원형 swim!), 100달러가 생기면 뭐 먹을지(I'm going to eat a hamburger. — hamburg가 아니라 a hamburger!), 누가 많이 웃게 하는지(My husband makes me laugh. — My husband는 3인칭 단수라 makes!), 아침에 머리가 맑은 느낌(My mind is clear. — I feel clear. · I feel fresh.도 같은 뜻!), 다시 보고 싶은 영화(I watched Evangelion. — watch it이 아니라 watched!), 통화 끝에 직접 해 주신 따뜻한 말(I like talking with you too. — like + -ing!), 그리고 듀오링고 일본어 Unit 1 퀴즈 정답(ごはん — 고한, gohan!)까지! 세 번씩 가볍게 반복할수록 저절로 입에 붙어요. Great job!",
          "phrases": [
            {
              "en": "I didn't swim.",
              "ko": "저는 수영 안 했어요.",
              "pron": "didn't은 '디든트', swim은 '스윔' — didn't swim을 '디든트 스윔'으로 붙여요."
            },
            {
              "en": "I'm going to eat a hamburger.",
              "ko": "햄버거 먹을 거예요.",
              "pron": "going to는 '고잉 투', hamburger는 '햄버거' — a hamburger를 '어 햄버거'로 붙여요."
            },
            {
              "en": "My husband makes me laugh.",
              "ko": "남편이 저를 웃게 해요.",
              "pron": "makes는 '메익스', laugh는 '래프' — makes me laugh를 '메익스 미 래프'로 붙여요."
            },
            {
              "en": "My mind is clear.",
              "ko": "머리가 맑아요.",
              "pron": "mind는 '마인드', clear는 '클리어' — My mind is clear를 '마이 마인드 이즈 클리어'로 붙여요."
            },
            {
              "en": "I watched Evangelion.",
              "ko": "에반게리온을 봤어요.",
              "pron": "watched는 '왓치트' — ed는 '트'로 가볍게. Evangelion은 '이반젤리온'."
            },
            {
              "en": "I like talking with you too.",
              "ko": "저도 너랑 이야기하는 게 좋아요.",
              "pron": "talking은 '토킹', with you는 '위드 유' — talking with you를 '토킹 위드 유'로 붙여요."
            },
            {
              "en": "ごはん",
              "ko": "밥 / 쌀밥 (일본어 · Rice)",
              "pron": "일본어 '고한' — ご는 '고', はん은 '한'. 로마자로 gohan이라고 써요."
            }
          ],
          "notes": [
            {
              "en": "\"I didn't swim.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오후 3시 30분 통화에서 '어제 수영했어요?'라는 질문에 겨울이라 안 했다고 답하며 익힌 문장이에요.",
              "koreanAnswer": "저는 수영 안 했어요."
            },
            {
              "en": "I didn't swim.",
              "ko": "저는 수영 안 했어요.",
              "tip": "didn't 뒤에는 동사원형 swim! didn't swam·didn't swimming ❌. 과거에 안 한 일은 didn't + 동사원형이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "didn't + 동사원형",
              "ko": "~하지 않았다",
              "tip": "didn't는 did not의 줄임말! 부정문에서 did 뒤 동사는 항상 원형이에요. I didn't go. · I didn't eat. · I didn't swim.",
              "koreanAnswer": ""
            },
            {
              "en": "Did you swim yesterday?",
              "ko": "어제 수영했어요?",
              "tip": "질문할 때도 did + 동사원형! 대답은 No, I didn't. 또는 I didn't swim.이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I'm going to eat a hamburger.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오후 통화에서 '100달러가 생기면 뭐 해요?' 질문에 답한 문장이에요! hamburg가 아니라 a hamburger!",
              "koreanAnswer": "햄버거 먹을 거예요."
            },
            {
              "en": "I'm going to eat a hamburger.",
              "ko": "햄버거 먹을 거예요.",
              "tip": "hamburger는 셀 수 있는 단수 명사라 a hamburger! going to 뒤에는 동사원형 eat이 와요(hamburg ❌).",
              "koreanAnswer": ""
            },
            {
              "en": "a hamburger",
              "ko": "햄버거 하나",
              "tip": "셀 수 있는 명사 단수에는 a를 꼭 붙여요. eat a hamburger ✅ · eat hamburg ❌ · eat a hamburg ❌",
              "koreanAnswer": ""
            },
            {
              "en": "hamburger",
              "ko": "햄버거",
              "tip": "'햄버거' — burger를 '버거'로 또박또박! 복수는 hamburgers예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"My husband makes me laugh.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오후 통화에서 'Who makes you laugh a lot?' 질문에 My husband라고 답한 걸 문장으로 만들어 익힌 표현이에요.",
              "koreanAnswer": "남편이 저를 웃게 해요."
            },
            {
              "en": "My husband makes me laugh.",
              "ko": "남편이 저를 웃게 해요.",
              "tip": "My husband는 3인칭 단수라 makes(-s)! make + 사람 + 동사원형(laugh)이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "make + 사람 + 동사원형",
              "ko": "사람을 ~하게 하다",
              "tip": "makes me laugh(나를 웃게 해요) · makes me smile(나를 미소 짓게 해요)처럼 써요. makes me laughing ❌",
              "koreanAnswer": ""
            },
            {
              "en": "Who makes you laugh a lot?",
              "ko": "누가 당신을 많이 웃게 해요?",
              "tip": "who가 3인칭 단수라 make가 아니라 makes! 질문할 때도 -s를 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"My mind is clear.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오후 통화에서 '아침이 좋은 이유'를 말하며 '머리가 맑아요'라고 하신 표현이에요.",
              "koreanAnswer": "머리가 맑아요."
            },
            {
              "en": "My mind is clear.",
              "ko": "머리가 맑아요.",
              "tip": "아침에 일어났을 때 상쾌한 느낌! clean(깨끗한)이 아니라 clear(맑은)를 써요. I feel clear. · I feel fresh.도 같은 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "I feel clear.",
              "ko": "머리가 맑아요. (같은 뜻)",
              "tip": "My mind is clear.와 같은 뜻! 아침에 I feel fresh.라고 해도 통해요.",
              "koreanAnswer": ""
            },
            {
              "en": "clear",
              "ko": "맑은, 깨끗한",
              "tip": "'클리어' — 날이 clear하면 '날이 맑다', 하늘이 clear하면 '하늘이 맑다'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I watched Evangelion.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오후 통화에서 '다시 볼 수 있는 영화'를 물었을 때 에반게리온을 골라 주셨어요!",
              "koreanAnswer": "에반게리온을 봤어요."
            },
            {
              "en": "I watched Evangelion.",
              "ko": "에반게리온을 봤어요.",
              "tip": "지난 일이라 watch → watched(-ed)! watch it이 아니라 watched Evangelion이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "watched",
              "ko": "봤어요 (과거형)",
              "tip": "끝소리는 /t/('왓치트')! ed를 '드'가 아니라 '트'로 가볍게. did watched ❌ · did + 동사원형 watch ✅",
              "koreanAnswer": ""
            },
            {
              "en": "watch",
              "ko": "보다 (TV·영화를)",
              "tip": "TV나 영화를 볼 때는 watch! 지난 일이면 I watched a movie.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I like talking with you too.\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오후 통화 끝에 직접 해 주신 따뜻한 말이에요. I like talking with you too.!",
              "koreanAnswer": "저도 너랑 이야기하는 게 좋아요."
            },
            {
              "en": "I like talking with you too.",
              "ko": "저도 너랑 이야기하는 게 좋아요.",
              "tip": "like 뒤에는 동사 + -ing(talking)! like to talk도 같은 뜻이에요. like talk ❌",
              "koreanAnswer": ""
            },
            {
              "en": "like + -ing",
              "ko": "~하는 걸 좋아해요",
              "tip": "I like talking. · I like swimming. · I like reading.처럼 like 뒤에 -ing를 붙여요. I like to + 동사원형도 같은 뜻!",
              "koreanAnswer": ""
            },
            {
              "en": "too",
              "ko": "나도, 저도 (긍정문 끝)",
              "tip": "긍정문 끝에 too! '저도 너랑 이야기하는 게 좋아요'는 I like talking with you too.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"ごはん\"의 뜻은?",
              "ko": "",
              "tip": "12월 29일 오후 통화 일본어 퀴즈에서 '쌀밥'을 물었을 때 나온 듀오링고 일본어 Unit 1 단어예요.",
              "koreanAnswer": "밥 / 쌀밥"
            },
            {
              "en": "ごはん",
              "ko": "밥 / 쌀밥 (일본어 · Rice)",
              "tip": "'고한' — ご는 '고', はん은 '한'. 로마자로 gohan이라고 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "gohan",
              "ko": "밥 / 쌀밥 (일본어의 로마자 표기)",
              "tip": "일본어 ごはん을 로마자로 쓰면 gohan! 고한이라고 써도 정답이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "みず",
              "ko": "물 (일본어 · Water)",
              "tip": "'미즈' — 일본어로 물은 みず(mizu)예요. 밥은 ごはん(gohan)! 공항(airport)과 헷갈리지 마세요!",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"저는 수영 안 했어요.\"를 바르게 쓴 것은?",
              "options": [
                "I didn't swim.",
                "I didn't swam.",
                "I didn't swimming.",
                "I don't swim yesterday."
              ],
              "answer": 0,
              "explain": "didn't 뒤에는 동사원형 swim! didn't swam·didn't swimming ❌. 과거에 안 한 일은 didn't + 동사원형이에요."
            },
            {
              "type": "type",
              "prompt": "\"저는 수영 안 했어요.\"를 직접 써 보세요.",
              "ko": "저는 수영 안 했어요.",
              "answer": "I didn't swim.",
              "accept": [
                "I did not swim."
              ],
              "hint": "I didn't로 시작 · 4단어",
              "tts": "I didn't swim.",
              "tip": "didn't은 did not의 줄임말! 뒤에는 언제나 동사원형 swim이 와요."
            },
            {
              "type": "shadow",
              "en": "I didn't swim.",
              "ko": "저는 수영 안 했어요.",
              "pron": "didn't은 '디든트', swim은 '스윔' — didn't swim을 '디든트 스윔'으로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"햄버거 먹을 거예요.\"를 바르게 쓴 것은?",
              "options": [
                "I'm going to eat a hamburger.",
                "I'm going to eat hamburg.",
                "I'm going to eat a hamburg.",
                "I'm going to eating a hamburger."
              ],
              "answer": 0,
              "explain": "hamburger는 셀 수 있는 단수라 a hamburger! going to 뒤에는 동사원형 eat이에요(hamburg ❌)."
            },
            {
              "type": "type",
              "prompt": "\"햄버거 먹을 거예요.\"를 직접 써 보세요.",
              "ko": "햄버거 먹을 거예요.",
              "answer": "I'm going to eat a hamburger.",
              "accept": [
                "I am going to eat a hamburger."
              ],
              "hint": "I'm going to eat으로 시작 · 6단어",
              "tts": "I'm going to eat a hamburger.",
              "tip": "hamburger 앞에는 a! hamburg라고 하지 않아요. I'm going to eat a hamburger."
            },
            {
              "type": "shadow",
              "en": "I'm going to eat a hamburger.",
              "ko": "햄버거 먹을 거예요.",
              "pron": "going to는 '고잉 투', hamburger는 '햄버거' — a hamburger를 '어 햄버거'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"남편이 저를 웃게 해요.\"를 바르게 쓴 것은?",
              "options": [
                "My husband makes me laugh.",
                "My husband make me laugh.",
                "My husband is makes me laugh.",
                "My husband makes me laughing."
              ],
              "answer": 0,
              "explain": "My husband는 3인칭 단수라 makes(-s)! make + 사람 + 동사원형(laugh)이에요."
            },
            {
              "type": "type",
              "prompt": "\"남편이 저를 웃게 해요.\"를 직접 써 보세요.",
              "ko": "남편이 저를 웃게 해요.",
              "answer": "My husband makes me laugh.",
              "accept": [
                "My husband makes me laugh a lot."
              ],
              "hint": "My husband로 시작 · 5단어",
              "tts": "My husband makes me laugh.",
              "tip": "My husband 뒤에는 makes(-s)! make + 사람 + 동사원형이에요."
            },
            {
              "type": "shadow",
              "en": "My husband makes me laugh.",
              "ko": "남편이 저를 웃게 해요.",
              "pron": "makes는 '메익스', laugh는 '래프' — makes me laugh를 '메익스 미 래프'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"머리가 맑아요.\"를 바르게 쓴 것은?",
              "options": [
                "My mind is clear.",
                "My mind is clean.",
                "My mind are clear.",
                "My mind is clearly."
              ],
              "answer": 0,
              "explain": "머리가 맑아요는 My mind is clear.! 깨끗한 clean이 아니라 clear예요. I feel clear. · I feel fresh.도 같은 뜻!"
            },
            {
              "type": "type",
              "prompt": "\"머리가 맑아요.\"를 직접 써 보세요.",
              "ko": "머리가 맑아요.",
              "answer": "My mind is clear.",
              "accept": [
                "I feel clear.",
                "I feel fresh."
              ],
              "hint": "My mind로 시작 · 4단어",
              "tts": "My mind is clear.",
              "tip": "아침에 일어났을 때 상쾌한 느낌! I feel clear. · I feel fresh.도 정답이에요."
            },
            {
              "type": "shadow",
              "en": "My mind is clear.",
              "ko": "머리가 맑아요.",
              "pron": "mind는 '마인드', clear는 '클리어' — My mind is clear를 '마이 마인드 이즈 클리어'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"에반게리온을 봤어요.\"를 바르게 쓴 것은?",
              "options": [
                "I watched Evangelion.",
                "I watch it Evangelion.",
                "I watching Evangelion.",
                "I did watched Evangelion."
              ],
              "answer": 0,
              "explain": "지난 일이라 watch → watched(-ed), 끝소리는 /t/('왓치트')! did 뒤에는 동사원형이라 did watched ❌."
            },
            {
              "type": "type",
              "prompt": "\"에반게리온을 봤어요.\"를 직접 써 보세요.",
              "ko": "에반게리온을 봤어요.",
              "answer": "I watched Evangelion.",
              "hint": "I watched로 시작 · 3단어",
              "tts": "I watched Evangelion.",
              "tip": "지난 일은 watched! watch it이 아니라 watched Evangelion이에요."
            },
            {
              "type": "shadow",
              "en": "I watched Evangelion.",
              "ko": "에반게리온을 봤어요.",
              "pron": "watched는 '왓치트' — ed는 '트'로 가볍게. Evangelion은 '이반젤리온'."
            },
            {
              "type": "choice",
              "prompt": "\"저도 너랑 이야기하는 게 좋아요.\"를 바르게 쓴 것은?",
              "options": [
                "I like talking with you too.",
                "I like talk with you too.",
                "I like to talking with you too.",
                "I likes talking with you too."
              ],
              "answer": 0,
              "explain": "like 뒤에는 동사 + -ing(talking)! like talk ❌. 통화에서 직접 해 주신 따뜻한 말이에요."
            },
            {
              "type": "type",
              "prompt": "\"저도 너랑 이야기하는 게 좋아요.\"를 직접 써 보세요.",
              "ko": "저도 너랑 이야기하는 게 좋아요.",
              "answer": "I like talking with you too.",
              "accept": [
                "I like talking to you too."
              ],
              "hint": "I like talking으로 시작 · 6단어",
              "tts": "I like talking with you too.",
              "tip": "like + -ing! talking with you too. I like talking to you too.도 정답이에요."
            },
            {
              "type": "shadow",
              "en": "I like talking with you too.",
              "ko": "저도 너랑 이야기하는 게 좋아요.",
              "pron": "talking은 '토킹', with you는 '위드 유' — talking with you를 '토킹 위드 유'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "일본어로 '밥 / 쌀밥'은?",
              "options": [
                "ごはん",
                "みず",
                "ありがとう",
                "こんにちは"
              ],
              "answer": 0,
              "explain": "'고한' — 일본어로 밥은 ごはん(gohan)이에요. みず는 물, ありがとう는 고마워요예요."
            },
            {
              "type": "type",
              "prompt": "일본어로 '밥 / 쌀밥'을 직접 써 보세요.",
              "ko": "밥 / 쌀밥 (일본어 · Rice)",
              "answer": "ごはん",
              "accept": [
                "gohan",
                "고한"
              ],
              "hint": "히라가나 3글자 · gohan",
              "tts": "gohan",
              "tip": "일본어로 '고한'. gohan 또는 고한으로 써도 정답이에요. 듀오링고 일본어 Unit 1 퀴즈 정답!"
            },
            {
              "type": "shadow",
              "en": "ごはん",
              "ko": "밥 / 쌀밥 (일본어 · Rice)",
              "pron": "일본어 '고한' — ご는 '고', はん은 '한'. 로마자로 gohan이라고 써요."
            }
          ]
        }
      ]
    },
    {
      "id": "ai-1230",
      "date": "2026-12-30",
      "title": "12월 30일 · prankster · Don't play a prank on me! · I'm brushing my teeth · Are you happy today? · manzana",
      "subtitle": "prankster · He is a big prankster. · Don't play a prank on me! · I'm brushing my teeth. · I am comfortable on the bed. · The music made me happy. · I like a peaceful place. · Are you happy today? · I like tea and coffee, but I prefer coffee. · manzana",
      "emoji": "🃏",
      "color": "purple",
      "custom": true,
      "lessons": [
        {
          "id": "ai-1230-l1",
          "title": "🃏 prankster · Don't play a prank on me!",
          "emoji": "🃏",
          "intro": "12월 30일 수요일 아침 채팅에서 'prankster'라는 단어를 물어보셨어요. prankster는 '장난꾸러기, 짖궂은 장난을 잘 치는 사람'이라는 뜻이에요. prank(장난, 골탕 먹이는 짓)에 -ster(~하는 사람)가 붙은 말이고, 가벼운 농담(joke)보다 상대를 살짝 놀라게 하거나 골탕 먹이는 장난을 잘 치는 사람을 말해요. 철자는 끝까지 -ster예요! 오늘의 표현은 딱 3개, 표현당 3문항으로 가볍게 모았어요 — prankster(장난꾸러기 · prank + -ster, 끝은 -ster!), He is a big prankster.(그는 엄청난 장난꾸러기야. — big은 '엄청난'!), Don't play a prank on me!(나한테 장난치지 마! — play a prank on someone은 '~에게 장난치다'라는 숙어, '~에게'는 on!). 틀려도 괜찮아요, 세 번씩 가볍게 반복할수록 저절로 입에 붙어요! Great job!",
          "phrases": [
            {
              "en": "prankster",
              "ko": "장난꾸러기, 짖궂은 장난을 잘 치는 사람",
              "pron": "prankster는 '프랭크스터'. prank(프랭크, 장난)에 -ster(스터, ~하는 사람)가 붙어요. 끝은 꼭 -ster로 써요."
            },
            {
              "en": "He is a big prankster.",
              "ko": "그는 엄청난 장난꾸러기야.",
              "pron": "He is a는 '히 이즈 어'로 붙여서, big prankster는 '빅 프랭크스터'."
            },
            {
              "en": "Don't play a prank on me!",
              "ko": "나한테 장난치지 마!",
              "pron": "Don't는 '돈트', play a prank on me는 '플레이 어 프랭크 온 미'로 붙여요."
            }
          ],
          "notes": [
            {
              "en": "\"prankster\"의 뜻은?",
              "ko": "",
              "tip": "12월 30일 아침 채팅에서 물어보신 prankster는 '장난꾸러기, 짖궂은 장난을 잘 치는 사람'이라는 뜻이에요. prank(장난)에 -ster(~하는 사람)가 붙은 말이에요.",
              "koreanAnswer": "장난꾸러기, 짖궂은 장난을 잘 치는 사람"
            },
            {
              "en": "prankster",
              "ko": "장난꾸러기, 짖궂은 장난을 잘 치는 사람",
              "tip": "p-r-a-n-k-s-t-e-r. prank(장난, 골탕 먹이는 짓) + -ster(~하는 사람). 끝은 꼭 -ster로 써요. '프랭크스터'라고 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "prank + -ster",
              "ko": "장난 + ~하는 사람",
              "tip": "-ster는 '~하는 사람'을 만드는 끝말이에요. trickster(속임수를 쓰는 사람), jokester(농담꾼)처럼 사람을 나타내요. prankster는 '장난을 잘 치는 사람'이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "joke vs prank",
              "ko": "가벼운 농담 vs 짖궂은 장난",
              "tip": "joke는 말로 하는 가벼운 농담이고, prank는 상대를 살짝 놀라게 하거나 골탕 먹이는 장난이에요. joke는 tell a joke, prank는 play a prank on someone처럼 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"He is a big prankster.\"의 뜻은?",
              "ko": "",
              "tip": "big은 여기선 '큰'이 아니라 '엄청난'이라는 뜻이에요. '그는 엄청난 장난꾸러기야.'라는 뜻이에요.",
              "koreanAnswer": "그는 엄청난 장난꾸러기야."
            },
            {
              "en": "He is a big prankster.",
              "ko": "그는 엄청난 장난꾸러기야.",
              "tip": "He는 3인칭 단수라 He is! prankster는 셀 수 있는 명사라 a를 붙여 a big prankster예요.",
              "koreanAnswer": ""
            },
            {
              "en": "a big prankster",
              "ko": "엄청난 장난꾸러기",
              "tip": "사람 앞에 big을 붙이면 '엄청난, 대단한'이라는 뜻으로 쓰여요. He is a big prankster. · She is a big prankster.처럼 남녀 모두 쓸 수 있어요.",
              "koreanAnswer": ""
            },
            {
              "en": "He is a prankster.",
              "ko": "그는 장난꾸러기야.",
              "tip": "big을 빼면 '그는 장난꾸러기야.' 그냥 이 정도만 돼요. big이 '엄청난'을 더해 줘요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"Don't play a prank on me!\"의 뜻은?",
              "ko": "",
              "tip": "play a prank on someone은 '~에게 장난치다'라는 숙어예요. '나한테 장난치지 마!'라는 뜻이에요.",
              "koreanAnswer": "나한테 장난치지 마!"
            },
            {
              "en": "Don't play a prank on me!",
              "ko": "나한테 장난치지 마!",
              "tip": "play a prank on someone! '~에게'는 on을 써요(to ❌). prank는 셀 수 있는 명사라 a prank예요. Don't 뒤에는 동사원형 play!",
              "koreanAnswer": ""
            },
            {
              "en": "play a prank on someone",
              "ko": "~에게 장난치다",
              "tip": "'장난치다'는 play a prank on + 사람! '~에게'는 on을 붙여요. Don't play a prank on me! · He played a prank on his sister.(그는 여동생에게 장난을 쳤어요.)",
              "koreanAnswer": ""
            },
            {
              "en": "Don't + 동사원형",
              "ko": "~하지 마",
              "tip": "'~하지 마'는 Don't + 동사원형! Don't play(장난치지 마) · Don't playing ❌ · Don't be silly.(바보같이 굴지 마.)",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "'prankster'의 뜻은?",
              "options": [
                "장난꾸러기, 짖궂은 장난을 잘 치는 사람",
                "농담을 아끼는 조용한 사람",
                "장난을 엄청 싫어하는 사람",
                "남을 도와주는 착한 사람"
              ],
              "answer": 0,
              "explain": "prankster는 prank(장난) + -ster(~하는 사람)! 가벼운 농담(joke)보다 상대를 살짝 놀라게 하거나 골탕 먹이는 장난을 잘 치는 사람이에요. 끝은 -ster로 써요."
            },
            {
              "type": "type",
              "prompt": "'장난꾸러기, 짖궂은 장난을 잘 치는 사람'을 영어로 직접 써 보세요. p로 시작해요.",
              "ko": "장난꾸러기, 짖궂은 장난을 잘 치는 사람",
              "answer": "prankster",
              "hint": "p로 시작 · 9글자",
              "tts": "prankster",
              "tip": "p-r-a-n-k-s-t-e-r. prank(장난) + -ster(~하는 사람). 끝은 꼭 -ster로 써요."
            },
            {
              "type": "shadow",
              "en": "prankster",
              "ko": "장난꾸러기, 짖궂은 장난을 잘 치는 사람",
              "pron": "prankster는 '프랭크스터'. prank(프랭크, 장난)에 -ster(스터, ~하는 사람)가 붙어요. 끝은 꼭 -ster로 써요."
            },
            {
              "type": "choice",
              "prompt": "\"그는 엄청난 장난꾸러기야.\"를 바르게 쓴 것은?",
              "options": [
                "He is a big prankster.",
                "He are a big prankster.",
                "He is a big pranksters.",
                "He is big a prankster."
              ],
              "answer": 0,
              "explain": "He는 3인칭 단수라 He is! prankster는 셀 수 있는 명사라 a big prankster예요. big은 '엄청난'이라는 뜻이에요."
            },
            {
              "type": "type",
              "prompt": "\"그는 엄청난 장난꾸러기야.\"를 직접 써 보세요.",
              "ko": "그는 엄청난 장난꾸러기야.",
              "answer": "He is a big prankster.",
              "hint": "He is a big으로 시작 · 5단어",
              "tts": "He is a big prankster.",
              "tip": "He is + a + big prankster! big은 '엄청난'이라는 뜻이에요. He's a big prankster.도 정답이에요."
            },
            {
              "type": "shadow",
              "en": "He is a big prankster.",
              "ko": "그는 엄청난 장난꾸러기야.",
              "pron": "He is a는 '히 이즈 어'로 붙여서, big prankster는 '빅 프랭크스터'."
            },
            {
              "type": "choice",
              "prompt": "\"나한테 장난치지 마!\"를 바르게 쓴 것은?",
              "options": [
                "Don't play a prank on me!",
                "Don't play a prank to me!",
                "Don't playing a prank on me!",
                "Don't play prank on me!"
              ],
              "answer": 0,
              "explain": "장난치다는 play a prank on someone! '~에게'는 on을 써요(to ❌). prank는 셀 수 있는 명사라 a prank예요. Don't 뒤에는 동사원형 play!"
            },
            {
              "type": "type",
              "prompt": "\"나한테 장난치지 마!\"를 직접 써 보세요.",
              "ko": "나한테 장난치지 마!",
              "answer": "Don't play a prank on me!",
              "accept": [
                "Do not play a prank on me!"
              ],
              "hint": "Don't play a prank로 시작 · 6단어",
              "tts": "Don't play a prank on me!",
              "tip": "play a prank on someone(~에게 장난치다)! on을 꼭 붙이고, Don't 뒤에는 동사원형 play를 써요."
            },
            {
              "type": "shadow",
              "en": "Don't play a prank on me!",
              "ko": "나한테 장난치지 마!",
              "pron": "Don't는 '돈트', play a prank on me는 '플레이 어 프랭크 온 미'로 붙여요."
            }
          ]
        },
        {
          "id": "ai-1230-l2",
          "title": "🪥 I'm brushing my teeth · Are you happy today? · manzana",
          "emoji": "🪥",
          "intro": "12월 30일 수요일 오전 10시 30분 복습 통화(9분 14초)에서 나눈 표현 7개를 표현당 딱 3문항으로 가볍게 모았어요. 통화를 시작하며 물어보신 양치(I'm brushing my teeth. — tooth 하나, teeth 여럿!), 침대에서 편하다는 말(I am comfortable on the bed. — 통화 중 직접 만든 문장!), 음악이 날 행복하게 해 줬다는 말(The music made me happy. — make의 과거형 made!), 평화로운 곳(I like a peaceful place. — peaceful는 '평화로운'!), 통화 중 직접 만든 질문(Are you happy today? — Are you + 형용사? 어순!), 차도 커피도 좋지만 커피가 더 좋다는 말(I like tea and coffee, but I prefer coffee. — prefer = 더 선호하다!), 그리고 듀오링고 스페인어 Unit 1 퀴즈 정답(manzana — 스페인어로 사과, '만사나'!)까지! 세 번씩 가볍게 반복할수록 저절로 입에 붙어요. Great job!",
          "phrases": [
            {
              "en": "I'm brushing my teeth.",
              "ko": "나 양치 중이야.",
              "pron": "brushing은 '브러싱', teeth는 '티스' — brushing my teeth를 '브러싱 마이 티스'로 붙여요. tooth 하나, teeth 여럿!"
            },
            {
              "en": "I am comfortable on the bed.",
              "ko": "나 침대에서 편해요.",
              "pron": "comfortable은 '컴퍼터블', on the bed는 '온 더 베드' — comfortable on을 '컴퍼터블 온'으로 붙여요."
            },
            {
              "en": "The music made me happy.",
              "ko": "그 음악이 날 행복하게 해 줬어.",
              "pron": "made는 '메이드', happy는 '해피' — made me happy를 '메이드 미 해피'로 붙여요."
            },
            {
              "en": "I like a peaceful place.",
              "ko": "나 평화로운 곳이 좋아.",
              "pron": "peaceful은 '피스풀', place는 '플레이스' — a peaceful place를 '어 피스풀 플레이스'로 붙여요."
            },
            {
              "en": "Are you happy today?",
              "ko": "오늘 행복해요?",
              "pron": "Are you는 '아 유', happy today는 '해피 투데이' — Are you happy today를 '아 유 해피 투데이'로 붙여요."
            },
            {
              "en": "I like tea and coffee, but I prefer coffee.",
              "ko": "차랑 커피 다 좋아하지만, 커피가 더 좋아요.",
              "pron": "prefer는 '프리퍼' — tea and coffee는 '티 앤 커피', but은 '벗'으로 가볍게."
            },
            {
              "en": "manzana",
              "ko": "사과 (스페인어 · Apple)",
              "pron": "스페인어로 '만사나' — z는 'ㅆ'에 가까운 소리예요. apple = manzana!"
            }
          ],
          "notes": [
            {
              "en": "\"I'm brushing my teeth.\"의 뜻은?",
              "ko": "",
              "tip": "12월 30일 오전 10시 30분 통화를 시작하면서 '나 양치 중이야'를 영어로 물어보셨어요. 지금 하는 중이라 I'm brushing, 이는 여러 개라 teeth예요.",
              "koreanAnswer": "나 양치 중이야."
            },
            {
              "en": "I'm brushing my teeth.",
              "ko": "나 양치 중이야.",
              "tip": "brushing은 '브러싱', teeth는 '티스'. 양치는 brush one's teeth — 지금 하는 중이면 brushing! tooth 하나, teeth 여럿!",
              "koreanAnswer": ""
            },
            {
              "en": "tooth vs teeth",
              "ko": "이 하나 vs 이 여러 개",
              "tip": "이 하나는 tooth, 여러 개는 teeth예요. 양치는 이가 여러 개 닦는 거라 항상 brushing my teeth라고 해요. my tooth ❌ · my teeth ✅",
              "koreanAnswer": ""
            },
            {
              "en": "I brush my teeth.",
              "ko": "나는 이를 닦아요. (매일 하는 일)",
              "tip": "평소 습관은 I brush my teeth.(현재형), 지금 하고 있는 중이면 I'm brushing my teeth.(현재진행형)예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I am comfortable on the bed.\"의 뜻은?",
              "ko": "",
              "tip": "12월 30일 오전 통화에서 침대에 편하게 있다는 상황 질문에 직접 만들어 보신 문장이에요. '나 침대에서 편해요.'라는 뜻이에요.",
              "koreanAnswer": "나 침대에서 편해요."
            },
            {
              "en": "I am comfortable on the bed.",
              "ko": "나 침대에서 편해요.",
              "tip": "comfortable은 형용사라 be동사 am 뒤에 그대로 와요. 침대라는 특정한 곳에는 the를 붙여 on the bed! on bed ❌ · on the bed ✅",
              "koreanAnswer": ""
            },
            {
              "en": "comfortable",
              "ko": "편한, 편안한",
              "tip": "c-o-m-f-o-r-t-a-b-l-e. '컴퍼터블'로 읽고 가운데 or는 거의 안 내요. 통화에서 직접 만드신 문장이라 철자를 꼭 확인해요!",
              "koreanAnswer": ""
            },
            {
              "en": "I'm lying down on the bed.",
              "ko": "나 침대에 누워 있어요.",
              "tip": "같은 상황을 I'm lying down on the bed.라고도 해요. comfortable(편해요)과 lie down(누워요)을 함께 알아 두면 좋아요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"The music made me happy.\"의 뜻은?",
              "ko": "",
              "tip": "12월 30일 오전 통화에서 좋아하는 노래가 날 행복하게 해 줬다고 말한 문장이에요. '그 음악이 날 행복하게 해 줬어.'라는 뜻이에요.",
              "koreanAnswer": "그 음악이 날 행복하게 해 줬어."
            },
            {
              "en": "The music made me happy.",
              "ko": "그 음악이 날 행복하게 해 줬어.",
              "tip": "make의 과거형은 made! make + 사람 + 형용사(happy) 어순이에요. make me happy = 나를 행복하게 하다.",
              "koreanAnswer": ""
            },
            {
              "en": "make + 사람 + 형용사",
              "ko": "사람을 ~하게 만들다",
              "tip": "The music made me happy.(그 음악이 날 행복하게 해 줬어.) · This song makes me smile.(이 노래가 날 웃게 해.)처럼 make 뒤에 사람, 그다음에 형용사나 동사원형을 넣어요.",
              "koreanAnswer": ""
            },
            {
              "en": "made vs makes",
              "ko": "made(과거) vs makes(현재)",
              "tip": "지난 일은 made(과거형), 지금도 그런 일은 makes(3인칭 단수 현재형)예요. The music made me happy. · This song makes me smile.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I like a peaceful place.\"의 뜻은?",
              "ko": "",
              "tip": "12월 30일 오전 통화에서 조용하고 평화로운 곳이 좋다고 말하며 복습한 문장이에요. '나 평화로운 곳이 좋아.'라는 뜻이에요.",
              "koreanAnswer": "나 평화로운 곳이 좋아."
            },
            {
              "en": "I like a peaceful place.",
              "ko": "나 평화로운 곳이 좋아.",
              "tip": "peaceful은 '평화로운'. place 앞에는 a를 붙여 a peaceful place! quiet(조용한)와 함께 쓰면 더 자연스러워요.",
              "koreanAnswer": ""
            },
            {
              "en": "peaceful",
              "ko": "평화로운, 평온한",
              "tip": "'피스풀' — peace(평화) + -ful(~한). quiet('콰이엇', 조용한)와 함께 I like a quiet and peaceful place.처럼 쓸 수 있어요.",
              "koreanAnswer": ""
            },
            {
              "en": "I like quiet places.",
              "ko": "나는 조용한 곳들이 좋아요.",
              "tip": "한 곳이면 a peaceful place, 여러 곳이면 peaceful places예요. place 단수 앞에 a를 빼먹지 않게 조심해요!",
              "koreanAnswer": ""
            },
            {
              "en": "\"Are you happy today?\"의 뜻은?",
              "ko": "",
              "tip": "12월 30일 오전 통화에서 'Now, ask me a question!' 차례에 직접 만들어 물어보신 질문이에요. '오늘 행복해요?'라는 뜻이에요.",
              "koreanAnswer": "오늘 행복해요?"
            },
            {
              "en": "Are you happy today?",
              "ko": "오늘 행복해요?",
              "tip": "Are you + 형용사? 어순이에요. You are happy today.를 물을 때 Are를 맨 앞으로 보내요. 통화에서 직접 만드신 질문!",
              "koreanAnswer": ""
            },
            {
              "en": "Are you + 형용사?",
              "ko": "~해요? (~한가요?)",
              "tip": "Are you happy?(행복해요?) · Are you tired?(피곤해요?) · Are you okay?(괜찮아요?)처럼 be동사 Are를 맨 앞에 두고 물어요.",
              "koreanAnswer": ""
            },
            {
              "en": "Yes, I am happy today!",
              "ko": "네, 오늘 행복해요!",
              "tip": "Are you ~? 질문에는 Yes, I am. / No, I'm not.으로 답해요. Yes, I am happy today!처럼 뒤에 이유를 붙여도 좋아요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I like tea and coffee, but I prefer coffee.\"의 뜻은?",
              "ko": "",
              "tip": "12월 30일 오전 통화에서 차와 커피 중 커피가 더 좋다는 질문에 답한 문장이에요. '차랑 커피 다 좋아하지만, 커피가 더 좋아요.'라는 뜻이에요.",
              "koreanAnswer": "차랑 커피 다 좋아하지만, 커피가 더 좋아요."
            },
            {
              "en": "I like tea and coffee, but I prefer coffee.",
              "ko": "차랑 커피 다 좋아하지만, 커피가 더 좋아요.",
              "tip": "prefer A는 'A를 더 선호하다'. 좋아하는 것과 더 좋아하는 것을 but으로 이어요. prefer 뒤에는 명사 coffee를 그대로!",
              "koreanAnswer": ""
            },
            {
              "en": "prefer",
              "ko": "더 좋아하다, 더 선호하다",
              "tip": "'프리퍼' — prefer A('A를 더 좋아해요'). I prefer coffee.(커피가 더 좋아요.) · I prefer tea.(차가 더 좋아요.)",
              "koreanAnswer": ""
            },
            {
              "en": "I prefer coffee.",
              "ko": "커피가 더 좋아요.",
              "tip": "12월 15일 복습 표현! '차보다 커피가 더 좋아'는 I prefer coffee to tea.라고도 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"manzana\"의 뜻은?",
              "ko": "",
              "tip": "12월 30일 오전 통화 끝의 듀오링고 스페인어 Unit 1 퀴즈 단어예요. '사과'라는 뜻이고 '만사나'라고 읽어요.",
              "koreanAnswer": "사과"
            },
            {
              "en": "manzana",
              "ko": "사과 (스페인어 · Apple)",
              "tip": "m-a-n-z-a-n-a, 7글자. '만사나' — 스페인어 z는 'ㅆ'에 가까운 소리예요. 영어 apple = 스페인어 manzana!",
              "koreanAnswer": ""
            },
            {
              "en": "apple = manzana",
              "ko": "사과 (영어 = 스페인어)",
              "tip": "영어 apple은 스페인어로 manzana('만사나')예요. 통화에서 banana를 말씀하셔서 바나나는 plátano('쁠라따노')야! 라고 알려 드렸어요.",
              "koreanAnswer": ""
            },
            {
              "en": "plátano",
              "ko": "바나나 (스페인어 · Banana)",
              "tip": "통화에서 banana라고 하셔서 짚어 드린 단어! 스페인어로 바나나는 plátano('쁠라따노')예요.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "'나 양치 중이야.'를 바르게 쓴 것은?",
              "options": [
                "I'm brushing my teeth.",
                "I'm brushing my tooth.",
                "I'm brush my teeth.",
                "I'm brushing my tooths."
              ],
              "answer": 0,
              "explain": "양치는 이를 여러 개 닦는 거라 teeth! tooth(하나) → teeth(여러 개). 지금 하고 있는 중이라 I'm brushing이에요."
            },
            {
              "type": "type",
              "prompt": "\"나 양치 중이야.\"를 직접 써 보세요.",
              "ko": "나 양치 중이야.",
              "answer": "I'm brushing my teeth.",
              "accept": [
                "I am brushing my teeth."
              ],
              "hint": "I'm brushing으로 시작 · 4단어",
              "tts": "I'm brushing my teeth.",
              "tip": "tooth 하나, teeth 여럿! 양치는 brushing my teeth예요. I am brushing my teeth.도 정답이에요."
            },
            {
              "type": "shadow",
              "en": "I'm brushing my teeth.",
              "ko": "나 양치 중이야.",
              "pron": "brushing은 '브러싱', teeth는 '티스' — brushing my teeth를 '브러싱 마이 티스'로 붙여요. tooth 하나, teeth 여럿!"
            },
            {
              "type": "choice",
              "prompt": "\"나 침대에서 편해요.\"를 바르게 쓴 것은?",
              "options": [
                "I am comfortable on the bed.",
                "I am comfortable on bed.",
                "I am comfortable at the bed.",
                "I am comfort on the bed."
              ],
              "answer": 0,
              "explain": "comfortable은 형용사라 am 뒤에 그대로! 침대라는 특정한 곳 앞에는 the를 붙여 on the bed예요. on bed ❌"
            },
            {
              "type": "type",
              "prompt": "\"나 침대에서 편해요.\"를 직접 써 보세요.",
              "ko": "나 침대에서 편해요.",
              "answer": "I am comfortable on the bed.",
              "accept": [
                "I'm comfortable on the bed."
              ],
              "hint": "I am comfortable로 시작 · 6단어",
              "tts": "I am comfortable on the bed.",
              "tip": "comfortable은 '컴퍼터블'. on the bed — the를 빼먹지 마세요! 통화에서 직접 만드신 문장이에요."
            },
            {
              "type": "shadow",
              "en": "I am comfortable on the bed.",
              "ko": "나 침대에서 편해요.",
              "pron": "comfortable은 '컴퍼터블', on the bed는 '온 더 베드' — comfortable on을 '컴퍼터블 온'으로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"그 음악이 날 행복하게 해 줬어.\"를 바르게 쓴 것은?",
              "options": [
                "The music made me happy.",
                "The music make me happy.",
                "The music made me happily.",
                "The music made happy me."
              ],
              "answer": 0,
              "explain": "make의 과거형은 made! make + 사람 + 형용사 순서라 made me happy예요. happily(부사) ❌"
            },
            {
              "type": "type",
              "prompt": "\"그 음악이 날 행복하게 해 줬어.\"를 직접 써 보세요.",
              "ko": "그 음악이 날 행복하게 해 줬어.",
              "answer": "The music made me happy.",
              "hint": "The music made로 시작 · 5단어",
              "tts": "The music made me happy.",
              "tip": "지난 일이라 make의 과거형 made! make + me + happy 어순이에요."
            },
            {
              "type": "shadow",
              "en": "The music made me happy.",
              "ko": "그 음악이 날 행복하게 해 줬어.",
              "pron": "made는 '메이드', happy는 '해피' — made me happy를 '메이드 미 해피'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"나 평화로운 곳이 좋아.\"를 바르게 쓴 것은?",
              "options": [
                "I like a peaceful place.",
                "I like peaceful place.",
                "I like a peace place.",
                "I like a peaceful places."
              ],
              "answer": 0,
              "explain": "'평화로운'은 형용사 peaceful! place 단수 앞에는 a를 붙여 a peaceful place예요."
            },
            {
              "type": "type",
              "prompt": "\"나 평화로운 곳이 좋아.\"를 직접 써 보세요.",
              "ko": "나 평화로운 곳이 좋아.",
              "answer": "I like a peaceful place.",
              "accept": [
                "I like a quiet place."
              ],
              "hint": "I like a peaceful로 시작 · 5단어",
              "tts": "I like a peaceful place.",
              "tip": "peaceful은 '피스풀' — place 앞에 a를 빼먹지 마세요! I like a quiet place.도 같은 뜻이에요."
            },
            {
              "type": "shadow",
              "en": "I like a peaceful place.",
              "ko": "나 평화로운 곳이 좋아.",
              "pron": "peaceful은 '피스풀', place는 '플레이스' — a peaceful place를 '어 피스풀 플레이스'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"오늘 행복해요?\"를 바르게 쓴 것은?",
              "options": [
                "Are you happy today?",
                "You are happy today?",
                "Do you happy today?",
                "Are you happy today."
              ],
              "answer": 0,
              "explain": "be동사 Are를 맨 앞으로 보내 Are you + 형용사? 어순! happy는 형용사라 Do you happy ❌ — Are you happy today? 통화에서 직접 만드신 질문이에요!"
            },
            {
              "type": "type",
              "prompt": "\"오늘 행복해요?\"를 직접 써 보세요.",
              "ko": "오늘 행복해요?",
              "answer": "Are you happy today?",
              "hint": "Are you로 시작 · 4단어",
              "tts": "Are you happy today?",
              "tip": "Are you + 형용사? — Are you happy today? 통화에서 직접 만들어 보신 질문이에요!"
            },
            {
              "type": "shadow",
              "en": "Are you happy today?",
              "ko": "오늘 행복해요?",
              "pron": "Are you는 '아 유', happy today는 '해피 투데이' — Are you happy today를 '아 유 해피 투데이'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"차랑 커피 다 좋아하지만, 커피가 더 좋아요.\"를 바르게 쓴 것은?",
              "options": [
                "I like tea and coffee, but I prefer coffee.",
                "I like tea and coffee, but I prefer coffee than.",
                "I like tea and coffee, but I am prefer coffee.",
                "I like tea and coffee, but I prefering coffee."
              ],
              "answer": 0,
              "explain": "prefer는 '더 좋아하다'라는 동사라서 I prefer coffee! I am prefer ❌ · prefering ❌. but으로 두 생각을 이어요."
            },
            {
              "type": "type",
              "prompt": "\"차랑 커피 다 좋아하지만, 커피가 더 좋아요.\"를 직접 써 보세요.",
              "ko": "차랑 커피 다 좋아하지만, 커피가 더 좋아요.",
              "answer": "I like tea and coffee, but I prefer coffee.",
              "hint": "I like tea and coffee로 시작 · 9단어",
              "tts": "I like tea and coffee, but I prefer coffee.",
              "tip": "prefer A = A를 더 선호하다! but 앞에 쉼표를 쓰고, prefer 뒤에는 명사 coffee를 그대로 넣어요."
            },
            {
              "type": "shadow",
              "en": "I like tea and coffee, but I prefer coffee.",
              "ko": "차랑 커피 다 좋아하지만, 커피가 더 좋아요.",
              "pron": "prefer는 '프리퍼' — tea and coffee는 '티 앤 커피', but은 '벗'으로 가볍게."
            },
            {
              "type": "choice",
              "prompt": "스페인어로 '사과(Apple)'는?",
              "options": [
                "manzana",
                "plátano",
                "perro",
                "gato"
              ],
              "answer": 0,
              "explain": "'만사나' — 스페인어로 사과는 manzana예요! plátano는 바나나, perro는 강아지, gato는 고양이예요. 듀오링고 스페인어 Unit 1 퀴즈 정답!"
            },
            {
              "type": "type",
              "prompt": "스페인어로 '사과'를 직접 써 보세요.",
              "ko": "사과 (스페인어 · Apple)",
              "answer": "manzana",
              "accept": [
                "만사나"
              ],
              "hint": "m으로 시작 · 7글자",
              "tts": "manzana",
              "tip": "스페인어로 '만사나'. 12월 30일 통화 끝 스페인어 Unit 1 퀴즈 정답이에요!"
            },
            {
              "type": "shadow",
              "en": "manzana",
              "ko": "사과 (스페인어 · Apple)",
              "pron": "스페인어로 '만사나' — z는 'ㅆ'에 가까운 소리예요. apple = manzana!"
            }
          ]
        }
      ]
    },
    {
      "id": "ai-1231",
      "date": "2026-12-31",
      "title": "12월 31일 · I haven't walked Sue yet · didn't vs haven't · Can you walk Sue? · What is the difference? · I got the ick · Do you have delivery? · together",
      "subtitle": "I haven't walked Sue yet. · I didn't walk Sue. · Can you walk Sue? · What is the difference? · We ate lunch together. · I like being with my friend. · No hard feelings. · Do you have time tomorrow? · I got the ick. · The words don't come out. · Do you have delivery? · I have two suitcases.",
      "emoji": "🐕",
      "color": "sky",
      "custom": true,
      "lessons": [
        {
          "id": "ai-1231-l1",
          "title": "🐕 I haven't walked Sue yet · didn't vs haven't",
          "emoji": "🐕",
          "intro": "12월 31일 목요일 오전 10시 36분 채팅에서 플래시카드 '아직 수 산책을 안 시켰어요.'(I haven't walked Sue yet.)를 보고 직접 \"I didn't walk for Sue yet.\"이라고 써 보셨어요. 이어서 'what is diffrenc'라고 물어보신 차이까지 표현 4개로 정리해 표현당 딱 3문항으로 가볍게 모았어요. ① I haven't walked Sue yet.(아직 수 산책을 안 시켰어요. — haven't + 과거분사 walked + yet, walked는 '웍트'!) ② I didn't walk Sue.(아까 수 산책을 안 시켰어요. — didn't는 과거의 한 시점!) ③ Can you walk Sue?(수 산책시켜 줄 수 있어요? — walk는 for 없이 바로 walk Sue!) ④ What is the difference?(차이가 뭐예요? — d-i-f-f-e-r-e-n-c-e!). 직접 만든 문장에서 for만 빼고 didn't를 haven't walked로 바꾸면 자연스러운 I haven't walked Sue yet.이 돼요. 세 번씩 가볍게 반복할수록 저절로 입에 붙어요. Great job!",
          "phrases": [
            {
              "en": "I haven't walked Sue yet.",
              "ko": "아직 수 산책을 안 시켰어요.",
              "pron": "haven't는 '해븐트', walked는 '웍트', Sue는 '수', yet은 '옛'. yet은 문장 맨 끝에."
            },
            {
              "en": "I didn't walk Sue.",
              "ko": "아까 수 산책을 안 시켰어요.",
              "pron": "didn't는 '디든트', walk는 '워크', Sue는 '수'. didn't 뒤에는 동사원형 walk."
            },
            {
              "en": "Can you walk Sue?",
              "ko": "수 산책시켜 줄 수 있어요?",
              "pron": "Can you는 '캔 유', walk Sue는 '워크 수'로 붙여서. walk는 for 없이 바로!"
            },
            {
              "en": "What is the difference?",
              "ko": "차이가 뭐예요?",
              "pron": "difference는 '디퍼런스' — d-i-f-f-e-r-e-n-c-e. What is the는 '왓 이즈 더'로 붙여요."
            }
          ],
          "notes": [
            {
              "en": "\"I haven't walked Sue yet.\"의 뜻은?",
              "ko": "",
              "tip": "12월 31일 오전 채팅에서 플래시카드로 보고 직접 \"I didn't walk for Sue yet.\"이라고 써 보신 문장이에요. \"아직 수 산책을 안 시켰어요.\"라는 뜻이에요.",
              "koreanAnswer": "아직 수 산책을 안 시켰어요."
            },
            {
              "en": "I haven't walked Sue yet.",
              "ko": "아직 수 산책을 안 시켰어요.",
              "tip": "haven't + 과거분사 walked + yet! yet(아직)이 붙으면 haven't walked가 짝꿍이에요. yet은 문장 맨 끝에 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "haven't + 과거분사 + yet",
              "ko": "아직 ~하지 않았다",
              "tip": "I haven't walked Sue yet.(아직 수 산책을 안 시켰어요.) · I haven't eaten breakfast yet.(아직 아침을 안 먹었어요.)처럼 '아직까지 쭉 안 한 상태'를 말해요.",
              "koreanAnswer": ""
            },
            {
              "en": "walked는 '웍트'",
              "ko": "walk의 과거형 발음",
              "tip": "walked는 '웍트'예요. w-a-l-k-e-d, e는 소리 나지 않고 끝에 t만 가볍게 붙여요. 카드에 적혀 있던 발음 표기도 '웍트'로 고쳤어요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I didn't walk Sue.\"의 뜻은?",
              "ko": "",
              "tip": "아까 수 산책을 안 시켰을 때, 과거의 한 시점을 딱 짚어 말하는 문장이에요. '아까 수 산책을 안 시켰어요.'라는 뜻이에요.",
              "koreanAnswer": "아까 수 산책을 안 시켰어요."
            },
            {
              "en": "I didn't walk Sue.",
              "ko": "아까 수 산책을 안 시켰어요.",
              "tip": "didn't = did not, 과거의 한 시점에 안 했다는 뜻이에요. didn't 뒤에는 동사원형 walk를 써요(walked ❌).",
              "koreanAnswer": ""
            },
            {
              "en": "didn't vs haven't",
              "ko": "과거의 한 시점 vs 지금까지 쭉",
              "tip": "I didn't walk Sue.(아까 안 시켰어 — 과거의 한 시점) vs I haven't walked Sue yet.(아직까지 안 시켰어 — 지금까지 쭉 안 한 상태). yet이 붙으면 haven't + 과거분사가 짝꿍이에요!",
              "koreanAnswer": ""
            },
            {
              "en": "I didn't walk Sue yet.",
              "ko": "미국 구어에서 자주 쓰는 말",
              "tip": "미국 사람들은 말할 때 I didn't walk Sue yet.이라고도 자주 해요. 하지만 교과서·시험 표준은 I haven't walked Sue yet.이에요. for는 절대 붙이지 않아요!",
              "koreanAnswer": ""
            },
            {
              "en": "\"Can you walk Sue?\"의 뜻은?",
              "ko": "",
              "tip": "강아지 산책을 부탁할 때 쓰는 문장이에요. '수 산책시켜 줄 수 있어요?'라는 뜻이에요.",
              "koreanAnswer": "수 산책시켜 줄 수 있어요?"
            },
            {
              "en": "Can you walk Sue?",
              "ko": "수 산책시켜 줄 수 있어요?",
              "tip": "walk는 '~를 산책시키다'라는 뜻이라 for 없이 바로 walk Sue! Can you 뒤에는 동사원형 walk를 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "walk Sue vs walk for Sue",
              "ko": "수 산책시키다 vs 수를 위해서 걷다",
              "tip": "walk Sue = 수를 데리고 산책시키다 ⭕ · walk for Sue = 수를 위해서 (혼자) 걷다 ❌. '강아지 산책시키다'는 walk my dog, walk Sue처럼 for 없이 바로 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "I will walk Sue.",
              "ko": "수 산책시킬 거예요.",
              "tip": "같은 walk Sue 패턴이에요. I will walk Sue.(수 산책시킬 거예요.) · I walk my dog twice a day.(하루 두 번 강아지 산책해요.)처럼 항상 for 없이 바로 붙여요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"What is the difference?\"의 뜻은?",
              "ko": "",
              "tip": "채팅에서 'what is diffrenc'라고 차이를 물어보셔서 알려 드린 문장이에요. '차이가 뭐예요?'라는 뜻이에요.",
              "koreanAnswer": "차이가 뭐예요?"
            },
            {
              "en": "What is the difference?",
              "ko": "차이가 뭐예요?",
              "tip": "difference는 명사 '차이'. What is 뒤에는 the difference로 the를 붙여요. '디퍼런스'라고 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "difference",
              "ko": "차이, 차이점",
              "tip": "철자는 d-i-f-f-e-r-e-n-c-e! f가 두 개, e-r-e-n-c-e예요. different(다른)와 헷갈리지 않게! diffrence ❌ · difference ✅",
              "koreanAnswer": ""
            },
            {
              "en": "What is the difference between A and B?",
              "ko": "A와 B의 차이가 뭐예요?",
              "tip": "between A and B를 붙이면 'A와 B의 차이'를 물어요. What is the difference between walk and work?(walk와 work의 차이가 뭐예요?)처럼요.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"아직 수 산책을 안 시켰어요.\"를 바르게 쓴 것은?",
              "options": [
                "I haven't walked Sue yet.",
                "I didn't walk for Sue yet.",
                "I haven't walk Sue yet.",
                "I didn't walked Sue yet."
              ],
              "answer": 0,
              "explain": "'아직 ~하지 않았다'는 haven't + 과거분사 walked! yet은 문장 맨 끝에 와요. walk는 for 없이 바로 Sue를 붙이고, walked는 '웍트'로 읽어요."
            },
            {
              "type": "type",
              "prompt": "\"아직 수 산책을 안 시켰어요.\"를 직접 써 보세요.",
              "ko": "아직 수 산책을 안 시켰어요.",
              "answer": "I haven't walked Sue yet.",
              "accept": [
                "I have not walked Sue yet."
              ],
              "hint": "I haven't walked Sue yet · 5단어",
              "tts": "I haven't walked Sue yet.",
              "tip": "haven't + 과거분사 walked + yet! have 뒤에는 과거분사 walked를 써요. for 없이 walk Sue, yet은 맨 끝!"
            },
            {
              "type": "shadow",
              "en": "I haven't walked Sue yet.",
              "ko": "아직 수 산책을 안 시켰어요.",
              "pron": "haven't는 '해븐트', walked는 '웍트', Sue는 '수', yet은 '옛'. yet은 문장 맨 끝에."
            },
            {
              "type": "choice",
              "prompt": "'아까 수 산책을 안 시켰어요.'(과거의 한 시점)를 바르게 쓴 것은?",
              "options": [
                "I didn't walk Sue.",
                "I didn't walked Sue.",
                "I haven't walk Sue.",
                "I didn't walk for Sue."
              ],
              "answer": 0,
              "explain": "didn't 뒤에는 동사원형 walk! '아까(과거 한 시점) 안 시켰다'는 I didn't walk Sue.예요. '지금까지 쭉 안 했다'는 I haven't walked Sue yet. — yet이 붙으면 haven't + 과거분사!"
            },
            {
              "type": "type",
              "prompt": "\"아까 수 산책을 안 시켰어요.\"를 직접 써 보세요.",
              "ko": "아까 수 산책을 안 시켰어요.",
              "answer": "I didn't walk Sue.",
              "accept": [
                "I did not walk Sue."
              ],
              "hint": "I didn't walk Sue · 4단어",
              "tts": "I didn't walk Sue.",
              "tip": "didn't = did not, 과거의 한 시점! didn't 뒤에는 동사원형 walk를 쓰고 for 없이 바로 Sue!"
            },
            {
              "type": "shadow",
              "en": "I didn't walk Sue.",
              "ko": "아까 수 산책을 안 시켰어요.",
              "pron": "didn't는 '디든트', walk는 '워크', Sue는 '수'. didn't 뒤에는 동사원형 walk."
            },
            {
              "type": "choice",
              "prompt": "'수 산책시켜 줄 수 있어요?'를 바르게 쓴 것은?",
              "options": [
                "Can you walk Sue?",
                "Can you walk for Sue?",
                "Can you walk to Sue?",
                "Can you walking Sue?"
              ],
              "answer": 0,
              "explain": "walk는 '~를 산책시키다'라는 동사라 for 없이 바로 walk Sue! Can you 뒤에는 동사원형 walk예요. walk for Sue는 '수를 위해 혼자 걷다'가 돼요."
            },
            {
              "type": "type",
              "prompt": "\"수 산책시켜 줄 수 있어요?\"를 직접 써 보세요.",
              "ko": "수 산책시켜 줄 수 있어요?",
              "answer": "Can you walk Sue?",
              "accept": [
                "Could you walk Sue?"
              ],
              "hint": "Can you walk Sue · 4단어",
              "tts": "Can you walk Sue?",
              "tip": "walk Sue — walk는 for 없이 바로 강아지 이름을 붙여요. Can you 뒤에는 동사원형 walk!"
            },
            {
              "type": "shadow",
              "en": "Can you walk Sue?",
              "ko": "수 산책시켜 줄 수 있어요?",
              "pron": "Can you는 '캔 유', walk Sue는 '워크 수'로 붙여서. walk는 for 없이 바로!"
            },
            {
              "type": "choice",
              "prompt": "'차이가 뭐예요?'를 바르게 쓴 것은?",
              "options": [
                "What is the difference?",
                "What is the diffrence?",
                "What is the different?",
                "What is difference?"
              ],
              "answer": 0,
              "explain": "difference는 d-i-f-f-e-r-e-n-c-e! f가 두 개예요. '차이'는 명사 difference, What is 뒤에는 the difference예요. 발음은 '디퍼런스'."
            },
            {
              "type": "type",
              "prompt": "\"차이가 뭐예요?\"를 직접 써 보세요.",
              "ko": "차이가 뭐예요?",
              "answer": "What is the difference?",
              "accept": [
                "What's the difference?"
              ],
              "hint": "What is the · 4단어",
              "tts": "What is the difference?",
              "tip": "difference 철자: d-i-f-f-e-r-e-n-c-e. f 두 개, e-r-e-n-c-e! What is the difference? 뒤에는 between A and B를 붙이기도 해요."
            },
            {
              "type": "shadow",
              "en": "What is the difference?",
              "ko": "차이가 뭐예요?",
              "pron": "difference는 '디퍼런스' — d-i-f-f-e-r-e-n-c-e. What is the는 '왓 이즈 더'로 붙여요."
            }
          ]
        },
        {
          "id": "ai-1231-l2",
          "title": "🎭 I got the ick · Do you have delivery? · together",
          "emoji": "🎭",
          "intro": "12월 31일 목요일 오전 채팅과 11분 영어 상황극 3판(연인 싸움 · 시장 불꽃놀이 · 호텔 체크인)에서 나눈 표현 8개를 표현당 딱 3문항으로 가볍게 모았어요. 채팅에서 물어보신 together(We ate lunch together. — to + get + her, 함께), being with(I like being with my friend. — 함께 있는 상태!), 실전 성공한 No hard feelings.(기분 상한 거 없어요 — e 두 개!), 직접 만든 Do you have time tomorrow?(내일 시간 있어요? — Are you free tomorrow?와 같은 뜻!), 상황극에서 고친 I got the ick.(갑자기 정 떨어졌어요 — am 없이, ick은 짧은 '익'!), The words don't come out.(말이 잘 안 나와요 — come over ❌, come out ⭕!), Do you have delivery?(배달 돼요? — Can you delivery service? ❌!) 그리고 I have two suitcases.(캐리어 두 개 있어요 — carrier·trunk 말고 suitcase!). 세 번씩 가볍게 반복할수록 저절로 입에 붙어요. Great job!",
          "phrases": [
            {
              "en": "We ate lunch together.",
              "ko": "우리 같이 점심 먹었어요.",
              "pron": "ate는 '에이트', lunch는 '런치', together는 '투게더' — together는 t-o-g-e-t-h-e-r, 'to + get + her'로 외워요."
            },
            {
              "en": "I like being with my friend.",
              "ko": "친구랑 같이 있는 게 좋아요.",
              "pron": "being은 '비잉', with my friend는 '위드 마이 프렌드' — being with를 '비잉 위드'로 붙여요."
            },
            {
              "en": "No hard feelings.",
              "ko": "기분 상한 거 없어요 / 앙금 없어요.",
              "pron": "No hard feelings는 '노 하드 필링스' — feelings는 f-e-e-l-i-n-g-s, '필링스'로 끝을 살짝 올려요."
            },
            {
              "en": "Do you have time tomorrow?",
              "ko": "내일 시간 있어요?",
              "pron": "Do you have time은 '두 유 해브 타임', tomorrow는 '투마로우' — have time을 '해브 타임'으로 붙여요."
            },
            {
              "en": "I got the ick.",
              "ko": "갑자기 정 떨어졌어요.",
              "pron": "got은 '갓', the ick은 '디 익' — ick은 짧은 '익' 소리예요. egg('에그') 아님!"
            },
            {
              "en": "The words don't come out.",
              "ko": "말이 잘 안 나와요.",
              "pron": "words는 '워즈', don't는 '돈트', come out은 '컴 아웃'으로 붙여요."
            },
            {
              "en": "Do you have delivery?",
              "ko": "배달 돼요?",
              "pron": "Do you have는 '두 유 해브', delivery는 '딜리버리' — de-liv-er-y, '딜리버리'로 붙여요."
            },
            {
              "en": "I have two suitcases.",
              "ko": "캐리어 두 개 있어요.",
              "pron": "suitcases는 '수트케이시즈', two는 '투' — two를 '투'로 가볍게 붙여요."
            }
          ],
          "notes": [
            {
              "en": "\"We ate lunch together.\"의 뜻은?",
              "ko": "",
              "tip": "12월 31일 오전 채팅에서 'togehter' 철자를 물어보셨고, 이어서 'together my friend vs being with friend' 차이도 물어보셨어요. '우리 같이 점심 먹었어요.'라는 뜻이에요.",
              "koreanAnswer": "우리 같이 점심 먹었어요."
            },
            {
              "en": "We ate lunch together.",
              "ko": "우리 같이 점심 먹었어요.",
              "tip": "eat의 과거형은 ate! lunch는 '점심', together는 '함께, 같이'. 행동을 같이할 때는 문장 끝에 together를 혼자 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "together 철자",
              "ko": "함께, 같이",
              "tip": "t-o-g-e-t-h-e-r! to + get + her = together(투게더). t랑 h 자리가 바뀐 togehter ❌ · together ✅",
              "koreanAnswer": ""
            },
            {
              "en": "together my friend",
              "ko": "틀린 말 → together with my friend",
              "tip": "together 뒤엔 사람을 바로 못 붙여요! together my friend ❌ → together with my friend ⭕. '친구와 함께'는 with를 꼭 넣어요. We watched a movie together.처럼 문장 끝에 혼자 쓰는 건 OK!",
              "koreanAnswer": ""
            },
            {
              "en": "\"I like being with my friend.\"의 뜻은?",
              "ko": "",
              "tip": "채팅에서 'being with friend'라고 물어보셨어요. 친구와 함께 있는 것 자체가 좋다는 말이에요. '친구랑 같이 있는 게 좋아요.'라는 뜻이에요.",
              "koreanAnswer": "친구랑 같이 있는 게 좋아요."
            },
            {
              "en": "I like being with my friend.",
              "ko": "친구랑 같이 있는 게 좋아요.",
              "tip": "like 뒤에는 동사원형이 아니라 -ing! being은 be동사에 -ing를 붙인 '~하는 것', with는 '~와 함께'예요.",
              "koreanAnswer": ""
            },
            {
              "en": "being with vs together",
              "ko": "함께 있는 상태 vs 행동을 같이",
              "tip": "행동을 같이할 땐 together(We ate lunch together.), 함께 있는 상태 자체엔 being with(I like being with my friend.). 한 줄 요약: 행동 = together, 상태 = being with!",
              "koreanAnswer": ""
            },
            {
              "en": "being with my friend",
              "ko": "내 친구와 함께 있는 것",
              "tip": "my를 꼭 붙여요! being with friend ❌ → being with my friend ⭕. '내 친구와 함께 있는 것'이라는 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"No hard feelings.\"의 뜻은?",
              "ko": "",
              "tip": "12월 31일 채팅에서 'no hard fellings'라고 직접 써 보셨고, 오전 상황극(연인 싸움)에서도 실전으로 성공한 표현이에요. '기분 상한 거 없어요 / 앙금 없어요'라는 뜻이에요.",
              "koreanAnswer": "기분 상한 거 없어요 / 앙금 없어요."
            },
            {
              "en": "No hard feelings.",
              "ko": "기분 상한 거 없어요 / 앙금 없어요.",
              "tip": "hard feelings는 '상한 감정, 서운한 감정'. No hard feelings.는 '기분 상한 거 없어요, 앙금 없어요'라는 굳어진 표현이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "feelings 철자",
              "ko": "기분, 감정",
              "tip": "f-e-e-l-i-n-g-s! feel + -ing + -s, e가 두 개예요. fellings ❌ · feelings ✅",
              "koreanAnswer": ""
            },
            {
              "en": "No hard feelings. 실전",
              "ko": "상황극에서 써먹은 표현",
              "tip": "연인 싸움 상황극에서 No offense.에 이어 No hard feelings.라고 해서 '기분 상한 거 없어요'를 직접 써먹었어요! no hard feeling(단수) ❌ · feelings(복수) ✅",
              "koreanAnswer": ""
            },
            {
              "en": "\"Do you have time tomorrow?\"의 뜻은?",
              "ko": "",
              "tip": "12월 31일 오전 채팅에서 직접 만들어 보내신 문장이에요. '내일 시간 있어요?'라는 뜻이에요.",
              "koreanAnswer": "내일 시간 있어요?"
            },
            {
              "en": "Do you have time tomorrow?",
              "ko": "내일 시간 있어요?",
              "tip": "have time = 시간이 있다. Do you have time + 언제? → Do you have time tomorrow?(내일 시간 있어요?)",
              "koreanAnswer": ""
            },
            {
              "en": "Are you free tomorrow?",
              "ko": "같은 뜻이에요 — 내일 시간 있어요?",
              "tip": "Are you free tomorrow?도 '내일 시간 있어요?'라는 똑같은 뜻! 채팅에서 Do you have time tomorrow?와 Are you free tomorrow?를 둘 다 완벽하게 만들어 보셨어요.",
              "koreanAnswer": ""
            },
            {
              "en": "tomorrow 철자",
              "ko": "내일",
              "tip": "t-o-m-o-r-r-o-w — m 하나, r 두 개! tomorrow는 '투마로우'로 읽어요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I got the ick.\"의 뜻은?",
              "ko": "",
              "tip": "12월 31일 오전 상황극(연인 싸움)에서 직접 꺼낸 표현이에요. '갑자기 정 떨어졌어요'라는 뜻이에요.",
              "koreanAnswer": "갑자기 정 떨어졌어요."
            },
            {
              "en": "I got the ick.",
              "ko": "갑자기 정 떨어졌어요.",
              "tip": "get the ick = 갑자기 정이 뚝 떨어지다. 과거라서 get → got! I got the ick.이라고 해요.",
              "koreanAnswer": ""
            },
            {
              "en": "I'm got the ick.",
              "ko": "틀린 말 → I got the ick.",
              "tip": "상황극에서 I'm got the ick.이라고 하셨어요. am을 빼고 I got the ick.! got은 이미 동사라서 am이 필요 없어요. I got the ick. ✅ · I'm got the ick. ❌",
              "koreanAnswer": ""
            },
            {
              "en": "ick vs egg",
              "ko": "익 vs 에그 — short i",
              "tip": "ick은 짧은 '익' 소리! 상황극에서 I got the egg.라고 하셔서 알려 드렸어요. egg는 음식 '계란', the ick은 '정 떨어짐'이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"The words don't come out.\"의 뜻은?",
              "ko": "",
              "tip": "12월 31일 오전 상황극에서 'The words don't come over.'라고 하셔서 come out으로 고쳐 드린 문장이에요. '말이 잘 안 나와요'라는 뜻이에요.",
              "koreanAnswer": "말이 잘 안 나와요."
            },
            {
              "en": "The words don't come out.",
              "ko": "말이 잘 안 나와요.",
              "tip": "주어는 내가 아니라 말(the words)! 말이 밖으로 나온다 = come out. don't come out으로 부정해요.",
              "koreanAnswer": ""
            },
            {
              "en": "come out vs come over",
              "ko": "밖으로 나오다 vs 건너오다",
              "tip": "come out = (말이) 밖으로 나오다 ⭕ · come over = (남의 집·이쪽으로) 건너오다 ❌. 상황극에서 come over라고 하셔서 come out으로 고쳤어요!",
              "koreanAnswer": ""
            },
            {
              "en": "The words",
              "ko": "복수 주어라 don't",
              "tip": "words가 복수라서 don't! word(한 단어) 하나가 아니라 말 전체를 words로 써요. The words don't come out. — '말이 잘 안 나와요.'",
              "koreanAnswer": ""
            },
            {
              "en": "\"Do you have delivery?\"의 뜻은?",
              "ko": "",
              "tip": "12월 31일 오전 상황극(시장에서 불꽃놀이 사기)에서 'Can you delivery service?'라고 하셔서 알려 드린 문장이에요. '배달 돼요?'라는 뜻이에요.",
              "koreanAnswer": "배달 돼요?"
            },
            {
              "en": "Do you have delivery?",
              "ko": "배달 돼요?",
              "tip": "delivery는 명사 '배달'. '배달 돼요?'는 Do you have delivery? — 상황극에서 바로 고쳐 말하기 성공!",
              "koreanAnswer": ""
            },
            {
              "en": "Can you delivery service?",
              "ko": "틀린 말 → Do you have delivery?",
              "tip": "delivery는 명사라서 can you 뒤에 동사처럼 못 와요. Can you delivery service? ❌ → Do you have delivery? ⭕ ('배달 되나요?')",
              "koreanAnswer": ""
            },
            {
              "en": "I'll take them.",
              "ko": "이걸로 할게요",
              "tip": "상황극에서 I get this.라고 하신 걸 I'll take them.(이걸로 할게요)으로 알려 드렸어요. 물건이 여러 개면 them! 하나면 I'll take it.",
              "koreanAnswer": ""
            },
            {
              "en": "\"I have two suitcases.\"의 뜻은?",
              "ko": "",
              "tip": "12월 31일 오전 상황극(호텔 체크인)에서 carrier, trunk라고 하셔서 suitcase로 알려 드린 문장이에요. '캐리어 두 개 있어요'라는 뜻이에요.",
              "koreanAnswer": "캐리어 두 개 있어요."
            },
            {
              "en": "I have two suitcases.",
              "ko": "캐리어 두 개 있어요.",
              "tip": "여행용 캐리어는 suitcase! 하나는 suitcase, 두 개면 복수 s를 붙여 suitcases. two에는 복수! I have two suitcases.",
              "koreanAnswer": ""
            },
            {
              "en": "carrier vs suitcase",
              "ko": "콩글리시 → suitcase",
              "tip": "한국어 '캐리어'를 그대로 carrier라고 하면 '운반하는 사람·운송사'라는 뜻이 돼요. 상황극에서 trunk는 '자동차 트렁크'! 여행 가방은 suitcase ✅",
              "koreanAnswer": ""
            },
            {
              "en": "two suitcases",
              "ko": "캐리어 두 개",
              "tip": "two 뒤에는 꼭 복수! two suitcase ❌ → two suitcases ⭕. 호텔 체크인에서 I have two suitcases.라고 말하면 돼요.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"우리 같이 점심 먹었어요.\"를 바르게 쓴 것은?",
              "options": [
                "We ate lunch together.",
                "We ate lunch together my friend.",
                "We eat lunch together.",
                "We ate lunch to get her."
              ],
              "answer": 0,
              "explain": "eat의 과거형은 ate! 행동을 같이할 땐 문장 끝에 together를 혼자 써요. together 뒤에 사람을 바로 붙이려면 together with my friend처럼 with를 넣어요."
            },
            {
              "type": "type",
              "prompt": "\"우리 같이 점심 먹었어요.\"를 직접 써 보세요.",
              "ko": "우리 같이 점심 먹었어요.",
              "answer": "We ate lunch together.",
              "hint": "We ate lunch together · 4단어",
              "tts": "We ate lunch together.",
              "tip": "eat → ate(과거형)! lunch는 '점심', together는 '함께' — 문장 끝에 together!"
            },
            {
              "type": "shadow",
              "en": "We ate lunch together.",
              "ko": "우리 같이 점심 먹었어요.",
              "pron": "ate는 '에이트', lunch는 '런치', together는 '투게더' — together는 t-o-g-e-t-h-e-r, 'to + get + her'로 외워요."
            },
            {
              "type": "choice",
              "prompt": "\"친구랑 같이 있는 게 좋아요.\"를 바르게 쓴 것은?",
              "options": [
                "I like being with my friend.",
                "I like being with friend.",
                "I like being together my friend.",
                "I like be with my friend."
              ],
              "answer": 0,
              "explain": "like 뒤에는 -ing 모양 being! 함께 있는 상태라 being with my friend, my를 꼭 붙여요."
            },
            {
              "type": "type",
              "prompt": "\"친구랑 같이 있는 게 좋아요.\"를 직접 써 보세요.",
              "ko": "친구랑 같이 있는 게 좋아요.",
              "answer": "I like being with my friend.",
              "hint": "I like being with my friend · 6단어",
              "tts": "I like being with my friend.",
              "tip": "like 뒤엔 being(-ing)! with my friend — my 꼭 붙이기!"
            },
            {
              "type": "shadow",
              "en": "I like being with my friend.",
              "ko": "친구랑 같이 있는 게 좋아요.",
              "pron": "being은 '비잉', with my friend는 '위드 마이 프렌드' — being with를 '비잉 위드'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"기분 상한 거 없어요.\"에 해당하는 표현은?",
              "options": [
                "No hard feelings.",
                "No hard feeling.",
                "No hard fellings.",
                "Not hard feelings."
              ],
              "answer": 0,
              "explain": "feelings는 f-e-e-l-i-n-g-s — e 두 개! No hard feelings.처럼 feelings를 복수로 써요."
            },
            {
              "type": "type",
              "prompt": "\"기분 상한 거 없어요.\"를 직접 써 보세요.",
              "ko": "기분 상한 거 없어요.",
              "answer": "No hard feelings.",
              "hint": "No hard feelings · 3단어",
              "tts": "No hard feelings.",
              "tip": "f-e-e-l-i-n-g-s! e 두 개, 끝에 s를 꼭!"
            },
            {
              "type": "shadow",
              "en": "No hard feelings.",
              "ko": "기분 상한 거 없어요 / 앙금 없어요.",
              "pron": "No hard feelings는 '노 하드 필링스' — feelings는 f-e-e-l-i-n-g-s, '필링스'로 끝을 살짝 올려요."
            },
            {
              "type": "choice",
              "prompt": "\"내일 시간 있어요?\"를 바르게 쓴 것은?",
              "options": [
                "Do you have time tomorrow?",
                "Do you has time tomorrow?",
                "You have time tomorrow?",
                "Do you have time yesterday?"
              ],
              "answer": 0,
              "explain": "Do you + 동사원형 have + time + tomorrow! have time = 시간이 있다. Are you free tomorrow?도 같은 뜻이에요."
            },
            {
              "type": "type",
              "prompt": "\"내일 시간 있어요?\"를 직접 써 보세요.",
              "ko": "내일 시간 있어요?",
              "answer": "Do you have time tomorrow?",
              "accept": [
                "Have you got time tomorrow?",
                "Are you free tomorrow?"
              ],
              "hint": "Do you have time · 5단어",
              "tts": "Do you have time tomorrow?",
              "tip": "have time = 시간이 있다! Do you have time + tomorrow. Are you free tomorrow?도 같은 뜻!"
            },
            {
              "type": "shadow",
              "en": "Do you have time tomorrow?",
              "ko": "내일 시간 있어요?",
              "pron": "Do you have time은 '두 유 해브 타임', tomorrow는 '투마로우' — have time을 '해브 타임'으로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"갑자기 정 떨어졌어요.\"를 바르게 쓴 것은?",
              "options": [
                "I got the ick.",
                "I'm got the ick.",
                "I got the egg.",
                "I got the sick."
              ],
              "answer": 0,
              "explain": "am 없이 I got the ick.! got은 이미 동사, ick은 짧은 '익' 소리예요. egg(계란)도 sick(아픈)도 아니에요."
            },
            {
              "type": "type",
              "prompt": "\"갑자기 정 떨어졌어요.\"를 직접 써 보세요.",
              "ko": "갑자기 정 떨어졌어요.",
              "answer": "I got the ick.",
              "hint": "I got the ick · 4단어",
              "tts": "I got the ick.",
              "tip": "get → got(과거형)! am을 붙이지 않아요. ick은 짧은 '익' 소리!"
            },
            {
              "type": "shadow",
              "en": "I got the ick.",
              "ko": "갑자기 정 떨어졌어요.",
              "pron": "got은 '갓', the ick은 '디 익' — ick은 짧은 '익' 소리예요. egg('에그') 아님!"
            },
            {
              "type": "choice",
              "prompt": "\"말이 잘 안 나와요.\"를 바르게 쓴 것은?",
              "options": [
                "The words don't come out.",
                "The words don't come over.",
                "The word don't come out.",
                "The words doesn't come out."
              ],
              "answer": 0,
              "explain": "말이 밖으로 나온다 = come out! come over ❌. words가 복수라서 don't예요."
            },
            {
              "type": "type",
              "prompt": "\"말이 잘 안 나와요.\"를 직접 써 보세요.",
              "ko": "말이 잘 안 나와요.",
              "answer": "The words don't come out.",
              "accept": [
                "The words do not come out."
              ],
              "hint": "The words don't come out · 5단어",
              "tts": "The words don't come out.",
              "tip": "주어는 말(the words)! 복수라서 don't, 밖으로 나오는 건 come out!"
            },
            {
              "type": "shadow",
              "en": "The words don't come out.",
              "ko": "말이 잘 안 나와요.",
              "pron": "words는 '워즈', don't는 '돈트', come out은 '컴 아웃'으로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"배달 돼요?\"를 바르게 쓴 것은?",
              "options": [
                "Do you have delivery?",
                "Can you delivery service?",
                "Do you have deliver?",
                "Are you have delivery?"
              ],
              "answer": 0,
              "explain": "delivery는 명사라서 Do you have delivery?처럼 have 뒤에! Can you delivery service? ❌"
            },
            {
              "type": "type",
              "prompt": "\"배달 돼요?\"를 직접 써 보세요.",
              "ko": "배달 돼요?",
              "answer": "Do you have delivery?",
              "accept": [
                "Do you deliver?"
              ],
              "hint": "Do you have · 4단어",
              "tts": "Do you have delivery?",
              "tip": "delivery는 명사! Do you have delivery? — Can you delivery service? ❌"
            },
            {
              "type": "shadow",
              "en": "Do you have delivery?",
              "ko": "배달 돼요?",
              "pron": "Do you have는 '두 유 해브', delivery는 '딜리버리' — de-liv-er-y, '딜리버리'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"캐리어 두 개 있어요.\"를 바르게 쓴 것은?",
              "options": [
                "I have two suitcases.",
                "I have two suitcase.",
                "I have two carriers.",
                "I have two trunks."
              ],
              "answer": 0,
              "explain": "여행용 캐리어는 suitcase! two 뒤에는 복수라서 suitcases예요. carrier는 '운반하는 사람', trunk는 '자동차 트렁크'!"
            },
            {
              "type": "type",
              "prompt": "\"캐리어 두 개 있어요.\"를 직접 써 보세요.",
              "ko": "캐리어 두 개 있어요.",
              "answer": "I have two suitcases.",
              "hint": "I have two suitcases · 4단어",
              "tts": "I have two suitcases.",
              "tip": "two 뒤에는 복수 suitcases! carrier·trunk 말고 suitcase!"
            },
            {
              "type": "shadow",
              "en": "I have two suitcases.",
              "ko": "캐리어 두 개 있어요.",
              "pron": "suitcases는 '수트케이시즈', two는 '투' — two를 '투'로 가볍게 붙여요."
            }
          ]
        }
      ]
    },
    {
      "id": "ai-0102",
      "date": "2027-01-02",
      "title": "1월 2일 · I had tteokguk · In my case · It was very nice · How was the tteokguk? · You always make me upset · Don't talk while I'm talking. · How do you know?",
      "subtitle": "I had tteokguk. · In my case, my husband made tteokguk. · It was very nice. · How was the tteokguk? · You always make me upset. · Don't talk while I'm talking. · How do you know?",
      "emoji": "🍲",
      "color": "teal",
      "custom": true,
      "lessons": [
        {
          "id": "ai-0102-l1",
          "title": "🍲 I had tteokguk · In my case · How was the tteokguk?",
          "emoji": "🍲",
          "intro": "1월 2일 토요일 오후 4시 9분 실시간 영어 통화에서 오늘 먹은 떡국 이야기로 나눈 표현 7개를 표현당 딱 3문항으로 가볍게 모았어요. ① I had tteokguk.(떡국을 먹었어요. — eat의 과거 had!) ② In my case, my husband made tteokguk.(저의 경우에는 남편이 떡국을 만들었어요. — '나의 경우에는' In my case, / For me,!) ③ It was very nice.(정말 맛있었어요. — 과거니까 is → was!) ④ How was the tteokguk?(떡국 어땠어요? — How was tteokguk taste? 교정!) ⑤ You always make me upset.(넌 항상 나를 화나게 해. — make + 사람 + 감정 형용사!) ⑥ Don't talk while I'm talking.(내가 말할 때는 말하지 마. — when I'm talking도 OK!) ⑦ How do you know?(어떻게 알아요?). 세 번씩 가볍게 반복할수록 저절로 입에 붙어요. Great job!",
          "phrases": [
            {
              "en": "I had tteokguk.",
              "ko": "떡국을 먹었어요.",
              "pron": "had는 '해드', tteokguk은 '떡국'. rice cake soup는 '라이스 케이크 수프' — 한국 음식 이름 tteokguk은 그대로 써요."
            },
            {
              "en": "In my case, my husband made tteokguk.",
              "ko": "저의 경우에는 남편이 떡국을 만들었어요.",
              "pron": "In my case는 '인 마이 케이스', made는 '메이드', tteokguk은 '떡국' — In my case 뒤에 짧게 쉼표!"
            },
            {
              "en": "It was very nice.",
              "ko": "정말 맛있었어요.",
              "pron": "was는 '워즈', very는 '베리', nice는 '나이스' — It was를 '잇 워즈'로 붙여요."
            },
            {
              "en": "How was the tteokguk?",
              "ko": "떡국 어땠어요?",
              "pron": "How was the는 '하우 워즈 더', tteokguk은 '떡국' — How was the를 '하우 워즈 더'로 붙여요."
            },
            {
              "en": "You always make me upset.",
              "ko": "넌 항상 나를 화나게 해.",
              "pron": "always는 '올웨이즈', make는 '메이크', upset은 '업셋' — always를 make 앞에!"
            },
            {
              "en": "Don't talk while I'm talking.",
              "ko": "내가 말할 때는 말하지 마.",
              "pron": "Don't는 '돈트', talk는 '톡', while I'm talking은 '와일 아임 토킹' — while과 when 둘 다 돼요."
            },
            {
              "en": "How do you know?",
              "ko": "어떻게 알아요?",
              "pron": "How do you는 '하우 두 유', know는 '노우' — know의 k는 소리 나지 않아요!"
            }
          ],
          "notes": [
            {
              "en": "\"I had tteokguk.\"의 뜻은?",
              "ko": "",
              "tip": "1월 2일 오후 실시간 통화에서 오늘 먹은 걸 말할 때 직접 만든 문장이에요. \"떡국을 먹었어요.\"라는 뜻이에요.",
              "koreanAnswer": "떡국을 먹었어요."
            },
            {
              "en": "I had tteokguk.",
              "ko": "떡국을 먹었어요.",
              "tip": "과거에 먹은 거라 eat의 과거형 had를 써요! eat – ate – eaten도 있지만 일상 대화에서 '먹었다'는 I had가 아주 자연스러워요.",
              "koreanAnswer": ""
            },
            {
              "en": "eat → had",
              "ko": "먹었다 (일상 표현)",
              "tip": "I had breakfast.(아침 먹었어요.) · I had lunch.(점심 먹었어요.) · I had tteokguk.(떡국을 먹었어요.)처럼 끼니·음식을 먹었다고 할 때 had를 많이 써요. I have tteokguk.은 '지금 떡국을 갖고 있어요'가 돼서 과거 이야기와 안 맞아요!",
              "koreanAnswer": ""
            },
            {
              "en": "tteokguk = rice cake soup",
              "ko": "떡국",
              "tip": "떡국은 영어로 풀어서 rice cake soup(라이스 케이크 수프)라고 해요. tteokguk은 한국 음식 이름이라 그대로 써도 통해요!",
              "koreanAnswer": ""
            },
            {
              "en": "\"In my case, my husband made tteokguk.\"의 뜻은?",
              "ko": "",
              "tip": "1월 2일 오후 실시간 통화에서 '나의 경우에는'을 영어로 물어보신 뒤 직접 완성한 문장이에요. \"저의 경우에는 남편이 떡국을 만들었어요.\"라는 뜻이에요.",
              "koreanAnswer": "저의 경우에는 남편이 떡국을 만들었어요."
            },
            {
              "en": "In my case, my husband made tteokguk.",
              "ko": "저의 경우에는 남편이 떡국을 만들었어요.",
              "tip": "'나의 경우에는'은 In my case, 또는 For me,! 통화에서 In my case를 골라 문장 앞에 붙였어요. 만든 건 과거라 make → made!",
              "koreanAnswer": ""
            },
            {
              "en": "In my case, vs For me,",
              "ko": "나의 경우에는 / 나는",
              "tip": "둘 다 '나의 경우에는'이라는 뜻으로 문장 앞에 써요. In my case, my husband made tteokguk. · For me, my husband made tteokguk. 둘 다 자연스러워요. on my case ❌!",
              "koreanAnswer": ""
            },
            {
              "en": "make → made",
              "ko": "만들었다 (과거형)",
              "tip": "make의 과거형은 made! My husband made tteokguk.(남편이 떡국을 만들었어요.) 지금 만드는 중이면 is making, 만들 거면 will make예요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"It was very nice.\"의 뜻은?",
              "ko": "",
              "tip": "1월 2일 오후 실시간 통화에서 떡국 맛을 말할 때 \"it's very nice\"라고 하셔서 과거 was로 고친 문장이에요. \"정말 맛있었어요.\"라는 뜻이에요.",
              "koreanAnswer": "정말 맛있었어요."
            },
            {
              "en": "It was very nice.",
              "ko": "정말 맛있었어요.",
              "tip": "이미 먹은 떡국 이야기라 과거 was를 써요! It is very nice.는 '지금 정말 좋아요'라는 뜻이라 먹었을 때의 느낌을 말할 땐 It was very nice.예요.",
              "koreanAnswer": ""
            },
            {
              "en": "is → was",
              "ko": "현재 vs 과거",
              "tip": "be동사 과거는 am·is → was, are → were! It's very nice. ❌ → It was very nice. ⭕처럼 이미 지나간 일은 was로 말해요.",
              "koreanAnswer": ""
            },
            {
              "en": "very nice vs very nicely",
              "ko": "매우 좋은 vs 매우 잘",
              "tip": "nice는 형용사라 It was very nice.처럼 be동사 뒤에 그대로 써요. nicely는 부사라 '아주 잘'이라는 뜻이 돼요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"How was the tteokguk?\"의 뜻은?",
              "ko": "",
              "tip": "1월 2일 오후 실시간 통화에서 시중이에게 질문할 차례에 직접 떡국 맛을 물어본 문장이에요. \"떡국 어땠어요?\"라는 뜻이에요.",
              "koreanAnswer": "떡국 어땠어요?"
            },
            {
              "en": "How was the tteokguk?",
              "ko": "떡국 어땠어요?",
              "tip": "음식 맛을 물을 때는 How was the ~?라고 해요. taste를 붙이지 않아요! How was tteokguk taste? ❌ → How was the tteokguk? ⭕. 이미 먹은 거라 was!",
              "koreanAnswer": ""
            },
            {
              "en": "How was + 음식?",
              "ko": "~ 어땠어요?",
              "tip": "How was the tteokguk?(떡국 어땠어요?) · How was the soup?(수프 어땠어요?) · How was the weather?(날씨 어땠어요?)처럼 How was the + 명사로 물어요.",
              "koreanAnswer": ""
            },
            {
              "en": "How did the tteokguk taste?",
              "ko": "떡국 맛이 어땠어요?",
              "tip": "taste를 동사로 쓰고 싶으면 How did the tteokguk taste?라고 해요. 이때는 did가 과거를 맡아서 taste는 동사원형! How was the tteokguk?도 같은 뜻이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "\"You always make me upset.\"의 뜻은?",
              "ko": "",
              "tip": "1월 2일 오후 실시간 통화에서 \"네가 나 열받게 한다고\"를 영어로 어떻게 말하는지 물어보셔서 알게 된 표현이에요. \"넌 항상 나를 화나게 해.\"라는 뜻이에요.",
              "koreanAnswer": "넌 항상 나를 화나게 해."
            },
            {
              "en": "You always make me upset.",
              "ko": "넌 항상 나를 화나게 해.",
              "tip": "make + 사람 + 감정 형용사! make me upset = 나를 화나게 하다. always(항상)는 보통 동사 make 앞에 와요. You make me always upset. ❌",
              "koreanAnswer": ""
            },
            {
              "en": "make + 사람 + 형용사",
              "ko": "사람을 ~하게 하다",
              "tip": "You make me happy.(넌 나를 행복하게 해.) · Sad movies make me cry.(슬픈 영화는 나를 울려요.) · You make me upset.(넌 나를 화나게 해.)처럼 make 뒤에 사람, 그다음 감정을 써요.",
              "koreanAnswer": ""
            },
            {
              "en": "always의 위치",
              "ko": "보통 일반동사 앞",
              "tip": "I always walk Sue.(난 항상 수를 산책시켜.) · You always make me upset.(넌 항상 나를 화나게 해.)처럼 always는 보통 일반동사 앞에 와요. be동사와 함께면 be동사 뒤(You are always late.)예요!",
              "koreanAnswer": ""
            },
            {
              "en": "\"Don't talk while I'm talking.\"의 뜻은?",
              "ko": "",
              "tip": "1월 2일 오후 실시간 통화에서 \"내가 말할 때는 말하지 마\"를 영어로 물어보셔서 알게 된 문장이에요. \"내가 말할 때는 말하지 마.\"라는 뜻이에요.",
              "koreanAnswer": "내가 말할 때는 말하지 마."
            },
            {
              "en": "Don't talk while I'm talking.",
              "ko": "내가 말할 때는 말하지 마.",
              "tip": "Don't + 동사원형 talk로 부정 명령문! while I'm talking = 내가 말하고 있는 동안. I'm talking은 I am talking을 줄인 말이에요.",
              "koreanAnswer": ""
            },
            {
              "en": "while vs when",
              "ko": "~하는 동안 / ~할 때",
              "tip": "Don't talk while I'm talking.과 Don't talk when I'm talking. 둘 다 맞아요! 통화에서 while과 when을 모두 말해 보셨어요.",
              "koreanAnswer": ""
            },
            {
              "en": "while I'm talking vs while I talking",
              "ko": "be동사 빼먹지 않기",
              "tip": "'내가 말할 때'는 I'm talking처럼 am을 꼭 넣어요. I talking ❌ · I'm talking ⭕. Don't talk while I'm talking.처럼 while 뒤에도 주어 + be동사 + -ing!",
              "koreanAnswer": ""
            },
            {
              "en": "\"How do you know?\"의 뜻은?",
              "ko": "",
              "tip": "1월 2일 오후 실시간 통화에서 시중이에게 '어떻게 알아?'라고 직접 물어보셨던 질문이에요. \"어떻게 알아요?\"라는 뜻이에요.",
              "koreanAnswer": "어떻게 알아요?"
            },
            {
              "en": "How do you know?",
              "ko": "어떻게 알아요?",
              "tip": "How + do + you + 동사원형 know! 의문문이라 do를 넣어요. How you know? ❌ · How do you know? ⭕",
              "koreanAnswer": ""
            },
            {
              "en": "know = 알다",
              "ko": "발음 '노우'",
              "tip": "know의 k는 소리 나지 않아요! '노우'로 읽어요. I know.(알아요.) · I don't know.(몰라요.) · How do you know?(어떻게 알아요?)",
              "koreanAnswer": ""
            },
            {
              "en": "How do you know?",
              "ko": "이렇게도 대답해요",
              "tip": "\"어떻게 알아요?\"라고 물으면 I know from books and stories.(책과 이야기에서 알아요.)처럼 from을 써서 어디서 알았는지 말할 수 있어요.",
              "koreanAnswer": ""
            }
          ],
          "questions": [
            {
              "type": "choice",
              "prompt": "\"떡국을 먹었어요.\"를 바르게 쓴 것은?",
              "options": [
                "I had tteokguk.",
                "I have tteokguk.",
                "I did had tteokguk.",
                "I am had tteokguk."
              ],
              "answer": 0,
              "explain": "먹은 건 과거라 eat의 과거형 had를 써요! I have tteokguk.은 '떡국을 갖고 있어요'라는 현재 뜻이 되고, did 뒤에는 동사원형만 와요."
            },
            {
              "type": "type",
              "prompt": "\"떡국을 먹었어요.\"를 직접 써 보세요.",
              "ko": "떡국을 먹었어요.",
              "answer": "I had tteokguk.",
              "accept": [
                "I ate tteokguk.",
                "I had rice cake soup.",
                "I ate rice cake soup."
              ],
              "hint": "I had tteokguk · 3단어",
              "tts": "I had tteokguk.",
              "tip": "eat의 과거 had! '떡국'은 tteokguk 그대로, rice cake soup라고도 해요."
            },
            {
              "type": "shadow",
              "en": "I had tteokguk.",
              "ko": "떡국을 먹었어요.",
              "pron": "had는 '해드', tteokguk은 '떡국'. rice cake soup는 '라이스 케이크 수프' — 한국 음식 이름 tteokguk은 그대로 써요."
            },
            {
              "type": "choice",
              "prompt": "\"저의 경우에는 남편이 떡국을 만들었어요.\"를 바르게 쓴 것은?",
              "options": [
                "In my case, my husband made tteokguk.",
                "On my case, my husband made tteokguk.",
                "In my case, my husband make tteokguk.",
                "In my case, my husband did made tteokguk."
              ],
              "answer": 0,
              "explain": "'나의 경우에는'은 In my case, (또는 For me,)! on my case ❌. 이미 만든 과거라 make의 과거형 made를 써요."
            },
            {
              "type": "type",
              "prompt": "\"저의 경우에는 남편이 떡국을 만들었어요.\"를 직접 써 보세요.",
              "ko": "저의 경우에는 남편이 떡국을 만들었어요.",
              "answer": "In my case, my husband made tteokguk.",
              "accept": [
                "For me, my husband made tteokguk."
              ],
              "hint": "In my case, my husband made tteokguk · 7단어",
              "tts": "In my case, my husband made tteokguk.",
              "tip": "In my case,(For me,) + my husband + made(과거형) + tteokguk!"
            },
            {
              "type": "shadow",
              "en": "In my case, my husband made tteokguk.",
              "ko": "저의 경우에는 남편이 떡국을 만들었어요.",
              "pron": "In my case는 '인 마이 케이스', made는 '메이드', tteokguk은 '떡국' — In my case 뒤에 짧게 쉼표!"
            },
            {
              "type": "choice",
              "prompt": "\"정말 맛있었어요.\"를 바르게 쓴 것은?",
              "options": [
                "It was very nice.",
                "It is very nice.",
                "It were very nice.",
                "It was very nicely."
              ],
              "answer": 0,
              "explain": "과거에 먹은 떡국 이야기라 is → was! it은 단수라 were ❌. nice는 형용사라 nicely ❌."
            },
            {
              "type": "type",
              "prompt": "\"정말 맛있었어요.\"를 직접 써 보세요.",
              "ko": "정말 맛있었어요.",
              "answer": "It was very nice.",
              "accept": [
                "It was really nice.",
                "It was very good."
              ],
              "hint": "It was very nice · 4단어",
              "tts": "It was very nice.",
              "tip": "과거니까 was! nice는 형용사, nicely(부사) 아님!"
            },
            {
              "type": "shadow",
              "en": "It was very nice.",
              "ko": "정말 맛있었어요.",
              "pron": "was는 '워즈', very는 '베리', nice는 '나이스' — It was를 '잇 워즈'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"떡국 어땠어요?\"를 바르게 쓴 것은?",
              "options": [
                "How was the tteokguk?",
                "How was tteokguk taste?",
                "How is the tteokguk?",
                "How the tteokguk was?"
              ],
              "answer": 0,
              "explain": "음식 맛을 물으면 How was the ~? 예요. taste를 붙이지 않아요! 이미 먹은 거라 is가 아니라 was, 그리고 the tteokguk!"
            },
            {
              "type": "type",
              "prompt": "\"떡국 어땠어요?\"를 직접 써 보세요.",
              "ko": "떡국 어땠어요?",
              "answer": "How was the tteokguk?",
              "accept": [
                "How did the tteokguk taste?"
              ],
              "hint": "How was the tteokguk · 4단어",
              "tts": "How was the tteokguk?",
              "tip": "How was the + 음식! taste 붙이지 말고, was와 the를 꼭!"
            },
            {
              "type": "shadow",
              "en": "How was the tteokguk?",
              "ko": "떡국 어땠어요?",
              "pron": "How was the는 '하우 워즈 더', tteokguk은 '떡국' — How was the를 '하우 워즈 더'로 붙여요."
            },
            {
              "type": "choice",
              "prompt": "\"넌 항상 나를 화나게 해.\"를 바르게 쓴 것은?",
              "options": [
                "You always make me upset.",
                "You make me always upset.",
                "You are always make me upset.",
                "You always make me upsetting."
              ],
              "answer": 0,
              "explain": "make + 사람 + 감정 형용사(happy, mad, upset)! always는 일반동사 make 앞에 와요. are는 필요 없어요."
            },
            {
              "type": "type",
              "prompt": "\"넌 항상 나를 화나게 해.\"를 직접 써 보세요.",
              "ko": "넌 항상 나를 화나게 해.",
              "answer": "You always make me upset.",
              "hint": "You always make me upset · 5단어",
              "tts": "You always make me upset.",
              "tip": "You + always + make + me + upset! always는 make 앞, upset은 형용사!"
            },
            {
              "type": "shadow",
              "en": "You always make me upset.",
              "ko": "넌 항상 나를 화나게 해.",
              "pron": "always는 '올웨이즈', make는 '메이크', upset은 '업셋' — always를 make 앞에!"
            },
            {
              "type": "choice",
              "prompt": "\"내가 말할 때는 말하지 마.\"를 바르게 쓴 것은?",
              "options": [
                "Don't talk while I'm talking.",
                "Don't talk while I talking.",
                "Don't talk when I'm talk.",
                "Not talk while I'm talking."
              ],
              "answer": 0,
              "explain": "부정 명령문은 Don't + 동사원형 talk! while(또는 when) 뒤에는 주어 + be동사 + -ing: I'm talking. Not talk ❌ → Don't talk ⭕."
            },
            {
              "type": "type",
              "prompt": "\"내가 말할 때는 말하지 마.\"를 직접 써 보세요.",
              "ko": "내가 말할 때는 말하지 마.",
              "answer": "Don't talk while I'm talking.",
              "accept": [
                "Don't talk when I'm talking."
              ],
              "hint": "Don't talk while I'm talking · 5단어",
              "tts": "Don't talk while I'm talking.",
              "tip": "Don't + talk, while(또는 when) + I'm talking! am을 빼먹지 마세요."
            },
            {
              "type": "shadow",
              "en": "Don't talk while I'm talking.",
              "ko": "내가 말할 때는 말하지 마.",
              "pron": "Don't는 '돈트', talk는 '톡', while I'm talking은 '와일 아임 토킹' — while과 when 둘 다 돼요."
            },
            {
              "type": "choice",
              "prompt": "\"어떻게 알아요?\"를 바르게 쓴 것은?",
              "options": [
                "How do you know?",
                "How you know?",
                "How do you knows?",
                "How are you know?"
              ],
              "answer": 0,
              "explain": "How + do + you + 동사원형 know! 의문문이라 do가 필요하고, do 뒤에는 항상 동사원형이에요."
            },
            {
              "type": "type",
              "prompt": "\"어떻게 알아요?\"를 직접 써 보세요.",
              "ko": "어떻게 알아요?",
              "answer": "How do you know?",
              "hint": "How do you know · 4단어",
              "tts": "How do you know?",
              "tip": "How do you + 동사원형 know! k는 소리 나지 않아 '노우'!"
            },
            {
              "type": "shadow",
              "en": "How do you know?",
              "ko": "어떻게 알아요?",
              "pron": "How do you는 '하우 두 유', know는 '노우' — know의 k는 소리 나지 않아요!"
            }
          ]
        }
      ]
    }
  ];
})(window);
