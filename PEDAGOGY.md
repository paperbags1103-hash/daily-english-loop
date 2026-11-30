# Daily Lingo 교수설계 노트 (PEDAGOGY)

이 문서는 Daily Lingo v2.0의 커리큘럼·드릴·복습 구조를 어떤 연구와 원칙에 근거해 설계했는지 기록합니다.
대상은 **성인 초급 학습자**(회화 목표, 하루 10분, 혼자 학습, 시험 대비가 아닌 실전 사용)입니다.

---

## 1. 설계 전제

| 항목 | 전제 | 설계 반영 |
| --- | --- | --- |
| 학습자 | 성인, 영어 회화 초급(A1~A2), 문법 설명보다 바로 쓰는 문장을 원함 | 한국어 상황 프롬프트 → 영어 산출 중심, 설명은 1문장 팁으로 제한 |
| 시간 | 하루 10분 안팎, 출퇴근·통화 전 짧은 루틴 | 8초 워밍업 → 레슨 6문항 → 복습 → 통화 미션의 10분 템플릿 |
| 목표 | 여행·일상·직장에서 막히지 않는 회화 | CEFR A1→A2→B1 can-do를 단계(Step)로 나눠 배치 |
| 환경 | 모바일 브라우저, 음성합성(TTS)·마이크 사용 가능 | 듣기·따라 말하기·마이크 유사도 채점을 기본 제공 |
| 기록 | 서버 전송 없이 기기 안 저장 | localStorage 기반 SRS·북마크·진도 |

---

## 2. CEFR 단계와 can-do 기준

CEFR(Common European Framework of Reference for Languages)은 언어 능력을 **수행 중심(action-oriented)** 으로 기술하고, A1~C2 6단계를 **“can do” 서술문**으로 정의합니다. 이 앱은 그중 A1·A2·B1의 말하기 상호작용 기술을 커리큘럼 목표로 삼았습니다.

- **A1 (입문·생존)**: “I can interact in a simple way provided the other person is prepared to repeat or rephrase things at a slower rate of speech and help me formulate what I'm trying to say. I can ask and answer simple questions in areas of immediate need or on very familiar topics.” — 자기소개, 주문, 길 묻기처럼 **즉각적 필요**를 해결하는 고정 표현.
- **A2 (기초·일상)**: “I can communicate in simple and routine tasks requiring a simple and direct exchange of information on familiar topics and activities. I can handle very short social exchanges…” — 병원·호텔·쇼핑처럼 **일상 과업**을 짧은 주고받기로 처리.
- **B1 (중급·실전)**: “I can deal with most situations likely to arise whilst travelling… I can enter unprepared into conversation on topics that are familiar… I can briefly give reasons and explanations for opinions and plans.” — **이유·의견·문제 해결**까지 말로 풀어내기.

> 출처: Council of Europe, *CEFR* (2001) 및 *CEFR Companion Volume* (2020); CEFR self-assessment grid의 spoken interaction 서술문.

### 앱의 단계 매핑

| Step | CEFR | 유닛 | 목표 can-do | 핵심 언어 기능 |
| --- | --- | --- | --- | --- |
| **Step 1 · 생존 기초** | A1 | Unit 1~4 | 인사·주문·길찾기·쇼핑을 고정 표현으로 해결 | 현재시제, 의문문, Can I / I'd like / How much |
| **Step 2 · 일상 확장** | A2 | Unit 5~8 | 감정·병원·호텔·교환 문제를 직접 처리 | 과거·현재완료·미래(be going to), 문제 진술 |
| **Step 3 · 실전 도약** | A2+ → B1 | Unit 9~12 | 이유·의견·정중한 거절·예약 변경·돌발 상황 대처 | because/so, I think, I'd rather, Would you mind, I'm afraid |

단계 구분은 홈 학습 트리에 `Step 1 · 생존 기초` / `Step 2 · 일상 확장` / `Step 3 · 실전 도약` 헤더와 CEFR 배지로 표시해, 학습자가 **지금 어느 단계에 있고 다음 단계가 무엇인지**를 항상 볼 수 있게 했습니다.

---

## 3. Paul Nation의 Four Strands(네 가닥) 균형

Nation(2007)은 언어 과정의 활동을 네 가닥으로 분류하고, 균형 잡힌 과정이라면 **각 가닥에 대략 같은 시간(약 25%씩)** 을 배분해야 한다고 제안합니다.

1. **의미 중심 입력(meaning-focused input)** — 이해에 초점을 둔 듣기·읽기. 조건: 대부분(95~98%)이 아는 언어, 흥미, 많은 양.
2. **의미 중심 출력(meaning-focused output)** — 메시지를 전달하려는 말하기·쓰기. 조건: 익숙한 내용, 의사소통 목적, 약간의 미지 언어, 충분한 기회.
3. **언어 초점 학습(language-focused learning)** — 발음·어휘·문법을 의식적으로 학습. 전체의 1/4을 넘지 않게, **간격을 두고 반복**해 주의를 기울일 것.
4. **유창성 발달(fluency development)** — 이미 아는 것을 더 빠르고 매끄럽게. 조건: 완전히 익숙한 언어, 의미 초점, **속도를 높이라는 압박**, 많은 양.

### 앱 기능 → 네 가닥 매핑

| 가닥 | 앱 기능 | 구체적 장치 |
| --- | --- | --- |
| 의미 중심 입력 | 연음 듣기, 레슨 듣기 문항, 시나리오 상대 대사 | 0.72x 또박 ↔ 1.0x 실전 비교 청취, TTS 반복, 4지선다 의미 확인 |
| 의미 중심 출력 | 단어 블록 조립, 섀도잉, 시나리오 핑퐁, 통화 미션 | 한국어 상황 → 영어 문장 산출, 마이크 유사도, 실제 대화 턴 리허설 |
| 언어 초점 학습 | 패턴 드릴, 빈칸·문법 팁, 발음 팁 | 뼈대 15종 × 6문장 교체 연습, 오답 이유 1줄 설명 |
| 유창성 발달 | 8초 반응 워밍업, 패턴 반복, 시나리오 재도전 | 8초 카운트다운(안 나온 문장 우선·주제 표현 섞기), 같은 뼈대로 6문장 연속 산출, 완료 후 재시작 |

이 매핑은 “설명을 많이 읽는 앱”이 아니라 **듣고 → 말하고 → 필요한 것만 짚고 → 빠르게 반복하는 앱**이 되도록 하기 위한 것입니다. Nation이 강조한 대로 언어 초점 학습은 전체의 1/4을 넘지 않게, 나머지는 실제 의미 사용에 두었습니다.

> 출처: Nation, P. (2007). *The Four Strands*. Innovation in Language Learning and Teaching, 1(1), 2–13. https://doi.org/10.2167/illt039.0

---

## 4. 고정 청크(formulaic sequences) 우선

초급 성인 학습자는 문법 규칙을 조합해 문장을 만들기 전에, **통째로 외운 표현(청크)** 을 상황에 맞게 꺼내 쓰는 전략을 많이 씁니다. Wray(2000)는 공식적 표현(formulaic sequence)을 “의미 요소의 연속으로, 분석 없이 통째로 저장·인출되는 것”으로 정의했고, Wood(2006)는 이런 청크가 **휴지(pause)를 줄이고 발화 런(run)을 길게** 해 유창성에 직접 기여한다고 보고했습니다.

그래서 이 앱은:

- **레슨마다 핵심 표현 2개를 먼저 제시**하고, 6문항이 그 표현을 여러 각도(조립·선택·빈칸·듣기·따라 말하기)로 반복합니다.
- **패턴 드릴**은 `Can I get ___?`처럼 뼈대를 고정하고 슬롯만 바꿔 6문장을 연속 산출합니다. 문장을 매번 새로 조립하는 부담을 줄이고, 같은 틀의 **자동화**를 노립니다.
- **시나리오 핑퐁**은 실제 대화 순서(상대 발화 → 내 반응)로 청크를 **맥락 속에서** 인출하게 합니다.

> 출처: Wray, A. (2000). *Formulaic sequences in second language teaching*. Applied Linguistics, 21(4), 463–489. / Wood, D. (2006). *Uses and functions of formulaic sequences in second language speech*. Canadian Modern Language Review, 63(1), 13–36.

---

## 5. 간격 반복과 인출 연습

- **간격 효과(spacing effect)**: 같은 시간을 한 번에 몰아 공부하는 것보다 **나눠서** 만나는 편이 장기 기억에 유리합니다. Cepeda et al.(2006)의 839개 비교 메타분석에서 간격 학습은 즉시·장기 모두에서 몰아 학습보다 우수했고, **최적 간격은 기억 유지 기간이 길수록 길어집니다**. Cepeda et al.(2008)은 최적 간격이 유지 기간의 약 10~20% 수준이라고 정리했습니다(1주 유지 목표면 하루~이틀, 1년 목표면 몇 주).
- **인출 연습(retrieval practice / testing effect)**: 다시 읽는 것보다 **기억에서 꺼내 보는 것**이 장기 기억을 더 강하게 만듭니다(Roediger & Karpicke, 2006). 앱이 “정답을 보여 주는” 대신 **한국어 상황을 보고 영어로 먼저 말하게** 하는 이유입니다.

### 앱의 SRS 규칙

| 단계 | 다음 복습 | 근거 |
| --- | --- | --- |
| 1일 | 학습 다음 날 | 초기 망각이 가장 급격한 구간 |
| 3일 | 1일 단계 통과 후 | 간격을 늘려 인출 난이도 상승 |
| 7일 | 3일 단계 통과 후 | 주간 유지 확인 |
| 마스터 | 이후 표현집에 유지 | 장기 보관, 필요 시 재학습 |

틀린 문장은 1일 단계로 되돌리고, ★로 담은 표현은 학습자가 직접 고른 “쓸 표현”으로 같은 간격을 적용합니다. 복습은 **텍스트를 다시 보여 주는 방식이 아니라 문장을 산출/선택하게 하는 방식**으로 진행됩니다.

> 출처: Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). *Distributed practice in verbal recall tasks*. Psychological Bulletin, 132(3), 354–380. / Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). *Spacing effects in learning*. Psychological Science, 19(11), 1095–1102. / Roediger, H. L., & Karpicke, J. D. (2006). *Test-enhanced learning*. Psychological Science, 17(3), 249–255.

---

## 6. 성인 학습자와 말하기 불안

성인은 자기 이미지와 체면에 민감해 **틀릴까 봐 말을 피하는** 경향이 있습니다. 또한 절차적 기술은 설명을 아는 것과 별개로, **반복 수행을 통해 자동화**되어야 합니다.

앱의 대응:

- **실패 비용을 낮춤**: 4지선다·단어 칩·첫 단어 힌트로 “완전히 백지” 상태를 만들지 않음.
- **말할 시간을 예측 가능하게**: 8초 카운트다운, 일시정지·다시하기, “말했어요! 다음 문장” 대체 버튼.
- **작은 성공을 자주**: 6문항 단위, 완료 화면, 콤보·XP, 단계별 진행 배지.
- **실전 전 리허설**: 시나리오 핑퐁과 통화 미션으로 실제 대화 전에 같은 흐름을 한 번 경험.

---

## 6-b. 문장 확장(빌드업)과 이미지 기반 체화 — 키위새 학습법

유튜브 **영어 키위새(@eng_kiwi, 김윤진)** 는 “아는 영어와 말할 수 있는 영어 사이의 칸을 옮기는 연습”을 핵심으로 두고, ① 완전한 뼈대 문장에 덩어리를 하나씩 끼워 넣어 길게 말하기 ② 한국어 1:1 번역 대신 **상황 이미지**로 구동사·뉘앙스 이해하기 ③ 혼자 한국어 하듯 영어로 혼잣말하기를 반복합니다. 채널의 대표 예시가 그대로 훈련 설계가 됩니다.

> *The cafe closed down. → The cafe I used to stop by closed down. → The cafe I used to stop by every Friday closed down. → The cafe I used to stop by every Friday, which was my day off, closed down.* (영상 「영어 긴문장 빌드업!」)
>
> *I wanna hang out. → with my friends → all night → like I used to back in college.* (영상 「아직도 놀자를 let's play로 해?」)

이를 앱에서는 **문장 빌드업 13세트 × 4단계**로 옮겼습니다. 이 설계가 기대는 근거는 다음과 같습니다.

- **통사 점화(syntactic priming)** — 같은 구조를 반복 산출하면 그 구조가 다음 발화에서 더 쉽게 나옵니다(Bock, 1986). 뼈대를 고정하고 슬롯만 늘리는 훈련은 이 효과를 의도적으로 씁니다.
- **문장 결합(sentence combining)** — 두 문장을 관계절·분사구·접속사로 묶는 훈련은 통사적 복잡성과 작문·발화의 질을 함께 올린다는 연구가 꾸준히 보고되었습니다(Graham & Perin, 2007의 메타분석).
- **이미지를 통한 의미 표상** — 어휘를 모국어 번역쌍으로 저장하면 인출 경로가 하나뿐이지만, 상황·장면과 함께 저장하면(dual coding, Paivio) 인출 단서가 늘어납니다. 그래서 모든 단계에 번역이 아닌 `image` 한 줄을 붙였습니다.
- **청크 단위 확장** — 한 번에 문장 전체를 늘리지 않고 덩어리(청크) 하나만 붙입니다. 작업기억 부담을 4~5개 단위로 유지하려는 설계입니다(Cowan, 2001).

구동사·뉘앙스 카드 12장은 같은 원리로 **두 표현의 그림 차이**를 나란히 놓았습니다(`stop by` vs `visit`, `come across` vs `run into`, `go off` vs `ring`). “정답 하나를 외우기”보다 “둘 중 어느 그림인지 고르기”가 실제 발화 순간의 판단과 가깝기 때문입니다.

매일 쓰는 72문장(영상 원문 73문장)은 **인풋 → 인출 → 상호작용** 순서로 배치했습니다. 문장을 듣고(TTS) ★로 담고, 그 문장이 실제 대답이 되는 상대 발화와 짝지어 **핑퐁 대화**로 받아칩니다. 고립된 문장 암기가 아니라 ‘대화 속 자리’로 저장하려는 의도입니다.

### 6.3 듀오링고식 레슨 — 같은 훈련, 한 문제씩

읽고 넘기는 화면만으로는 산출(인출) 연습이 빠집니다. 그래서 키위새 데이터를 본편 유닛과 같은 엔진의 **레슨 32개(179문항)** 로 다시 나눴습니다.

- **인출 우선** — 읽기 카드로 먼저 보여 주지 않고, 듣기·조립·빈칸으로 먼저 꺼내게 합니다(testing effect, Roediger & Karpicke 2006).
- **즉시 교정** — 한 문항마다 정답·오답을 바로 확정해 잘못된 형태가 강화되기 전에 고칩니다.
- **간격·복습 연결** — 틀린 문장은 표현집·SRS(1→3→7→마스터일)로 자동 등록되어 다음 날 다시 만납니다.
- **과제 분할** — 빌드업 한 세트(4단계)는 레슨 하나(6문항)로, 뉘앙스 카드는 4문항으로, 72문장 주제는 6~8문항으로 나눠 작업기억 부담을 낮췄습니다.
- **동기 설계** — 진행 바·하트·콤보·XP·완료 화면으로 한 세션을 끝내는 경험을 만들어, 짧은 학습을 매일 반복하게 합니다.

> 참고: 영어 키위새 유튜브 채널 https://www.youtube.com/@eng_kiwi — 「교과서엔 없는데 원어민은 매일 쓰는 영어 72문장」(2026-11-07), 「이 구조를 알고 나서 영어가 앞으로 술술 나왔습니다」, 「혼자 한국어 하듯 영어를 길게 말하는 방법!」, 「영어 긴문장 빌드업!」.

---

## 7. 커리큘럼 구조와 문항 설계 규칙

### 7.1 전체 볼륨

| 구성 | 설계 | 문항 수 |
| --- | --- | --- |
| 정규 커리큘럼 | 12유닛 × 3레슨 × 6문항 | **216** |
| 패턴 드릴 | 15뼈대 × 6문장 | **90** |
| 연음 듣기 | 축약·연음 30개 | **30** |
| 시나리오 핑퐁 | 12상황 × 내 대사 3~5턴 | **47턴** |
| 8초 워밍업 | 30문장 풀에서 5문장씩 순환 | **30** |
| 문장 빌드업 (키위새) | 13세트 × 4단계 | **52** |
| 매일 쓰는 72문장 (키위새) | 7주제 × 6~16문장 | **73** |
| 키위새 듀오링고 레슨 | 32레슨(빌드업 13 · 뉘앙스 12 · 72문장 7) | **179** |
| **합계** | | **717** |

### 7.2 레슨 1개의 6문항 루프

1. **조립(assemble)** — 한국어 뜻을 보고 단어 칩으로 문장을 만든다. (산출)
2. **선택(choice)** — 실제 상황에서 자연스러운 반응을 고른다. (의미 판단)
3. **빈칸(blank)** — 핵심 문법·콜로케이션 한 곳을 채운다. (언어 초점)
4. **듣기(listen)** — TTS를 듣고 같은 문장을 고른다. (입력·변별)
5. **조립(assemble)** — 두 번째 핵심 표현을 산출한다. (산출)
6. **따라 말하기(shadow)** — 두 표현을 이어 붙인 문장을 듣고 따라 말한다. (유창성·발음)

한 레슨 안에서 **입력 → 언어 초점 → 산출 → 유창성**이 한 번씩 돌아가고, 새 표현은 2개를 넘지 않게 했습니다.

### 7.3 유닛별 주제

| Step | 유닛 | 레슨 |
| --- | --- | --- |
| 1 | U1 첫 만남과 주문 | 첫 만남 인사 · 카페 주문 · 식당 주문·계산 |
| 1 | U2 일상과 약속 | 하루 일과 · 약속 잡기 · 시간과 요일 |
| 1 | U3 길과 여행 | 길 묻기 · 버스와 지하철 · 호텔과 공항 |
| 1 | U4 쇼핑과 요청 | 옷과 물건 사기 · 가격과 결제 · 정중한 요청과 거절 |
| 2 | U5 감정과 수다 | 감정 표현 · 일상 수다 · 전화와 약속 확인 |
| 2 | U6 병원과 약국 | 증상 말하기 · 약 사기 · 진료 예약과 접수 |
| 2 | U7 호텔·공항 트러블 | 객실 문제 · 지연과 수하물 · 입국과 탑승 |
| 2 | U8 교환·환불과 문제 해결 | 옷 교환·환불 · 고장과 수리 · 주문 문제 |
| 3 | U9 이유와 의견 | 이유 말하기 · 의견 말하기 · 선호와 대안 |
| 3 | U10 정중한 부탁과 거절 | 정중한 부탁 · 정중한 거절 · 불만과 사과 |
| 3 | U11 전화와 예약 변경 | 전화 예약 · 예약 변경·취소 · 통화 문제 해결 |
| 3 | U12 직장과 돌발 상황 | 사무실 스몰토크 · 회의·일정 조율 · 돌발 상황 대처 |

---

## 8. 10분 데일리 루틴(권장)

| 시간 | 활동 | 가닥 |
| --- | --- | --- |
| 0~2분 | 8초 반응 워밍업 1세트(5문장) | 유창성 |
| 2~7분 | 오늘의 레슨 1개(6문항) 또는 패턴 드릴 1뼈대 | 입력·언어 초점·산출 |
| 7~9분 | 복습 탭의 오늘 문장(1·3·7일) | 인출·간격 |
| 9~10분 | 통화 미션 복사 → AI 비서와 3분 롤플레이 | 의미 중심 출력 |

주 1회는 시나리오 핑퐁 2~3개를 골라 **연속 리허설**하고, 완료 화면에서 ★로 담은 표현을 복습 탭에서 확인합니다.

**키위새 루틴(길게 말하기가 목표인 날)**

| 시간 | 활동 | 가닥 |
| --- | --- | --- |
| 0~3분 | 문장 빌드업 1세트(4단계, 단계마다 10초 반응) | 산출·통사 확장 |
| 3~6분 | 72문장 한 주제 듣고 ★담기 | 입력 |
| 6~9분 | 같은 주제로 핑퐁 대화 | 상호작용·인출 |
| 9~11분 | 1분 혼잣말(장면 5개) | 유창성 |

---

## 9. 측정과 개선

앱은 학습 기록을 기기 안에서만 계산해 다음을 보여 줍니다.

- **정답률·XP·연속일**: 오늘의 학습량과 꾸준함.
- **오답 노트·복습 예정 수**: 인출이 약한 표현의 양.
- **취약 표현(weak)**: 레슨·통화 미션 프롬프트에 자동 포함.
- **패턴·연음·시나리오 완료 수**: Step별 드릴 균형 확인.
- **빌드업 세트 완료·뉘앙스 카드 열람·72문장 대화 완료·혼잣말 횟수**: “길게 말하기” 훈련의 진도.

개선 원칙: 새 콘텐츠를 늘릴 때는 ① 기존 문항과 **문장이 겹치지 않는지** ② 각 레슨이 6문항 루프를 지키는지 ③ CEFR 단계에 맞는 기능(시제·화행)인지 ④ 4가닥 중 어느 가닥을 담당하는지 를 먼저 확인합니다.

---

## 10. 참고문헌

1. Council of Europe. (2001). *Common European Framework of Reference for Languages: Learning, teaching, assessment*. Cambridge University Press. https://www.coe.int/en/web/common-european-framework-reference-languages
2. Council of Europe. (2020). *CEFR Companion Volume with New Descriptors*. https://www.coe.int/en/web/common-european-framework-reference-languages
3. Nation, P. (2007). The Four Strands. *Innovation in Language Learning and Teaching, 1*(1), 2–13. https://doi.org/10.2167/illt039.0
4. Wray, A. (2000). Formulaic sequences in second language teaching: Principle and practice. *Applied Linguistics, 21*(4), 463–489. https://doi.org/10.1093/applin/21.4.463
5. Wood, D. (2006). Uses and functions of formulaic sequences in second language speech. *Canadian Modern Language Review, 63*(1), 13–36. https://doi.org/10.3138/cmlr.63.1.13
6. Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3), 354–380. https://doi.org/10.1037/0033-2909.132.3.354
7. Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. *Psychological Science, 19*(11), 1095–1102. https://doi.org/10.1111/j.1467-9280.2008.02209.x
8. Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science, 17*(3), 249–255. https://doi.org/10.1111/j.1467-9280.2006.01693.x
9. Krashen, S. (1982). *Principles and Practice in Second Language Acquisition*. Pergamon. (이해 가능한 입력)
10. Swain, M. (1985). Communicative competence: Some roles of comprehensible input and comprehensible output in its development. In Gass & Madden (Eds.), *Input in Second Language Acquisition*. (출력 가설)
11. Bock, J. K. (1986). Syntactic persistence in language production. *Cognitive Psychology, 18*(3), 355–387. (통사 점화)
12. Graham, S., & Perin, D. (2007). A meta-analysis of writing instruction for adolescent students. *Journal of Educational Psychology, 99*(3), 445–476. (문장 결합 훈련)
13. Paivio, A. (1986). *Mental Representations: A Dual Coding Approach*. Oxford University Press. (이중 부호화)
14. Cowan, N. (2001). The magical number 4 in short-term memory. *Behavioral and Brain Sciences, 24*(1), 87–114. (작업기억 용량)
15. 영어 키위새(@eng_kiwi) 유튜브 채널. https://www.youtube.com/@eng_kiwi — 문장 빌드업·이미지 기반 뉘앙스·혼잣말·72문장 영상 자료.
