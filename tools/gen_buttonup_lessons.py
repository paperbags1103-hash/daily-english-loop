#!/usr/bin/env python3
"""버튼업 잉글리시(Buttonup English)의 '원어민이 자주 쓰는 영어회화 패턴'을
듀오링고형 레슨 문항으로 옮긴다.

  입력  이 파일 안의 PATTERN_SPECS (채널 쇼츠 제목에서 확인한 패턴 32개)
  출력  buttonup-lessons.js   DL_BUTTONUP_LESSONS(32레슨) + DL_BUTTONUP_UNITS(6유닛)

문항 유형은 앱의 기존 퀴즈 엔진과 같다.
  assemble 단어 조립 · choice 4지선다 · blank 빈칸 · listen 듣기 · shadow 따라 말하기

레슨 1개 = 6문항
  ① 첫 문장 듣기 → ② 둘째 문장 조립 → ③ 빈칸 → ④ 셋째 문장 조립
  → ⑤ 첫 문장 따라 말하기 → ⑥ 장면에 맞는 문장 고르기

사용법
  python3 tools/gen_buttonup_lessons.py           # buttonup-lessons.js 다시 쓰기
  python3 tools/gen_buttonup_lessons.py --check   # 어긋나면 종료 코드 1
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'buttonup-lessons.js')
VERSION = 'v2.5.0'

# ---------------------------------------------------------------- 유닛
UNITS = [
    {'id': 'bu1', 'emoji': '🧾', 'title': '① 요청의 기본',
     'desc': 'Can I get · Do you have · I\'ll have · I\'m here to · Can I'},
    {'id': 'bu2', 'emoji': '🙏', 'title': '② 정중한 부탁',
     'desc': 'Would you mind · Do you mind · Would it be possible to · I was wondering if · Do you happen to'},
    {'id': 'bu3', 'emoji': '🕒', 'title': '③ 지금 내 상태',
     'desc': 'I\'m on · I\'ve been · I\'m in the middle of · I was about to · I\'m having trouble'},
    {'id': 'bu4', 'emoji': '🔍', 'title': '④ 짐작과 확인',
     'desc': 'It looks like · I take it · It turns out · As far as I know · For all I know'},
    {'id': 'bu5', 'emoji': '💡', 'title': '⑤ 조언과 후회',
     'desc': 'You might want to · You can\'t just · I should\'ve · I could\'ve sworn · I can\'t seem to'},
    {'id': 'bu6', 'emoji': '✨', 'title': '⑥ 말맛 살리기',
     'desc': 'I\'m down · I could use · might as well · I guess I\'ll · make that · It\'s a good thing · Don\'t tell me'},
]

# ---------------------------------------------------------------- 패턴 32개
# sents: (영어, 한국어) — 채널 영상/쇼츠에서 확인한 표현과 그 뜻을 바탕으로 구성
# blank: (빈칸 문장, 한국어, 보기 4개, 정답 번호)
PATTERN_SPECS = [
    {
        'unit': 'bu1', 'emoji': '🥤',
        'pattern': 'Can I get ~?', 'meaning': '~ 주세요 / ~ 받을 수 있을까요?',
        'scene': '카페 계산대에서 계산서를 달라고 할 때',
        'tip': 'Can I get ~?은 원어민이 가장 자주 쓰는 요청 틀. get 대신 have를 써도 같은 뜻이에요.',
        'pron': "Can I는 '캐나이'처럼 붙여 읽어요.",
        'sents': [
            ('Can I get the check, please?', '여기 계산서 좀 주시겠어요?'),
            ('Can I get a box for this?', '이거 담아갈 용기 좀 주세요.'),
            ('Can I get a refund?', '환불 받을 수 있을까요?'),
        ],
        'blank': ('Can I get a ___ for this?', '이거 담아갈 용기 좀 주세요.',
                  ['box', 'chair', 'stamp', 'towel'], 0),
    },
    {
        'unit': 'bu1', 'emoji': '👕',
        'pattern': 'Do you have ~?', 'meaning': '~ 있나요?',
        'scene': '옷 가게에서 다른 색을 물어볼 때',
        'tip': '물건이나 음식이 있는지 물을 때는 Do you have ~? 하나면 충분해요. 대답은 Yes, we do. / Sorry, we don\'t.',
        'pron': 'Do you는 \'두유\'가 아니라 \'듀\'에 가깝게 붙여 읽어요.',
        'sents': [
            ('Do you have this in blue?', '이거 파란색 있나요?'),
            ('Do you have a smaller size?', '더 작은 사이즈 있나요?'),
            ('Do you have decaf coffee?', '디카페인 커피 있나요?'),
        ],
        'blank': ('Do you have ___ coffee?', '디카페인 커피 있나요?',
                  ['decaf', 'darker', 'double', 'sweeter'], 0),
    },
    {
        'unit': 'bu1', 'emoji': '🍗',
        'pattern': "I'll have ~", 'meaning': '~로 할게요',
        'scene': '식당에서 메뉴를 정하고 주문할 때',
        'tip': "주문을 정했을 때 I'll have ~는 I want보다 부드럽고 자연스러워요.",
        'pron': "I'll은 '아일'로 짧게, have는 힘을 빼고 '해브'.",
        'sents': [
            ("I'll have the chicken combo.", '치킨 콤보로 할게요.'),
            ("I'll have an iced americano.", '아이스 아메리카노로 할게요.'),
            ("I'll have whatever you recommend.", '추천하시는 걸로 할게요.'),
        ],
        'blank': ("I'll have an ___ americano.", '아이스 아메리카노로 할게요.',
                  ['iced', 'ice', 'icing', 'icy'], 0),
    },
    {
        'unit': 'bu1', 'emoji': '🏨',
        'pattern': "I'm here to ~", 'meaning': '~하러 왔어요',
        'scene': '호텔 프런트에서 체크인하러 왔다고 말할 때',
        'tip': "창구나 접수처에서 용건을 먼저 말할 때 I'm here to ~ 하나로 끝나요.",
        'pron': "here to는 '히어투'보다 '히어러'처럼 붙여요.",
        'sents': [
            ("I'm here to check in.", '체크인하러 왔어요.'),
            ("I'm here to pick up my prescription.", '처방약 찾으러 왔어요.'),
            ("I'm here to see Mr. Smith.", '스미스 선생님 뵈러 왔어요.'),
        ],
        'blank': ("I'm here to ___ in.", '체크인하러 왔어요.',
                  ['check', 'take', 'look', 'sit'], 0),
    },
    {
        'unit': 'bu1', 'emoji': '🙋',
        'pattern': 'Can I ~?', 'meaning': '~해도 될까요?',
        'scene': '옷 가게에서 옷을 입어 봐도 되는지 물을 때',
        'tip': '내가 뭔가 해도 되는지 물을 때 Can I ~?. 가벼운 부탁에도 그대로 써요.',
        'pron': 'try this on은 \'트라이 디스 온\'보다 \'트라이디슨\'처럼 붙여요.',
        'sents': [
            ('Can I try this on?', '이거 입어 봐도 될까요?'),
            ('Can I ask you a favor?', '부탁 하나 해도 될까요?'),
            ('Can I call you back later?', '나중에 다시 전화해도 될까요?'),
        ],
        'blank': ('Can I try this ___?', '이거 입어 봐도 될까요?',
                  ['on', 'in', 'up', 'out'], 0),
    },
    {
        'unit': 'bu2', 'emoji': '🪟',
        'pattern': 'Would you mind ~ing?', 'meaning': '~해 주시겠어요?',
        'scene': '창문이 더워서 옆 사람에게 창문을 열어 달라고 할 때',
        'tip': 'Would you mind ~ing?는 상대에게 정중히 부탁하는 틀. 대답은 Sure. / No problem.처럼 해요.',
        'pron': 'mind opening은 \'마인도프닝\'처럼 붙여 읽어요.',
        'sents': [
            ('Would you mind opening the window?', '창문 좀 열어 주시겠어요?'),
            ('Would you mind speaking a little slower?', '조금만 천천히 말해 주시겠어요?'),
            ('Would you mind waiting a minute?', '잠시만 기다려 주시겠어요?'),
        ],
        'blank': ('Would you mind ___ the window?', '창문 좀 열어 주시겠어요?',
                  ['opening', 'open', 'opened', 'opens'], 0),
    },
    {
        'unit': 'bu2', 'emoji': '🚪',
        'pattern': 'Do you mind ~ing?', 'meaning': '~해 주시겠어요?',
        'scene': '문이 열려 있어서 문을 닫아 달라고 할 때',
        'tip': 'Do you mind ~ing?는 Would you mind ~ing?보다 조금 더 가볍고 일상적이에요.',
        'pron': 'closing the door는 \'클로징더도어\'처럼 이어서.',
        'sents': [
            ('Do you mind closing the door?', '문 좀 닫아 주시겠어요?'),
            ('Do you mind helping me for a second?', '잠깐만 도와주시겠어요?'),
            ('Do you mind waiting here?', '여기서 기다려 주시겠어요?'),
        ],
        'blank': ('Do you mind ___ the door?', '문 좀 닫아 주시겠어요?',
                  ['closing', 'close', 'closed', 'closes'], 0),
    },
    {
        'unit': 'bu2', 'emoji': '🪑',
        'pattern': 'Would it be possible to ~?', 'meaning': '혹시 ~할 수 있을까요?',
        'scene': '식당에서 자리가 불편해 다른 테이블로 옮기고 싶을 때',
        'tip': '호텔, 병원, 관공서처럼 격식이 필요한 자리에서 가장 공손한 부탁 틀.',
        'pron': 'possible to는 \'파서블투\'로 또박또박.',
        'sents': [
            ('Would it be possible to move to another table?', '혹시 다른 테이블로 옮길 수 있을까요?'),
            ('Would it be possible to check in early?', '혹시 일찍 체크인할 수 있을까요?'),
            ('Would it be possible to change my order?', '혹시 주문을 바꿀 수 있을까요?'),
        ],
        'blank': ('Would it be possible to check in ___?', '혹시 일찍 체크인할 수 있을까요?',
                  ['early', 'soon', 'fast', 'quick'], 0),
    },
    {
        'unit': 'bu2', 'emoji': '🤔',
        'pattern': 'I was wondering if ~', 'meaning': '혹시 ~인가 해서요',
        'scene': '부탁을 조심스럽게 꺼낼 때',
        'tip': '부탁을 바로 던지지 않고 혹시 ~인가 해서요로 천천히 꺼내는 말. 거절당해도 어색하지 않아요.',
        'pron': 'wondering if는 \'원더링이프\'보다 \'원더링이\'처럼 붙여요.',
        'sents': [
            ('I was wondering if you could help me.', '혹시 도와주실 수 있을까 해서요.'),
            ('I was wondering if the room is still available.', '혹시 그 방 아직 있는지 해서요.'),
            ('I was wondering if we could meet tomorrow.', '혹시 내일 만날 수 있을까 해서요.'),
        ],
        'blank': ('I was wondering if you could ___ me.', '혹시 도와주실 수 있을까 해서요.',
                  ['help', 'helped', 'helping', 'helps'], 0),
    },
    {
        'unit': 'bu2', 'emoji': '🔌',
        'pattern': 'Do you happen to ~?', 'meaning': '혹시 ~?',
        'scene': '휴대폰 배터리가 없어 충전기를 빌릴 수 있는지 물을 때',
        'tip': 'happen to를 넣으면 혹시가 살아나요. 모르면 모른다고 하기 편한 질문이 돼요.',
        'pron': 'happen to have는 \'해프투해브\'처럼 붙여 읽어요.',
        'sents': [
            ('Do you happen to have a charger?', '혹시 충전기 있으세요?'),
            ('Do you happen to know the way to the station?', '혹시 역 가는 길 아세요?'),
            ('Do you happen to know where she is?', '혹시 그분 어디 계신지 아세요?'),
        ],
        'blank': ('Do you happen to have a ___?', '혹시 충전기 있으세요?',
                  ['charger', 'change', 'chance', 'check'], 0),
    },
    {
        'unit': 'bu3', 'emoji': '☕',
        'pattern': "I'm on ~", 'meaning': '~ 중이야',
        'scene': '전화를 받았는데 지금 잠깐 쉬는 시간이라고 말할 때',
        'tip': "I'm on ~은 ~하는 중이라는 상태 표시. break, vacation, diet처럼 정해진 말과 잘 붙어요.",
        'pron': "I'm on a는 '아이먼어'처럼 붙여요.",
        'sents': [
            ("I'm on a break.", '잠깐 쉬는 중이야.'),
            ("I'm on vacation.", '휴가 중이야.'),
            ("I'm on a diet.", '다이어트 중이야.'),
        ],
        'blank': ("I'm on a ___.", '잠깐 쉬는 중이야.',
                  ['break', 'chair', 'book', 'car'], 0),
    },
    {
        'unit': 'bu3', 'emoji': '⏳',
        'pattern': "I've been ~ing", 'meaning': '계속 ~하고 있어',
        'scene': '약속 장소에서 한 시간째 기다리고 있다고 말할 때',
        'tip': "I've been ~ing는 지금까지 쭉 이어 온 일. for, since와 자주 붙어요.",
        'pron': "I've been은 '아이브빈'처럼 붙여 읽어요.",
        'sents': [
            ("I've been waiting for an hour.", '한 시간째 기다리고 있어.'),
            ("I've been studying English every day.", '매일 영어 공부 하고 있어.'),
            ("I've been feeling tired lately.", '요즘 계속 피곤해.'),
        ],
        'blank': ("I've been ___ for an hour.", '한 시간째 기다리고 있어.',
                  ['waiting', 'wait', 'waited', 'waits'], 0),
    },
    {
        'unit': 'bu3', 'emoji': '🍳',
        'pattern': "I'm in the middle of ~", 'meaning': '지금 ~하는 중이야',
        'scene': '전화를 받았지만 지금 요리 중이라 짧게 말할 때',
        'tip': "전화를 끊어야 할 때 지금 ~하는 중이라고 알리는 가장 자연스러운 말.",
        'pron': 'middle of는 \'미들러브\'처럼 붙여 읽어요.',
        'sents': [
            ("I'm in the middle of cooking.", '지금 요리하는 중이야.'),
            ("I'm in the middle of a meeting.", '회의 중이야.'),
            ("I'm in the middle of moving.", '이사하는 중이야.'),
        ],
        'blank': ("I'm in the middle of ___.", '지금 요리하는 중이야.',
                  ['cooking', 'cook', 'cooked', 'cooks'], 0),
    },
    {
        'unit': 'bu3', 'emoji': '📞',
        'pattern': 'I was about to ~', 'meaning': '막 ~하려던 참이었어',
        'scene': '친구가 전화했는데 마침 전화하려던 참이었을 때',
        'tip': 'about to는 막 ~하려던 순간. 방금 전에 하려던 일을 말할 때 써요.',
        'pron': 'about to는 \'어바우투\'보다 \'어바우러\'처럼 붙여요.',
        'sents': [
            ('I was about to call you.', '막 전화하려던 참이었어.'),
            ('I was about to leave.', '막 나가려던 참이었어.'),
            ('I was about to eat lunch.', '막 점심 먹으려던 참이었어.'),
        ],
        'blank': ('I was about to ___ you.', '막 전화하려던 참이었어.',
                  ['call', 'called', 'calling', 'calls'], 0),
    },
    {
        'unit': 'bu3', 'emoji': '😴',
        'pattern': "I'm having trouble ~ing", 'meaning': '~이 잘 안 돼요',
        'scene': '요즘 잠을 잘 못 자고 있다고 말할 때',
        'tip': "can't보다 부드럽게 잘 안 된다를 전하는 말. 도움을 청할 때 자연스러워요.",
        'pron': 'trouble sleeping은 \'트러블슬리핑\'처럼 붙여요.',
        'sents': [
            ("I'm having trouble sleeping.", '잠을 잘 못 자고 있어.'),
            ("I'm having trouble finding the address.", '주소를 못 찾고 있어.'),
            ("I'm having trouble logging in.", '로그인이 잘 안 돼.'),
        ],
        'blank': ("I'm having trouble ___.", '잠을 잘 못 자고 있어.',
                  ['sleeping', 'sleep', 'slept', 'sleeps'], 0),
    },
    {
        'unit': 'bu4', 'emoji': '🌧',
        'pattern': 'It looks like ~', 'meaning': '~인 것 같아',
        'scene': '하늘이 어두워져 비가 올 것 같다고 말할 때',
        'tip': '눈에 보이는 걸로 짐작할 때 It looks like ~. 확신이 없을수록 잘 어울려요.',
        'pron': "looks like it's는 '룩스라이키츠'처럼 붙여 읽어요.",
        'sents': [
            ("It looks like it's going to rain.", '비 올 것 같아.'),
            ("It looks like you're busy.", '바빠 보이네.'),
            ("It looks like we're lost.", '우리 길 잃은 것 같아.'),
        ],
        'blank': ("It looks like it's going to ___.", '비 올 것 같아.',
                  ['rain', 'rains', 'rained', 'raining'], 0),
    },
    {
        'unit': 'bu4', 'emoji': '🎫',
        'pattern': 'I take it ~', 'meaning': '~인 거지?',
        'scene': '친구가 안 온다고 해서 확인하듯 물을 때',
        'tip': "상황으로 미뤄 ~인 거지?라고 확인할 때. 대답은 Yes로 받으면 돼요.",
        'pron': 'take it은 \'테이킷\'처럼 붙여요.',
        'sents': [
            ("I take it you're not coming.", '안 오는 거지?'),
            ('I take it you liked the food.', '음식 맛있었나 보네.'),
            ('I take it this is your first time.', '이번이 처음인 거지?'),
        ],
        'blank': ("I take it you're not ___.", '안 오는 거지?',
                  ['coming', 'come', 'came', 'comes'], 0),
    },
    {
        'unit': 'bu4', 'emoji': '🔎',
        'pattern': 'It turns out ~', 'meaning': '알고 보니 ~더라',
        'scene': '가게에 갔는데 문이 닫혀 있었다고 말할 때',
        'tip': '나중에 알게 된 사실을 말할 때 It turns out (that) ~. 뒤는 보통 과거로 이어져요.',
        'pron': 'turns out은 \'턴스아웃\'을 \'턴사웃\'처럼 붙여요.',
        'sents': [
            ('It turns out the store was closed.', '알고 보니 가게가 문을 닫았더라고.'),
            ('It turns out she was right.', '알고 보니 그녀가 맞았어.'),
            ('It turns out we know each other.', '알고 보니 우리 아는 사이더라.'),
        ],
        'blank': ('It turns out the store was ___.', '알고 보니 가게가 문을 닫았더라고.',
                  ['closed', 'close', 'closing', 'closes'], 0),
    },
    {
        'unit': 'bu4', 'emoji': '📚',
        'pattern': 'As far as I know ~', 'meaning': '내가 알기론',
        'scene': '가게 영업시간을 물어볼 때 아는 만큼만 답할 때',
        'tip': '내 지식의 한계를 밝히는 말. 확실하지 않다는 여지를 남겨 줘요.',
        'pron': 'as far as I know는 \'애즈파러자이노\'처럼 이어 읽어요.',
        'sents': [
            ('As far as I know, the store opens at nine.', '내가 알기론 그 가게 9시에 열어.'),
            ("As far as I know, she's still in Seoul.", '내가 알기론 그녀는 아직 서울에 있어.'),
            ("As far as I know, it's free.", '내가 알기론 무료야.'),
        ],
        'blank': ('As far as I know, the store ___ at nine.', '내가 알기론 그 가게 9시에 열어.',
                  ['opens', 'open', 'opened', 'opening'], 0),
    },
    {
        'unit': 'bu4', 'emoji': '🌫',
        'pattern': 'For all I know ~', 'meaning': '어쩌면 ~일지도 몰라',
        'scene': '연락이 없는 친구가 휴가 중일지도 모른다고 말할 때',
        'tip': 'For all I know는 내가 아는 것만으로는 ~일 수도. 확신 없는 추측에 써요.',
        'pron': 'for all I know는 \'퍼롤아이노\'처럼 붙여 읽어요.',
        'sents': [
            ('For all I know, he might be on vacation.', '내가 아는 한 어쩌면 휴가 중일지도 몰라.'),
            ("For all I know, they've already left.", '어쩌면 그들은 이미 떠났을지도 몰라.'),
            ('For all I know, it could be true.', '어쩌면 사실일 수도 있어.'),
        ],
        'blank': ('For all I know, he might be on ___.', '내가 아는 한 어쩌면 휴가 중일지도 몰라.',
                  ['vacation', 'vacant', 'vocation', 'vacuum'], 0),
    },
    {
        'unit': 'bu5', 'emoji': '☂️',
        'pattern': 'You might want to ~', 'meaning': '~하는 게 좋을 것 같아',
        'scene': '비가 온다며 우산을 챙기라고 권할 때',
        'tip': 'should보다 부드럽게 권하는 말. 강요 없이 ~하는 게 좋을 것 같아.',
        'pron': 'might want to는 \'마잇워너\'처럼 붙여 읽어요.',
        'sents': [
            ('You might want to bring an umbrella.', '우산 챙기는 게 좋을 것 같아.'),
            ('You might want to check that again.', '그거 다시 확인해 보는 게 좋겠어.'),
            ('You might want to take a break.', '잠깐 쉬는 게 좋겠어.'),
        ],
        'blank': ('You might want to bring an ___.', '우산 챙기는 게 좋을 것 같아.',
                  ['umbrella', 'uniform', 'uncle', 'engine'], 0),
    },
    {
        'unit': 'bu5', 'emoji': '🚫',
        'pattern': "You can't just ~", 'meaning': '그냥 ~하면 안 되지',
        'scene': '아무 말 없이 가려는 친구를 붙잡을 때',
        'tip': "당연한 걸 안 했을 때 그냥 ~하면 안 되지. 핀잔이지만 관계는 남겨요.",
        'pron': "can't just는 '캔저스트'처럼 붙여요.",
        'sents': [
            ("You can't just leave without saying anything.", '아무 말 없이 그냥 가면 안 되지.'),
            ("You can't just cancel at the last minute.", '막판에 그냥 취소하면 안 되지.'),
            ("You can't just give up now.", '지금 그냥 포기하면 안 되지.'),
        ],
        'blank': ("You can't just ___ without saying anything.", '아무 말 없이 그냥 가면 안 되지.',
                  ['leave', 'left', 'leaving', 'leaves'], 0),
    },
    {
        'unit': 'bu5', 'emoji': '😖',
        'pattern': "I should've + 과거분사", 'meaning': '~했어야 했는데',
        'scene': '시험을 망치고 더 공부했어야 했다고 후회할 때',
        'tip': "should've는 should have의 줄임. 지난 일을 아쉬워할 때 뒤에 과거분사를 붙여요.",
        'pron': "should've는 '슈더브'로 짧게.",
        'sents': [
            ("I should've studied harder.", '더 열심히 공부했어야 했는데.'),
            ("I should've brought my umbrella.", '우산 가져왔어야 했는데.'),
            ("I should've checked the time.", '시간을 확인했어야 했는데.'),
        ],
        'blank': ("I should've ___ harder.", '더 열심히 공부했어야 했는데.',
                  ['studied', 'study', 'studying', 'studies'], 0),
    },
    {
        'unit': 'bu5', 'emoji': '🔐',
        'pattern': "I could've sworn ~", 'meaning': '분명 ~한 줄 알았는데',
        'scene': '분명 문을 잠갔는데 다시 열려 있을 때',
        'tip': "분명 ~한 줄 알았는데 아니었을 때. could've sworn 뒤에 과거 문장이 와요.",
        'pron': "could've sworn은 '쿠더브스원'처럼 붙여요.",
        'sents': [
            ("I could've sworn I locked the door.", '분명 문 잠갔는데.'),
            ("I could've sworn it was today.", '분명 오늘이었는데.'),
            ("I could've sworn I saw him here.", '분명 여기서 봤는데.'),
        ],
        'blank': ("I could've sworn I ___ the door.", '분명 문 잠갔는데.',
                  ['locked', 'lock', 'locking', 'locks'], 0),
    },
    {
        'unit': 'bu5', 'emoji': '🔑',
        'pattern': "I can't seem to ~", 'meaning': '~하려는데 잘 안 돼',
        'scene': '아무리 찾아도 열쇠가 안 보여서 말할 때',
        'tip': "can't보다 부드럽게 아무리 해도 안 된다를 전할 때.",
        'pron': "can't seem to는 '캔심투'처럼 붙여 읽어요.",
        'sents': [
            ("I can't seem to find my keys.", '열쇠를 못 찾겠어.'),
            ("I can't seem to focus today.", '오늘은 집중이 안 돼.'),
            ("I can't seem to wake up early.", '아침에 잘 못 일어나겠어.'),
        ],
        'blank': ("I can't seem to ___ my keys.", '열쇠를 못 찾겠어.',
                  ['find', 'found', 'finding', 'finds'], 0),
    },
    {
        'unit': 'bu6', 'emoji': '🍕',
        'pattern': "I'm down", 'meaning': '난 좋아 / 콜',
        'scene': '친구가 피자 먹자고 할 때 흔쾌히 응할 때',
        'tip': "I'm down은 난 좋아, 콜. 제안에 흔쾌히 응할 때 짧게.",
        'pron': "I'm down은 '아임다운'으로 힘 있게.",
        'sents': [
            ("I'm down for pizza.", '피자 좋아.'),
            ("I'm down if you are.", '너만 좋으면 나도 좋아.'),
            ("I'm down to try it.", '해 볼래, 좋아.'),
        ],
        'blank': ("I'm down ___ pizza.", '피자 좋아.',
                  ['for', 'to', 'at', 'with'], 0),
    },
    {
        'unit': 'bu6', 'emoji': '☕',
        'pattern': 'I could use ~', 'meaning': '~하면 좋겠다',
        'scene': '아침에 피곤해서 커피 한 잔이 필요하다고 말할 때',
        'tip': 'I could use ~는 있으면 좋겠다는 가벼운 바람. 부탁보다 부드러워요.',
        'pron': 'could use a는 \'쿠드유저\'처럼 붙여요.',
        'sents': [
            ('I could use a cup of coffee.', '커피 한 잔 마시면 좋겠다.'),
            ('I could use some help.', '좀 도와주면 좋겠어.'),
            ('I could use a break.', '좀 쉬면 좋겠다.'),
        ],
        'blank': ('I could use some ___.', '좀 도와주면 좋겠어.',
                  ['help', 'hope', 'heap', 'held'], 0),
    },
    {
        'unit': 'bu6', 'emoji': '🚶',
        'pattern': 'might as well ~', 'meaning': '이왕 이렇게 된 거 ~하는 게 낫겠다',
        'scene': '버스를 놓쳐서 이왕이면 걸어가자고 할 때',
        'tip': 'might as well은 이왕 이렇게 된 거 ~하는 게 낫겠다.',
        'pron': 'might as well은 \'마이러스웰\'처럼 붙여 읽어요.',
        'sents': [
            ('We might as well walk.', '이왕이면 걸어가자.'),
            ('We might as well try.', '이왕 이렇게 된 거 해 보자.'),
            ('I might as well stay home.', '그냥 집에 있는 게 낫겠다.'),
        ],
        'blank': ('We might as well ___.', '이왕이면 걸어가자.',
                  ['walk', 'walked', 'walking', 'walks'], 0),
    },
    {
        'unit': 'bu6', 'emoji': '🏠',
        'pattern': "I guess I'll ~", 'meaning': '그냥 ~할래',
        'scene': '약속이 취소돼서 그냥 집에 가겠다고 말할 때',
        'tip': "딱히 정한 건 아니지만 그냥 ~할래라고 할 때. 가볍게 정할 때 자주 써요.",
        'pron': "I guess I'll은 '아이게쓸'처럼 붙여요.",
        'sents': [
            ("I guess I'll go home.", '그냥 집에 갈래.'),
            ("I guess I'll order some food.", '그냥 음식 시킬래.'),
            ("I guess I'll wait a little longer.", '조금 더 기다려 볼래.'),
        ],
        'blank': ("I guess I'll ___ home.", '그냥 집에 갈래.',
                  ['go', 'went', 'going', 'goes'], 0),
    },
    {
        'unit': 'bu6', 'emoji': '✏️',
        'pattern': 'Actually, make that ~', 'meaning': '아, ~로 할게요',
        'scene': '주문한 뒤에 두 개로 바꿔 달라고 할 때',
        'tip': '주문이나 약속을 말하다가 바로 정정할 때. make that 뒤에 바뀐 것만 넣어요.',
        'pron': 'make that은 \'메익댓\'처럼 붙여요.',
        'sents': [
            ('Actually, make that two.', '아, 두 개로 할게요.'),
            ('Actually, make that iced.', '아, 아이스로 할게요.'),
            ('Actually, make that tomorrow.', '아, 내일로 할게요.'),
        ],
        'blank': ('Actually, make that ___.', '아, 두 개로 할게요.',
                  ['two', 'to', 'too', 'twice'], 0),
    },
    {
        'unit': 'bu6', 'emoji': '🍀',
        'pattern': "It's a good thing ~", 'meaning': '~해서 다행이야',
        'scene': '친구가 일찍 와서 줄을 안 서도 됐을 때',
        'tip': "안 좋은 일을 피했을 때 ~해서 다행이야. 뒤는 보통 과거 문장.",
        'pron': "It's a good thing은 '이츠어굿띵'으로 붙여 읽어요.",
        'sents': [
            ("It's a good thing you came early.", '일찍 와서 다행이야.'),
            ("It's a good thing I brought an umbrella.", '우산 챙겨 와서 다행이야.'),
            ("It's a good thing we checked.", '확인해 봐서 다행이야.'),
        ],
        'blank': ("It's a good thing you came ___.", '일찍 와서 다행이야.',
                  ['early', 'late', 'soon', 'again'], 0),
    },
    {
        'unit': 'bu6', 'emoji': '😱',
        'pattern': "Don't tell me ~", 'meaning': '설마 ~인 건 아니지?',
        'scene': '친구가 또 뭔가를 잊은 것 같아 확인할 때',
        'tip': "Don't tell me ~는 설마 ~인 건 아니지?. 놀람 섞인 확인이에요.",
        'pron': "Don't tell me는 '돈텔미'로 붙여 읽어요.",
        'sents': [
            ("Don't tell me you forgot again.", '설마 또 잊은 건 아니지?'),
            ("Don't tell me it's raining.", '설마 비 오는 건 아니지?'),
            ("Don't tell me you're leaving.", '설마 떠나는 건 아니지?'),
        ],
        'blank': ("Don't tell me you ___ again.", '설마 또 잊은 건 아니지?',
                  ['forgot', 'forget', 'forgetting', 'forgets'], 0),
    },
]


def norm(s):
    return re.sub(r'[^a-z0-9 ]+', '', str(s).lower()).strip()


def pick_neighbours(correct, pool, k, offset):
    """정답과 겹치지 않고 길이가 비슷한 다른 문장 k개를 offset부터 골라 온다."""
    cand = []
    for x in pool:
        if not x or norm(x) == norm(correct):
            continue
        if norm(x) in {norm(c) for c in cand}:
            continue
        cand.append(x)
    cand.sort(key=lambda x: (abs(len(x) - len(correct)), x))
    if len(cand) <= k:
        return cand
    start = offset % max(1, len(cand) - k)
    return cand[start:start + k]


def build():
    all_en = [en for spec in PATTERN_SPECS for en, _ in spec['sents']]
    extra_pool = all_en[:]
    lessons = []
    for i, spec in enumerate(PATTERN_SPECS):
        s0, s1, s2 = spec['sents']
        blank_sent, blank_ko, blank_opts, blank_ans = spec['blank']

        # ① 첫 문장 듣기 — 같은 레슨 문장 + 다른 레슨 문장으로 보기 4개
        near = pick_neighbours(s0[0], extra_pool, 3, i)
        opts = [s0[0], s1[0], s2[0]] + near
        seen, uniq = set(), []
        for o in opts:
            if norm(o) in seen:
                continue
            seen.add(norm(o))
            uniq.append(o)
        if len(uniq) < 4:
            raise SystemExit('듣기 보기가 모자랍니다: %s' % spec['pattern'])
        uniq = uniq[:4]
        pos = i % 4
        ans = uniq.index(s0[0])
        uniq.pop(ans)
        uniq.insert(pos, s0[0])

        questions = [
            {'type': 'listen', 'en': s0[0], 'ko': s0[1], 'options': uniq, 'answer': pos},
            {'type': 'assemble', 'ko': s1[1], 'en': s1[0], 'tip': spec['tip'], 'pron': spec['pron']},
            {'type': 'blank', 'sentence': blank_sent, 'ko': blank_ko,
             'options': blank_opts, 'answer': blank_ans},
            {'type': 'assemble', 'ko': s2[1], 'en': s2[0], 'tip': spec['meaning'], 'pron': spec['pron']},
            {'type': 'shadow', 'en': s0[0], 'ko': s0[1], 'pron': spec['pron']},
        ]

        # ⑥ 장면에 맞는 문장 고르기 — 정답은 첫째 문장(spec['scene']과 짝)
        distract = pick_neighbours(s0[0], extra_pool, 3, i + 2)
        copts = [s0[0]] + distract
        seen2, uniq2 = set(), []
        for o in copts:
            if norm(o) in seen2:
                continue
            seen2.add(norm(o))
            uniq2.append(o)
        if len(uniq2) < 4:
            raise SystemExit('선택 보기가 모자랍니다: %s' % spec['pattern'])
        uniq2 = uniq2[:4]
        cpos = (i + 2) % 4
        cidx = uniq2.index(s0[0])
        uniq2.pop(cidx)
        uniq2.insert(cpos, s0[0])
        questions.append({
            'type': 'choice',
            'prompt': '📸 ' + spec['scene'] + ' · 이 장면에서 뭐라고 말할까요?',
            'options': uniq2, 'answer': cpos,
            'explain': spec['tip'],
        })

        num = i + 1
        lessons.append({
            'id': 'bue-%02d' % num,
            'track': 'bue',
            'ref': 'p%02d' % num,
            'unit': spec['unit'],
            'emoji': spec['emoji'],
            'title': spec['pattern'],
            'pattern': spec['pattern'],
            'meaning': spec['meaning'],
            'sub': '%d번째 패턴 · 6문항' % num,
            'desc': spec['scene'],
            'tip': spec['tip'],
            'phrases': [{'en': en, 'ko': ko} for en, ko in spec['sents']],
            'questions': questions,
        })

    for n, spec in enumerate(PATTERN_SPECS):
        if not any(u['id'] == spec['unit'] for u in UNITS):
            raise SystemExit('알 수 없는 유닛: %s' % spec['unit'])
        if not any(u['id'] == PATTERN_SPECS[0]['unit'] for u in UNITS[:1]):
            raise SystemExit('유닛 정의 오류')
    return lessons


def js_str(s):
    return json.dumps(str(s), ensure_ascii=False)


def compact(v):
    if isinstance(v, bool):
        return 'true' if v else 'false'
    if isinstance(v, str):
        return js_str(v)
    if isinstance(v, (int, float)):
        return str(v)
    if isinstance(v, list):
        return '[' + ', '.join(compact(x) for x in v) + ']'
    if isinstance(v, dict):
        return '{ ' + ', '.join('%s: %s' % (k, compact(x)) for k, x in v.items()) + ' }'
    raise TypeError(type(v))


def render(lessons):
    n_q = sum(len(l['questions']) for l in lessons)
    out = ['/* Daily Lingo — buttonup-lessons.js (%s)' % VERSION,
           ' * 버튼업 잉글리시(Buttonup English) 유튜브 채널의',
           ' * "원어민이 자주 쓰는 영어회화 패턴" 32개를 듀오링고형 레슨 문항으로 옮긴 정적 파일.',
           ' *',
           ' *   tools/gen_buttonup_lessons.py 가 자동 생성합니다. 직접 고치지 말고',
           ' *   PATTERN_SPECS를 고친 뒤 다시 생성하세요.',
           ' *',
           ' * %d유닛 · %d레슨 · %d문항' % (len(UNITS), len(lessons), n_q),
           ' * 문항 유형: assemble · choice · blank · listen · shadow (앱 본편과 동일한 엔진)',
           ' * 개인 식별 정보 없음 · 정적 데이터만 담당',
           ' */',
           '(function (global) {',
           '  "use strict";',
           '',
           '  const BUTTONUP_UNITS = [']
    for u in UNITS:
        out.append('    ' + compact(u) + ',')
    out.append('  ];')
    out.append('')
    out.append('  const BUTTONUP_LESSONS = [')
    for l in lessons:
        out.append('    {')
        for k in ('id', 'track', 'ref', 'unit', 'emoji', 'title', 'pattern', 'meaning',
                  'sub', 'desc', 'tip'):
            out.append('      %s: %s,' % (k, js_str(l[k])))
        out.append('      phrases: [')
        for p in l['phrases']:
            out.append('        ' + compact(p) + ',')
        out.append('      ],')
        out.append('      questions: [')
        for q in l['questions']:
            out.append('        ' + compact(q) + ',')
        out.append('      ],')
        out.append('    },')
    out.append('  ];')
    out.append('')
    out.append('  global.DL_BUTTONUP_UNITS = BUTTONUP_UNITS;')
    out.append('  global.DL_BUTTONUP_LESSONS = BUTTONUP_LESSONS;')
    out.append('})(window);')
    out.append('')
    return '\n'.join(out)


def main():
    check = '--check' in sys.argv
    lessons = build()
    ids = [l['id'] for l in lessons]
    if len(ids) != len(set(ids)):
        sys.exit('레슨 ID가 중복됩니다')
    body = render(lessons)
    n_q = sum(len(l['questions']) for l in lessons)
    if check:
        old = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
        if old != body:
            print('buttonup-lessons.js가 PATTERN_SPECS와 어긋납니다. 다시 생성하세요.')
            return 1
        print('buttonup-lessons.js 최신 상태 · %d레슨 %d문항' % (len(lessons), n_q))
        return 0
    open(OUT, 'w', encoding='utf-8').write(body)
    print('buttonup-lessons.js 생성: %d레슨 %d문항' % (len(lessons), n_q))
    for u in UNITS:
        got = [l for l in lessons if l['unit'] == u['id']]
        print('  %s %s: %d레슨 %d문항' % (u['id'], u['title'], len(got),
                                          sum(len(l['questions']) for l in got)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
