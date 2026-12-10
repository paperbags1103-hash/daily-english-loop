/* 오늘의 회화 — 앱에 직접 담아 두는 맞춤 유닛
 * 복사·붙여넣기 없이 학습 트리(✨ 내 맞춤 레슨)에 나타납니다.
 * app.js의 seedLessonsFromApp()이 처음 한 번만 state.customUnits에 넣습니다.
 */
(function (global) {
  global.DL_APP_UNITS = [
    {
      id: 'ai-1206-easy',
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
  ];
})(window);
