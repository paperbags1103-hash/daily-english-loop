#!/usr/bin/env python3
"""🎵 팝송으로 배우는 영어 — 명곡의 핵심 가사 한 줄을 회화 표현으로 옮긴다.

  입력  이 파일 안의 SONG_SPECS (곡 20개 · 가사는 공식/공개 가사로 철자 확인)
  출력  pop-lessons.js   DL_POP_LESSONS(20레슨) + DL_POP_UNITS(5유닛)

원칙
  · 전체 가사를 싣지 않는다. 곡마다 회화에 바로 쓸 수 있는 핵심 가사 3줄만 뽑는다.
  · 뽑은 가사는 그대로 옮기고(철자·어순 유지), 뜻과 뉘앙스는 한국어로 설명한다.
  · 마지막 조립 문항은 가사를 일상 대화 문장으로 바꾼 응용 예문이다.

문항 유형은 앱의 기존 퀴즈 엔진과 같다.
  listen 듣기 · assemble 단어 조립 · blank 빈칸 · shadow 따라 말하기 · choice 상황 고르기

레슨 1개 = 6문항
  ① 첫 가사 듣기 → ② 둘째 가사 조립 → ③ 셋째 가사 빈칸
  → ④ 일상 응용 문장 조립 → ⑤ 첫 가사 따라 말하기 → ⑥ 상황에 맞는 뜻 고르기

사용법
  python3 tools/gen_pop_lessons.py           # pop-lessons.js 다시 쓰기
  python3 tools/gen_pop_lessons.py --check   # 어긋나면 종료 코드 1
"""
import json
import os
import re
import sys
from urllib.parse import quote_plus

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'pop-lessons.js')
VERSION = 'v2.6.0'

# ---------------------------------------------------------------- 유닛
UNITS = [
    {'id': 'pop1', 'emoji': '🎸', 'title': '① 오아시스 (Oasis)',
     'desc': 'Wonderwall · Don\'t Look Back in Anger · Live Forever · Champagne Supernova'},
    {'id': 'pop2', 'emoji': '🍏', 'title': '② 비틀즈 (The Beatles)',
     'desc': 'Let It Be · Yesterday · Here Comes the Sun · Hey Jude'},
    {'id': 'pop3', 'emoji': '🖤', 'title': '③ 빌리 아일리시 (Billie Eilish)',
     'desc': 'Birds of a Feather · ocean eyes · lovely · bad guy'},
    {'id': 'pop4', 'emoji': '📻', 'title': '④ 올드팝 명곡',
     'desc': 'Yesterday Once More · Stand By Me · Your Song · Piano Man'},
    {'id': 'pop5', 'emoji': '🔥', 'title': '⑤ 최신 팝 히트 (2024~2026)',
     'desc': 'Die With A Smile · APT. · Golden · Man I Need'},
]

# ---------------------------------------------------------------- 곡 20개
# sents: (가사, 한국어 뜻) — ①듣기·②조립·③빈칸에 쓰는 핵심 가사 3줄
# apply: (일상 응용 문장, 한국어) — ④조립
# blank: (빈칸 문장, 한국어, 보기 4개(정답 먼저), 정답 번호 0)
# scene: (상황 질문에 넣을 가사, 보기 4개(정답 먼저), 설명)
SONG_SPECS = [
    # ============================================================ ① Oasis
    {
        'unit': 'pop1', 'emoji': '🧱',
        'artist': 'Oasis', 'song': 'Wonderwall', 'year': 1995,
        'focus': "feel the way I do about you",
        'meaning': '지금 너에 대해 내가 느끼는 것처럼 느끼는 사람은 아무도 없다는 뜻이에요.',
        'tip': "the way I do는 '내가 ~하는 방식대로'. feel the way I do about you는 '나처럼 너를 느끼다'예요. should've는 'should have'의 줄임말로 '~했어야 했는데'라는 뜻이에요.",
        'pron': "should've는 '슈더브', gotta는 '가러'처럼 붙여 읽어요.",
        'sents': [
            ("By now you should've somehow realised what you gotta do",
             '이쯤이면 너도 뭘 해야 하는지 알았어야지'),
            ("I don't believe that anybody feels the way I do about you now",
             '지금 너에 대해 내가 느끼는 것처럼 느끼는 사람은 아무도 없는 것 같아'),
            ("There are many things that I would like to say to you, but I don't know how",
             '네게 하고 싶은 말은 많은데, 어떻게 말해야 할지 모르겠어'),
        ],
        'apply': ("I have so much to tell you, but I don't know how to say it.",
                  '너한테 할 말이 정말 많은데, 어떻게 말해야 할지 모르겠어.'),
        'blank': ("There are many things that I would like to ___ to you.",
                  '네게 하고 싶은 말은 많은데.', ['say', 'tell', 'speak', 'talk'], 0),
        'scene': ("There are many things that I would like to say to you",
                  ['말하고 싶은 게 많은데 말문이 막혔을 때',
                   '계산서를 따로 달라고 할 때',
                   '택시 기사에게 목적지를 말할 때',
                   '약속 시간을 미룰 때'],
                  "say는 뒤에 말할 내용이 바로 오고, tell은 tell me·tell you처럼 듣는 사람이 먼저 와요."),
    },
    {
        'unit': 'pop1', 'emoji': '🙃',
        'artist': 'Oasis', 'song': "Don't Look Back in Anger", 'year': 1995,
        'focus': "don't look back in anger",
        'meaning': '지난 일은 화내며 돌아보지 말라는 뜻이에요.',
        'tip': "look back은 '지난 일을 돌아보다', in anger는 '화를 내며'예요. take that look off your face는 '얼굴에서 그 표정 좀 떼'라는 뜻으로, 삐진 친구에게 장난스럽게 써요.",
        'pron': "Don't look back은 '돈룩백', take that은 '테익댓'처럼 붙여 읽어요.",
        'sents': [
            ("Don't look back in anger", '화내며 지난 일을 돌아보지 마'),
            ("Step outside, summertime's in bloom", '밖으로 나와 봐, 여름이 한창이야'),
            ("Take that look from off your face", '얼굴에서 그 표정 좀 떼어 봐'),
        ],
        'apply': ("It's over now, so don't look back in anger.",
                  '이제 끝난 일이니까 화내며 돌아보지 마.'),
        'blank': ("Take that look from ___ your face.", '얼굴에서 그 표정 좀 떼어 봐.',
                  ['off', 'on', 'out', 'up'], 0),
        'scene': ("Take that look from off your face",
                  ['친구가 삐진 표정을 지을 때 장난스럽게',
                   '은행에서 환전할 때',
                   '병원에서 진료를 예약할 때',
                   '지하철 노선을 물어볼 때'],
                  "take A off B는 'B에서 A를 떼다'. 표정뿐 아니라 옷·신발·가구에도 그대로 써요."),
    },
    {
        'unit': 'pop1', 'emoji': '🕊️',
        'artist': 'Oasis', 'song': 'Live Forever', 'year': 1994,
        'focus': 'Maybe ~ / the same as ~',
        'meaning': '내가 꿈꾸던 사람이 되지 못할지도 모르지만, 너도 나와 같은 사람이라는 노래예요.',
        'tip': "Maybe로 시작하면 '어쩌면 ~일지도 몰라'라고 부드럽게 말해요. be the same as ~는 '~와 같다'예요.",
        'pron': "Maybe는 '메이비'보다 '메비'에 가깝게 가볍게 읽어요.",
        'sents': [
            ("Maybe I just want to fly", '그냥 날아가고 싶을 뿐이야'),
            ("Maybe I will never be all the things that I want to be",
             '내가 되고 싶은 모든 것이 되지 못할지도 몰라'),
            ("Maybe you're the same as me", '어쩌면 너도 나와 같은 사람일 거야'),
        ],
        'apply': ("Maybe I'll never be perfect, but I keep trying.",
                  '완벽해지지 못할지도 모르지만, 계속 해 볼 거야.'),
        'blank': ("Maybe you're the ___ as me.", '어쩌면 너도 나와 같은 사람일 거야.',
                  ['same', 'similar', 'like', 'equal'], 0),
        'scene': ("Maybe you're the same as me",
                  ['상대도 같은 생각일 것 같아 조심스럽게 공감할 때',
                   '가격을 물어볼 때',
                   '예약을 취소할 때',
                   '길을 잃어 도움을 청할 때'],
                  "the same as ~는 '~와 같은'. Maybe를 붙이면 단정하지 않고 부드럽게 말할 수 있어요."),
    },
    {
        'unit': 'pop1', 'emoji': '🥂',
        'artist': 'Oasis', 'song': 'Champagne Supernova', 'year': 1995,
        'focus': 'Where were you while ~?',
        'meaning': '같이 있던 그 시간에 너는 어디 있었냐고 묻는 노래예요.',
        'tip': "Where were you while we were ~?는 '우리가 ~하는 동안 너는 어디 있었어?'예요. while 뒤에는 '~하는 동안'의 상황이 와요.",
        'pron': "while we were는 '와일위워'처럼 붙여 읽어요.",
        'sents': [
            ("Where were you while we were getting high?",
             '우리가 신나게 놀고 있을 때 너는 어디 있었어?'),
            ("Some day you will find me", '언젠가 너는 나를 찾게 될 거야'),
            ("Wipe that tear away now from your eye", '이제 그 눈물 좀 닦아'),
        ],
        'apply': ("Where were you while we were waiting outside?",
                  '우리가 밖에서 기다리는 동안 너는 어디 있었어?'),
        'blank': ("Wipe that ___ away from your eye.", '그 눈물 좀 닦아.',
                  ['tear', 'tears', 'drop', 'rain'], 0),
        'scene': ("Where were you while we were waiting?",
                  ['같이 있기로 한 사람이 안 보여서 어디 있었냐고 물을 때',
                   '커피를 주문할 때',
                   '환불을 요청할 때',
                   '택시를 불러 달라고 할 때'],
                  "while은 '~하는 동안', when은 '~했을 때'. 두 일이 동시에 일어난 상황에는 while이 자연스러워요."),
    },
    # ============================================================ ② The Beatles
    {
        'unit': 'pop2', 'emoji': '🕯️',
        'artist': 'The Beatles', 'song': 'Let It Be', 'year': 1970,
        'focus': 'Let it be',
        'meaning': '힘들 때 마음을 놓으라고 건네는 위로의 말이에요.',
        'tip': "Let it be는 '그냥 그대로 두자, 되는 대로 두자'. 친구가 사소한 일로 걱정할 때 '괜찮아, 그냥 두자'로 써요.",
        'pron': "Let it은 '레릿', find myself는 '파인마이셀프'로 붙여 읽어요.",
        'sents': [
            ("When I find myself in times of trouble", '내가 힘든 시기를 마주할 때'),
            ("Speaking words of wisdom, let it be", '지혜로운 말을 하며 그냥 두라고 해'),
            ("There will be an answer, let it be", '답은 있을 거야, 그냥 두자'),
        ],
        'apply': ("I'm still worried, but I'll just let it be.",
                  '아직 걱정되지만 그냥 두려고.'),
        'blank': ("There will be an ___.", '답은 있을 거야.',
                  ['answer', 'answers', 'answered', 'answering'], 0),
        'scene': ("Let it be",
                  ['친구가 사소한 일로 걱정할 때 괜찮다고 달랠 때',
                   '주문을 바꿀 때',
                   '비행기 표를 살 때',
                   '약속 시간을 정할 때'],
                  "find myself는 '내가 ~한 상황에 있음을 알게 되다'. find myself in times of trouble은 '힘든 시기를 겪다'예요."),
    },
    {
        'unit': 'pop2', 'emoji': '🌧️',
        'artist': 'The Beatles', 'song': 'Yesterday', 'year': 1965,
        'focus': 'it looks as though ~',
        'meaning': '지난 일이 여전히 남아 있는 것 같고, 잘못한 말이 후회된다는 노래예요.',
        'tip': "It looks as though ~는 '~인 것 같아 보여'. as if로 바꿔도 같은 뜻이에요.",
        'pron': "as though는 '애즈도'처럼 붙여 읽어요.",
        'sents': [
            ("Now it looks as though they're here to stay",
             '이제는 그 일이 여기 남을 것처럼 보여'),
            ("I said something wrong", '내가 잘못된 말을 했어'),
            ("I'm not half the man I used to be", '예전의 내가 아니야'),
        ],
        'apply': ("It looks as though it's going to rain.",
                  '비가 올 것 같아 보여.'),
        'blank': ("I'm not ___ the man I used to be.", '예전의 내가 아니야.',
                  ['half', 'whole', 'full', 'part'], 0),
        'scene': ("I said something wrong",
                  ['말을 잘못해서 상대 기분을 상하게 했을 때',
                   '날씨를 물어볼 때',
                   '메뉴를 추천해 달라고 할 때',
                   '짐을 들어 달라고 할 때'],
                  "I used to be ~는 '예전에는 ~였다'. not half the man I used to be는 '예전의 나 같지 않다'예요."),
    },
    {
        'unit': 'pop2', 'emoji': '☀️',
        'artist': 'The Beatles', 'song': 'Here Comes the Sun', 'year': 1969,
        'focus': 'Here comes ~',
        'meaning': '길고 추운 겨울이 지나 햇살이 돌아온다는 노래예요.',
        'tip': "Here comes ~는 '~가 온다'로, 눈에 보이는 것이 다가올 때 써요. Here comes the bus!처럼요.",
        'pron': "Here comes the는 '히어컴즈더'처럼 붙여 읽어요.",
        'sents': [
            ("It's been a long, cold, lonely winter", '길고 추운 외로운 겨울이었어'),
            ("It seems like years since it's been here", '여기 있은 지 몇 년은 된 것 같아'),
            ("Here comes the sun and I say it's alright", '해가 떠오르네, 나는 괜찮다고 말해'),
        ],
        'apply': ("Here comes the bus. Let's go!", '버스 온다. 가자!'),
        'blank': ("Here ___ the sun and I say it's alright.", '해가 떠오르네, 나는 괜찮다고 말해.',
                  ['comes', 'come', 'coming', 'came'], 0),
        'scene': ("It seems like years since it's been here",
                  ['정말 오랜만이라 몇 년은 지난 것처럼 느껴질 때',
                   '몇 년 뒤에 다시 오겠다고 할 때',
                   '날짜를 확인할 때',
                   '기차 시간을 물어볼 때'],
                  "It seems like + 시간은 '~인 것처럼 느껴진다'. It seems like forever는 '영원처럼 느껴져'예요."),
    },
    {
        'unit': 'pop2', 'emoji': '🎶',
        'artist': 'The Beatles', 'song': 'Hey Jude', 'year': 1968,
        'focus': "Don't let me down",
        'meaning': '힘든 친구를 위로하며 힘내라고 말하는 노래예요.',
        'tip': "Don't let me down은 '날 실망시키지 마'. let someone down은 '~를 실망시키다'예요. Don't carry the world upon your shoulders는 '세상 걱정을 다 짊어지지 마'라는 뜻이에요.",
        'pron': "Don't let me는 '돈렛미'로 붙여 읽어요.",
        'sents': [
            ("Take a sad song and make it better", '슬픈 노래를 골라 더 좋게 만들어 봐'),
            ("Don't carry the world upon your shoulders", '세상 걱정을 어깨에 다 짊어지지 마'),
            ("Don't let me down", '날 실망시키지 마'),
        ],
        'apply': ("Take it easy. Don't carry everything on your shoulders.",
                  '편하게 생각해. 모든 걸 다 짊어지지 마.'),
        'blank': ("Don't let me ___.", '날 실망시키지 마.',
                  ['down', 'off', 'out', 'over'], 0),
        'scene': ("Don't let me down",
                  ['꼭 지켜 달라고 약속을 부탁할 때',
                   '계산서를 달라고 할 때',
                   '옷 사이즈를 물어볼 때',
                   '택시를 불러 달라고 할 때'],
                  "let down은 '실망시키다'. I won't let you down은 '널 실망시키지 않을게'예요."),
    },
    # ============================================================ ③ Billie Eilish
    {
        'unit': 'pop3', 'emoji': '🪶',
        'artist': 'Billie Eilish', 'song': 'Birds of a Feather', 'year': 2024,
        'focus': 'birds of a feather / stick together',
        'meaning': '끼리끼리 모여야 한다는 뜻으로, 우리 함께하자는 노래예요.',
        'tip': "birds of a feather는 '같은 깃털의 새들', 즉 '끼리끼리'라는 뜻이에요. stick together는 '함께 붙어 있다'예요.",
        'pron': "want you to는 '원츄투'처럼 붙여 읽어요.",
        'sents': [
            ("I want you to stay", '네가 여기 있어 줬으면 좋겠어'),
            ("Birds of a feather, we should stick together", '끼리끼리, 우리는 함께해야 해'),
            ("I'll love you till the day that I die", '죽는 날까지 너를 사랑할 거야'),
        ],
        'apply': ("I want you to stay a little longer.", '조금만 더 있어 줘.'),
        'blank': ("Birds of a feather, we should ___ together.", '끼리끼리, 우리는 함께해야 해.',
                  ['stick', 'stay', 'stand', 'step'], 0),
        'scene': ("Birds of a feather, we should stick together",
                  ['끼리끼리 모여야 하니 우리 함께하자는 뜻',
                   '새를 키우자는 뜻',
                   '여행을 가자는 뜻',
                   '헤어지자는 뜻'],
                  "want someone to + 동사원형은 '~가 ~해 주길 바라다'. I want you to stay처럼 목적어 뒤에 동사원형이 와요."),
    },
    {
        'unit': 'pop3', 'emoji': '🌊',
        'artist': 'Billie Eilish', 'song': 'ocean eyes', 'year': 2016,
        'focus': "I've been ~ing / can't stop ~ing",
        'meaning': '눈을 떼지 못하고 계속 바라보게 된다는 노래예요.',
        'tip': "I've been watching you는 '계속 너를 보고 있었어'. can't stop staring은 '바라보는 걸 멈출 수 없어'. 둘 다 이어지는 동작을 말해요.",
        'pron': "I've been은 '아이브빈', can't stop은 '캔스탑'으로 붙여 읽어요.",
        'sents': [
            ("I've been watching you for some time", '한동안 계속 너를 보고 있었어'),
            ("You really know how to make me cry", '너는 정말 나를 울리는 법을 알아'),
            ("Can't stop staring at those ocean eyes", '그 바다 같은 눈에서 눈을 뗄 수가 없어'),
        ],
        'apply': ("I can't stop thinking about that song.", '그 노래 생각이 멈추지 않아.'),
        'blank': ("Can't stop ___ at those ocean eyes.", '그 바다 같은 눈에서 눈을 뗄 수가 없어.',
                  ['staring', 'stare', 'stared', 'stares'], 0),
        'scene': ("You really know how to make me cry",
                  ['상대가 나를 울리는 말을 해서 반쯤 장난스럽게 말할 때',
                   '우는 방법을 물어볼 때',
                   '울지 말라고 타이를 때',
                   '울음이 나는 이유를 설명할 때'],
                  "know how to + 동사원형은 '~하는 법을 알다'. can't stop + 동명사는 '~하는 걸 멈출 수 없다'예요."),
    },
    {
        'unit': 'pop3', 'emoji': '🫧',
        'artist': 'Billie Eilish & Khalid', 'song': 'lovely', 'year': 2018,
        'focus': "I hope someday I'll ~ / even if it takes ~",
        'meaning': '지금은 답답하지만 언젠가는 빠져나갈 수 있기를 바라는 노래예요.',
        'tip': "I hope someday I'll ~은 '언젠가 ~했으면 좋겠어'. even if it takes all night은 '밤새 걸린다 해도'예요.",
        'pron': "hope someday는 '호썸데이'로 가볍게 붙여 읽어요.",
        'sents': [
            ("I hope someday I'll make it out of here", '언젠가 여기서 빠져나갈 수 있으면 좋겠어'),
            ("Thought I found a way out", '빠져나갈 길을 찾은 줄 알았어'),
            ("Even if it takes all night or a hundred years", '밤새 걸리든 백 년이 걸리든'),
        ],
        'apply': ("Even if it takes a long time, I'll keep practicing.",
                  '오래 걸리더라도 계속 연습할 거예요.'),
        'blank': ("I hope someday I'll ___ it out of here.", '언젠가 여기서 빠져나가고 싶어.',
                  ['make', 'made', 'making', 'makes'], 0),
        'scene': ("I hope someday I'll make it out of here",
                  ['지금은 힘들지만 언젠가 나아지길 바랄 때',
                   '당장 나가 달라고 할 때',
                   '여기가 어디인지 물을 때',
                   '길을 알려 줄 때'],
                  "make it은 '해내다, 도착하다'. make it out of ~는 '~에서 빠져나오다'. even if는 '~하더라도'예요."),
    },
    {
        'unit': 'pop3', 'emoji': '😈',
        'artist': 'Billie Eilish', 'song': 'bad guy', 'year': 2019,
        'focus': 'be good at ~ing / I guess',
        'meaning': '나쁜 사람인 척하는 장난스러운 노래예요.',
        'tip': "I'm only good at being bad는 '나는 나쁜 짓만 잘해'. be good at 뒤에는 동명사(~ing)가 와요. I guess는 '그런 것 같아'라고 가볍게 생각을 말할 때 써요.",
        'pron': "good at은 '구랫'처럼 붙여 읽어요.",
        'sents': [
            ("So you're a tough guy", '그래, 너는 강한 척하는 남자라는 거지'),
            ("I guess I'm pretty glad that you're alone", '너 혼자라서 꽤 기쁜가 봐'),
            ("I'm only good at being bad", '나는 나쁜 짓만 잘해'),
        ],
        'apply': ("I'm good at making people laugh.", '나는 사람 웃기는 걸 잘해.'),
        'blank': ("I'm only good ___ being bad.", '나는 나쁜 짓만 잘해.',
                  ['at', 'in', 'for', 'with'], 0),
        'scene': ("I guess I'm pretty glad that you're alone",
                  ['확신은 없지만 그렇게 생각한다고 가볍게 말할 때',
                   '아주 강하게 확신할 때',
                   '상대에게 명령할 때',
                   '정중하게 사과할 때'],
                  "I guess는 '아마, 그런 것 같아'. 단정하지 않고 부드럽게 생각을 말할 때 자주 써요."),
    },
    # ============================================================ ④ 올드팝
    {
        'unit': 'pop4', 'emoji': '📼',
        'artist': 'Carpenters', 'song': 'Yesterday Once More', 'year': 1973,
        'focus': "I'd ~ / those were such happy times",
        'meaning': '어릴 때 라디오로 듣던 노래가 다시 흘러나와 그 시절을 떠올리는 노래예요.',
        'tip': "I'd listen to the radio는 '라디오를 듣곤 했어'. would는 과거에 반복하던 일을 말해요. Those were such happy times는 '그때는 정말 행복했어'예요.",
        'pron': "I'd는 '아이드', listen to는 '리슨누'처럼 붙여 읽어요.",
        'sents': [
            ("When I was young, I'd listen to the radio", '어릴 때 나는 라디오를 듣곤 했어'),
            ("Those were such happy times and not so long ago",
             '그리 오래되지 않은, 정말 행복한 시절이었어'),
            ("It can really make me cry, just like before", '예전처럼 정말 나를 울게 만들기도 해'),
        ],
        'apply': ("When I was young, I'd play outside all day.",
                  '어릴 때 나는 하루 종일 밖에서 놀곤 했어.'),
        'blank': ("It can really ___ me cry, just like before.", '예전처럼 나를 울게 만들기도 해.',
                  ['make', 'makes', 'made', 'making'], 0),
        'scene': ("Those were such happy times",
                  ['오래된 사진을 보며 그때가 좋았다고 말할 때',
                   '오늘 기분이 좋다고 말할 때',
                   '내일 일정을 말할 때',
                   '가격이 비싸다고 말할 때'],
                  "such + 형용사 + 명사는 '정말 ~한'. happy times처럼 복수로 쓰면 '행복했던 시절들'이에요."),
    },
    {
        'unit': 'pop4', 'emoji': '🌙',
        'artist': 'Ben E. King', 'song': 'Stand By Me', 'year': 1961,
        'focus': 'as long as ~ / stand by me',
        'meaning': '무서운 일이 있어도 네가 곁에 있으면 괜찮다는 노래예요.',
        'tip': "as long as ~는 '~하기만 하면'. stand by me는 '내 곁에 있어 줘, 내 편이 되어 줘'예요.",
        'pron': "as long as는 '애즈롱애스', stand by는 '스탠바이'로 이어 읽어요.",
        'sents': [
            ("No, I won't be afraid", '아니, 나는 두렵지 않아'),
            ("Whenever you're in trouble, won't you stand by me",
             '힘들 때마다 내 편이 되어 주지 않을래?'),
            ("Just as long as you stand by me", '네가 내 곁에 있어 주기만 하면 돼'),
        ],
        'apply': ("Don't worry. I'll stand by you.", '걱정 마. 내가 네 편이 되어 줄게.'),
        'blank': ("Just as ___ as you stand by me.", '네가 내 편이 되어 주기만 하면 돼.',
                  ['long', 'far', 'much', 'soon'], 0),
        'scene': ("Stand by me",
                  ['힘들 때 곁에 있어 주고 내 편이 되어 달라는 뜻',
                   '옆에 서서 기다리라는 뜻',
                   '택시를 세워 달라는 뜻',
                   '일어서 달라는 뜻'],
                  "stand by someone은 '~의 곁을 지키다, ~를 돕다'. as long as는 '~하기만 하면'이라는 조건이에요."),
    },
    {
        'unit': 'pop4', 'emoji': '🎹',
        'artist': 'Elton John', 'song': 'Your Song', 'year': 1970,
        'focus': "I hope you don't mind",
        'meaning': '좋아하는 마음을 노래로 표현하는 곡이에요.',
        'tip': "I hope you don't mind는 '괜찮다면 좋겠어'라는 정중한 양해 표현이에요. 부탁 전에 한 번 쓰면 훨씬 부드러워져요.",
        'pron': "hope you는 '호퓨'처럼 붙여 읽어요.",
        'sents': [
            ("I hope you don't mind", '괜찮으시면 좋겠어요'),
            ("Yours are the sweetest eyes I've ever seen",
             '네 눈은 내가 본 가장 다정한 눈이야'),
            ("How wonderful life is while you're in the world",
             '네가 이 세상에 있는 동안 인생은 참 멋져'),
        ],
        'apply': ("This is the best coffee I've ever had.", '이건 내가 마셔 본 최고의 커피야.'),
        'blank': ("I hope you don't ___ if I open the window.", '창문 좀 열어도 괜찮을까요?',
                  ['mind', 'matter', 'care', 'think'], 0),
        'scene': ("I hope you don't mind",
                  ['작은 부탁을 하기 전에 정중하게 양해를 구할 때',
                   '고맙다고 인사할 때',
                   '가격을 흥정할 때',
                   '약속을 취소할 때'],
                  "Do you mind if ~?에 Yes라고 답하면 '괜찮지 않다', No라고 답하면 '괜찮다'는 뜻이라 헷갈리기 쉬워요."),
    },
    {
        'unit': 'pop4', 'emoji': '🍺',
        'artist': 'Billy Joel', 'song': 'Piano Man', 'year': 1973,
        'focus': 'in the mood for ~',
        'meaning': '술집 피아노 연주자와 그곳 사람들의 사연을 담은 노래예요.',
        'tip': "in the mood for ~는 '~할 기분'. I'm not in the mood for는 '~할 기분이 아니야'예요.",
        'pron': "mood for는 '무드퍼'로 붙여 읽어요.",
        'sents': [
            ("It's nine o'clock on a Saturday", '토요일 밤 아홉 시야'),
            ("But it's better than drinking alone", '그래도 혼자 술 마시는 것보다는 나아'),
            ("We're all in the mood for a melody", '우리 모두 노래 한 곡 듣고 싶은 기분이야'),
        ],
        'apply': ("I'm not in the mood for a movie tonight.", '오늘 밤엔 영화 볼 기분이 아니야.'),
        'blank': ("We're all in the ___ for a melody.", '우리 모두 노래 한 곡 듣고 싶은 기분이야.',
                  ['mood', 'mind', 'heart', 'feeling'], 0),
        'scene': ("We're all in the mood for a melody",
                  ['다 같이 노래 듣고 싶은 기분이라는 뜻',
                   '노래를 배우러 왔다는 뜻',
                   '음악을 만들어 달라는 뜻',
                   '조용히 해 달라는 뜻'],
                  "be in the mood for + 명사는 '~할 기분이다'. 반대로 be not in the mood for는 '~할 기분이 아니다'예요."),
    },
    # ============================================================ ⑤ 최신 팝
    {
        'unit': 'pop5', 'emoji': '💐',
        'artist': 'Lady Gaga & Bruno Mars', 'song': 'Die With A Smile', 'year': 2024,
        'focus': "Nobody's promised tomorrow / wherever you go",
        'meaning': '세상이 끝나도 네 곁에 있고 싶다는 사랑 노래예요. 2025년 빌보드 연말 결산 1위 곡이에요.',
        'tip': "Nobody's promised tomorrow는 '내일을 약속받은 사람은 아무도 없어'. Wherever you go, that's where I'll follow는 '네가 어디로 가든 나도 따라갈게'예요.",
        'pron': "Wherever you go는 '웨어레버유고'처럼 붙여 읽어요.",
        'sents': [
            ("I just woke up from a dream", '방금 꿈에서 깼어'),
            ("Nobody's promised tomorrow", '내일을 약속받은 사람은 아무도 없어'),
            ("Wherever you go, that's where I'll follow", '네가 어디로 가든 나도 따라갈게'),
        ],
        'apply': ("Nobody's promised tomorrow, so let's enjoy today.",
                  '내일은 아무도 모르니까 오늘을 즐기자.'),
        'blank': ("___ you go, that's where I'll follow.", '네가 어디로 가든 나도 따라갈게.',
                  ['Wherever', 'Whatever', 'Whenever', 'Whoever'], 0),
        'scene': ("Nobody's promised tomorrow",
                  ['내일 일은 아무도 모르니 오늘을 소중히 하자는 뜻',
                   '내일 약속을 잡자는 뜻',
                   '내일이 휴일이라는 뜻',
                   '예약을 미루자는 뜻'],
                  "Wherever는 '어디든', Whatever는 '무엇이든', Whenever는 '언제든'. 장소에는 Wherever를 써요."),
    },
    {
        'unit': 'pop5', 'emoji': '🏢',
        'artist': 'Rosé & Bruno Mars', 'song': 'APT.', 'year': 2024,
        'focus': "I'm on my way / it's whatever you like",
        'meaning': '아파트 게임을 노래로 만든, 만나서 같이 놀자는 곡이에요. 2025년 빌보드 연말 결산 9위예요.',
        'tip': "I'm on my way는 '지금 가는 중이야'. It's whatever you like는 '네가 좋은 대로 하면 돼'예요.",
        'pron': "on my way는 '온마웨이'처럼 붙여 읽어요.",
        'sents': [
            ("Don't you want me like I want you, baby?", '나처럼 너도 나를 원하지 않아?'),
            ("It's whatever you like", '네가 좋은 대로 하면 돼'),
            ("I'm on my way", '지금 가는 중이야'),
        ],
        'apply': ("Don't you want to try it?", '한번 해 보고 싶지 않아?'),
        'blank': ("I'm ___ my way.", '지금 가는 중이야.',
                  ['on', 'in', 'at', 'for'], 0),
        'scene': ("I'm on my way",
                  ['지금 출발해서 가고 있다고 알려 줄 때',
                   '길을 잃었다고 말할 때',
                   '약속을 취소할 때',
                   '택시를 불러 달라고 할 때'],
                  "on my way는 '가는 중'. 출발할 때도, 곧 도착할 때도 쓰는 아주 흔한 말이에요."),
    },
    {
        'unit': 'pop5', 'emoji': '✨',
        'artist': 'HUNTR/X', 'song': 'Golden', 'year': 2025,
        'focus': "I'm done ~ing",
        'meaning': '숨지 않고 당당하게 빛나겠다는 노래예요. 영화 케이팝 데몬 헌터스의 곡으로 빌보드 1위를 했어요.',
        'tip': "I'm done hiding은 '이제 숨는 건 끝났어'. be done + 동명사는 '~는 그만할래'라는 뜻이에요.",
        'pron': "I'm done은 '아임던', shining은 '샤이닝'으로 붙여 읽어요.",
        'sents': [
            ("We came so far", '우리는 정말 멀리 왔어'),
            ("That's who we're born to be", '그게 바로 우리가 태어난 모습이야'),
            ("I'm done hiding, now I'm shining", '이제 숨지 않아, 이제 빛나고 있어'),
        ],
        'apply': ("I'm done making excuses.", '이제 변명은 그만할래.'),
        'blank': ("I'm done ___, now I'm shining.", '이제 숨지 않아, 이제 빛나고 있어.',
                  ['hiding', 'hide', 'hid', 'hides'], 0),
        'scene': ("I'm done hiding, now I'm shining",
                  ['이제 숨지 않고 당당하게 나를 보여 주겠다는 마음',
                   '숨바꼭질을 하자는 마음',
                   '불을 켜 달라는 마음',
                   '조용히 해 달라는 마음'],
                  "be done + 동명사는 '~하기는 끝났다, 이제 안 할래'. I'm done talking은 '말 다 했어'예요."),
    },
    {
        'unit': 'pop5', 'emoji': '📖',
        'artist': 'Olivia Dean', 'song': 'Man I Need', 'year': 2026,
        'focus': 'get on the same page / read between the lines',
        'meaning': '솔직하게 말해 달라고, 서로 같은 생각이 되자고 말하는 노래예요. 2026년 빌보드 연말 결산 2위 곡이에요.',
        'tip': "get on the same page는 '같은 생각으로 맞추다'. read between the lines는 '행간을 읽다, 눈치로 알아차리다'예요.",
        'pron': "same page는 '세임페이지'로 또박또박 읽어요.",
        'sents': [
            ("I can't tell with you sometimes", '가끔은 네 마음을 알 수가 없어'),
            ("So, baby, let's get on the same page", '그러니까 우리 같은 생각으로 맞춰 보자'),
            ("Stop making me read between the lines", '내가 눈치 보게 만들지 마'),
        ],
        'apply': ("Let's get on the same page before the meeting.",
                  '회의 전에 서로 생각을 맞춰 두자.'),
        'blank': ("Stop making me read ___ the lines.", '내가 눈치 보게 만들지 마.',
                  ['between', 'among', 'behind', 'though'], 0),
        'scene': ("Let's get on the same page",
                  ['서로 생각이 다를 때 같은 생각으로 맞춰 보자고 할 때',
                   '책을 같이 읽자고 할 때',
                   '페이지를 넘겨 달라고 할 때',
                   '회의를 취소하자고 할 때'],
                  "get on the same page는 '같은 이해를 공유하다'. read between the lines는 '말하지 않은 뜻을 눈치로 읽다'예요."),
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


def place_first_first(options, correct_idx, pos):
    """정답(options[correct_idx])을 pos 위치로 옮긴 새 목록."""
    opts = list(options)
    val = opts.pop(correct_idx)
    opts.insert(pos % (len(opts) + 1), val)
    return opts, opts.index(val)


def rotate(correct_first, pos):
    """정답이 맨 앞인 4보기를 pos 위치로 돌린다. (목록, 정답 번호)"""
    n = len(correct_first)
    order = list(range(n))
    order = order[1:] if n > 1 else order
    at = pos % n
    order.insert(at, 0)
    opts = [correct_first[i] for i in order]
    return opts, opts.index(correct_first[0])


def build():
    all_lines = [en for spec in SONG_SPECS for en, _ in spec['sents']]
    lessons = []
    for i, spec in enumerate(SONG_SPECS):
        s0, s1, s2 = spec['sents']
        blank_sent, blank_ko, blank_opts, blank_ans = spec['blank']
        scene_line, scene_opts, scene_explain = spec['scene']
        if blank_ans != 0:
            raise SystemExit('빈칸 정답은 보기 맨 앞에 두세요: %s' % spec['song'])
        if len(blank_opts) != 4:
            raise SystemExit('빈칸 보기는 4개여야 합니다: %s' % spec['song'])
        if len(scene_opts) != 4:
            raise SystemExit('상황 보기는 4개여야 합니다: %s' % spec['song'])
        if '___' not in blank_sent:
            raise SystemExit('빈칸 문장에 ___가 없습니다: %s' % spec['song'])

        # ① 첫 가사 듣기 — 같은 곡 세 줄 + 다른 곡 문장으로 보기 4개
        near = pick_neighbours(s0[0], all_lines, 3, i)
        cand = [s0[0], s1[0], s2[0]] + near
        seen, uniq = set(), []
        for o in cand:
            if norm(o) in seen:
                continue
            seen.add(norm(o))
            uniq.append(o)
        if len(uniq) < 4:
            raise SystemExit('듣기 보기가 모자랍니다: %s' % spec['song'])
        uniq = uniq[:4]
        lpos = i % 4
        lans = uniq.index(s0[0])
        uniq, lans = place_first_first(uniq, lans, lpos)

        bopts, bans = rotate(blank_opts, (i + 1) % 4)

        questions = [
            {'type': 'listen', 'en': s0[0], 'ko': s0[1], 'options': uniq, 'answer': lans},
            {'type': 'assemble', 'ko': s1[1], 'en': s1[0], 'tip': spec['tip'], 'pron': spec['pron']},
            {'type': 'blank', 'sentence': blank_sent, 'ko': blank_ko,
             'options': bopts, 'answer': bans},
            {'type': 'assemble', 'ko': spec['apply'][1], 'en': spec['apply'][0],
             'tip': "방금 배운 가사를 일상 대화 문장으로 바꿔 봤어요. 이렇게 한 번 더 말해 보면 입에 붙어요.",
             'pron': spec['pron']},
            {'type': 'shadow', 'en': s0[0], 'ko': s0[1], 'pron': spec['pron']},
        ]

        # ⑥ 상황에 맞는 뜻 고르기 — 가사를 실제로 언제 쓰는지 확인
        sopts, sans = rotate(scene_opts, (i + 2) % 4)
        questions.append({
            'type': 'choice',
            'prompt': '💬 "' + scene_line + '" — 이 표현, 실제 대화에서 언제 쓸까요?',
            'options': sopts, 'answer': sans,
            'explain': scene_explain,
        })

        num = i + 1
        lessons.append({
            'id': 'pop-%02d' % num,
            'track': 'pop',
            'ref': 's%02d' % num,
            'unit': spec['unit'],
            'emoji': spec['emoji'],
            'title': spec['song'],
            'artist': spec['artist'],
            'year': spec['year'],
            'focus': spec['focus'],
            'meaning': spec['meaning'],
            'sub': spec['artist'] + ' · ' + str(spec['year']) + ' · 6문항',
            'desc': '오늘 배울 표현: ' + spec['focus'],
            'tip': spec['tip'],
            'pron': spec['pron'],
            'video': ('https://www.youtube.com/results?search_query='
                      + quote_plus(spec['artist'] + ' ' + spec['song'] + ' official')),
            'phrases': [{'en': en, 'ko': ko} for en, ko in spec['sents']],
            'questions': questions,
        })

    unit_ids = {u['id'] for u in UNITS}
    for spec in SONG_SPECS:
        if spec['unit'] not in unit_ids:
            raise SystemExit('알 수 없는 유닛: %s' % spec['unit'])
    for u in UNITS:
        if not any(l['unit'] == u['id'] for l in lessons):
            raise SystemExit('레슨이 없는 유닛: %s' % u['id'])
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
    out = ['/* Daily Lingo — pop-lessons.js (%s)' % VERSION,
           ' * 🎵 팝송으로 배우는 영어 — 오아시스·비틀즈·빌리 아일리시·올드팝·최신 팝 20곡의',
           ' * 핵심 가사 한 줄을 회화 표현으로 옮긴 듀오링고형 레슨 정적 파일.',
           ' *',
           ' *   tools/gen_pop_lessons.py 가 자동 생성합니다. 직접 고치지 말고',
           ' *   SONG_SPECS를 고친 뒤 다시 생성하세요.',
           ' *',
           ' * %d유닛 · %d레슨 · %d문항' % (len(UNITS), len(lessons), n_q),
           ' * 문항 유형: listen · assemble · blank · shadow · choice (앱 본편과 동일한 엔진)',
           ' * 전체 가사는 담지 않습니다. 곡마다 회화에 쓰는 핵심 가사 3줄만 옮겼습니다.',
           ' * 개인 식별 정보 없음 · 정적 데이터만 담당',
           ' */',
           '(function (global) {',
           '  "use strict";',
           '',
           '  const POP_UNITS = [']
    for u in UNITS:
        out.append('    ' + compact(u) + ',')
    out.append('  ];')
    out.append('')
    out.append('  const POP_LESSONS = [')
    for l in lessons:
        out.append('    {')
        for k in ('id', 'track', 'ref', 'unit', 'emoji', 'title', 'artist', 'year', 'focus',
                  'meaning', 'sub', 'desc', 'tip', 'pron', 'video'):
            out.append('      %s: %s,' % (k, js_str(l[k]) if k != 'year' else str(l[k])))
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
    out.append('  global.DL_POP_UNITS = POP_UNITS;')
    out.append('  global.DL_POP_LESSONS = POP_LESSONS;')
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
            print('pop-lessons.js가 SONG_SPECS와 어긋납니다. 다시 생성하세요.')
            return 1
        print('pop-lessons.js 최신 상태 · %d레슨 %d문항' % (len(lessons), n_q))
        return 0
    open(OUT, 'w', encoding='utf-8').write(body)
    print('pop-lessons.js 생성: %d레슨 %d문항' % (len(lessons), n_q))
    for u in UNITS:
        got = [l for l in lessons if l['unit'] == u['id']]
        print('  %s %s: %d레슨 %d문항' % (u['id'], u['title'], len(got),
                                          sum(len(l['questions']) for l in got)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
