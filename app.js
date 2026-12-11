/* Daily Lingo — app
 * 듀오링고 스타일 초급 영어 회화 학습 웹앱
 * localStorage 기반 · GitHub Pages 정적 배포
 */
(function () {
  'use strict';

  /* =========================================================
   * 0. utils
   * ======================================================= */
  var APP_VERSION = '2.7.1';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function nonEmpty(v) { return typeof v === 'string' && v.trim().length > 0; }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function dateKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  var WEEK = ['일', '월', '화', '수', '목', '금', '토'];
  function todayLabel() {
    var d = new Date();
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + WEEK[d.getDay()] + '요일';
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function shuffleDifferent(arr) {
    if (arr.length < 2) return arr.slice();
    var out = shuffle(arr), guard = 0;
    while (out.join(' ').toLowerCase() === arr.join(' ').toLowerCase() && guard++ < 12) out = shuffle(arr);
    return out;
  }
  function normalize(s) {
    return String(s).toLowerCase().replace(/[.,!?;:'"’”“]/g, '').replace(/\s+/g, ' ').trim();
  }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2100);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function downloadText(filename, text, mime) {
    var blob = new Blob([text], { type: mime || 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  /* =========================================================
   * 1. store
   * ======================================================= */
  var STORE_KEY = 'dailyLingo.state.v1';

  function defaultState() {
    return {
      version: 1,
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      dailyGoal: 30,
      muted: false,
      ttsRate: 0.92,
      lessons: {},
      wrong: {},
      days: {},
      customUnits: [],
      seededUnits: {},
      warmup: { runs: 0, fast: 0, lastSet: null, seen: [] },
      drill: { patterns: {}, linking: {}, scenarios: {} },
      srs: {},
      call: { preps: 0, lastAt: 0, lastLesson: null, topicId: '', used: [] },
      kiwi: { buildup: {}, nuance: {}, dlg: {}, talk: { runs: 0, lastAt: 0 }, lessons: {} },
    };
  }

  var state = loadState();
  seedLessonsFromApp();   /* 앱에 미리 담아 둔 오늘의 회화 유닛을 처음 한 번만 넣어요 */

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      var st = defaultState();
      for (var k in parsed) {
        if (Object.prototype.hasOwnProperty.call(parsed, k)) st[k] = parsed[k];
      }
      if (!st.lessons || typeof st.lessons !== 'object') st.lessons = {};
      if (!st.wrong || typeof st.wrong !== 'object') st.wrong = {};
      if (!st.days || typeof st.days !== 'object') st.days = {};
      if (!Array.isArray(st.customUnits)) st.customUnits = [];
      if (!st.warmup || typeof st.warmup !== 'object') st.warmup = { runs: 0, fast: 0, lastSet: null };
      if (!st.drill || typeof st.drill !== 'object') st.drill = { patterns: {}, linking: {}, scenarios: {} };
      if (!st.drill.patterns || typeof st.drill.patterns !== 'object') st.drill.patterns = {};
      if (!st.drill.linking || typeof st.drill.linking !== 'object') st.drill.linking = {};
      if (!st.drill.scenarios || typeof st.drill.scenarios !== 'object') st.drill.scenarios = {};
      if (!st.srs || typeof st.srs !== 'object') st.srs = {};
      if (!st.call || typeof st.call !== 'object') st.call = { preps: 0, lastAt: 0, lastLesson: null };
      if (!st.kiwi || typeof st.kiwi !== 'object') st.kiwi = {};
      if (!st.kiwi.buildup || typeof st.kiwi.buildup !== 'object') st.kiwi.buildup = {};
      if (!st.kiwi.nuance || typeof st.kiwi.nuance !== 'object') st.kiwi.nuance = {};
      if (!st.kiwi.dlg || typeof st.kiwi.dlg !== 'object') st.kiwi.dlg = {};
      if (!st.kiwi.talk || typeof st.kiwi.talk !== 'object') st.kiwi.talk = { runs: 0, lastAt: 0 };
      if (!st.kiwi.lessons || typeof st.kiwi.lessons !== 'object') st.kiwi.lessons = {};
      if (typeof st.ttsRate !== 'number' || !(st.ttsRate >= 0.8 && st.ttsRate <= 1.05)) st.ttsRate = 0.92;
      return st;
    } catch (e) {
      return defaultState();
    }
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* quota / private mode */ }
  }

  /* 앱에 미리 담아 둔 맞춤 유닛(daily-lessons.js)을 학습 트리에 넣어요.
   * 복사·붙여넣기 없이 바로 [✨ 내 맞춤 레슨]에 나타나고,
   * 사용자가 지운 유닛은 seededUnits 기록 덕분에 다시 되살아나지 않아요. */
  function seedLessonsFromApp() {
    var seeds = window.DL_APP_UNITS || [];
    if (!Array.isArray(seeds) || !seeds.length) return;
    if (!state.seededUnits || typeof state.seededUnits !== 'object') state.seededUnits = {};
    var changed = 0;
    seeds.forEach(function (u) {
      if (!u || !u.id) return;
      var mine = null;
      state.customUnits.forEach(function (x) { if (!mine && x && x.id === u.id) mine = x; });
      var fresh = JSON.parse(JSON.stringify(u));
      if (mine) {
        /* 같은 id의 유닛을 앱에서 고쳐 올리면, 지우지 않고 남아 있는 유닛은 최신 내용으로 바꿔요.
         * 레슨 id가 그대로라 그동안 푼 기록은 유지됩니다. 사용자가 지운 유닛은 아래에서
         * seededUnits 기록 때문에 다시 생기지 않아요. */
        if (JSON.stringify(mine.lessons) !== JSON.stringify(fresh.lessons)) {
          mine.lessons = fresh.lessons;
          mine.title = fresh.title;
          mine.subtitle = fresh.subtitle;
          mine.emoji = fresh.emoji;
          if (fresh.color) mine.color = fresh.color;
          changed += 1;
        }
        state.seededUnits[u.id] = true;
        return;
      }
      if (state.seededUnits[u.id]) return;
      state.seededUnits[u.id] = true;
      state.customUnits.push(fresh);
      changed += 1;
    });
    if (changed) saveState();
  }
  function ensureDay(key) {
    var k = key || dateKey();
    if (!state.days[k]) state.days[k] = { xp: 0, correct: 0, total: 0, lessons: [], wrong: [] };
    var d = state.days[k];
    if (!Array.isArray(d.lessons)) d.lessons = [];
    if (!Array.isArray(d.wrong)) d.wrong = [];
    return d;
  }

  /* =========================================================
   * 2. curriculum access
   * ======================================================= */
  var UNITS = window.DL_CURRICULUM || [];
  var TYPES = window.DL_TYPES || ['assemble', 'choice', 'blank', 'listen', 'shadow'];
  var SAMPLE = window.DL_SAMPLE_UNIT;
  var WARMUP_SETS = window.DL_WARMUP || [];

  var TYPE_LABEL = {
    assemble: '단어 블록 조립',
    choice: '4지선다',
    blank: '빈칸 채우기',
    listen: '듣기',
    shadow: '따라 말하기',
  };

  function allUnits() {
    var out = UNITS.map(function (u) {
      return { id: u.id, title: u.title, short: u.short, subtitle: u.subtitle, emoji: u.emoji, color: u.color, lessons: u.lessons, custom: false };
    });
    state.customUnits.forEach(function (u) {
      out.push({
        id: u.id, title: u.title, short: u.title, subtitle: u.subtitle || 'AI 비서가 만든 맞춤 레슨',
        emoji: u.emoji || '✨', color: u.color || 'purple', lessons: u.lessons || [], custom: true,
      });
    });
    return out;
  }
  function lessonKey(unitId, lessonId) { return unitId + '/' + lessonId; }
  function isDone(unitId, lessonId) {
    var rec = state.lessons[lessonKey(unitId, lessonId)];
    return !!(rec && rec.done);
  }
  function isUnlocked(unitIdx, lessonIdx) {
    var units = allUnits();
    if (!units[unitIdx]) return false;
    if (units[unitIdx].custom) return true;
    if (lessonIdx > 0) return isDone(units[unitIdx].id, units[unitIdx].lessons[lessonIdx - 1].id);
    if (unitIdx === 0) return true;
    var prev = units[unitIdx - 1];
    var last = prev.lessons[prev.lessons.length - 1];
    return !!(last && isDone(prev.id, last.id));
  }
  function currentLesson() {
    var units = allUnits();
    for (var ui = 0; ui < units.length; ui++) {
      for (var li = 0; li < units[ui].lessons.length; li++) {
        if (!isDone(units[ui].id, units[ui].lessons[li].id)) {
          return { unit: units[ui], lesson: units[ui].lessons[li], unitIdx: ui, lessonIdx: li };
        }
      }
    }
    return null;
  }
  function countLessons() {
    var total = 0, done = 0;
    allUnits().forEach(function (u) {
      u.lessons.forEach(function (l) { total++; if (isDone(u.id, l.id)) done++; });
    });
    return { total: total, done: done };
  }
  function qText(q) { return q.en || q.sentence || q.prompt || ''; }
  function qKo(q) { return q.ko || ''; }
  function qTip(q) { return q.explain || q.tip || ''; }
  function sourceOf(unitId, lessonId) {
    var units = allUnits();
    for (var i = 0; i < units.length; i++) {
      if (units[i].id !== unitId) continue;
      for (var j = 0; j < units[i].lessons.length; j++) {
        if (units[i].lessons[j].id === lessonId) {
          return { unitTitle: units[i].title, lessonTitle: units[i].lessons[j].title };
        }
      }
    }
    return { unitTitle: unitId, lessonTitle: lessonId };
  }

  /* =========================================================
   * 3. sound (Web Audio API)
   * ======================================================= */
  var Sound = {
    ctx: null,
    init: function () {
      if (this.ctx) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try { this.ctx = new AC(); } catch (e) { this.ctx = null; }
    },
    tone: function (freq, delay, dur, type, gain) {
      if (state.muted) return;
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch (e) { } }
      var t0 = this.ctx.currentTime + delay;
      var osc = this.ctx.createOscillator();
      var g = this.ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain || 0.14, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    },
    correct: function () { this.tone(784, 0, 0.12, 'sine', 0.13); this.tone(1046, 0.1, 0.18, 'sine', 0.12); },
    wrong: function () { this.tone(196, 0, 0.16, 'sawtooth', 0.07); this.tone(147, 0.13, 0.22, 'sawtooth', 0.06); },
    complete: function () {
      var self = this;
      [523, 659, 784, 1046].forEach(function (f, i) { self.tone(f, i * 0.11, 0.26, 'triangle', 0.11); });
    },
    tap: function () { this.tone(660, 0, 0.05, 'sine', 0.05); },
    click: function () { this.tone(520, 0, 0.06, 'square', 0.03); },
  };

  /* =========================================================
   * 4. speech (TTS + recognition)
   * ======================================================= */
  var TTS = {
    ready: 'speechSynthesis' in window,
    voice: null,
    loads: 0,
    _tok: 0,
    DEFAULT_RATE: 0.92,   /* 기본 속도: 대화체. 1.0은 또박또박 읽는 느낌, 0.85 아래는 낭독처럼 늘어진다 */
    SLOW_RATE: 0.78,      /* '천천히' 버튼: 낭독이 아니라 또렷한 대화 */
    FAST_RATE: 1.12,      /* 연음 '빠르게' 비교용 상한 */
    /* 자연스러운 미국식 원어민 음성 이름 (iOS·macOS·Chrome·Windows)
     * Siri·Enhanced·Premium·Natural 음성이 있으면 그것을 먼저 쓴다. */
    GOOD_NAMES: ['siri', 'ava', 'samantha', 'allison', 'nicky', 'aaron', 'evan', 'nathan', 'joelle', 'zoe',
      'susan', 'serena', 'kate', 'stephanie', 'martha', 'tessa', 'paulina', 'veena',
      'google us english', 'google us', 'microsoft aria', 'microsoft jenny', 'microsoft guy',
      'microsoft michelle', 'microsoft andrew', 'microsoft emma', 'microsoft brandon', 'microsoft ashley'],
    /* iOS에 기본 내장된 장난감·효과음 음성 — 낭독에 고르면 어색하다 */
    BAD_NAMES: ['albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'wobble', 'zarvox',
      'trinoids', 'whisper', 'fred', 'junior', 'ralph', 'kathy', 'princess', 'agnes', 'vicki', 'grandma',
      'grandpa', 'rocko', 'shelley', 'deranged', 'hysterical', 'jester'],

    /* 음성 하나의 점수 — en-US · 원어민 · 고품질(향상된/프리미엄)일수록 높다 */
    scoreVoice: function (v) {
      if (!v) return -1;
      var name = String(v.name || '');
      var lower = name.toLowerCase();
      var uri = String(v.voiceURI || '').toLowerCase();
      var lang = String(v.lang || '').replace(/_/g, '-').toLowerCase();
      if (lang.indexOf('en') !== 0) return -1;
      var s = lang.indexOf('en-us') === 0 ? 100 : (lang.indexOf('en-gb') === 0 ? 30 : 10);
      if (/(premium|enhanced|neural|natural)/.test(lower + ' ' + uri)) s += 80;
      if (/siri/.test(lower + ' ' + uri)) s += 60;   /* iOS의 Siri 음성은 회화 억양이 가장 자연스럽다 */
      for (var i = 0; i < this.GOOD_NAMES.length; i++) {
        if (lower.indexOf(this.GOOD_NAMES[i]) !== -1) { s += 35; break; }
      }
      for (var j = 0; j < this.BAD_NAMES.length; j++) {
        if (lower.indexOf(this.BAD_NAMES[j]) !== -1) { s -= 400; break; }
      }
      if (v.localService) s += 2;
      if (v['default']) s += 1;
      return s;
    },

    pick: function () {
      if (!this.ready) return null;
      var list = [];
      try { list = window.speechSynthesis.getVoices() || []; } catch (e) { list = []; }
      this.loads = list.length;
      var best = null, bestScore = 0;
      for (var i = 0; i < list.length; i++) {
        var sc = this.scoreVoice(list[i]);
        if (sc > bestScore) { bestScore = sc; best = list[i]; }
      }
      if (best) this.voice = best;
      return this.voice;
    },

    /* 지금 고른 목소리 설명 (설정 화면 표시용) */
    voiceLabel: function () {
      var v = this.voice || this.pick();
      if (!v) return '브라우저 기본 음성';
      return String(v.name || '기본 음성') + ' · ' + String(v.lang || 'en-US').replace(/_/g, '-');
    },

    /* 소리 내어 읽기 좋은 문장으로 다듬기: 빈칸·기호·따옴표
     * 낭독처럼 끊기지 않게 — 말줄임·쌍점·세미콜론은 짧은 쉼표로 바꾸고,
     * 붙임표는 띄어 발음하며, 물음표·느낌표가 겹치면 하나만 남긴다. */
    speakable: function (text) {
      var s = String(text == null ? '' : text);
      s = s.replace(/<[^>]*>/g, ' ');
      s = s.replace(/[\u2018\u2019\u02BC]/g, "'").replace(/[\u201C\u201D]/g, '"');
      s = s.replace(/\.\.\.|[\u2026]/g, ', ');
      s = s.replace(/[\u2013\u2014]|\s-\s/g, ', ');
      s = s.replace(/(\w)-(\w)/g, '$1 $2');
      s = s.replace(/[;:]/g, ', ');
      s = s.replace(/_{2,}/g, ' ');
      s = s.replace(/[→←↑↓⇒•·※☆★✓✔]/g, ' ');
      s = s.replace(/\s+\/\s+/g, ' or ');
      s = s.replace(/&/g, ' and ');
      s = s.replace(/%/g, ' percent');
      s = s.replace(/([?!])\1+/g, '$1');
      s = s.replace(/\?!/g, '?');
      s = s.replace(/\s+([,?!.])/g, '$1');
      s = s.replace(/([,?!.])(?=[^\s,.?!])/g, '$1 ');
      s = s.replace(/,\s*,/g, ',');
      s = s.replace(/\s+/g, ' ').trim();
      return s;
    },

    /* 요청한 속도를 '회화체' 기준으로 옮긴다.
     *   1.0 이상 요청 → 설정한 대화 속도(기본 0.92)
     *   느리게 요청(0.72 등) → 0.78: 낭독처럼 늘어지지 않는 선
     *   1.15 이상 → 연음 비교용 1.12 */
    baseRate: function () {
      var r = state && typeof state.ttsRate === 'number' ? state.ttsRate : this.DEFAULT_RATE;
      return r >= 0.8 && r <= 1.05 ? r : this.DEFAULT_RATE;
    },
    tuneRate: function (rate) {
      var r = (typeof rate === 'number' && isFinite(rate) && rate > 0) ? rate : 1;
      var base = this.baseRate();
      if (r >= 1.1) return this.FAST_RATE;
      if (r >= 0.99) return base;
      if (r >= 0.85) return Math.min(base, Math.max(0.86, r));
      return Math.max(0.7, Math.min(this.SLOW_RATE, base - 0.12));
    },

    speak: function (text, rate, onEnd, opts) {
      if (!this.ready) { toast('이 브라우저는 음성 재생을 지원하지 않아요.'); return; }
      var synth = window.speechSynthesis;
      var say = this.speakable(text);
      if (!say) { if (onEnd) onEnd(); return; }
      var self = this;
      var exact = !!(opts && opts.exact);
      var tok = (this._tok = (this._tok || 0) + 1);

      var fire = function () {
        if (tok !== self._tok) { if (onEnd) onEnd(); return; }   /* 더 새 요청이 있으면 버린다 */
        var v = self.voice || self.pick();
        var u = new SpeechSynthesisUtterance(say);
        u.lang = (v && /^en[-_]/i.test(String(v.lang || ''))) ? String(v.lang).replace(/_/g, '-') : 'en-US';
        u.rate = exact ? rate : self.tuneRate(rate);
        u.pitch = 1;
        u.volume = 1;
        if (v) u.voice = v;
        if (onEnd) { u.onend = onEnd; u.onerror = onEnd; }
        try { synth.speak(u); } catch (e) { if (onEnd) onEnd(); }
      };

      try {
        if (synth.speaking || synth.pending) {
          synth.cancel();
          /* iOS는 cancel 직후 바로 speak하면 소리가 묻히므로 잠깐 띄운다 */
          setTimeout(fire, 60);
        } else {
          fire();
        }
      } catch (e) { fire(); }
    },

    stop: function () {
      if (!this.ready) return;
      this._tok = (this._tok || 0) + 1;
      try { window.speechSynthesis.cancel(); } catch (e) { }
    },
  };

  /* iOS Safari는 음성 목록을 늦게 채운다.
   * — 이벤트(voiceschanged) + 재시도로 목록이 준비된 뒤 en-US 고품질 음성을 고른다. */
  if (TTS.ready) {
    TTS.pick();
    var synthRef = window.speechSynthesis;
    var onVoices = function () { TTS.pick(); };
    synthRef.onvoiceschanged = onVoices;
    if (typeof synthRef.addEventListener === 'function') {
      try { synthRef.addEventListener('voiceschanged', onVoices); } catch (e) { }
    }
    (function retryVoices(n) {
      TTS.pick();
      var ok = TTS.voice && /^en[-_]/i.test(String(TTS.voice.lang || ''));
      if (!ok && n < 12) setTimeout(function () { retryVoices(n + 1); }, n < 4 ? 300 : 1200);
    })(0);
  }

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  function similarity(a, b) {
    var A = normalize(a).split(' ').filter(Boolean);
    var B = normalize(b).split(' ').filter(Boolean);
    if (!A.length || !B.length) return 0;
    var m = A.length, n = B.length;
    var dp = [];
    for (var i = 0; i <= m; i++) { dp.push(new Array(n + 1).fill(0)); dp[i][0] = i; }
    for (var j = 0; j <= n; j++) dp[0][j] = j;
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        dp[r][c] = Math.min(
          dp[r - 1][c] + 1,
          dp[r][c - 1] + 1,
          dp[r - 1][c - 1] + (A[r - 1] === B[c - 1] ? 0 : 1)
        );
      }
    }
    var dist = dp[m][n];
    return Math.round((1 - dist / Math.max(m, n)) * 100);
  }

  var recActive = null;
  function listenOnce(onResult, onError, onEnd) {
    if (!SR) { onError('unsupported'); return null; }
    try {
      if (recActive) { try { recActive.abort(); } catch (e) { } }
      var rec = new SR();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      rec.continuous = false;
      recActive = rec;
      var done = false;
      rec.onresult = function (ev) {
        done = true;
        var best = '';
        try {
          var res = ev.results[0];
          for (var i = 0; i < res.length; i++) {
            if (res[i].transcript) { best = res[i].transcript; break; }
          }
        } catch (e) { }
        onResult(best);
      };
      rec.onerror = function (ev) { done = true; onError(ev && ev.error ? ev.error : 'error'); };
      rec.onend = function () { recActive = null; if (!done && onEnd) onEnd(); };
      rec.start();
      return rec;
    } catch (e) {
      onError('start-failed');
      return null;
    }
  }

  /* =========================================================
   * 5. HUD / tabs
   * ======================================================= */
  function refreshHud() {
    $('#hudStreak').textContent = state.streak || 0;
    $('#hudXp').textContent = state.xp || 0;
    $('#soundBtn').textContent = state.muted ? '🔇' : '🔊';
    var due = dueCount();
    var dot = $('#reviewDot');
    if (dot) {
      dot.hidden = due === 0;
      dot.textContent = due > 99 ? '99+' : String(due);
    }
  }

  var currentTab = 'home';
  function switchTab(tab) {
    currentTab = tab;
    $$('.tab').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tab') === tab); });
    $$('.screen').forEach(function (s) { s.classList.remove('active'); });
    var scr = $('#screen-' + tab);
    if (scr) scr.classList.add('active');
    if (tab === 'home') renderHome();
    if (tab === 'review') renderReview();
    if (tab === 'shadow') renderShadow();
    if (tab === 'ai') renderAI();
    TTS.stop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* =========================================================
   * 6. home
   * ======================================================= */
  function renderHome() {
    var units = allUnits();
    var today = ensureDay();
    var cnt = countLessons();
    var goalPct = clamp(Math.round((today.xp / (state.dailyGoal || 30)) * 100), 0, 100);
    var allPct = cnt.total ? Math.round((cnt.done / cnt.total) * 100) : 0;
    var wrongCount = Object.keys(state.wrong).length;
    var shadowTotal = 0;
    units.forEach(function (u) { u.lessons.forEach(function (l) { shadowTotal += l.questions.filter(function (q) { return q.type === 'shadow'; }).length; }); });
    var cur = currentLesson();

    var html = '';
    html += '<div class="home-grid"><div class="home-main">';

    html += '<div class="hero card">';
    html += '<div class="hero-top"><div>';
    html += '<p class="eyebrow">' + esc(todayLabel()) + '</p>';
    html += '<h1>오늘도 10분, 영어 한 스푼 🦜</h1>';
    html += '<p class="muted">연속 ' + (state.streak || 0) + '일 · 총 ' + (state.xp || 0) + ' XP · 완료한 레슨 ' + cnt.done + '/' + cnt.total + '</p>';
    html += '</div>';
    html += '<div class="ring" style="--p:' + goalPct + '"><div><b>' + goalPct + '%</b><small>오늘 목표</small></div></div>';
    html += '</div>';
    html += '<div class="hero-goal"><div class="goal-row"><span>하루 목표 ' + (state.dailyGoal || 30) + ' XP</span><b>' + (today.xp || 0) + ' / ' + (state.dailyGoal || 30) + '</b></div>';
    html += '<div class="lbar"><i style="width:' + goalPct + '%"></i></div></div>';
    html += '</div>';
    html += callBannerHtml();
    html += drillCardsHtml();

    if (cur) {
      html += '<button class="path-cta" data-continue style="width:100%;justify-content:center;margin-top:14px">';
      html += '<span class="dot"></span> 이어서 학습 · ' + esc(cur.lesson.title);
      html += '</button>';
    } else {
      html += '<div class="card" style="margin-top:14px;text-align:center;border-color:#c8f0ae;background:#f7fff0">';
      html += '<b style="font-size:15px">모든 레슨을 완료했어요! 🏆</b><p class="muted" style="margin:6px 0 0;font-size:13px">복습과 섀도잉으로 표현을 오래 기억해 보세요.</p></div>';
    }

    html += '<div class="section-title"><span>학습 트리</span><span class="muted" style="font-size:12px">전체 ' + allPct + '% 완료</span></div>';

    var stepDefs = window.DL_STEPS || [];
    var groups = [];
    /* 맞춤 유닛(✨ 내 맞춤 레슨)은 학습 트리 맨 위에 둔다.
     * 여러 개면 가장 최근에 불러온 것(state.customUnits 배열 뒤쪽)부터 보여 준다.
     * allUnits()의 순서는 건드리지 않고 홈 렌더링에서만 앞으로 옮기므로,
     * 유닛 인덱스(ui)로 계산하는 진도·잠금(isUnlocked)에는 영향이 없다. */
    var customItems = [];
    units.forEach(function (u, ui) { if (u.custom) customItems.push({ unit: u, ui: ui }); });
    if (customItems.length) {
      customItems = customItems.slice().reverse();
      groups.push({ step: { num: '+', title: '내 맞춤 레슨', cefr: 'AI', emoji: '✨', desc: 'AI 비서로 불러온 나만의 유닛' }, items: customItems });
    }
    if (stepDefs.length) {
      stepDefs.forEach(function (st) {
        var picked = [];
        units.forEach(function (u, ui) { if (u.custom) return; if (st.units && st.units.indexOf(u.id) >= 0) picked.push({ unit: u, ui: ui }); });
        if (picked.length) groups.push({ step: st, items: picked });
      });
      var rest = [];
      units.forEach(function (u, ui) {
        if (u.custom) return;
        var inStep = stepDefs.some(function (st) { return st.units && st.units.indexOf(u.id) >= 0; });
        if (!inStep) rest.push({ unit: u, ui: ui });
      });
      if (rest.length) groups.push({ step: { num: '·', title: '그 밖의 레슨', cefr: 'AI', emoji: '📚', desc: '학습 단계 밖의 유닛' }, items: rest });
    } else {
      groups.push({ step: null, items: units.map(function (u, ui) { return { unit: u, ui: ui }; }).filter(function (it) { return !it.unit.custom; }) });
    }

    groups.forEach(function (group) {
      var st = group.step;
      var groupDone = 0, groupTotal = 0;
      group.items.forEach(function (it) {
        groupTotal += it.unit.lessons.length;
        groupDone += it.unit.lessons.filter(function (l) { return isDone(it.unit.id, l.id); }).length;
      });
      if (st) {
        html += '<div class="step-block" data-step="' + esc(String(st.num)) + '">';
        var stepLabel = (typeof st.num === 'number') ? 'Step ' + esc(String(st.num)) + ' · ' + esc(st.title) : esc(st.title);
        html += '<div class="step-head"><span class="step-emoji">' + esc(st.emoji || '📘') + '</span>';
        html += '<div class="step-text"><b>' + stepLabel + '</b><small>' + esc(st.desc || '') + '</small></div>';
        html += '<div class="step-meta"><span class="step-cefr">' + esc(st.cefr || '') + '</span><span class="step-count">' + groupDone + '/' + groupTotal + ' 레슨</span></div></div>';
      }
      group.items.forEach(function (it) {
        var unit = it.unit, ui = it.ui;
        var unitDone = unit.lessons.filter(function (l) { return isDone(unit.id, l.id); }).length;
        html += '<section class="unit" data-color="' + esc(unit.color || 'green') + '">';
        html += '<div class="unit-head"><div class="unit-badge">' + esc(unit.emoji || '📘') + '</div>';
        html += '<div><h2>' + esc(unit.title) + '</h2><p>' + esc(unit.subtitle || '') + '</p></div>';
        html += '<span class="unit-count">' + unitDone + '/' + unit.lessons.length + '</span></div>';
        html += '<div class="path">';
        unit.lessons.forEach(function (lesson, li) {
          var done = isDone(unit.id, lesson.id);
          var unlocked = isUnlocked(ui, li);
          var cls = done ? 'done' : (unlocked ? 'current' : 'locked');
          html += '<div class="node-wrap ' + (unlocked && !done ? 'current' : '') + '">';
          html += '<button class="node ' + cls + '" data-unit="' + esc(unit.id) + '" data-lesson="' + esc(lesson.id) + '" aria-label="' + esc(lesson.title) + '">';
          html += '<span>' + (done ? '⭐' : unlocked ? esc(lesson.emoji || '📖') : '🔒') + '</span>';
          html += '</button>';
          html += '<span class="node-label">' + esc(lesson.title) + '</span>';
          html += '</div>';
        });
        html += '</div></section>';
      });
      if (st) html += '</div>';
    });

    html += '</div><aside class="home-aside">';
    html += '<div class="card aside-card"><h3>나의 기록</h3><p>꾸준함이 실력을 만들어요.</p>';
    html += '<div class="stat-grid" style="margin-top:12px">';
    html += '<div class="stat"><b>' + (state.streak || 0) + '</b><small>연속일</small></div>';
    html += '<div class="stat"><b>' + (state.xp || 0) + '</b><small>총 XP</small></div>';
    html += '<div class="stat"><b>' + cnt.done + '</b><small>완료 레슨</small></div>';
    html += '</div></div>';
    html += '<div class="card aside-card"><h3>오늘의 복습</h3><p>' + (dueCount() ? '오늘 다시 만날 문장 ' + dueCount() + '개가 기다리고 있어요.' : '오늘 복습할 문장은 없어요. 표현집에 담아 두면 때가 되면 알려 드려요.') + '</p>';
    html += '<button class="btn btn-sky btn-sm btn-block" data-goto="review">' + (dueCount() ? '복습 시작하기' : '복습·표현집 보기') + '</button></div>';
    html += '<div class="card aside-card"><h3>AI 비서에게 물어보기</h3><p>오늘 배운 표현과 틀린 문장을 복사해 취약한 부분을 분석받아 보세요.</p>';
    html += '<button class="btn btn-ghost btn-sm btn-block" data-goto="ai">리포트 복사하기</button></div>';
    html += '</aside></div>';

    $('#screen-home').innerHTML = html;
  }

  function callBannerHtml() {
    var m = currentCallMission();
    var c = callStats();
    var runs = c.preps ? '지금까지 ' + c.preps + '번 예열했어요. ' : '';
    return '<div class="card call-banner">' +
      '<div class="cb-ico">📞</div>' +
      '<div class="cb-text"><b>전화 회화 시작</b><p>' + runs + '5분 입 풀기 + 8초 반응 워밍업 뒤에 「' + esc(m.label) + '」 미션으로 시중이가 전화를 걸어요.</p></div>' +
      '<button class="btn btn-sky btn-sm" data-call-start>시작</button></div>';
  }

  function openLessonSheet(unitId, lessonId) {
    var units = allUnits();
    var unit = null, lesson = null, ui = -1, li = -1;
    units.forEach(function (u, i) {
      if (u.id !== unitId) return;
      u.lessons.forEach(function (l, j) { if (l.id === lessonId) { unit = u; lesson = l; ui = i; li = j; } });
    });
    if (!unit || !lesson) return;
    if (!isUnlocked(ui, li)) { toast('이전 레슨을 완료하면 열려요 🔒'); return; }

    var rec = state.lessons[lessonKey(unit.id, lesson.id)];
    var phrases = (lesson.phrases || []).map(function (p) {
      return '<div class="phrase"><b>' + esc(p.en) + '</b><span>' + esc(p.ko) + '</span>' +
        (p.pron ? '<em>🗣 ' + esc(p.pron) + '</em>' : '') + '</div>';
    }).join('');

    var html = '<button class="icon-btn modal-close" data-close>✕</button>';
    html += '<h2>' + esc(lesson.emoji || '📖') + ' ' + esc(lesson.title) + '</h2>';
    html += '<p class="m-sub">' + esc(unit.title) + (lesson.intro ? ' · ' + esc(lesson.intro) : '') + '</p>';
    html += '<div style="display:flex;gap:8px;margin:10px 0 4px"><span class="pill type">' + lesson.questions.length + '문항</span>';
    if (rec && rec.done) html += '<span class="pill count" style="background:#eefbe0;color:#46a302">완료 · 최고 ' + Math.round((rec.best || 0) * 100) + '%</span>';
    html += '</div>';
    if (phrases) html += '<div class="phrase-list"><div style="font-size:12px;color:#afafaf;font-weight:900">핵심 표현</div>' + phrases + '</div>';
    html += '<button class="btn btn-primary btn-block" id="sheetStart" style="margin-top:14px">' + (rec && rec.done ? '다시 하기' : '시작하기') + '</button>';

    openModal(html);
    $('#sheetStart').addEventListener('click', function () {
      closeModal();
      startLesson(unit, lesson);
    });
  }

  /* =========================================================
   * 7. modal
   * ======================================================= */
  function openModal(html) {
    var wrap = $('#modalWrap');
    $('#modal').innerHTML = html;
    wrap.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    $$('[data-close]', $('#modal')).forEach(function (b) { b.addEventListener('click', closeModal); });
  }
  function closeModal() {
    $('#modalWrap').classList.add('hidden');
    $('#modal').innerHTML = '';
    document.body.style.overflow = '';
  }
  $('#modalWrap').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
  });

  function openSettings() {
    var html = '<button class="icon-btn modal-close" data-close>✕</button>';
    html += '<h2>⚙️ 설정</h2><p class="m-sub">학습 환경을 바꿀 수 있어요.</p>';
    html += '<div class="setting-row"><div><b>효과음</b><small>정답·오답·완료 소리</small></div><button class="switch ' + (state.muted ? '' : 'on') + '" id="swSound" aria-label="효과음"></button></div>';
    html += '<div class="setting-row"><div><b>하루 목표</b><small>목표 XP를 정하면 홈에 진행률이 표시돼요</small></div>';
    html += '<div class="seg" style="margin:0">' + [20, 30, 50].map(function (g) {
      return '<button data-goal="' + g + '" class="' + (state.dailyGoal === g ? 'active' : '') + '">' + g + '</button>';
    }).join('') + '</div></div>';
    html += '<div class="setting-row"><div><b>낭독 음성</b><small>' + esc(TTS.voiceLabel()) + '</small></div>';
    html += '<button class="btn btn-soft btn-sm" id="btnVoiceTest">미리 듣기</button></div>';
    html += '<div class="setting-row stack"><div><b>말하기 속도</b><small>기본은 대화체 · 듣기 버튼 속도도 함께 바뀝니다</small></div>';
    html += '<div class="seg" style="margin:0">' + [[0.86, '느리게'], [0.92, '대화체'], [1, '빠르게']].map(function (p) {
      var on = Math.abs((state.ttsRate || 0.92) - p[0]) < 0.001;
      return '<button data-tts-rate="' + p[0] + '" class="' + (on ? 'active' : '') + '">' + p[1] + '</button>';
    }).join('') + '</div></div>';
    html += '<div class="setting-row"><div><b>학습 데이터</b><small>이 기기의 브라우저에만 저장돼요</small></div>';
    html += '<button class="btn btn-soft btn-sm" id="btnBackup">백업</button></div>';
    html += '<div class="setting-row"><div><b>진도 초기화</b><small>XP·연속일·레슨 기록이 모두 지워져요</small></div>';
    html += '<button class="btn btn-danger btn-sm" id="btnReset">초기화</button></div>';
    html += '<p class="m-sub" style="margin:14px 0 0;font-size:11.5px">아이폰에서 목소리가 어색하면 설정 › 손쉬운 사용 › 콘텐츠 말하기 › 음성 › 영어(미국)에서 ‘향상된 품질’이나 Siri 음성을 내려받아 주세요. 이 앱은 가장 자연스러운 en-US 음성을 골라 쓰고, 문장을 대화하듯 읽도록 속도와 쉼을 맞춥니다.</p>';
    html += '<p class="m-sub" style="margin:16px 0 0;font-size:12px">Daily Lingo v' + APP_VERSION + ' · 음성은 브라우저 내장 음성합성(TTS)을 사용하며, 학습 기록은 서버로 전송되지 않아요.</p>';
    openModal(html);
    $('#swSound').addEventListener('click', function () {
      state.muted = !state.muted;
      saveState();
      this.classList.toggle('on', !state.muted);
      refreshHud();
      if (!state.muted) Sound.correct();
    });
    $$('[data-goal]', $('#modal')).forEach(function (b) {
      b.addEventListener('click', function () {
        state.dailyGoal = parseInt(b.getAttribute('data-goal'), 10) || 30;
        saveState();
        $$('[data-goal]', $('#modal')).forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        toast('하루 목표를 ' + state.dailyGoal + ' XP로 설정했어요');
      });
    });
    $('#btnBackup').addEventListener('click', function () { closeModal(); switchTab('ai'); });
    $('#btnVoiceTest').addEventListener('click', function () {
      TTS.pick();
      TTS.speak('Hey! What are you up to this weekend?', 1);
    });
    $$('[data-tts-rate]', $('#modal')).forEach(function (b) {
      b.addEventListener('click', function () {
        state.ttsRate = parseFloat(b.getAttribute('data-tts-rate')) || 0.92;
        saveState();
        $$('[data-tts-rate]', $('#modal')).forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        TTS.pick();
        TTS.speak('Hey! What are you up to this weekend?', 1);
        toast('말하기 속도를 ' + b.textContent + '로 맞췄어요');
      });
    });
    $('#btnReset').addEventListener('click', function () {
      if (!window.confirm('학습 기록을 모두 지울까요? 되돌릴 수 없어요.')) return;
      var muted = state.muted, goal = state.dailyGoal, custom = state.customUnits;
      state = defaultState();
      state.muted = muted;
      state.dailyGoal = goal;
      state.customUnits = custom;
      saveState();
      closeModal();
      renderAll();
      toast('진도를 초기화했어요');
    });
  }

  /* =========================================================
   * 8. lesson engine
   * ======================================================= */
  var Session = null;

  function startLesson(unit, lesson) {
    var items = lesson.questions.map(function (q, i) {
      return {
        q: q,
        qid: unit.id + '/' + lesson.id + '/' + i,
        unitId: unit.id,
        lessonId: lesson.id,
        source: sourceOf(unit.id, lesson.id),
      };
    });
    startSession({
      items: items,
      mode: 'lesson',
      title: lesson.title,
      unitTitle: unit.title,
      lesson: lesson,
      unit: unit,
    });
  }

  function startReview(items) {
    if (!items.length) { toast('복습할 문장이 없어요'); return; }
    startSession({ items: items, mode: 'review', title: '오답 복습', unitTitle: 'SRS 복습' });
  }

  function startSession(opts) {
    Session = {
      items: opts.items,
      idx: 0,
      correct: 0,
      wrong: 0,
      combo: 0,
      bestCombo: 0,
      hearts: 5,
      results: [],
      mode: opts.mode,
      title: opts.title,
      unitTitle: opts.unitTitle,
      lesson: opts.lesson || null,
      unit: opts.unit || null,
      kiwi: opts.kiwi || null,
      startedAt: Date.now(),
      answered: false,
    };
    $('#result').classList.add('hidden');
    $('#lesson').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderQuestion();
  }

  function renderQuestion() {
    var it = Session.items[Session.idx];
    if (!it) { finishSession(); return; }
    Session.answered = false;
    Session.state = { arranged: [], selected: null, shadowScore: null, shadowHeard: '' };

    var q = it.q;
    var label = Session.mode === 'review' ? '복습 · ' + TYPE_LABEL[q.type]
      : Session.mode === 'srs' ? '간격 복습 · ' + TYPE_LABEL[q.type]
        : TYPE_LABEL[q.type];
    var bmTarget = qBookmarkTarget(q);
    var body = '';
    body += '<div class="q-head"><div class="q-label">' + esc(label) + '</div>' + (bmTarget ? starBtnHtml(bmTarget) : '') + '</div>';

    if (q.type === 'assemble') {
      var words = String(q.en).split(/\s+/);
      Session.state.bank = shuffleDifferent(words);
      body += '<p class="q-prompt">' + esc(q.ko) + '</p>';
      body += '<div class="answer-zone empty" id="answerZone"></div>';
      body += '<div class="bank" id="bank">' + Session.state.bank.map(function (w, i) {
        return '<button class="chip" data-bank="' + i + '">' + esc(w) + '</button>';
      }).join('') + '</div>';
      body += '<p class="q-hint">단어를 탭하면 위로 올라가고, 다시 탭하면 되돌아가요.</p>';
    } else if (q.type === 'choice') {
      body += '<p class="q-prompt">' + esc(q.prompt) + '</p>';
      body += q.options.map(function (o, i) {
        return '<button class="opt" data-opt="' + i + '">' + esc(o) + '</button>';
      }).join('');
    } else if (q.type === 'blank') {
      var parts = String(q.sentence).split('___');
      /* 빈칸 뒤가 마침표뿐이면(문장 끝 빈칸) 간격을 붙여 'Sauce ____.'처럼 읽히게 */
      var tail = String(parts[1] || '');
      var tight = /^[.,!?;:~ ]*$/.test(tail);
      body += '<div class="blank-sentence" id="blankSentence">' + esc(parts[0]) +
        '<span class="blank-slot' + (tight ? ' tight' : '') + '" id="blankSlot">?</span>' + esc(tail) + '</div>';
      if (q.ko) body += '<p class="q-ko">' + esc(q.ko) + '</p>';
      body += '<div style="margin-top:18px">' + q.options.map(function (o, i) {
        return '<button class="opt" data-opt="' + i + '">' + esc(o) + '</button>';
      }).join('') + '</div>';
    } else if (q.type === 'listen') {
      body += '<p class="q-prompt">잘 듣고, 들은 문장을 고르세요.</p>';
      body += '<div class="speaker-wrap">';
      body += '<button class="speaker" id="speakerBtn" aria-label="다시 듣기">🔊</button>';
      body += '<div class="speaker-side"><button class="btn btn-ghost btn-sm" id="slowBtn">🐢 천천히</button>';
      body += '<button class="btn btn-ghost btn-sm" id="normalBtn">▶︎ 보통</button></div>';
      body += '</div>';
      body += q.options.map(function (o, i) {
        return '<button class="opt" data-opt="' + i + '">' + esc(o) + '</button>';
      }).join('');
    } else if (q.type === 'shadow') {
      body += '<p class="q-prompt">듣고 그대로 따라 말해 보세요.</p>';
      body += '<div class="shadow-target">' + esc(q.en) + '</div>';
      if (q.ko) body += '<p class="q-ko" style="text-align:center">' + esc(q.ko) + '</p>';
      if (q.pron) body += '<div class="shadow-pron" style="text-align:center">🗣 ' + esc(q.pron) + '</div>';
      body += '<div class="speaker-wrap" style="margin-top:18px">';
      body += '<button class="speaker" id="speakerBtn" aria-label="듣기">🔊</button>';
      body += '<div class="speaker-side"><button class="btn btn-ghost btn-sm" id="normalBtn">▶︎ 보통</button>';
      body += '<button class="btn btn-ghost btn-sm" id="slowBtn">🐢 천천히</button></div>';
      body += '</div>';
      body += '<button class="mic-big" id="micBtn" aria-label="따라 말하기">🎤</button>';
      body += '<div class="shadow-heard" id="heard"></div>';
      body += '<div id="shadowResult"></div>';
    }

    $('#lessonBody').innerHTML = body;
    $('#lessonBody').scrollTop = 0;

    // footer
    var foot = '';
    foot += '<div class="lesson-foot-inner" id="footInner">';
    if (q.type === 'shadow') {
      foot += '<div id="fbSlot"></div>';
      foot += '<button class="btn btn-primary btn-block" id="checkBtn">따라 읽었어요 ✓</button>';
    } else {
      foot += '<div id="fbSlot"></div>';
      foot += '<button class="btn btn-primary btn-block" id="checkBtn" disabled>확인</button>';
    }
    foot += '</div>';
    $('#lessonFoot').innerHTML = foot;

    updateProgress();
    bindQuestion(it);
  }

  function updateProgress() {
    var total = Session.items.length;
    var pct = Math.round(((Session.idx + (Session.answered ? 1 : 0)) / total) * 100);
    $('#lessonBar').style.width = Math.max(4, pct) + '%';
    var hearts = '';
    for (var i = 0; i < 5; i++) hearts += '<span class="h' + (i < Session.hearts ? ' on' : '') + '">❤️</span>';
    $('#lessonHearts').innerHTML = hearts;
    var combo = $('#comboBadge');
    if (combo) {
      if (Session.combo >= 2) {
        combo.hidden = false;
        combo.innerHTML = '🔥 <b>' + Session.combo + '</b> 연속';
      } else {
        combo.hidden = true;
      }
    }
  }

  function setCheckEnabled(on) {
    var b = $('#checkBtn');
    if (b) b.disabled = !on;
  }

  function bindQuestion(it) {
    var q = it.q;
    var body = $('#lessonBody');

    if (q.type === 'assemble') {
      body.addEventListener('click', onAssembleClick);
      renderAssemble();
    } else if (q.type === 'choice' || q.type === 'blank' || q.type === 'listen') {
      $$('.opt', body).forEach(function (o) {
        o.addEventListener('click', function () {
          if (Session.answered) return;
          var i = parseInt(o.getAttribute('data-opt'), 10);
          Session.state.selected = i;
          $$('.opt', body).forEach(function (x) { x.classList.remove('sel'); });
          o.classList.add('sel');
          if (q.type === 'blank') {
            var slot = $('#blankSlot');
            if (slot) { slot.textContent = q.options[i]; slot.classList.add('filled'); }
          }
          Sound.click();
          setCheckEnabled(true);
        });
      });
    }

    var speakerBtn = $('#speakerBtn');
    if (speakerBtn) {
      speakerBtn.addEventListener('click', function () {
        speakerBtn.classList.add('playing');
        TTS.speak(q.en, 1, function () { speakerBtn.classList.remove('playing'); });
      });
    }
    var normalBtn = $('#normalBtn');
    if (normalBtn) normalBtn.addEventListener('click', function () { TTS.speak(q.en, 1); });
    var slowBtn = $('#slowBtn');
    if (slowBtn) slowBtn.addEventListener('click', function () { TTS.speak(q.en, 0.72); });

    if (q.type === 'listen') {
      setTimeout(function () {
        if (Session && Session.items[Session.idx] === it && !Session.answered) {
          var sb = $('#speakerBtn');
          if (sb) {
            sb.classList.add('playing');
            TTS.speak(q.en, 1, function () { sb.classList.remove('playing'); });
          }
        }
      }, 420);
    }

    if (q.type === 'shadow') {
      var mic = $('#micBtn');
      mic.addEventListener('click', function () {
        if (Session.answered) return;
        if (!SR) {
          $('#heard').textContent = '이 브라우저는 마이크 인식을 지원하지 않아요. 아래 버튼으로 완료할 수 있어요.';
          toast("따라 읽은 뒤 '따라 읽었어요'를 눌러 주세요");
          return;
        }
        TTS.stop();
        mic.classList.add('rec');
        $('#heard').textContent = '듣고 있어요... 영어로 따라 말해 보세요.';
        listenOnce(function (text) {
          mic.classList.remove('rec');
          var score = similarity(text, q.en);
          Session.state.shadowScore = score;
          Session.state.shadowHeard = text;
          $('#heard').textContent = '인식: "' + text + '"';
          var cls = score >= 80 ? '' : score >= 50 ? 'mid' : 'low';
          var msg = score >= 80 ? '아주 좋아요! 원어민과 거의 같아요 👏' : score >= 50 ? '좋아요! 조금 더 또렷하게 말해 보세요.' : '다시 한 번 천천히 들어 보고 따라 해 보세요.';
          $('#shadowResult').innerHTML = '<div class="shadow-result"><div class="pct ' + cls + '">' + score + '%</div>' +
            '<div class="sim-bar"><div class="lbar"><i style="width:' + score + '%"></i></div></div>' +
            '<p class="muted" style="font-size:12.5px;margin:8px 0 0">' + msg + '</p></div>';
          Sound.click();
        }, function (err) {
          mic.classList.remove('rec');
          var m = err === 'not-allowed' || err === 'service-not-allowed'
            ? '마이크 권한이 꺼져 있어요. 주소창의 마이크 아이콘에서 허용하거나, 아래 버튼으로 완료해 주세요.'
            : err === 'unsupported' ? '이 브라우저는 마이크 인식을 지원하지 않아요. 아래 버튼으로 완료해 주세요.'
              : '잘 듣지 못했어요. 다시 시도하거나 아래 버튼으로 완료해 주세요.';
          $('#heard').textContent = m;
        }, function () {
          mic.classList.remove('rec');
          if (!Session.state.shadowScore) $('#heard').textContent = '소리가 들리지 않았어요. 다시 시도해 주세요.';
        });
      });
    }

    $('#checkBtn').addEventListener('click', function () {
      if (q.type === 'shadow') { submitShadow(it); } else { submitAnswer(it); }
    });
  }

  function onAssembleClick(e) {
    if (!Session || Session.answered) return;
    var t = e.target.closest('[data-bank]');
    if (!t) return;
    var idx = parseInt(t.getAttribute('data-bank'), 10);
    var st = Session.state;
    if (st.arranged.indexOf(idx) === -1) st.arranged.push(idx);
    Sound.click();
    renderAssemble();
    setCheckEnabled(st.arranged.length > 0);
  }

  function renderAssemble() {
    var st = Session.state;
    var zone = $('#answerZone');
    var bank = $('#bank');
    if (!zone || !bank) return;
    zone.innerHTML = st.arranged.map(function (bi, pos) {
      return '<button class="chip" data-pos="' + pos + '">' + esc(st.bank[bi]) + '</button>';
    }).join('');
    zone.classList.toggle('empty', st.arranged.length === 0);
    bank.innerHTML = st.bank.map(function (w, i) {
      var used = st.arranged.indexOf(i) !== -1;
      return '<button class="chip' + (used ? ' used' : '') + '" data-bank="' + i + '">' + esc(w) + '</button>';
    }).join('');
    $$('[data-pos]', zone).forEach(function (b) {
      b.addEventListener('click', function () {
        if (Session.answered) return;
        var pos = parseInt(b.getAttribute('data-pos'), 10);
        st.arranged.splice(pos, 1);
        Sound.click();
        renderAssemble();
        setCheckEnabled(st.arranged.length > 0);
      });
    });
  }

  function submitShadow(it) {
    if (Session.answered) return;
    var q = it.q;
    var score = Session.state.shadowScore;
    Session.answered = true;
    Session.correct++;
    Session.combo++;
    Session.bestCombo = Math.max(Session.bestCombo, Session.combo);
    Session.results.push({ qid: it.qid, ok: true });
    Sound.correct();
    if (score !== null && score !== undefined && score < 60) {
      addWrong(it);
      Session.results[Session.results.length - 1].weak = true;
    } else if (Session.mode === 'review') {
      removeWrong(it.qid);
    }
    var fb = '<div class="feedback ok"><div class="fb-title">🎤 잘했어요!</div>' +
      '<div class="fb-answer">' + esc(q.en) + '</div>' +
      '<div class="fb-explain">' + (score !== null && score !== undefined ? '유사도 ' + score + '% · ' : '') +
      (q.pron ? esc(q.pron) : '소리 내어 말하면 기억이 훨씬 오래갑니다.') + '</div></div>';
    $('#fbSlot').innerHTML = fb;
    updateProgress();
    var btn = $('#checkBtn');
    btn.textContent = '계속';
    btn.classList.add('btn-primary');
    btn.onclick = function () { nextQuestion(); };
  }

  function submitAnswer(it) {
    if (Session.answered) return;
    var q = it.q;
    var ok = false;
    var correctText = '';
    var explain = q.explain || [q.tip, q.pron].filter(Boolean).join(' · ');

    if (q.type === 'assemble') {
      var built = Session.state.arranged.map(function (i) { return Session.state.bank[i]; }).join(' ');
      correctText = q.en;
      ok = normalize(built) === normalize(q.en);
      Session.answered = true;
      $$('.chip', $('#answerZone')).forEach(function (c) { c.style.pointerEvents = 'none'; });
    } else {
      var sel = Session.state.selected;
      correctText = q.options[q.answer];
      if (q.type === 'listen') correctText = q.en;
      ok = sel === q.answer;
      Session.answered = true;
      $$('.opt', $('#lessonBody')).forEach(function (o) {
        var i = parseInt(o.getAttribute('data-opt'), 10);
        o.classList.add('dim');
        if (i === q.answer) o.classList.add('right');
        if (i === sel && !ok) o.classList.add('wrong');
        o.style.pointerEvents = 'none';
      });
      if (q.type === 'blank') {
        var slot = $('#blankSlot');
        if (slot) { slot.textContent = q.options[q.answer]; slot.classList.add(ok ? 'ok' : 'no'); }
      }
    }

    if (ok) {
      Session.correct++;
      Session.combo++;
      Session.bestCombo = Math.max(Session.bestCombo, Session.combo);
      if (Session.mode === 'review') removeWrong(it.qid);
      Sound.correct();
    } else {
      Session.wrong++;
      Session.combo = 0;
      Session.hearts = Math.max(0, Session.hearts - 1);
      addWrong(it);
      Sound.wrong();
    }
    Session.results.push({ qid: it.qid, ok: ok });
    updateProgress();

    var fb = '';
    if (ok) {
      fb += '<div class="feedback ok"><div class="fb-title">🎉 정답이에요!' + (Session.combo >= 3 ? ' ' + Session.combo + '연속!' : '') + '</div>';
      fb += '<div class="fb-answer">' + esc(correctText) + (q.type === 'listen' && q.ko ? ' — ' + esc(q.ko) : '') + '</div>';
      if (explain) fb += '<div class="fb-explain">' + esc(explain) + '</div>';
      fb += '</div>';
    } else {
      fb += '<div class="feedback no"><div class="fb-title">😅 아쉬워요</div>';
      fb += '<div class="fb-answer">정답: ' + esc(correctText) + '</div>';
      if (q.ko) fb += '<div class="fb-explain">' + esc(q.ko) + (explain ? ' · ' + esc(explain) : '') + '</div>';
      else if (explain) fb += '<div class="fb-explain">' + esc(explain) + '</div>';
      fb += '</div>';
    }
    $('#fbSlot').innerHTML = fb;
    var btn = $('#checkBtn');
    btn.textContent = '계속';
    btn.disabled = false;
    btn.onclick = function () { nextQuestion(); };
  }

  function nextQuestion() {
    Session.idx++;
    if (Session.idx >= Session.items.length) { finishSession(); return; }
    renderQuestion();
  }

  function addWrong(it) {
    if (!it || it.srs) return;
    var id = it.qid;
    var prev = state.wrong[id];
    state.wrong[id] = {
      q: it.q,
      qid: id,
      unitId: it.unitId,
      lessonId: it.lessonId,
      source: it.source || sourceOf(it.unitId, it.lessonId),
      count: (prev ? prev.count : 0) + 1,
      lastAt: Date.now(),
    };
    registerSrsFromQuestion(it);
    var day = ensureDay();
    var found = null;
    for (var i = 0; i < day.wrong.length; i++) if (day.wrong[i].qid === id) found = day.wrong[i];
    if (found) found.count++;
    else day.wrong.push({ qid: id, text: qText(it.q), ko: qKo(it.q), type: it.q.type, count: 1, tip: qTip(it.q) });
    if (day.wrong.length > 40) day.wrong = day.wrong.slice(-40);
  }
  function removeWrong(qid) {
    if (state.wrong[qid]) delete state.wrong[qid];
  }

  function finishSession() {
    var snap = Session;
    if (!snap) return;
    var total = snap.items.length;
    var acc = total ? snap.correct / total : 0;
    var perfect = total > 0 && snap.correct === total;
    var xpEarned = snap.mode === 'srs' ? snap.correct * 6
      : snap.mode === 'review' ? snap.correct * 5
        : snap.correct * 10 + (perfect ? 20 : 0);
    var duration = Math.max(1, Math.round((Date.now() - snap.startedAt) / 1000));

    // 진행 저장
    var day = ensureDay();
    day.xp = (day.xp || 0) + xpEarned;
    day.correct = (day.correct || 0) + snap.correct;
    day.total = (day.total || 0) + total;

    var seenLessons = {};
    snap.items.forEach(function (it) {
      if (!it.unitId || !it.lessonId) return;
      var key = lessonKey(it.unitId, it.lessonId);
      if (seenLessons[key]) return;
      seenLessons[key] = true;
      var rec = state.lessons[key] || { done: false, best: 0, times: 0, lastAt: 0 };
      rec.times = (rec.times || 0) + 1;
      rec.lastAt = Date.now();
      if (snap.mode === 'lesson') {
        rec.done = true;
        rec.best = Math.max(rec.best || 0, acc);
      }
      state.lessons[key] = rec;
    });

    if (snap.mode === 'lesson') {
      day.lessons.push({
        unitId: snap.unit ? snap.unit.id : '',
        lessonId: snap.lesson ? snap.lesson.id : '',
        unitTitle: snap.unitTitle,
        title: snap.title,
        correct: snap.correct,
        total: total,
        acc: Math.round(acc * 100),
      });
    }

    if (snap.mode === 'kiwi' && snap.kiwi && snap.kiwi.lesson) {
      day.lessons.push({
        unitId: 'kiwi',
        lessonId: snap.kiwi.lesson.id,
        unitTitle: trackLabel(snap.kiwi.lesson.track),
        title: snap.kiwi.lesson.emoji + ' ' + snap.kiwi.lesson.title,
        correct: snap.correct,
        total: total,
        acc: Math.round(acc * 100),
      });
      recordKiwiLesson(snap.kiwi.lesson, acc);
    }

    state.xp = (state.xp || 0) + xpEarned;

    if (snap.mode === 'srs') {
      snap.results.forEach(function (r) {
        var id = String(r.qid || '');
        if (id.indexOf('srs:') === 0) srsAnswer(id.slice(4), !!r.ok);
      });
    }

    var today = dateKey();
    if (state.lastStudyDate !== today) {
      var yesterday = dateKey(new Date(Date.now() - 86400000));
      state.streak = state.lastStudyDate === yesterday ? (state.streak || 0) + 1 : 1;
      if (state.streak < 1) state.streak = 1;
      state.lastStudyDate = today;
    }

    saveState();
    Sound.complete();

    var misses = [];
    snap.results.forEach(function (res) {
      if (res.ok) return;
      for (var i = 0; i < snap.items.length; i++) {
        if (snap.items[i].qid === res.qid) {
          misses.push({ text: qText(snap.items[i].q), ko: qKo(snap.items[i].q) });
          break;
        }
      }
    });

    var summary = {
      total: total, acc: acc, perfect: perfect, xpEarned: xpEarned, duration: duration, misses: misses,
    };
    if (snap.mode === 'kiwi' && snap.kiwi) showKiwiResult(snap, summary);
    else showResult(snap, summary);

    Session = null;
    renderAll();
  }

  function showResult(snap, r) {
    var title = r.perfect ? '완벽해요!' : r.acc >= 0.8 ? '레슨 완료!' : '끝까지 해냈어요!';
    var emoji = r.perfect ? '🏆' : r.acc >= 0.8 ? '🎉' : '💪';
    var heading = snap.mode === 'review' ? '오답 복습을 마쳤어요' : snap.mode === 'srs' ? '간격 복습을 마쳤어요' : snap.title;
    var phrases = snap.lesson ? (snap.lesson.phrases || []) : [];

    var html = '<div class="result-inner">';
    html += '<div class="result-emoji">' + emoji + '</div>';
    html += '<h1>' + esc(title) + '</h1>';
    html += '<p class="sub">' + esc(heading) + ' · ' + Math.floor(r.duration / 60) + '분 ' + (r.duration % 60) + '초</p>';
    html += '<div class="result-stats">';
    html += '<div class="rs xp"><small>획득 XP</small><b>+' + r.xpEarned + '</b></div>';
    html += '<div class="rs acc"><small>정답률</small><b>' + Math.round(r.acc * 100) + '%</b></div>';
    html += '<div class="rs"><small>최고 콤보</small><b>' + (snap.bestCombo || 0) + '</b></div>';
    html += '</div>';
    if (snap.mode === 'srs') {
      html += '<p class="muted" style="font-size:12.5px;margin:-6px 0 18px;line-height:1.5">맞힌 문장은 다음 간격(1일 → 3일 → 7일 → 마스터)으로 넘어가고, 틀린 문장은 내일 다시 만나요.</p>';
    }

    if (phrases.length) {
      html += '<div class="result-list"><h4>오늘의 핵심 표현</h4>';
      phrases.forEach(function (p) {
        html += '<div class="ri" style="display:block"><b style="color:#3c3c3c;font-size:13.5px">' + esc(p.en) + '</b> ' + esc(p.ko) +
          (p.pron ? '<br><span class="muted" style="font-size:11.5px">🗣 ' + esc(p.pron) + '</span>' : '') + '</div>';
      });
      html += '</div>';
    }

    if (r.misses.length) {
      html += '<div class="result-list"><h4>틀린 문장 ' + r.misses.length + '개 · 복습 목록에 담았어요</h4>';
      r.misses.slice(0, 5).forEach(function (m) {
        html += '<div class="ri"><b>✕</b><span>' + esc(m.text) + '</span></div>';
      });
      html += '</div>';
    }

    html += '<div style="display:grid;gap:10px">';
    html += '<button class="btn btn-sky btn-block" id="resultCallStart">📞 전화 회화 시작 · 5분 예열</button>';
    html += '<button class="btn btn-ghost btn-block" id="resultCallMission">📋 통화 미션 복사</button>';
    if (Object.keys(state.wrong).length) html += '<button class="btn btn-ghost btn-block" id="retryWrong">오답 다시 풀기</button>';
    html += '<button class="btn btn-primary btn-block" id="resultHome">홈으로</button>';
    html += '</div>';
    html += '</div>';

    var box = $('#result');
    box.innerHTML = html;
    box.classList.remove('hidden');
    $('#lesson').classList.add('hidden');
    document.body.style.overflow = 'hidden';

    $('#resultHome').addEventListener('click', function () {
      box.classList.add('hidden');
      document.body.style.overflow = '';
      switchTab('home');
      refreshHud();
    });
    var rcs = $('#resultCallStart');
    if (rcs) {
      rcs.addEventListener('click', function () {
        box.classList.add('hidden');
        document.body.style.overflow = '';
        openCallPrep(snap.lesson);
      });
    }
    var rcm = $('#resultCallMission');
    if (rcm) {
      rcm.addEventListener('click', function () {
        copyCallMission(snap.lesson).then(function (ok) {
          if (ok) box.classList.add('hidden');
        });
      });
    }
    var rw = $('#retryWrong');
    if (rw) {
      rw.addEventListener('click', function () {
        box.classList.add('hidden');
        var wrongItems = Object.keys(state.wrong).map(function (k) { return state.wrong[k]; });
        if (!wrongItems.length) { toast('복습할 문장이 없어요'); return; }
        startReview(wrongItems.slice(0, 20).map(toReviewItem));
      });
    }
  }

  function toReviewItem(w) {
    return {
      q: w.q,
      qid: w.qid,
      unitId: w.unitId,
      lessonId: w.lessonId,
      source: w.source || sourceOf(w.unitId, w.lessonId),
      review: true,
    };
  }

  /* =========================================================
   * 9. review screen
   * ======================================================= */
  var reviewTab = 'today';
  var bmSearch = '';
  var bmFilter = 'all';

  function renderReview() {
    var due = dueList();
    var bm = bookmarkList();
    var wrongList = Object.keys(state.wrong).map(function (k) { return state.wrong[k]; })
      .sort(function (a, b) { return (b.lastAt || 0) - (a.lastAt || 0); });

    var html = '<div class="page-head"><h1>🔁 복습</h1><p>맞힌 문장은 1일 → 3일 → 7일 간격으로 다시 만나요. 별표한 표현은 내 표현집에 모여요.</p></div>';
    html += '<div class="rtabs">';
    html += '<button class="rtab' + (reviewTab === 'today' ? ' active' : '') + '" data-rtab="today"><span class="rtab-ico">📅</span>오늘의 복습' +
      (due.length ? '<i class="rtab-badge">' + due.length + '</i>' : '') + '</button>';
    html += '<button class="rtab' + (reviewTab === 'bookmarks' ? ' active' : '') + '" data-rtab="bookmarks"><span class="rtab-ico">📌</span>내 표현집' +
      (bm.length ? '<i class="rtab-count">' + bm.length + '</i>' : '') + '</button>';
    html += '</div>';
    html += reviewTab === 'today' ? reviewTodayHtml(due, wrongList) : reviewBookmarksHtml();
    $('#screen-review').innerHTML = html;
    bindReviewScreen(due, wrongList);
  }

  function reviewTodayHtml(due, wrongList) {
    var h = '';
    if (due.length) {
      var byStage = [0, 0, 0];
      due.forEach(function (e) { var s = e.stage || 0; if (s < 3) byStage[s]++; });
      h += '<div class="card due-card">';
      h += '<div class="due-kicker">TODAY\'S REVIEW</div>';
      h += '<div class="due-num"><b>' + due.length + '</b>문장이 기다려요</div>';
      h += '<div class="due-chips">';
      h += '<span class="due-chip d0">1일 간격 ' + byStage[0] + '</span>';
      h += '<span class="due-chip d1">3일 간격 ' + byStage[1] + '</span>';
      h += '<span class="due-chip d2">7일 간격 ' + byStage[2] + '</span>';
      h += '</div>';
      h += '<button class="btn btn-primary btn-block" id="startDueReview">오늘의 복습 시작 · ' + Math.min(due.length, 20) + '문장</button>';
      h += '</div>';
      h += '<div class="section-title"><span>오늘 볼 문장</span><span class="muted" style="font-size:12px">맞히면 다음 간격으로</span></div>';
      h += '<div class="bm-list">';
      due.forEach(function (e) { h += bmRowHtml(e); });
      h += '</div>';
    } else {
      var pending = pendingList();
      var next = pending.length ? pending[0].due : '';
      var days = next ? daysBetween(dateKey(), next) : 0;
      h += '<div class="card review-empty"><div class="big">🌿</div>';
      h += '<h2 style="margin:10px 0 6px;font-size:19px">오늘 복습할 문장이 없어요</h2>';
      if (pending.length) {
        h += '<p class="muted" style="font-size:13.5px;margin:0;line-height:1.55">다음 복습은 ' + esc(next) + (days > 0 ? ' (' + days + '일 뒤)' : '') + '<br>' +
          '대기 중인 문장 ' + pending.length + '개</p>';
        h += '<button class="btn btn-ghost btn-sm" id="previewReview" style="margin-top:14px">미리 복습하기 · ' + Math.min(pending.length, 20) + '문장</button>';
      } else {
        h += '<p class="muted" style="font-size:13.5px;margin:0;line-height:1.55">문장 옆 ☆를 누르거나 퀴즈에서 틀리면<br>1일·3일·7일 간격으로 자동으로 다시 만나요.</p>';
      }
      h += '<button class="btn btn-primary btn-sm" data-goto="home" style="margin-top:10px">새 표현 배우러 가기</button></div>';
    }

    h += '<div class="section-title"><span>오답 노트</span><span class="muted" style="font-size:12px">' + wrongList.length + '개</span></div>';
    if (!wrongList.length) {
      h += '<div class="card" style="text-align:center;padding:22px 16px"><p class="muted" style="margin:0;font-size:13px">틀린 문장이 없어요. 이대로 쭉 가요! 🌱</p></div>';
    } else {
      if (wrongSrsEntries().length) {
        h += '<button class="btn btn-sky btn-block" id="startWrongAll" style="margin-bottom:12px">오답 노트 한 번에 풀기 · ' + Math.min(wrongSrsEntries().length, 20) + '문장</button>';
      }
      wrongList.slice(0, 30).forEach(function (w) {
        h += '<div class="wrong-item">';
        h += '<span class="w-ico">' + (w.q.type === 'shadow' ? '🎤' : '✕') + '</span>';
        h += '<div style="min-width:0"><b>' + esc(qText(w.q)) + '</b>';
        h += '<small>' + esc(qKo(w.q) || (w.source ? w.source.lessonTitle : '')) + '</small>';
        h += '<small style="margin-top:5px"><span class="pill type">' + esc(TYPE_LABEL[w.q.type] || w.q.type) + '</span></small></div>';
        h += '<div class="w-meta"><span class="pill count">' + w.count + '회</span></div>';
        h += '</div>';
      });
      if (wrongList.length > 30) h += '<p class="muted" style="font-size:12px;text-align:center">최근 30개만 보여요 · 전체 ' + wrongList.length + '개</p>';
    }
    return h;
  }

  function reviewBookmarksHtml() {
    var h = '<div class="bm-tools">';
    h += '<div class="bm-search-wrap"><span class="bm-search-ico">🔎</span>';
    h += '<input class="bm-search" id="bmSearch" type="search" placeholder="표현 검색 (영어·한국어)" value="' + esc(bmSearch) + '" /></div>';
    h += '<div class="filter-row" id="bmFilters">';
    [['all', '전체'], ['0', '1일 간격'], ['1', '3일 간격'], ['2', '7일 간격'], ['3', '마스터']].forEach(function (f) {
      h += '<button class="chip-filter' + (bmFilter === f[0] ? ' active' : '') + '" data-bmf="' + f[0] + '">' + f[1] + '</button>';
    });
    h += '</div></div>';
    h += '<div id="bmList">' + bmListHtml(bookmarkList()) + '</div>';
    return h;
  }

  function bmListHtml(list) {
    var q = normalize(bmSearch);
    var out = list.filter(function (e) {
      if (bmFilter !== 'all' && String(e.stage || 0) !== bmFilter) return false;
      if (!q) return true;
      return normalize(e.en).indexOf(q) !== -1 || normalize(e.ko || '').indexOf(q) !== -1;
    });
    if (!out.length) {
      var msg = bmSearch ? '검색 결과가 없어요.' : (list.length ? '이 단계에 담긴 표현이 없어요.' : '아직 북마크한 표현이 없어요.');
      return '<div class="card review-empty"><div class="big">📌</div>' +
        '<p class="muted" style="margin:8px 0 0;font-size:13px;line-height:1.55">' + esc(msg) + '<br>문장 옆 <b>☆</b>를 누르면 내 표현집에 담겨요.</p></div>';
    }
    var h = '<div class="section-title"><span>담은 표현 ' + out.length + '개</span><span class="muted" style="font-size:12px">★를 다시 누르면 빠져요</span></div>';
    out.forEach(function (e) { h += bmRowHtml(e); });
    return h;
  }

  function bmRowHtml(e) {
    var stage = e.stage || 0;
    var today = dateKey();
    var due = e.due || today;
    var dueLabel = stage >= 3 ? '마스터' : due <= today ? (due < today ? '복습 밀림' : '오늘 복습') : 'D-' + daysBetween(today, due);
    var h = '<div class="bm-row">';
    h += starBtnHtml({ en: e.en, ko: e.ko, pron: e.pron, src: e.src });
    h += '<div class="bm-body"><b>' + esc(e.en) + '</b>';
    if (e.ko) h += '<small>' + esc(e.ko) + '</small>';
    h += '<div class="bm-meta"><span class="pill stage s' + stage + '">' + SRS_STAGE_LABEL[stage] + '</span>';
    if (e.src) h += '<span class="pill src">' + esc(e.src) + '</span>';
    h += '<span class="pill ' + (stage >= 3 ? 'due-next' : due <= today ? 'due' : 'due-next') + '">' + esc(dueLabel) + '</span>';
    h += '</div></div>';
    h += '<button class="icon-btn bm-play" data-say="' + esc(encodeURIComponent(e.en)) + '" data-rate="1" aria-label="듣기">🔊</button>';
    h += '<button class="icon-btn bm-del" data-bm-del="' + esc(encodeURIComponent(srsKeyOf(e.en))) + '" aria-label="표현집에서 지우기">🗑</button>';
    h += '</div>';
    return h;
  }

  function bindReviewScreen(due, wrongList) {
    var scr = $('#screen-review');
    $$('[data-rtab]', scr).forEach(function (b) {
      b.addEventListener('click', function () {
        reviewTab = b.getAttribute('data-rtab');
        renderReview();
      });
    });
    var sd = $('#startDueReview');
    if (sd) sd.addEventListener('click', function () { startSrsSession(due, false); });
    var pv = $('#previewReview');
    if (pv) pv.addEventListener('click', function () { startSrsSession(pendingList(), true); });
    var sw = $('#startWrongAll');
    if (sw) sw.addEventListener('click', function () { startSrsSession(wrongSrsEntries(), true); });
    var search = $('#bmSearch');
    if (search) {
      search.addEventListener('input', function () {
        bmSearch = search.value;
        var box = $('#bmList');
        if (box) box.innerHTML = bmListHtml(bookmarkList());
      });
    }
    $$('[data-bmf]', scr).forEach(function (b) {
      b.addEventListener('click', function () {
        bmFilter = b.getAttribute('data-bmf');
        $$('[data-bmf]', scr).forEach(function (x) { x.classList.toggle('active', x === b); });
        var box = $('#bmList');
        if (box) box.innerHTML = bmListHtml(bookmarkList());
      });
    });
  }

  /* =========================================================
   * 10. shadowing screen
   * ======================================================= */
  var shadowFilter = 'all';

  function collectShadow() {
    var out = [];
    allUnits().forEach(function (u) {
      u.lessons.forEach(function (l) {
        (l.questions || []).forEach(function (q, i) {
          if (q.type !== 'shadow') return;
          out.push({
            q: q,
            qid: u.id + '/' + l.id + '/' + i,
            unitId: u.id,
            lessonId: l.id,
            unitTitle: u.title,
            lessonTitle: l.title,
            done: isDone(u.id, l.id),
            weak: !!state.wrong[u.id + '/' + l.id + '/' + i],
          });
        });
      });
    });
    return out;
  }

  function renderShadow() {
    var all = collectShadow();
    var list = all;
    if (shadowFilter === 'done') list = all.filter(function (x) { return x.done; });
    if (shadowFilter === 'weak') list = all.filter(function (x) { return x.weak; });
    var doneCount = all.filter(function (x) { return x.done; }).length;

    var html = '<div class="page-head"><h1>🎤 실전 섀도잉</h1><p>원어민 음성을 듣고 그대로 따라 말해 보세요. 마이크로 유사도까지 확인할 수 있어요.</p></div>';
    html += '<div class="card wu-banner"><div class="wu-banner-top"><span class="wu-banner-ico">⚡</span><div>';
    html += '<b>통화 전 8초 반응 워밍업</b><p>한국어 상황을 보고 8초 안에 영어로 반응하는 5문장 세트예요. 열 때마다 아직 안 나온 문장과 오늘 통화 주제 표현을 새로 섞어 드려요.</p></div></div>';
    var wuStats = state.warmup || { runs: 0, fast: 0 };
    html += '<div class="wu-banner-foot"><span class="wu-banner-stat">지금까지 ' + (wuStats.runs || 0) + '세트 · 8초 안에 반응 ' + (wuStats.fast || 0) + '문장</span>';
    html += '<button class="btn btn-primary btn-sm" data-warmup="1">워밍업 시작</button></div></div>';
    html += '<div class="filter-row">';
    html += '<button class="chip-filter ' + (shadowFilter === 'all' ? 'active' : '') + '" data-filter="all">전체 ' + all.length + '</button>';
    html += '<button class="chip-filter ' + (shadowFilter === 'done' ? 'active' : '') + '" data-filter="done">완료한 레슨 ' + doneCount + '</button>';
    html += '<button class="chip-filter ' + (shadowFilter === 'weak' ? 'active' : '') + '" data-filter="weak">취약 표현 ' + all.filter(function (x) { return x.weak; }).length + '</button>';
    html += '</div>';

    if (!SR) {
      html += '<div class="card" style="border-color:#ffe9a3;background:#fffdf2;margin-bottom:14px;padding:14px"><b style="font-size:13.5px">이 브라우저는 마이크 인식을 지원하지 않아요</b><p class="muted" style="font-size:12.5px;margin:4px 0 0">음성을 듣고 따라 읽은 뒤 ‘따라 읽었어요’로 체크할 수 있어요. (Chrome·Edge 권장)</p></div>';
    }

    if (!list.length) {
      html += '<div class="card review-empty"><div class="big">🎧</div><p class="muted" style="margin:8px 0 0">해당하는 문장이 없어요.</p></div>';
    }

    list.forEach(function (it, idx) {
      html += '<div class="shadow-card" data-card="' + idx + '" data-qid="' + esc(it.qid) + '">';
      html += '<div class="sc-top"><span class="sc-tag">' + esc(it.lessonTitle) + (it.done ? ' · 완료' : '') + (it.weak ? ' · 취약' : '') + '</span>';
      html += '<span class="sc-right">' + starBtnHtml({ en: it.q.en, ko: it.q.ko || '', pron: it.q.pron || '', src: it.lessonTitle }) +
        '<span class="sc-tag">#' + (idx + 1) + '</span></span></div>';
      html += '<div class="shadow-en">' + esc(it.q.en) + '</div>';
      html += '<div class="shadow-ko">' + esc(it.q.ko || '') + '</div>';
      if (it.q.pron) html += '<div class="shadow-pron">🗣 ' + esc(it.q.pron) + '</div>';
      html += '<div class="shadow-actions">';
      html += '<button class="btn btn-sky btn-sm" data-play="1">🔊 보통</button>';
      html += '<button class="btn btn-ghost btn-sm" data-play="0.72">🐢 천천히</button>';
      html += '<button class="btn btn-mint btn-sm" data-mic="1">🎤 따라 말하기</button>';
      html += '<button class="btn btn-soft btn-sm" data-check="1">✓ 읽었어요</button>';
      html += '</div>';
      html += '<div class="shadow-heard" data-heard style="text-align:left;margin-top:8px"></div>';
      html += '<div data-result></div>';
      html += '</div>';
    });

    $('#screen-shadow').innerHTML = html;

    $$('[data-filter]', $('#screen-shadow')).forEach(function (b) {
      b.addEventListener('click', function () {
        shadowFilter = b.getAttribute('data-filter');
        renderShadow();
      });
    });

    $$('.shadow-card', $('#screen-shadow')).forEach(function (card) {
      var qid = card.getAttribute('data-qid');
      var item = null;
      for (var i = 0; i < all.length; i++) if (all[i].qid === qid) item = all[i];
      if (!item) return;
      var en = item.q.en;
      $$('[data-play]', card).forEach(function (b) {
        b.addEventListener('click', function () {
          TTS.speak(en, parseFloat(b.getAttribute('data-play')));
          Sound.click();
        });
      });
      var micBtn = $('[data-mic]', card);
      var heard = $('[data-heard]', card);
      var resultEl = $('[data-result]', card);
      micBtn.addEventListener('click', function () {
        if (!SR) { heard.textContent = '마이크 인식을 지원하지 않는 브라우저예요. ‘읽었어요’로 체크해 주세요.'; return; }
        TTS.stop();
        micBtn.classList.add('rec');
        heard.textContent = '듣고 있어요... 따라 말해 보세요.';
        listenOnce(function (text) {
          micBtn.classList.remove('rec');
          var score = similarity(text, en);
          heard.textContent = '인식: "' + text + '"';
          var cls = score >= 80 ? '' : score >= 50 ? 'mid' : 'low';
          resultEl.innerHTML = '<div class="shadow-result" style="text-align:left"><span class="pct ' + cls + '" style="font-size:22px">' + score + '%</span>' +
            '<div class="sim-bar"><div class="lbar"><i style="width:' + score + '%"></i></div></div></div>';
        }, function (err) {
          micBtn.classList.remove('rec');
          heard.textContent = err === 'not-allowed' ? '마이크 권한을 허용해 주세요.' : '다시 시도해 주세요.';
        }, function () {
          micBtn.classList.remove('rec');
        });
      });
      $('[data-check]', card).addEventListener('click', function () {
        heard.textContent = '따라 읽기 완료 ✓';
        Sound.correct();
        toast('좋아요! 소리 내어 말하는 연습이 가장 효과적이에요');
      });
    });
  }

  /* =========================================================
   * 11. AI hub
   * ======================================================= */
  var reportFmt = 'text';

  function buildReport() {
    var day = ensureDay();
    var lessons = day.lessons || [];
    var wrongs = day.wrong || [];
    var acc = day.total ? Math.round((day.correct / day.total) * 100) : 0;
    var cnt = countLessons();

    var lines = [];
    lines.push('[Daily Lingo · 오늘의 학습 리포트]');
    lines.push('날짜: ' + todayLabel());
    lines.push('');
    lines.push('■ 오늘 완료한 레슨 ' + lessons.length + '개');
    if (lessons.length) {
      lessons.forEach(function (l, i) {
        lines.push(' ' + (i + 1) + '. ' + l.unitTitle + ' — ' + l.title + ' (정답 ' + l.correct + '/' + l.total + ', ' + l.acc + '%)');
      });
    } else {
      lines.push(' (아직 완료한 레슨이 없어요)');
    }
    lines.push('');
    lines.push('■ 오늘 정답률: ' + acc + '% (' + (day.correct || 0) + '/' + (day.total || 0) + ') · 획득 ' + (day.xp || 0) + ' XP');
    lines.push('');
    lines.push('■ 오늘 틀린 문장 / 취약 표현 ' + wrongs.length + '개');
    if (wrongs.length) {
      wrongs.forEach(function (w, i) {
        lines.push(' ' + (i + 1) + '. "' + w.text + '"' + (w.ko ? ' (' + w.ko + ')' : ''));
        lines.push('    - 유형: ' + (TYPE_LABEL[w.type] || w.type) + ' · 오늘 ' + w.count + '회 오답');
        if (w.tip) lines.push('    - 포인트: ' + w.tip);
      });
    } else {
      lines.push(' (오늘 틀린 문장이 없어요)');
    }
    lines.push('');
    lines.push('■ 전체 진도: ' + cnt.done + '/' + cnt.total + ' 레슨 · 총 ' + (state.xp || 0) + ' XP · 연속 ' + (state.streak || 0) + '일');
    if (wrongs.length) {
      lines.push('■ 추천: 틀린 문장 ' + wrongs.length + '개를 섀도잉으로 3번씩 소리 내어 읽어 보세요.');
    } else if (lessons.length) {
      lines.push('■ 추천: 오늘 배운 표현으로 짧은 대화를 만들어 말해 보세요.');
    }
    lines.push('');
    lines.push('이 리포트를 바탕으로 (1) 취약한 표현 3개를 골라 짧은 복습 문장을 만들어 주고,');
    lines.push('(2) 같은 주제의 새 레슨을 Daily Lingo JSON 형식으로 만들어 주세요.');
    lines.push('(JSON은 "맞춤 레슨 JSON 불러오기"에 붙여넣으면 바로 학습 트리에 추가됩니다.)');

    var text = lines.join('\n');
    var json = {
      app: 'Daily Lingo',
      version: 1,
      date: dateKey(),
      lessonsCompleted: lessons.map(function (l) {
        return { unit: l.unitTitle, lesson: l.title, correct: l.correct, total: l.total, accuracy: l.acc };
      }),
      today: { accuracy: acc, correct: day.correct || 0, total: day.total || 0, xp: day.xp || 0 },
      weakExpressions: wrongs.map(function (w) {
        return { text: w.text, ko: w.ko || '', type: TYPE_LABEL[w.type] || w.type, wrongCount: w.count, tip: w.tip || '' };
      }),
      overall: { lessonsDone: cnt.done, lessonsTotal: cnt.total, xp: state.xp || 0, streak: state.streak || 0 },
      request: '취약 표현을 분석해 주고, 같은 주제의 새 레슨을 unit/lessons/questions 형식의 JSON으로 만들어 주세요.',
    };
    return { text: text, json: JSON.stringify(json, null, 2) };
  }

  /* ---------- 오늘의 통화 미션 (AI 비서 롤플레이 프롬프트) ---------- */
  var MISSION_ROLES = [
    { re: /카페/, role: '카페 점원', note: '카운터에서 주문을 받는 친절한 바리스타', opener: 'Hi there! What can I get for you?' },
    { re: /식당/, role: '식당 서버', note: '자리에 앉은 손님의 주문을 받는 서버', opener: 'Good evening! Are you ready to order?' },
    { re: /첫 만남|인사/, role: '처음 만난 사람', note: '행사장에서 옆자리에 앉은 다정한 사람', opener: 'Hi! Nice to meet you. Where are you from?' },
    { re: /호텔/, role: '호텔 프런트 직원', note: '체크인 카운터에서 안내하는 직원', opener: 'Good evening! Welcome. Do you have a reservation?' },
    { re: /공항|비행기|탑승|보딩/, role: '공항 카운터 직원', note: '탑승 수속 카운터에서 여권과 좌석을 확인하는 직원', opener: 'Good evening! May I see your passport, please?' },
    { re: /길|버스|지하철/, role: '길에서 만난 현지인', note: '지나가던 친절한 현지인', opener: 'Hi, you look a little lost. Can I help you?' },
    { re: /옷|물건|쇼핑/, role: '상점 점원', note: '옷가게에서 사이즈를 안내하는 점원', opener: 'Hi! Can I help you find something?' },
    { re: /가격|결제/, role: '계산대 직원', note: '결제를 도와주는 계산대 직원', opener: 'Hi! Will that be all for today?' },
    { re: /요청|거절/, role: '친절한 이웃', note: '부탁을 들어주거나 정중히 거절하는 이웃', opener: 'Hi! Is everything okay next door?' },
    { re: /병원|증상/, role: '병원 접수 직원', note: '증상을 묻고 진료를 안내하는 직원', opener: 'Hello. What seems to be the problem?' },
    { re: /전화|약속/, role: '전화를 건 친구', note: '용건을 가지고 먼저 전화를 건 친구', opener: 'Hey! Are you free to talk for a minute?' },
    { re: /감정|수다|일상|하루/, role: '친한 친구', note: '하루 이야기를 편하게 나누는 친구', opener: 'Hey! How was your day?' },
  ];

  function missionRole(unit, lesson) {
    var hay = ((unit && unit.title) || '') + ' ' + ((lesson && lesson.title) || '');
    for (var i = 0; i < MISSION_ROLES.length; i++) {
      if (MISSION_ROLES[i].re.test(hay)) return MISSION_ROLES[i];
    }
    return { role: '친구', note: '편하게 영어로 수다 떠는 친구', opener: 'Hi! How have you been?' };
  }

  function findUnitLesson(lessonId) {
    var found = null;
    allUnits().forEach(function (u) {
      (u.lessons || []).forEach(function (l) { if (l.id === lessonId) found = { unit: u, lesson: l }; });
    });
    return found;
  }

  /* ---------- 통화 미션 주제 목록과 순환 ----------
   * 같은 주제(예: Unit 1 첫 만남)만 반복되지 않도록,
   * 본편 레슨 · 키위새 72문장 주제 · 불러온 맞춤 레슨을 한 줄로 세워
   * 최근에 쓴 주제는 건너뛰고 아직 안 한 주제부터 차례로 고릅니다.
   * 모두 한 번씩 쓰면 처음부터 다시 돌아가요. */
  /* 통화 주제 카테고리 — 예열 모달·AI 탭의 필터 칩.
   * 아이가 넣어 달라고 한 트랙(키위새·Button-Up·팝송)과 복습(맞춤 레슨)을 모두 여기서 고를 수 있어요. */
  var TOPIC_CATS = [
    { id: 'all', emoji: '🗂', label: '전체' },
    { id: 'custom', emoji: '✨', label: '복습·맞춤' },
    { id: 'kiwi', emoji: '🥝', label: '키위새' },
    { id: 'bue', emoji: '📘', label: 'Button-Up' },
    { id: 'pop', emoji: '🎵', label: '팝송' },
    { id: 'main', emoji: '📖', label: '본편' },
  ];
  /* 화면별로 마지막에 고른 필터를 기억합니다 (ai = AI 비서 탭, cp = 전화 예열 모달) */
  var TopicFilter = { ai: 'all', cp: 'all' };
  function topicCatById(id) {
    var hit = TOPIC_CATS[0];
    TOPIC_CATS.forEach(function (c) { if (c.id === id) hit = c; });
    return hit;
  }

  function missionTopicList() {
    var out = [];
    allUnits().forEach(function (u) {
      (u.lessons || []).forEach(function (l) {
        out.push({
          id: 'L:' + u.id + '/' + l.id,
          kind: 'lesson',
          cat: u.custom ? 'custom' : 'main',
          group: u.custom ? '✨ 복습·맞춤 레슨' : '📖 본편 레슨',
          label: u.title + ' — ' + l.title,
          short: l.title,
          unit: u,
          lesson: l,
        });
      });
    });
    /* ✨ 복습 — 오늘 다시 만날 표현·자주 틀린 문장도 통화 주제로 */
    var rev = reviewTopicPhrases();
    if (rev.length) {
      out.push({
        id: 'REV:daily',
        kind: 'rev',
        cat: 'custom',
        group: '✨ 복습·맞춤 레슨',
        label: '복습 · 오늘 다시 만날 표현 ' + rev.length + '개',
        short: '복습 · 오늘 표현',
        phrases: rev,
      });
    }
    /* 🥝 키위새 — 문장 빌드업·뉘앙스 이미지·72문장까지 모두 통화 주제로 */
    ((typeof BUP !== 'undefined' && BUP) || []).forEach(function (s) {
      if (!s || !s.id || !(s.steps || []).length) return;
      out.push({
        id: 'BUP:' + s.id,
        kind: 'bup',
        cat: 'kiwi',
        group: '🥝 키위새 · 문장 빌드업',
        label: '키위새 빌드업 · ' + (s.emoji ? s.emoji + ' ' : '') + s.title,
        short: '빌드업 · ' + s.title,
        set: s,
      });
    });
    ((typeof NUA !== 'undefined' && NUA) || []).forEach(function (c) {
      if (!c || !c.id || !c.a || !c.b) return;
      out.push({
        id: 'NUA:' + c.id,
        kind: 'nua',
        cat: 'kiwi',
        group: '🥝 키위새 · 뉘앙스 이미지',
        label: '키위새 뉘앙스 · ' + (c.emoji ? c.emoji + ' ' : '') + c.title,
        short: '뉘앙스 · ' + c.title,
        card: c,
      });
    });
    var k72 = (typeof K72 !== 'undefined' && K72) || window.DL_K72 || [];
    k72.forEach(function (t) {
      if (!t || !t.id || !(t.items || []).length) return;
      out.push({
        id: 'K72:' + t.id,
        kind: 'k72',
        cat: 'kiwi',
        group: '🥝 키위새 · 72문장',
        label: '키위새 72문장 · ' + (t.emoji ? t.emoji + ' ' : '') + t.title,
        short: '키위새 · ' + t.title,
        theme: t,
      });
    });
    (typeof BU_LESSONS !== 'undefined' ? BU_LESSONS : []).forEach(function (l) {
      if (!l || !l.id) return;
      out.push({
        id: 'BUE:' + l.id,
        kind: 'bue',
        cat: 'bue',
        group: '📘 Button-Up English 패턴',
        label: 'Button-Up English · ' + l.title + ' — ' + l.meaning,
        short: 'Button-Up · ' + l.title,
        lesson: l,
      });
    });
    /* 🎵 팝송 트랙도 통화 주제로 쓸 수 있게 같은 줄에 세운다 */
    (typeof POP_LESSONS !== 'undefined' ? POP_LESSONS : []).forEach(function (l) {
      if (!l || !l.id) return;
      out.push({
        id: 'POP:' + l.id,
        kind: 'pop',
        cat: 'pop',
        group: '🎵 팝송으로 배우는 영어',
        label: '팝송 · ' + l.title + ' (' + l.artist + ') — ' + l.focus,
        short: '팝송 · ' + l.title,
        lesson: l,
      });
    });
    return out;
  }

  /* 복습 탭의 오늘 표현·자주 틀린 문장을 통화 미션 표현으로 뽑습니다. */
  function reviewTopicPhrases() {
    var out = [], seen = {};
    function push(en, ko) {
      if (out.length >= 6) return;
      if (!nonEmpty(en) || !/[a-zA-Z]/.test(String(en))) return;
      var k = normalize(String(en));
      if (!k || seen[k]) return;
      seen[k] = 1;
      out.push({ en: String(en), ko: String(ko || '') });
    }
    dueList().forEach(function (e) { push(e.en, e.ko); });
    pendingList().forEach(function (e) { push(e.en, e.ko); });
    Object.keys(state.wrong || {}).forEach(function (k) {
      var w = state.wrong[k];
      if (w && w.q) push(qText(w.q), qKo(w.q));
    });
    bookmarkList().forEach(function (e) { push(e.en, e.ko); });
    return out;
  }

  /* 필터(카테고리)별 주제 목록 */
  function topicListByCat(cat) {
    var list = missionTopicList();
    if (!cat || cat === 'all') return list;
    return list.filter(function (t) { return t.cat === cat; });
  }

  /* 필터 안에서 아직 안 쓴 주제를 차례로 — 랜덤 뽑기·필터 전환에 함께 씁니다. */
  function pickTopicInCat(cat, afterId, random) {
    var list = topicListByCat(cat);
    if (!list.length) return null;
    var c = callStats();
    var ids = list.map(function (t) { return t.id; });
    var used = (c.used || []).filter(function (id) { return ids.indexOf(id) >= 0; });
    var fresh = list.filter(function (t) { return used.indexOf(t.id) === -1 && t.id !== afterId; });
    if (!fresh.length) fresh = list.filter(function (t) { return t.id !== afterId; });
    if (!fresh.length) fresh = list;
    if (random) return fresh[Math.floor(Math.random() * fresh.length)];
    var idx = -1;
    list.forEach(function (t, i) { if (t.id === afterId) idx = i; });
    for (var step = 1; step <= list.length; step++) {
      var t = list[(idx + step + list.length) % list.length];
      if (fresh.indexOf(t) >= 0) return t;
    }
    return fresh[0];
  }

  /* 직접 고르지 않고 화면에 바로 반영만 할 때 (필터 전환·뽑기) — 자동 순환을 막지 않도록 pinned은 건드리지 않아요. */
  function forceMissionTopic(id) {
    var t = missionTopicById(id);
    if (!t) return null;
    var c = callStats();
    c.topicId = t.id;
    c.pinned = false;
    saveState();
    return t;
  }

  function missionTopicById(id) {
    if (!id) return null;
    var hit = null;
    missionTopicList().forEach(function (t) { if (t.id === id) hit = t; });
    return hit;
  }

  function seedMissionTopicId() {
    var last = lastStudiedLesson();
    if (last && last.unit && last.lesson) {
      var id = 'L:' + last.unit.id + '/' + last.lesson.id;
      if (missionTopicById(id)) return id;
    }
    var first = currentLesson();
    if (first && first.unit && first.lesson) {
      var fid = 'L:' + first.unit.id + '/' + first.lesson.id;
      if (missionTopicById(fid)) return fid;
    }
    var list = missionTopicList();
    return list.length ? list[0].id : '';
  }

  function pickNextMissionTopicId(afterId) {
    var list = missionTopicList();
    if (!list.length) return '';
    var c = callStats();
    var used = (c.used || []).filter(function (id) { return !!missionTopicById(id); });
    if (used.length >= list.length) { c.used = []; used = []; }  /* 한 바퀴 다 돌면 처음부터 */
    var idx = -1;
    list.forEach(function (t, i) { if (t.id === afterId) idx = i; });
    for (var step = 1; step <= list.length; step++) {
      var t = list[(idx + step + list.length) % list.length];
      if (used.indexOf(t.id) === -1) return t.id;
    }
    return list[(idx + 1 + list.length) % list.length].id;
  }

  function currentMissionTopic() {
    var c = callStats();
    var t = missionTopicById(c.topicId);
    /* 방금 쓴 주제를 그대로 보고 있으면, 다음에 열 때는 아직 안 한 주제로 넘겨 줌 */
    if (t && !c.pinned && c.used.indexOf(t.id) !== -1) {
      var nextId = pickNextMissionTopicId(t.id);
      if (nextId && nextId !== t.id) { c.topicId = nextId; t = missionTopicById(nextId); }
    }
    if (!t) {
      c.topicId = seedMissionTopicId();
      t = missionTopicById(c.topicId);
    }
    if (!t) { var list = missionTopicList(); t = list.length ? list[0] : null; }
    return t;
  }

  function callMissionForTopic(topic) {
    if (!topic) return buildCallMission();
    if (topic.kind === 'rev') return reviewMission(topic);
    if (topic.kind === 'k72' && topic.theme) return kiwiMission(topic.theme);
    if (topic.kind === 'bup' && topic.set) return bupMission(topic.set);
    if (topic.kind === 'nua' && topic.card) return nuaMission(topic.card);
    if (topic.kind === 'bue' && topic.lesson) return buMission(topic.lesson);
    if (topic.kind === 'pop' && topic.lesson) return popMission(topic.lesson);
    if (topic.lesson) return buildCallMission({ lesson: topic.lesson });
    return buildCallMission();
  }

  /* 문장 빌드업·뉘앙스·패턴·팝송처럼 ‘표현 목록 + 상황 설명’이 있는 트랙의 공통 미션 뼈대 */
  function trackMission(opts) {
    var phrases = opts.phrases || [];
    var L = [];
    L.push('📞 오늘의 통화 미션 · Daily Lingo');
    L.push('');
    L.push('■ 주제');
    L.push(opts.label + (opts.note ? ' — ' + opts.note : ''));
    L.push('');
    L.push('■ 네 역할');
    L.push(opts.role + ' — ' + opts.roleNote);
    if (opts.opener) L.push('첫마디 예시: "' + opts.opener + '"');
    L.push('');
    L.push('■ 진행 규칙 (영어 초급 맞춤)');
    L.push('- 말하는 속도는 아주 천천히, 또박또박 (평소의 70% 정도). 한 문장은 8단어 이내로.');
    L.push('- 한 번에 질문은 하나만. 내가 대답할 틈을 10초 이상 주세요.');
    L.push('- 내가 못 알아들으면 같은 말을 더 천천히 한 번만 다시 해 주세요.');
    L.push('- 한국어 설명 대신 더 쉬운 영어 단어로 바꿔서 다시 말해 주세요.');
    L.push('- 내가 대답하면 짧게 반응해 주고, 자연스럽게 다음 장면으로 이어 주세요. 통화는 3분 정도.');
    L.push('');
    L.push(opts.phraseTitle || '■ 이번 통화에서 내가 꼭 써 볼 표현');
    phrases.forEach(function (p, i) { L.push((i + 1) + '. "' + p.en + '"' + (p.ko ? ' — ' + p.ko : '')); });
    if (opts.afterPhrases) {
      L.push('');
      L.push(opts.afterPhrases);
    }
    L.push('');
    L.push('■ 요청');
    L.push('네가 먼저 나한테 전화를 걸어 위 역할과 첫마디로 시작해 주세요.');
    L.push('지금 나한테 전화 걸어서 이 표현으로 3분 회화 연습하자! 통화 끝나면 내가 막힌 표현 3개로 Daily Lingo 맞춤 레슨 JSON도 만들어 줘.');
    return {
      text: L.join('\n'),
      label: opts.label,
      role: opts.role,
      roleNote: opts.roleNote,
      opener: opts.opener || '',
      phrases: phrases,
      weak: [],
      phraseCount: phrases.length,
      weakCount: 0,
      topicId: opts.topicId,
    };
  }

  /* ✨ 복습 미션 — 오늘 다시 만날 표현을 통화에서 꺼내 말하기 */
  function reviewMission(topic) {
    var phrases = (topic && topic.phrases) || reviewTopicPhrases();
    return trackMission({
      label: '복습 · 오늘 다시 만날 표현',
      note: '전에 배웠거나 틀렸던 문장',
      role: '친한 친구',
      roleNote: '내가 배운 표현을 오늘 다시 꺼내 말할 수 있게 대화를 이끌어 주는 사람',
      opener: 'Hey! How was your day?',
      phrases: phrases,
      phraseTitle: '■ 이번 통화에서 내가 다시 꺼내 볼 표현',
      afterPhrases: '• 내가 한 표현을 들으면, 너도 같은 표현으로 한 문장 말해 주고 다시 물어봐 줘요.',
      topicId: 'REV:daily',
    });
  }

  /* 🥝 키위새 문장 빌드업 — 짧은 뼈대에서 긴 문장까지, 단계별로 말해 보기 */
  function bupMission(set) {
    var steps = (set.steps || []).slice();
    var phrases = steps.map(function (s) { return { en: s.en, ko: s.ko }; });
    return trackMission({
      label: '키위새 문장 빌드업 · ' + (set.emoji ? set.emoji + ' ' : '') + set.title,
      note: set.scene,
      role: '같이 이야기 나누는 친구',
      roleNote: '내가 짧은 문장에서 시작해 긴 문장까지 늘려 말할 수 있게 기다려 주는 사람',
      opener: 'Hey! Tell me what happened.',
      phrases: phrases,
      phraseTitle: '■ 이번 통화에서 내가 꼭 써 볼 문장 (1번은 짧게, 마지막은 길게)',
      afterPhrases: '• 1번부터 차례대로, 앞 문장에 덩어리를 하나씩 붙여 마지막 긴 문장까지 말해 봐요. 같은 이야기를 세 번 반복하면 입에 붙어요.',
      topicId: 'BUP:' + set.id,
    });
  }

  /* 🥝 키위새 뉘앙스 이미지 — 비슷해 보이는 두 표현의 차이를 통화로 확인 */
  function nuaMission(card) {
    var a = card.a, b = card.b;
    var phrases = [{ en: a.en, ko: a.ko }, { en: b.en, ko: b.ko }];
    return trackMission({
      label: '키위새 뉘앙스 · ' + (card.emoji ? card.emoji + ' ' : '') + card.title + ' (' + a.key + ' / ' + b.key + ')',
      note: '번역이 아니라 상황 그림으로 고르는 표현',
      role: '친한 친구',
      roleNote: '내가 두 표현을 상황에 맞게 골라 쓸 수 있게 장면을 만들어 주는 사람',
      opener: 'Hey! What did you do today?',
      phrases: phrases,
      phraseTitle: '■ 이번 통화에서 내가 꼭 써 볼 표현 (두 개의 차이를 느껴 보세요)',
      afterPhrases: '• ' + (card.tip || '') + '\n' + '• 내가 한 표현을 말하면, 네가 상황을 하나 던져 주고 내가 맞는 표현을 다시 말해요.',
      topicId: 'NUA:' + card.id,
    });
  }

  function currentCallMission() { return callMissionForTopic(currentMissionTopic()); }

  function setMissionTopic(id) {
    var t = missionTopicById(id);
    if (!t) return null;
    var c = callStats();
    c.topicId = t.id;
    c.pinned = true;   /* 직접 고른 주제는 자동 순환에서 건너뜁니다 */
    saveState();
    return t;
  }

  /* 주제를 쓴 것으로 기록. 화면에 보던 주제를 썼다면, 다음에 열 때 안 한 주제가 나오도록 넘겨 둡니다. */
  function markMissionUsed(topicId) {
    if (!topicId) return null;
    var c = callStats();
    if (c.used.indexOf(topicId) === -1) c.used.push(topicId);
    if (c.used.length > 200) c.used = c.used.slice(-200);
    if (c.topicId === topicId) c.pinned = false;
    saveState();
    if (c.topicId === topicId) {
      var t = currentMissionTopic();
      if (t && t.id !== topicId) return t;
    }
    return null;
  }

  function rollMissionTopic() {
    var cur = currentMissionTopic();
    var nextId = pickNextMissionTopicId(cur ? cur.id : '');
    if (cur && (!nextId || nextId === cur.id)) {
      var others = missionTopicList().filter(function (t) { return t.id !== cur.id; });
      nextId = others.length ? others[Math.floor(Math.random() * others.length)].id : nextId;
    }
    return setMissionTopic(nextId) || cur;
  }

  function lastStudiedLesson() {
    var bestKey = null, bestAt = -1;
    Object.keys(state.lessons || {}).forEach(function (k) {
      var rec = state.lessons[k];
      if (!rec || !rec.done) return;
      var at = rec.lastAt || 0;
      if (at > bestAt) { bestAt = at; bestKey = k; }
    });
    if (!bestKey) return null;
    return findUnitLesson(bestKey.split('/')[1]);
  }

  function resolveMissionLesson(lessonRef) {
    if (lessonRef && lessonRef.id) {
      var hit = findUnitLesson(lessonRef.id);
      if (hit && hit.lesson === lessonRef) return hit;
      var byId = findUnitLesson(lessonRef.id);
      if (byId) return byId;
      return { unit: { title: '맞춤 레슨', lessons: [] }, lesson: lessonRef };
    }
    return lastStudiedLesson() || currentLesson();
  }

  function missionPhrases(lesson) {
    var out = [], seen = {};
    (lesson.phrases || []).forEach(function (p) {
      if (!p || !nonEmpty(p.en)) return;
      var k = normalize(p.en);
      if (seen[k]) return;
      seen[k] = 1;
      out.push({ en: String(p.en), ko: String(p.ko || ''), pron: String(p.pron || '') });
    });
    if (out.length < 3) {
      (lesson.questions || []).forEach(function (q) {
        if (out.length >= 4) return;
        if (!q || ['assemble', 'shadow', 'listen'].indexOf(q.type) === -1) return;
        var en = qText(q);
        if (!nonEmpty(en) || !/[a-zA-Z]/.test(en)) return;
        var k = normalize(en);
        if (seen[k]) return;
        seen[k] = 1;
        out.push({ en: en, ko: qKo(q), pron: q.pron || q.tip || '' });
      });
    }
    return out.slice(0, 4);
  }

  function missionWeak(unit, lesson, phrases) {
    if (!lesson) return [];
    var used = {};
    (phrases || []).forEach(function (p) { used[normalize(p.en)] = 1; });
    var keys = Object.keys(state.wrong || {});
    var pool = keys.filter(function (k) {
      var w = state.wrong[k];
      return w && (w.lessonId === lesson.id || (w.source && w.source.lessonTitle === lesson.title));
    });
    if (!pool.length && unit && unit.id) {
      pool = keys.filter(function (k) {
        var w = state.wrong[k];
        return w && w.unitId === unit.id;
      });
    }
    pool.sort(function (a, b) { return ((state.wrong[b] && state.wrong[b].lastAt) || 0) - ((state.wrong[a] && state.wrong[a].lastAt) || 0); });
    var out = [], seen = {};
    pool.forEach(function (k) {
      if (out.length >= 3) return;
      var w = state.wrong[k];
      if (!w || !w.q) return;
      var en = qText(w.q);
      if (!nonEmpty(en) || !/[a-zA-Z]/.test(en)) return;
      var nk = normalize(en);
      if (seen[nk] || used[nk]) return;
      seen[nk] = 1;
      out.push({ en: en, ko: qKo(w.q), count: w.count || 1 });
    });
    return out;
  }

  function buildCallMission(opts) {
    opts = opts || {};
    var ref = resolveMissionLesson(opts.lesson);
    var unit = ref ? ref.unit : null;
    var lesson = ref ? ref.lesson : null;
    var role = missionRole(unit, lesson);
    var phrases = lesson ? missionPhrases(lesson) : [];
    var weak = missionWeak(unit, lesson, phrases);
    var label = unit && lesson ? (unit.title + ' — ' + lesson.title) : '최근 학습한 표현';

    var L = [];
    L.push('📞 오늘의 통화 미션 · Daily Lingo');
    L.push('');
    L.push('■ 레슨');
    L.push(label);
    L.push('');
    L.push('■ 네 역할');
    L.push(role.role + ' — ' + role.note);
    L.push('첫마디 예시: "' + role.opener + '"');
    L.push('');
    L.push('■ 진행 규칙 (영어 초급 맞춤)');
    L.push('- 말하는 속도는 아주 천천히, 또박또박 (평소의 70% 정도). 한 문장은 8단어 이내로.');
    L.push('- 한 번에 질문은 하나만. 내가 대답할 틈을 10초 이상 주세요.');
    L.push('- 내가 못 알아들으면 같은 말을 더 천천히 한 번만 다시 해 주세요.');
    L.push('- 한국어 설명 대신 더 쉬운 영어 단어로 바꿔서 다시 말해 주세요.');
    L.push('- 내가 대답하면 짧게 반응해 주고, 자연스럽게 다음 상황으로 이어 주세요. 통화는 3분 정도.');
    L.push('');
    L.push('■ 이번 통화에서 내가 꼭 써 볼 표현');
    if (phrases.length) {
      phrases.forEach(function (p, i) {
        L.push((i + 1) + '. "' + p.en + '"' + (p.ko ? ' — ' + p.ko : ''));
      });
    } else {
      L.push('(아직 레슨을 마치지 않았어요. 오늘 배울 표현으로 편하게 시작해 주세요.)');
    }
    L.push('');
    if (weak.length) {
      L.push('■ 내가 자주 막히는 표현 (콕 집어 다시 물어봐 주세요)');
      weak.forEach(function (w, i) {
        L.push((i + 1) + '. "' + w.en + '"' + (w.ko ? ' — ' + w.ko : '') + (w.count > 1 ? ' (' + w.count + '회 틀림)' : ''));
      });
      L.push('');
    }
    L.push('■ 요청');
    L.push('네가 먼저 나한테 전화를 걸어 위 역할과 첫마디로 시작해 주세요.');
    L.push('지금 나한테 전화 걸어서 이 미션으로 3분 회화 연습하자! 통화 끝나면 내가 막힌 표현 3개로 Daily Lingo 맞춤 레슨 JSON도 만들어 줘.');
    L.push('');
    L.push('(Daily Lingo JSON 형식: {"unit":{"title":"...","emoji":"✨","lessons":[{"title":"...","phrases":[{"en":"...","ko":"..."}],"questions":[{"type":"assemble","ko":"...","en":"..."}]}]}} — type은 assemble·choice·blank·listen·shadow. 이 형식이면 앱의 "맞춤 레슨 JSON 불러오기"에 붙여넣어 바로 쓸 수 있어요.)');

    return {
      text: L.join('\n'),
      label: label,
      role: role.role,
      roleNote: role.note,
      opener: role.opener,
      phrases: phrases,
      weak: weak,
      phraseCount: phrases.length,
      weakCount: weak.length,
      topicId: unit && lesson && unit.id ? 'L:' + unit.id + '/' + lesson.id : '',
    };
  }

  var lastCopied = '';
  /* AI 탭 카드에 지금 보이는 통화 미션 — 복사·이슈 버튼은 보이는 그 미션을 그대로 씁니다. */
  var ShownCallMission = null;
  function copyCallMission(lessonRef, mission) {
    var m = mission || buildCallMission({ lesson: lessonRef || null });
    lastCopied = m.text;
    return copyText(m.text).then(function (ok) {
      var next = ok ? markMissionUsed(m.topicId) : null;
      toast(ok
        ? '통화 미션을 복사했어요. AI 비서에게 붙여넣고 "지금 전화 걸어 줘"라고 해 보세요!' +
          (next ? ' 다음엔 「' + next.short + '」 주제로 준비해 둘게요.' : '')
        : '복사에 실패했어요. 미리보기를 길게 눌러 복사해 주세요.');
      return ok;
    });
  }

  function renderAI() {
    var rep = buildReport();
    var topic = currentMissionTopic();
    var mission = callMissionForTopic(topic);
    ShownCallMission = mission;
    var html = '<div class="page-head"><h1>🤖 AI 비서와 연결</h1><p>통화 미션으로 3분 회화 연습을 하고, 학습 기록으로 맞춤 레슨을 받아 보세요.</p></div>';

    html += '<div class="card ai-card call-card"><div class="ai-head"><div class="ai-num call">📞</div><div>';
    html += '<h3>오늘의 통화 미션</h3><p class="ai-sub">최근 레슨의 핵심 표현과 취약 표현을 묶어 전화 연습 미션을 만들었어요. <b>전화 회화 시작</b>으로 5분 예열을 하고, 미션을 복사해 붙여넣거나 GitHub 이슈로 보내면 시중이가 먼저 전화를 걸어요.</p></div></div>';
    html += '<div id="aiTopicBar">' + callTopicBarHtml(topic, 'ai') + '</div>';
    html += '<div class="call-meta" id="callChips">' + callChipsHtml(mission) + '</div>';
    html += '<pre class="report" id="callPre">' + esc(mission.text) + '</pre>';
    html += '<div class="btn-row"><button class="btn btn-sky btn-sm" id="startCallPrep">📞 전화 회화 시작</button>';
    html += '<button class="btn btn-ghost btn-sm" id="copyCallMission">📋 미션 복사</button>';
    html += issueLinkHtml(mission, 'btn-ghost btn-sm', '📌 이슈로 보내기', 'callIssueLink');
    html += '<button class="btn btn-ghost btn-sm" id="aiWarmupBtn">⚡ 8초 워밍업</button></div></div>';

    html += '<div class="card ai-card"><div class="ai-head"><div class="ai-num">2</div><div>';
    html += '<h3>오늘 학습·오답 리포트</h3><p class="ai-sub">복사해서 AI 비서에게 붙여넣으면 취약한 표현을 분석해 줘요.</p></div></div>';
    html += '<div class="seg" id="reportSeg"><button class="' + (reportFmt === 'text' ? 'active' : '') + '" data-fmt="text">텍스트</button><button class="' + (reportFmt === 'json' ? 'active' : '') + '" data-fmt="json">JSON</button></div>';
    html += '<pre class="report" id="reportPre">' + esc(reportFmt === 'text' ? rep.text : rep.json) + '</pre>';
    html += '<div class="btn-row"><button class="btn btn-sky btn-sm" id="copyReport">📋 리포트 복사</button>';
    html += '<button class="btn btn-ghost btn-sm" id="copyJson">JSON 복사</button></div></div>';

    html += '<div class="card ai-card"><div class="ai-head"><div class="ai-num">3</div><div>';
    html += '<h3>맞춤 레슨 JSON 불러오기</h3><p class="ai-sub">AI가 만들어 준 레슨 JSON을 붙여넣고 적용하면, 재배포 없이 새 유닛이 학습 트리에 추가돼요. 목록에서 <b>[바로 풀기]</b>를 누르면 이 화면에서 바로 레슨이 시작돼요.</p></div></div>';
    html += '<textarea class="io" id="importArea" placeholder=\'{"unit":{"title":"Unit 13 · 나만의 레슨","lessons":[{"title":"레슨 이름","questions":[{"type":"assemble","ko":"한국어 문장","en":"English sentence"}]}]}}\'></textarea>';
    html += '<p class="io-msg" id="importMsg"></p>';
    html += '<div class="import-cta" id="importCta"></div>';
    html += '<div class="btn-row"><button class="btn btn-primary btn-sm" id="applyImport">적용하기</button>';
    html += '<button class="btn btn-ghost btn-sm" id="copyTemplate">예시 템플릿 복사</button></div>';
    html += '<div id="importedList">' + importedListHtml() + '</div></div>';

    html += '<div class="card ai-card"><div class="ai-head"><div class="ai-num">4</div><div>';
    html += '<h3>학습 진도 백업·복원</h3><p class="ai-sub">기기를 바꾸거나 기록을 지켜 두고 싶을 때 JSON으로 저장하고 복원할 수 있어요.</p></div></div>';
    html += '<div class="btn-row"><button class="btn btn-mint btn-sm" id="exportBtn">⬇️ 백업 파일 저장</button>';
    html += '<button class="btn btn-ghost btn-sm" id="copyBackup">JSON 복사</button></div>';
    html += '<textarea class="io" id="restoreArea" style="margin-top:10px" placeholder="백업 JSON을 붙여넣으세요"></textarea>';
    html += '<p class="io-msg" id="restoreMsg"></p>';
    html += '<div class="btn-row"><button class="btn btn-ghost btn-sm" id="restoreBtn">복원하기</button></div></div>';

    $('#screen-ai').innerHTML = html;
    bindAI(rep, mission);
  }
  function callChipsHtml(mission) {
    return '<span class="call-chip">' + esc(mission.label) + '</span>' +
      '<span class="call-chip role">역할 · ' + esc(mission.role) + '</span>';
  }

  /* 주제 선택기 · 다른 주제 뽑기 (AI 탭 = 'ai', 예열 모달 = 'cp')
   * 주제가 100개가 넘어가서, 트랙별 필터 칩으로 좁혀 고릅니다. */
  function callTopicBarHtml(topic, prefix) {
    var all = missionTopicList();
    if (!all.length) return '';
    var cat = TopicFilter[prefix] || 'all';
    var list = topicListByCat(cat);
    var used = (callStats().used || []).filter(function (id) { return !!missionTopicById(id); });
    var usedInCat = list.filter(function (t) { return used.indexOf(t.id) >= 0; }).length;
    var groups = [];
    list.forEach(function (t) { if (groups.indexOf(t.group) === -1) groups.push(t.group); });
    var at = topic && list.some(function (t) { return t.id === topic.id; });
    var h = '<div class="call-topic">';
    h += '<span class="call-topic-label">주제</span>';
    h += '<div class="topic-cats" role="tablist" aria-label="통화 주제 트랙">';
    TOPIC_CATS.forEach(function (c) {
      var n = c.id === 'all' ? all.length : all.filter(function (t) { return t.cat === c.id; }).length;
      h += '<button class="tc-chip' + (c.id === cat ? ' active' : '') + '" role="tab" aria-selected="' + (c.id === cat ? 'true' : 'false') + '"' +
        ' data-topic-filter="' + c.id + '" data-topic-prefix="' + prefix + '">' +
        '<span class="tc-emoji">' + c.emoji + '</span>' + esc(c.label) + '<i class="tc-n">' + n + '</i></button>';
    });
    h += '</div>';
    if (!list.length) {
      h += '<p class="call-topic-empty">' + (cat === 'custom'
        ? '아직 불러온 맞춤·복습 레슨이 없어요. AI 비서 탭에서 맞춤 레슨 JSON을 불러오면 여기에 쌓여요.'
        : '이 트랙에는 아직 주제가 없어요.') + '</p>';
    } else {
      h += '<div class="topic-pick">';
      h += '<select class="call-topic-select" id="' + prefix + 'TopicSelect" aria-label="통화 미션 주제">';
      groups.forEach(function (g) {
        h += '<optgroup label="' + esc(g) + '">';
        list.forEach(function (t) {
          if (t.group !== g) return;
          h += '<option value="' + esc(t.id) + '"' + (at && topic && t.id === topic.id ? ' selected' : '') + '>' + esc(t.label) + '</option>';
        });
        h += '</optgroup>';
      });
      h += '</select>';
      h += '<button class="btn btn-ghost btn-sm" data-topic-roll="' + prefix + '">🎲 ' +
        (cat === 'all' ? '다른 주제 뽑기' : esc(topicCatById(cat).label) + '에서 뽑기') + '</button>';
      h += '</div>';
    }
    h += '<span class="call-topic-note">' + (cat === 'all' ? '전체 ' : esc(topicCatById(cat).label) + ' ') + list.length +
      '개 주제 · ' + usedInCat + '/' + list.length + ' 사용 · 안 해본 주제부터 차례로 나와요</span>';
    h += '</div>';
    return h;
  }

  /* 필터·뽑기를 하고 나서 화면(예열 모달 또는 AI 탭 카드)만 다시 칠합니다. */
  function repaintTopicBar(prefix) {
    if (prefix === 'cp') {
      if (!CallPrep) return;
      var t = missionTopicById(callStats().topicId) || currentMissionTopic();
      CallPrep.topicId = t ? t.id : '';
      CallPrep.lessonRef = null;
      CallPrep.mission = t ? callMissionForTopic(t) : buildCallMission();
      if (CallPrep.stage === 'prep') {
        /* 예열 문제도 새 주제 표현으로 다시 섞습니다 */
        CallPrep.queue = callPrepQueue(t);
        CallPrep.qi = 0;
        CallPrep.wt = CALL_WARM_COUNT;
        CallPrep.wphase = 'count';
        CallPrep.reveal = 0;
      }
      renderCallPrep();
    } else {
      paintCallMissionCard();
    }
  }

  /* 트랙 필터를 바꾸면, 보고 있던 주제가 그 트랙에 없을 때 그 트랙의 안 해본 주제로 넘겨 줍니다. */
  function setTopicFilter(prefix, cat) {
    if (TopicFilter[prefix] === cat) return;
    TopicFilter[prefix] = cat;
    var cur = missionTopicById(callStats().topicId);
    if (!cur || (cat !== 'all' && cur.cat !== cat)) {
      var pick = pickTopicInCat(cat, cur ? cur.id : '');
      if (pick) forceMissionTopic(pick.id);
    }
    repaintTopicBar(prefix);
  }

  /* 고른 필터 안에서 랜덤 뽑기 (전체면 전체 순환) */
  function rollTopicInFilter(prefix) {
    var cat = TopicFilter[prefix] || 'all';
    var cur = missionTopicById(callStats().topicId);
    var pick = pickTopicInCat(cat, cur ? cur.id : '', true);
    if (!pick) { toast('이 트랙에는 고를 주제가 아직 없어요. 다른 트랙을 골라 보세요.'); return null; }
    forceMissionTopic(pick.id);
    repaintTopicBar(prefix);
    toast('주제를 「' + pick.short + '」로 바꿨어요');
    return pick;
  }

  /* AI 탭 카드의 미션 미리보기·이슈 링크를 현재 주제로 다시 칠합니다. */
  function paintCallMissionCard() {
    var topic = currentMissionTopic();
    var m = callMissionForTopic(topic);
    ShownCallMission = m;
    var bar = $('#aiTopicBar');
    if (bar) { bar.innerHTML = callTopicBarHtml(topic, 'ai'); bindAiTopicBar(); }
    var chips = $('#callChips');
    if (chips) chips.innerHTML = callChipsHtml(m);
    var pre = $('#callPre');
    if (pre) pre.textContent = m.text;
    var link = $('#callIssueLink');
    if (link) link.setAttribute('href', issueUrl(m));
  }

  function bindAiTopicBar() {
    /* 주제 필터·뽑기는 문서 단위 위임으로 처리합니다 (아래 DOM 배선 참고) */
  }

  function importedListHtml() {
    if (!state.customUnits.length) {
      return '<p class="muted" style="font-size:12px;margin:12px 0 0">아직 불러온 맞춤 레슨이 없어요.</p>';
    }
    var html = '<div style="margin-top:14px"><div style="font-size:12px;font-weight:900;color:#afafaf;margin-bottom:6px">불러온 맞춤 유닛 ' + state.customUnits.length + '개</div>';
    state.customUnits.forEach(function (u) {
      var qCount = 0;
      (u.lessons || []).forEach(function (l) { qCount += (l.questions || []).length; });
      html += '<div class="imported-row"><span class="ir-emoji">' + esc(u.emoji || '✨') + '</span>';
      html += '<span class="ir-title">' + esc(u.title) + ' <small>· ' + (u.lessons || []).length + '레슨 ' + qCount + '문항</small></span>';
      html += '<span class="ir-actions">';
      html += '<button class="btn btn-primary btn-sm" data-play-unit="' + esc(u.id) + '">▶ 바로 풀기</button>';
      html += '<button class="btn btn-danger btn-sm" data-del-unit="' + esc(u.id) + '">삭제</button></span></div>';
    });
    html += '</div>';
    return html;
  }

  function bindAI(rep, mission) {
    var screen = $('#screen-ai');

    $$('[data-fmt]', screen).forEach(function (b) {
      b.addEventListener('click', function () {
        reportFmt = b.getAttribute('data-fmt');
        $$('[data-fmt]', screen).forEach(function (x) { x.classList.toggle('active', x === b); });
        $('#reportPre').textContent = reportFmt === 'text' ? rep.text : rep.json;
      });
    });
    $('#copyReport').addEventListener('click', function () {
      copyText(rep.text).then(function (ok) {
        toast(ok ? '리포트를 복사했어요. AI 비서에게 붙여넣어 보세요!' : '복사에 실패했어요. 미리보기를 길게 눌러 복사해 주세요.');
      });
    });
    $('#copyJson').addEventListener('click', function () {
      copyText(rep.json).then(function (ok) { toast(ok ? 'JSON 리포트를 복사했어요' : '복사에 실패했어요'); });
    });

    var callBtn = $('#copyCallMission');
    if (callBtn) callBtn.addEventListener('click', function () { copyCallMission(null, ShownCallMission || mission); });
    bindAiTopicBar();
    var callStart = $('#startCallPrep');
    if (callStart) callStart.addEventListener('click', function () { openCallPrep(null); });
    var callIssueLink = $('[data-call-issue]', screen);
    if (callIssueLink) callIssueLink.addEventListener('click', function () {
      var mm = ShownCallMission || mission;
      var next = markMissionUsed(mm.topicId);
      toast('GitHub 이슈 화면이 열렸어요. [Create]를 누르면 시중이가 확인합니다.' + (next ? ' 다음엔 「' + next.short + '」 주제로 준비해 둘게요.' : ''));
    });
    var aiWarm = $('#aiWarmupBtn');
    if (aiWarm) aiWarm.addEventListener('click', function () { openWarmup(); });

    $('#copyTemplate').addEventListener('click', function () {
      var tpl = JSON.stringify(SAMPLE, null, 2);
      copyText(tpl).then(function (ok) {
        if (ok) { toast('예시 템플릿을 복사했어요. AI 비서에게 형식으로 알려 주세요.'); }
        else { $('#importArea').value = tpl; toast('템플릿을 입력창에 넣었어요'); }
      });
    });

    $('#applyImport').addEventListener('click', function () {
      var raw = $('#importArea').value;
      var msg = $('#importMsg');
      var cta = $('#importCta');
      if (!raw.trim()) { msg.className = 'io-msg err'; msg.textContent = 'JSON을 붙여넣어 주세요.'; if (cta) cta.innerHTML = ''; return; }
      var res = validateUnitInput(raw);
      if (!res.ok) {
        msg.className = 'io-msg err';
        msg.textContent = '적용하지 못했어요. ' + res.errors.slice(0, 3).join(' ');
        if (cta) cta.innerHTML = '';
        return;
      }
      state.customUnits = state.customUnits.filter(function (u) { return u.id !== res.unit.id; });
      state.customUnits.push(res.unit);
      saveState();
      msg.className = 'io-msg ok';
      msg.textContent = '적용 완료! ' + res.lessons + '개 레슨, ' + res.qCount + '문항이 학습 트리에 추가되었어요.' +
        (res.warnings.length ? ' (건너뛴 문항: ' + res.warnings.slice(0, 2).join(' ') + ')' : '');
      if (cta) {
        cta.innerHTML = '<button class="btn btn-primary btn-sm" data-play-unit="' + esc(res.unit.id) + '">▶ 지금 바로 풀기</button>' +
          '<span class="import-cta-hint">첫 레슨부터 차례로 열려요. 홈 › ✨ 내 맞춤 레슨에서도 찾을 수 있어요.</span>';
      }
      $('#importedList').innerHTML = importedListHtml();
      bindImportedActions();
      toast('맞춤 레슨을 추가했어요 ✨');
      refreshHud();
    });
    bindImportedActions();

    $('#exportBtn').addEventListener('click', function () {
      downloadText('daily-lingo-backup-' + dateKey() + '.json', JSON.stringify(state, null, 2));
      toast('백업 파일을 저장했어요');
    });
    $('#copyBackup').addEventListener('click', function () {
      copyText(JSON.stringify(state, null, 2)).then(function (ok) { toast(ok ? '백업 JSON을 복사했어요' : '복사에 실패했어요'); });
    });
    $('#restoreBtn').addEventListener('click', function () {
      var raw = $('#restoreArea').value;
      var msg = $('#restoreMsg');
      if (!raw.trim()) { msg.className = 'io-msg err'; msg.textContent = '백업 JSON을 붙여넣어 주세요.'; return; }
      var parsed;
      try { parsed = JSON.parse(raw); } catch (e) { msg.className = 'io-msg err'; msg.textContent = 'JSON 형식이 아니에요.'; return; }
      if (!parsed || typeof parsed !== 'object' || !parsed.lessons || typeof parsed.lessons !== 'object') {
        msg.className = 'io-msg err'; msg.textContent = 'Daily Lingo 백업 파일이 아니에요. ("lessons" 기록이 없어요)'; return;
      }
      if (!window.confirm('현재 학습 기록을 백업 내용으로 바꿀까요? 지금 기록은 사라져요.')) return;
      var st = defaultState();
      for (var k in parsed) if (Object.prototype.hasOwnProperty.call(parsed, k)) st[k] = parsed[k];
      state = st;
      saveState();
      msg.className = 'io-msg ok';
      msg.textContent = '복원했어요. 홈에서 학습 트리를 확인해 보세요.';
      renderAll();
      toast('학습 기록을 복원했어요');
    });
  }

  function bindImportedActions() {
    bindPlayUnit();
    $$('[data-del-unit]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-del-unit');
        if (!window.confirm('이 맞춤 유닛을 삭제할까요?')) return;
        state.customUnits = state.customUnits.filter(function (u) { return u.id !== id; });
        saveState();
        $('#importedList').innerHTML = importedListHtml();
        bindImportedActions();
        toast('삭제했어요');
      });
    });
  }

  function bindPlayUnit() {
    $$('[data-play-unit]').forEach(function (b) {
      b.addEventListener('click', function () { playUnitNow(b.getAttribute('data-play-unit')); });
    });
  }

  /* 맞춤 유닛의 첫 번째 미완료 레슨(모두 완료했으면 첫 레슨)을 바로 시작 */
  function playUnitNow(unitId) {
    var unit = null;
    allUnits().forEach(function (u) { if (u.id === unitId) unit = u; });
    if (!unit || !unit.lessons || !unit.lessons.length) { toast('이 맞춤 유닛에는 레슨이 없어요'); return; }
    var lesson = null;
    unit.lessons.forEach(function (l) { if (!lesson && !isDone(unit.id, l.id)) lesson = l; });
    if (!lesson) lesson = unit.lessons[0];
    startLesson(unit, lesson);
  }

  /* ---------- JSON validation ---------- */
  function validateUnitInput(raw) {
    var obj;
    try { obj = typeof raw === 'string' ? JSON.parse(raw) : raw; }
    catch (e) { return { ok: false, errors: ['JSON 형식이 아니에요. 중괄호와 따옴표를 확인해 주세요.'] }; }
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      return { ok: false, errors: ['최상위가 객체({ })여야 해요.'] };
    }
    var unit = null;
    if (obj.unit && typeof obj.unit === 'object') unit = obj.unit;
    else if (Array.isArray(obj.lessons)) unit = obj;
    else if (obj.lesson && typeof obj.lesson === 'object') unit = { title: obj.title, emoji: obj.emoji, lessons: [obj.lesson] };
    if (!unit) return { ok: false, errors: ['"unit" 또는 "lessons" 배열을 찾지 못했어요. 예시 템플릿을 참고해 주세요.'] };
    if (!Array.isArray(unit.lessons) || !unit.lessons.length) return { ok: false, errors: ['"lessons" 배열이 비어 있어요.'] };

    var rawId = String(unit.id || ('custom-' + Date.now())).replace(/[^a-zA-Z0-9_-]/g, '-');
    var uid = 'ai-' + rawId.replace(/^ai-/, '');
    var errors = [];
    var out = {
      id: uid,
      title: String(unit.title || 'AI 맞춤 레슨'),
      subtitle: String(unit.subtitle || 'AI 비서가 만든 나만의 회화'),
      emoji: String(unit.emoji || '✨'),
      color: 'purple',
      custom: true,
      lessons: [],
    };
    var qCount = 0;

    unit.lessons.forEach(function (les, li) {
      var label = '레슨 ' + (li + 1);
      if (!les || typeof les !== 'object') { errors.push(label + ': 형식이 올바르지 않아요.'); return; }
      var questions = Array.isArray(les.questions) ? les.questions : [];
      if (!questions.length) { errors.push(label + ': questions 배열이 필요해요.'); return; }
      var outLes = {
        id: uid + '-l' + (li + 1),
        title: String(les.title || ('레슨 ' + (li + 1))),
        emoji: String(les.emoji || '📘'),
        intro: String(les.intro || ''),
        phrases: Array.isArray(les.phrases) ? les.phrases.filter(function (p) { return p && nonEmpty(p.en); }).map(function (p) {
          return { en: String(p.en), ko: String(p.ko || ''), pron: String(p.pron || '') };
        }) : [],
        questions: [],
      };
      questions.forEach(function (q, qi) {
        var ql = label + ' ' + (qi + 1) + '번';
        if (!q || typeof q !== 'object') { errors.push(ql + ': 문항이 객체가 아니에요.'); return; }
        var t = q.type;
        if (TYPES.indexOf(t) === -1) { errors.push(ql + ': type은 ' + TYPES.join(', ') + ' 중 하나여야 해요.'); return; }
        if (t === 'assemble' || t === 'shadow') {
          if (!nonEmpty(q.en)) { errors.push(ql + ': "en" 영어 문장이 필요해요.'); return; }
          if (!nonEmpty(q.ko)) { errors.push(ql + ': "ko" 한국어 뜻이 필요해요.'); return; }
          outLes.questions.push({ type: t, en: q.en.trim(), ko: q.ko.trim(), tip: String(q.tip || ''), pron: String(q.pron || '') });
        } else {
          var opts = Array.isArray(q.options) ? q.options.filter(nonEmpty).map(function (o) { return String(o); }) : [];
          var ans = Number(q.answer);
          if (t === 'choice' && !nonEmpty(q.prompt)) { errors.push(ql + ': "prompt" 질문이 필요해요.'); return; }
          if (t === 'listen' && !nonEmpty(q.en)) { errors.push(ql + ': "en" 들려줄 문장이 필요해요.'); return; }
          if (t === 'blank' && !(nonEmpty(q.sentence) && q.sentence.indexOf('___') !== -1)) { errors.push(ql + ': "sentence"에 빈칸 표시 ___가 필요해요.'); return; }
          if (opts.length < 2) { errors.push(ql + ': "options"가 2개 이상 필요해요.'); return; }
          if (!Number.isInteger(ans) || ans < 0 || ans >= opts.length) { errors.push(ql + ': "answer"는 options의 순번(0부터)이어야 해요.'); return; }
          outLes.questions.push({
            type: t, prompt: String(q.prompt || ''), sentence: String(q.sentence || ''),
            en: String(q.en || ''), ko: String(q.ko || ''), options: opts, answer: ans,
            explain: String(q.explain || ''), tip: String(q.tip || ''),
          });
        }
      });
      if (outLes.questions.length) { out.lessons.push(outLes); qCount += outLes.questions.length; }
    });

    if (!out.lessons.length) return { ok: false, errors: errors.length ? errors : ['쓸 수 있는 문항이 없어요.'] };
    return { ok: true, unit: out, lessons: out.lessons.length, qCount: qCount, warnings: errors };
  }

  /* =========================================================
   * 12. 8초 반응 워밍업 (통화 전 입풀기)
   * ======================================================= */
  var WARM_COUNTDOWN_SEC = 8;    /* 문장당 반응 시간(초) — 워밍업·전화 예열 공통 */
  var WARM_SET_SIZE = 5;         /* 워밍업 한 세트 문장 수 */
  var WARM_TOPIC_SIZE = 2;       /* 오늘 통화 주제에서 함께 섞는 표현 수 */
  var Warmup = null;

  function warmupStats() {
    if (!state.warmup || typeof state.warmup !== 'object') state.warmup = { runs: 0, fast: 0, lastSet: null };
    var st = state.warmup;
    if (!Array.isArray(st.seen)) st.seen = [];
    return st;
  }

  /* ---------- 워밍업 출제 엔진 ----------
   * · 30문장 풀에서 '아직 안 나온 문장'을 먼저, 무작위로 섞어 뽑습니다.
   * · 30문장을 한 바퀴 다 돌면 기록을 비우고 전체를 다시 섞어 순환해요.
   * · 오늘 통화 주제(state.call.topicId)의 핵심 표현 2개를 함께 섞어
   *   통화 직전 예열 효과를 냅니다. */
  function shuffleInPlace(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function warmupItemOf(it, key, tag) {
    return {
      key: key,
      ko: String(it.ko || ''),
      en: String(it.en || ''),
      pron: String(it.pron || ''),
      tag: tag || '',
      emoji: '⚡',
      lead: '',
    };
  }

  function warmupPool() {
    var out = [];
    WARMUP_SETS.forEach(function (s, si) {
      (s.items || []).forEach(function (it, ii) {
        if (!it || !nonEmpty(it.en)) return;
        var item = warmupItemOf(it, (s.id || 'w' + si) + '#' + ii, s.title || '');
        item.emoji = s.emoji || '⚡';
        out.push(item);
      });
    });
    return out;
  }

  function warmupThemePool(theme) {
    if (!theme) return [];
    return (theme.items || []).map(function (it, i) {
      var item = warmupItemOf(it, (theme.id || 'w') + '#' + i, theme.title || '');
      item.emoji = theme.emoji || '⚡';
      return item;
    }).filter(function (it) { return nonEmpty(it.en); });
  }

  /* 오늘 통화 주제의 핵심 표현을 워밍업 문항 형식으로 바꿉니다. */
  function warmupTopicItems(topic, limit) {
    if (!topic || !limit) return [];
    var out = [], seen = {};
    function add(p) {
      if (!p || !nonEmpty(p.en)) return;
      var k = normalize(p.en);
      if (seen[k]) return;
      seen[k] = 1;
      out.push({
        key: 'topic:' + k,
        ko: String(p.ko || ''),
        en: String(p.en),
        pron: String(p.pron || ''),
        tag: '오늘 주제',
        emoji: '🎯',
        lead: '🎯 오늘 통화 주제 표현이에요. 영어로 말해 보세요',
      });
    }
    if (topic.kind === 'k72' && topic.theme) (topic.theme.items || []).forEach(add);
    else if (topic.lesson) missionPhrases(topic.lesson).forEach(add);
    return out.slice(0, limit);
  }

  /* 통화 주제를 소비하지 않고 엿봅니다(주제 순환에 영향 없음). */
  function peekMissionTopic() {
    var c = callStats();
    var t = missionTopicById(c.topicId);
    if (t) return t;
    t = missionTopicById(seedMissionTopicId());
    if (t) return t;
    var list = missionTopicList();
    return list.length ? list[0] : null;
  }

  /* 아직 안 나온 문장 먼저 + 이미 나온 문장 뒤, 각각 무작위 순서로. */
  function warmupOrderedPool(exclude, poolArg) {
    var st = warmupStats();
    var pool = (poolArg && poolArg.length ? poolArg : warmupPool()).filter(function (it) {
      return !(exclude && exclude[it.key]);
    });
    var seenMap = {};
    st.seen.forEach(function (k) { seenMap[k] = 1; });
    var fresh = pool.filter(function (it) { return !seenMap[it.key]; });
    if (!fresh.length) {
      /* 이 풀을 한 바퀴 다 돌았어요 — 이 풀의 기록을 비우고 전체를 다시 섞습니다. */
      var drop = {};
      pool.forEach(function (it) { drop[it.key] = 1; });
      st.seen = st.seen.filter(function (k) { return !drop[k]; });
      seenMap = {};
      st.seen.forEach(function (k) { seenMap[k] = 1; });
      fresh = pool.slice();
    }
    var old = pool.filter(function (it) { return !!seenMap[it.key]; });
    shuffleInPlace(fresh);
    shuffleInPlace(old);
    return fresh.concat(old);
  }

  /* 한 세트를 뽑습니다. theme를 주면 그 테마 안에서, 없으면 오늘 주제 믹스로. */
  function buildWarmupSet(opts) {
    opts = opts || {};
    var size = opts.size || WARM_SET_SIZE;
    var theme = opts.theme || null;
    var topic = (opts.topic === undefined) ? peekMissionTopic() : opts.topic;
    var pool = theme ? warmupThemePool(theme) : warmupPool();
    var picked = [], used = {};
    var topicItems = theme ? [] : warmupTopicItems(topic, WARM_TOPIC_SIZE);
    topicItems.forEach(function (it) {
      if (picked.length >= WARM_TOPIC_SIZE || used[it.key]) return;
      used[it.key] = 1;
      picked.push(it);
    });
    var ordered = warmupOrderedPool(used, pool);
    for (var i = 0; i < ordered.length && picked.length < size; i++) {
      if (used[ordered[i].key]) continue;
      used[ordered[i].key] = 1;
      picked.push(ordered[i]);
    }
    shuffleInPlace(picked);
    var title, emoji, intro;
    if (theme) {
      title = theme.title || '테마 워밍업';
      emoji = theme.emoji || '⚡';
      intro = theme.intro || '';
    } else if (topicItems.length) {
      emoji = '🎲';
      title = '오늘 주제 믹스';
      intro = '「' + (topic ? topic.short : '오늘 주제') + '」 표현 ' + topicItems.length + '개 + 새 상황 ' + Math.max(0, picked.length - topicItems.length) + '개';
    } else {
      emoji = '🎲';
      title = '새 상황 랜덤';
      intro = '아직 안 나온 새 상황 ' + picked.length + '개';
    }
    return {
      id: theme ? ('theme:' + (theme.id || '')) : 'mix',
      title: title,
      emoji: emoji,
      intro: intro,
      topicId: topic ? topic.id : '',
      items: picked,
    };
  }

  /* 화면에 실제로 나온 문장을 '나온 문장'으로 기록합니다. */
  function markWarmupSeen(item) {
    if (!item || !item.key || item.key.indexOf('topic:') === 0) return;
    var st = warmupStats();
    if (st.seen.indexOf(item.key) !== -1) return;
    st.seen.push(item.key);
    if (st.seen.length > 120) st.seen = st.seen.slice(-120);
    saveState();
  }

  /* themeIdx를 주지 않으면 오늘 주제 표현이 섞인 랜덤 세트로 바로 시작합니다. */
  function openWarmup(themeIdx) {
    if (!WARMUP_SETS.length) { toast('워밍업 문장을 불러오지 못했어요.'); return; }
    Warmup = { set: null, idx: 0, phase: 'count', paused: false, remain: WARM_COUNTDOWN_SEC, elapsed: 0, fast: 0, hint: 0, timer: null, startedAt: 0, totalSec: 0 };
    $('#warmup').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    beginWarmupSet(typeof themeIdx === 'number' ? themeIdx : -1);
  }

  function closeWarmup() {
    stopWarmupClock();
    Warmup = null;
    TTS.stop();
    $('#warmup').classList.add('hidden');
    document.body.style.overflow = '';
    renderAll();
  }

  function stopWarmupClock() {
    if (Warmup && Warmup.timer) { clearInterval(Warmup.timer); Warmup.timer = null; }
  }

  function warmupItem() {
    if (!Warmup || !Warmup.set) return null;
    return Warmup.set.items[Warmup.idx] || null;
  }

  function beginWarmupSet(themeIdx) {
    if (!Warmup) return;
    var theme = (themeIdx >= 0 && WARMUP_SETS[themeIdx]) ? WARMUP_SETS[themeIdx] : null;
    Warmup.set = buildWarmupSet({ theme: theme });
    Warmup.idx = 0;
    Warmup.fast = 0;
    Warmup.hint = 0;
    Warmup.phase = 'count';
    Warmup.startedAt = Date.now();
    if (!Warmup.set.items.length) { Warmup.set = null; Warmup.phase = 'choose'; renderWarmup(); return; }
    startWarmupItem();
  }

  function startWarmupItem() {
    var W = Warmup;
    if (!W) return;
    stopWarmupClock();
    W.phase = 'count';
    W.paused = false;
    W.remain = WARM_COUNTDOWN_SEC;
    W.elapsed = 0;
    W.hint = 0;
    markWarmupSeen(warmupItem());
    renderWarmup();
    paintWarmupTimer();
    W.timer = setInterval(function () {
      var cur = Warmup;
      if (!cur || cur.paused) return;
      if (cur.phase === 'count') {
        cur.remain = Math.max(0, Math.round((cur.remain - 0.1) * 10) / 10);
        paintWarmupTimer();
        if (cur.remain <= 0) {
          cur.phase = 'speak';
          cur.elapsed = 0;
          Sound.tap();
          renderWarmup();
          paintWarmupElapsed();
        }
      } else if (cur.phase === 'speak') {
        cur.elapsed = Math.round((cur.elapsed + 0.1) * 10) / 10;
        paintWarmupElapsed();
      }
    }, 100);
  }

  function paintWarmupTimer() {
    var W = Warmup;
    if (!W || W.phase !== 'count') return;
    var ring = $('#wuRing'), num = $('#wuCount'), pb = $('#wuPause');
    if (num) num.textContent = String(Math.max(0, Math.ceil(W.remain)));
    if (ring) {
      ring.style.setProperty('--p', String(Math.max(0, Math.min(100, (W.remain / WARM_COUNTDOWN_SEC) * 100))));
      ring.classList.toggle('paused', !!W.paused);
    }
    if (pb) pb.textContent = W.paused ? '▶︎ 계속' : '⏸ 일시정지';
  }

  function paintWarmupElapsed() {
    var W = Warmup;
    if (!W || W.phase !== 'speak') return;
    var el = $('#wuElapsed');
    if (el) el.textContent = W.elapsed.toFixed(1);
    var ring = $('#wuRing');
    if (ring) {
      ring.style.setProperty('--p', String(Math.max(0, Math.min(100, (W.elapsed / WARM_COUNTDOWN_SEC) * 100))));
      ring.classList.toggle('over', W.elapsed >= WARM_COUNTDOWN_SEC);
    }
    var late = $('#wuLate');
    if (late) late.hidden = W.elapsed < WARM_COUNTDOWN_SEC;
  }

  function warmupRevealHtml(item) {
    if (!item) return '';
    var W = Warmup;
    var lvl = W ? (W.hint || 0) : 0;
    if (!lvl) return '';
    var words = String(item.en).split(/\s+/);
    if (lvl === 1) {
      return '<div class="rev">💡 <span class="kw">' + esc(words[0]) + '</span> …<small>첫 단어만 보여 드려요. 나머지는 직접 말해 보세요.</small></div>';
    }
    if (lvl === 2) {
      var k = Math.max(2, Math.ceil(words.length / 2));
      return '<div class="rev">💡 <span class="kw">' + esc(words.slice(0, k).join(' ')) + '</span> …<small>절반까지 보여 드려요.</small></div>';
    }
    return '<div class="rev">💡 ' + esc(item.en) + (item.pron ? '<small>🗣 ' + esc(item.pron) + '</small>' : '') + '</div>';
  }

  function bindWarmupActions() {
    var W = Warmup;
    if (!W) return;
    var b;
    b = $('#wuPause');
    if (b) b.addEventListener('click', function () { W.paused = !W.paused; renderWarmup(); });
    b = $('#wuRestart');
    if (b) b.addEventListener('click', function () { startWarmupItem(); });
    b = $('#wuHint');
    if (b) b.addEventListener('click', function () {
      W.hint = Math.min(3, (W.hint || 0) + 1);
      var rev = $('#wuReveal');
      if (rev) rev.innerHTML = warmupRevealHtml(warmupItem());
      var hb = $('#wuHint');
      if (hb) hb.textContent = W.hint >= 3 ? '💡 정답 공개됨' : (W.hint === 1 ? '💡 한 단어 더' : '💡 정답 보기');
      Sound.tap();
      paintWarmupElapsed();
    });
    b = $('#wuSpeak');
    if (b) b.addEventListener('click', function () { var it = warmupItem(); if (it) TTS.speak(it.en, 0.92); });
    b = $('#wuNext');
    if (b) b.addEventListener('click', function () { nextWarmupItem(); });
    b = $('#wuReroll');
    if (b) b.addEventListener('click', function () { beginWarmupSet(-1); });
  }

  function nextWarmupItem() {
    var W = Warmup;
    if (!W || !W.set) return;
    if (W.phase === 'count') W.fast = (W.fast || 0) + 1;
    W.hint = 0;
    W.idx += 1;
    if (W.idx >= W.set.items.length) { finishWarmup(); return; }
    startWarmupItem();
  }

  function finishWarmup() {
    var W = Warmup;
    if (!W || !W.set) return;
    stopWarmupClock();
    W.phase = 'done';
    W.totalSec = Math.max(1, Math.round((Date.now() - (W.startedAt || Date.now())) / 1000));
    var st = warmupStats();
    st.runs = (st.runs || 0) + 1;
    st.fast = (st.fast || 0) + (W.fast || 0);
    st.lastSet = W.set.id;
    saveState();
    Sound.complete();
    renderWarmup();
  }

  function renderWarmup() {
    var W = Warmup;
    if (!W) return;
    var body = $('#warmupBody'), foot = $('#warmupFoot'), dots = $('#warmupDots'), sub = $('#warmupSub');

    if (W.phase === 'choose') {
      sub.textContent = '통화 직전 ' + WARM_SET_SIZE + '문장';
      dots.innerHTML = '';
      var ch = '<div class="wu-choose">';
      ch += '<h2>⚡ ' + WARM_COUNTDOWN_SEC + '초 반응 워밍업</h2>';
      ch += '<p class="wu-lead">한국어 상황을 읽고 <b>' + WARM_COUNTDOWN_SEC + '초 안에</b> 영어로 반응해 보세요. ' + WARM_SET_SIZE + '문장이면 입이 풀리고, 바로 통화 미션으로 이어갈 수 있어요.</p>';
      ch += '<button class="btn btn-sky btn-block" id="wuRandomSet">🎲 오늘의 랜덤 세트로 시작</button>';
      ch += '<p class="wu-note" style="margin:10px 0 12px">테마를 직접 고르려면 아래에서 골라 주세요. 고른 테마 안에서도 아직 안 나온 문장이 먼저 나와요.</p>';
      WARMUP_SETS.forEach(function (s, i) {
        var last = (state.warmup && state.warmup.lastSet === ('theme:' + s.id)) ? '<span class="s-last">최근</span>' : '';
        ch += '<button class="wu-set" data-wu-set="' + i + '">';
        ch += '<span class="s-emoji">' + esc(s.emoji || '⚡') + '</span>';
        ch += '<span class="s-body"><b>' + esc(s.title) + last + '</b><small>' + esc(s.intro || '') + '</small></span>';
        ch += '<span class="s-count">' + (s.items || []).length + '문장</span></button>';
      });
      ch += '<p class="wu-note">틀려도 괜찮아요. 힌트와 원어민 발음은 언제든 볼 수 있어요.</p></div>';
      body.innerHTML = ch;
      foot.innerHTML = '<div class="warmup-foot-inner"><button class="btn btn-ghost btn-sm" id="wuHome2">홈으로</button></div>';
      var rb = $('#wuRandomSet');
      if (rb) rb.addEventListener('click', function () { beginWarmupSet(-1); });
      var hb2 = $('#wuHome2');
      if (hb2) hb2.addEventListener('click', function () { closeWarmup(); switchTab('home'); });
      $$('[data-wu-set]', body).forEach(function (btn) {
        btn.addEventListener('click', function () { beginWarmupSet(parseInt(btn.getAttribute('data-wu-set'), 10)); });
      });
      return;
    }

    var set = W.set;
    if (!set) { closeWarmup(); return; }
    var item = set.items[W.idx] || null;
    sub.textContent = (set.emoji || '') + ' ' + set.title + ' · ' + Math.min(W.idx + 1, set.items.length) + '/' + set.items.length;
    dots.innerHTML = set.items.map(function (_, i) {
      return '<i class="' + (i < W.idx ? 'on' : i === W.idx ? 'cur' : '') + '"></i>';
    }).join('');

    if (W.phase === 'done') {
      var total = set.items.length;
      var dh = '<div class="wu-done">';
      dh += '<div class="wu-emoji">🎉</div>';
      dh += '<h2>' + total + '문장 완료!</h2>';
      dh += '<p class="wu-lead">' + esc(set.title) + ' 세트 · ' + W.totalSec + '초 만에 입을 풀었어요.</p>';
      dh += '<div class="wu-score"><div><b>' + (W.fast || 0) + '/' + total + '</b><small>' + WARM_COUNTDOWN_SEC + '초 안에 반응</small></div>';
      dh += '<div><b>' + (warmupStats().runs || 0) + '</b><small>누적 세트</small></div></div>';
      dh += '<p class="wu-note">이제 통화 미션을 시중이에게 넘길 차례예요. 전화 회화를 시작하면 5분 예열이 이어집니다.</p></div>';
      body.innerHTML = dh;
      foot.innerHTML = '<div class="warmup-foot-inner">' +
        '<button class="btn btn-sky btn-block" id="wuCallStart">📞 전화 회화 시작 · 5분 예열</button>' +
        '<div class="wu-btn-row"><button class="btn btn-ghost btn-sm" id="wuAgain">🎲 다른 워밍업 뽑기</button>' +
        '<button class="btn btn-ghost btn-sm" id="wuCallMission">📋 미션만 복사</button>' +
        '<button class="btn btn-ghost btn-sm" id="wuThemePick">🎨 테마 골라서</button>' +
        '<button class="btn btn-ghost btn-sm" id="wuHome">홈으로</button></div></div>';
      $('#wuCallStart').addEventListener('click', function () { closeWarmup(); openCallPrep(null); });
      $('#wuCallMission').addEventListener('click', function () { copyCallMission(null); });
      $('#wuAgain').addEventListener('click', function () { beginWarmupSet(-1); });
      $('#wuThemePick').addEventListener('click', function () { W.phase = 'choose'; renderWarmup(); });
      $('#wuHome').addEventListener('click', function () { closeWarmup(); switchTab('home'); });
      return;
    }

    var lead = (item && item.lead) ? item.lead : '이 상황이면, 영어로';
    var h = '<div class="wu-stage">';
    h += '<div class="wu-top"><div class="wu-ko">' + esc(lead) + '</div>' +
      (item ? starBtnHtml({ en: item.en, ko: item.ko, pron: item.pron || '', src: '8초 워밍업' }) : '') + '</div>';
    h += '<p class="wu-prompt">' + esc(item ? item.ko : '') + '</p>';
    if (W.phase === 'count') {
      h += '<div class="wu-ring" id="wuRing" style="--p:100"><div><b id="wuCount">' + WARM_COUNTDOWN_SEC + '</b><small>초</small></div></div>';
      h += '<p class="wu-hintline">' + (W.paused ? '잠깐 멈췄어요. 준비되면 계속하세요.' : '지금 바로 말해 보세요!') + '</p>';
    } else {
      h += '<div class="wu-ring" id="wuRing" style="--p:0"><div><b id="wuElapsed">0.0</b><small>초</small></div></div>';
      h += '<p class="wu-hintline wu-late" id="wuLate" hidden>' + WARM_COUNTDOWN_SEC + '초가 지났어요 · 그래도 끝까지 말해 보세요</p>';
    }
    h += '<div class="wu-reveal" id="wuReveal">' + warmupRevealHtml(item) + '</div>';
    h += '</div>';
    body.innerHTML = h;

    var f = '<div class="warmup-foot-inner"><div class="wu-btn-row">';
    f += '<button class="btn btn-ghost btn-sm" id="wuHint">💡 첫 단어 힌트 보기</button>';
    if (W.phase === 'count') {
      f += '<button class="btn btn-ghost btn-sm" id="wuPause">' + (W.paused ? '▶︎ 계속' : '⏸ 일시정지') + '</button>';
    } else {
      f += '<button class="btn btn-sky btn-sm" id="wuSpeak">🔊 원어민 발음</button>';
    }
    f += '<button class="btn btn-ghost btn-sm" id="wuRestart">🔄 다시하기</button>';
    f += '<button class="btn btn-ghost btn-sm" id="wuReroll">🎲 다른 워밍업</button>';
    f += '</div><button class="btn btn-primary btn-block" id="wuNext">✓ 말했어요! 다음 문장</button></div>';
    foot.innerHTML = f;
    bindWarmupActions();
    paintWarmupTimer();
    paintWarmupElapsed();
    if (W.hint) { var hb = $('#wuHint'); if (hb) hb.textContent = W.hint >= 3 ? '💡 정답 공개됨' : (W.hint === 1 ? '💡 한 단어 더' : '💡 정답 보기'); }
  }

  /* =========================================================
   * 12-b. 전화 회화 시작 · 5분 입 풀기 예열 + 8초 반응 워밍업
   *   버튼 한 번 → 5분 카운트다운이 도는 동안 8초 반응 워밍업이 자동 진행
   *   → 끝나면 통화 미션을 ①채팅 복사 또는 ②GitHub 이슈로 AI 비서에게 전달
   *   이슈에는 레슨명·표현·역할만 담고 이름·전화번호 같은 개인정보는 넣지 않는다.
   * ======================================================= */
  var CALL_PREP_SEC = 300;      /* 5분 */
  var CALL_WARM_COUNT = WARM_COUNTDOWN_SEC;  /* 문장당 8초 반응 (워밍업과 같은 값) */
  var CALL_WARM_REVEAL = 5;     /* 정답 노출 후 다음 문장까지 — 사용자 요청으로 정확히 5초 */
  var CALL_PREP_QUEUE = 24;     /* 5분 동안 돌릴 문장 수(미리 섞어 둠) */
  var ISSUE_REPO = 'paperbags1103-hash/daily-english-loop';
  var ISSUE_LABEL = 'call-mission';
  var CallPrep = null;

  function callStats() {
    if (!state.call || typeof state.call !== 'object') state.call = { preps: 0, lastAt: 0, lastLesson: null };
    var c = state.call;
    if (!Array.isArray(c.used)) c.used = [];
    if (typeof c.topicId !== 'string') c.topicId = '';
    if (typeof c.pinned !== 'boolean') c.pinned = false;
    return c;
  }

  function fmtClock(sec) {
    var s = Math.max(0, Math.ceil(sec));
    return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60);
  }

  /* 5분 예열용 문제 줄: 오늘 주제 표현 + 아직 안 나온 문장부터 5분치를 이어 붙입니다.
   * 예열을 열 때마다 새로 섞기 때문에 매번 다른 문장이 나옵니다. */
  function callPrepQueue(topic) {
    var q = [];
    var first = buildWarmupSet({ topic: topic || null, size: 6 });
    first.items.forEach(function (it) { q.push(it); });
    var used = {};
    q.forEach(function (it) { used[it.key] = 1; });
    var guard = 0;
    while (q.length < CALL_PREP_QUEUE && guard < 8) {
      var ordered = warmupOrderedPool(used);
      for (var i = 0; i < ordered.length && q.length < CALL_PREP_QUEUE; i++) {
        used[ordered[i].key] = 1;
        q.push(ordered[i]);
      }
      guard++;
    }
    return q;
  }

  function callPrepItem() {
    if (!CallPrep || !CallPrep.queue) return null;
    return CallPrep.queue[CallPrep.qi] || null;
  }

  /* 「이 주제로 바로 전화 통화 준비하기」 — 방금 푼 레슨/트랙 주제를 고정하고 5분 예열로 들어갑니다. */
  function openCallPrepTopic(topicId) {
    if (topicId) setMissionTopic(topicId);
    openCallPrep(null);
  }

  function openCallPrep(lessonRef) {
    if (!WARMUP_SETS.length) { toast('예열 문장을 불러오지 못했어요.'); return; }    var topic = null;
    if (lessonRef && lessonRef.id) {
      missionTopicList().forEach(function (t) {
        if (!topic && t.kind === 'lesson' && t.lesson && t.lesson.id === lessonRef.id) topic = t;
      });
    }
    if (!topic) topic = currentMissionTopic();
    var mission = topic ? callMissionForTopic(topic) : buildCallMission({ lesson: lessonRef || null });
    CallPrep = {
      topicId: topic ? topic.id : '',
      lessonRef: lessonRef || null,
      stage: 'prep',
      mission: mission,
      remain: CALL_PREP_SEC,
      paused: false,
      queue: callPrepQueue(topic),
      qi: 0,
      wt: CALL_WARM_COUNT,
      wphase: 'count',
      reveal: 0,
      items: 0,
      timer: null,
      startedAt: Date.now(),
    };
    TTS.stop();
    $('#callprep').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderCallPrep();
    startCallPrepClock();
    Sound.init();
  }

  function closeCallPrep() {
    stopCallPrepClock();
    CallPrep = null;
    TTS.stop();
    $('#callprep').classList.add('hidden');
    document.body.style.overflow = '';
    renderAll();
  }

  function startCallPrepClock() {
    stopCallPrepClock();
    if (!CallPrep) return;
    CallPrep.timer = setInterval(tickCallPrep, 100);
  }

  function stopCallPrepClock() {
    if (CallPrep && CallPrep.timer) { clearInterval(CallPrep.timer); CallPrep.timer = null; }
  }

  function tickCallPrep() {
    var C = CallPrep;
    if (!C || C.stage !== 'prep' || C.paused) return;
    C.remain = Math.max(0, Math.round((C.remain - 0.1) * 10) / 10);
    paintCallPrepClock();
    if (C.remain <= 0) { finishCallPrep(); return; }
    if (C.wphase === 'count') {
      C.wt = Math.max(0, Math.round((C.wt - 0.1) * 10) / 10);
      paintCallPrepWarm();
      if (C.wt <= 0) {
        C.wphase = 'rev';
        C.reveal = 0;
        var it = callPrepItem();
        if (it && !state.muted) TTS.speak(it.en, 0.92);
        renderCallPrepWarm();
      }
    } else {
      C.reveal = Math.round((C.reveal + 0.1) * 10) / 10;
      paintCallPrepRevealLeft();
      if (C.reveal >= CALL_WARM_REVEAL) callPrepNextItem();
    }
  }

  function callPrepNextItem() {
    var C = CallPrep;
    if (!C) return;
    C.items = (C.items || 0) + 1;
    C.wt = CALL_WARM_COUNT;
    C.wphase = 'count';
    C.reveal = 0;
    C.qi = (C.qi || 0) + 1;
    if (!C.queue || C.qi >= C.queue.length) {
      var used = {};
      (C.queue || []).forEach(function (it) { used[it.key] = 1; });
      var more = warmupOrderedPool(used).slice(0, 8);
      C.queue = (C.queue || []).concat(more);
      if (C.qi >= C.queue.length) C.qi = 0;   /* 방어: 새 문장도 없으면 처음부터 */
    }
    renderCallPrepWarm();
  }

  function finishCallPrep() {
    var C = CallPrep;
    if (!C || C.stage === 'handoff') return;
    stopCallPrepClock();
    TTS.stop();
    C.stage = 'handoff';
    C.remain = 0;
    var c = callStats();
    c.preps = (c.preps || 0) + 1;
    c.lastAt = Date.now();
    c.lastLesson = C.mission ? C.mission.label : null;
    saveState();
    Sound.complete();
    renderCallPrep();
  }

  function paintCallPrepClock() {
    var C = CallPrep;
    if (!C || C.stage !== 'prep') return;
    var clock = $('#cpClock'), ring = $('#cpRing');
    if (clock) clock.textContent = fmtClock(C.remain);
    if (ring) ring.style.setProperty('--p', String(clamp((C.remain / CALL_PREP_SEC) * 100, 0, 100)));
  }

  function paintCallPrepWarm() {
    var C = CallPrep;
    if (!C || C.wphase !== 'count') return;
    var mini = $('#cpMini'), ring = $('#cpMiniRing');
    if (mini) mini.textContent = String(Math.max(0, Math.ceil(C.wt)));
    if (ring) ring.style.setProperty('--p', String(clamp((C.wt / CALL_WARM_COUNT) * 100, 0, 100)));
  }

  function renderCallPrepWarm() {
    var C = CallPrep;
    if (!C) return;
    var box = $('#cpWarm');
    if (!box) return;
    var item = callPrepItem();
    if (!item) return;
    markWarmupSeen(item);
    var h = '<div class="cp-warm-head">';
    h += '<span class="cp-warm-set">' + esc('⚡ ' + CALL_WARM_COUNT + '초 반응 워밍업 · ' + (item.tag || '새 상황')) + '</span>';
    h += '<span class="cp-warm-count">누적 ' + (C.items || 0) + '문장</span>';
    h += '</div>';
    h += '<p class="cp-ko">' + esc(item.lead || '이 상황이면, 영어로') + '</p>';
    h += '<p class="cp-prompt">' + esc(item.ko) + '</p>';
    if (C.wphase === 'count') {
      h += '<div class="cp-mini-ring" id="cpMiniRing" style="--p:100"><b id="cpMini">' + Math.max(0, Math.ceil(C.wt)) + '</b></div>';
      h += '<p class="cp-hintline">' + CALL_WARM_COUNT + '초 안에 영어로 말해 보세요</p>';
    } else {
      h += '<div class="cp-rev"><b>' + esc(item.en) + '</b>' + (item.pron ? '<small>🗣 ' + esc(item.pron) + '</small>' : '') +
        (item.ko ? '<small class="cp-rev-ko">' + esc(item.ko) + '</small>' : '') + '</div>';
      h += '<div class="cp-rev-foot"><span class="cp-rev-left" id="cpRevLeft">' + revealLeftText(C) + '</span>' +
        '<button class="btn btn-ghost btn-sm" id="cpNextItem">다음 문장 ▶</button></div>';
    }
    box.innerHTML = h;
    paintCallPrepWarm();
    var nb = $('#cpNextItem');
    if (nb) nb.addEventListener('click', function () { callPrepNextItem(); });
  }

  /* 정답을 보여 주는 동안 남은 시간을 "N초 뒤 다음 문장"으로 보여 줍니다. */
  function revealLeftText(C) {
    var left = Math.max(1, Math.ceil(CALL_WARM_REVEAL - ((C && C.reveal) || 0)));
    return left + '초 뒤 다음 문장';
  }
  function paintCallPrepRevealLeft() {
    var el = $('#cpRevLeft');
    if (!el || !CallPrep) return;
    el.textContent = revealLeftText(CallPrep);
  }

  function buildIssueMission(mission) {
    var m = mission || buildCallMission();
    var L = [];
    L.push('<!-- daily-lingo-call-mission:v1 -->');
    L.push('');
    L.push('**레슨** ' + m.label);
    L.push('**역할** ' + m.role + (m.roleNote ? ' — ' + m.roleNote : ''));
    L.push('');
    L.push('**이번 통화에서 쓸 표현**');
    if ((m.phrases || []).length) {
      m.phrases.forEach(function (p, i) { L.push((i + 1) + '. "' + p.en + '"' + (p.ko ? ' — ' + p.ko : '')); });
    } else {
      L.push('(아직 레슨을 마치지 않았어요. 지난 레슨 표현으로 시작해 주세요.)');
    }
    if ((m.weak || []).length) {
      L.push('');
      L.push('**자주 막히는 표현**');
      m.weak.forEach(function (w, i) {
        L.push((i + 1) + '. "' + w.en + '"' + (w.ko ? ' — ' + w.ko : '') + (w.count > 1 ? ' (' + w.count + '회 틀림)' : ''));
      });
    }
    L.push('');
    L.push('**요청** 지금 3분 영어 회화 연습 통화를 걸어 주세요. 통화가 끝나면 막힌 표현 3개로 맞춤 레슨 JSON을 만들어 주세요.');
    return { title: '[통화 미션] ' + m.label, body: L.join('\n') };
  }

  function issueUrl(mission) {
    var im = buildIssueMission(mission);
    var body = im.body.length > 3600 ? im.body.slice(0, 3600) + '\n…' : im.body;
    return 'https://github.com/' + ISSUE_REPO + '/issues/new' +
      '?title=' + encodeURIComponent(im.title) +
      '&body=' + encodeURIComponent(body) +
      '&labels=' + encodeURIComponent(ISSUE_LABEL);
  }

  function issueLinkHtml(mission, cls, label, id) {
    return '<a class="btn ' + (cls || 'btn-ghost btn-sm') + '"' + (id ? ' id="' + id + '"' : '') +
      ' href="' + esc(issueUrl(mission)) + '" target="_blank" rel="noopener" data-call-issue>' +
      (label || '📌 이슈로 보내기') + '</a>';
  }

  function renderCallPrep() {
    var C = CallPrep;
    if (!C) return;
    var sub = $('#callPrepSub'), chip = $('#callPrepChip'), body = $('#callPrepBody'), foot = $('#callPrepFoot');
    var topic = missionTopicById(C.topicId);
    var m = C.mission || (C.mission = topic ? callMissionForTopic(topic) : buildCallMission({ lesson: C.lessonRef || null }));
    var topicBar = '<div id="cpTopicBar">' + callTopicBarHtml(topic, 'cp') + '</div>';

    if (C.stage === 'prep') {
      sub.textContent = '5분 입 풀기 예열 · ' + m.label;
      chip.textContent = '5분 예열';
      var h = '<div class="cp-stage">';
      h += '<p class="cp-eyebrow">통화 전 5분 입 풀기 예열</p>';
      h += topicBar;
      h += '<div class="cp-ring" id="cpRing" style="--p:100"><div><b id="cpClock">' + fmtClock(C.remain) + '</b><small>남은 시간</small></div></div>';
      h += '<div class="cp-warm" id="cpWarm"></div>';
      h += '<p class="cp-note">5분이 지나면 통화 미션 전달 화면이 저절로 열려요. 급하면 아래 버튼으로 바로 넘어가도 돼요.</p>';
      h += '</div>';
      body.innerHTML = h;
      renderCallPrepWarm();
      foot.innerHTML = '<div class="cp-foot-inner"><div class="cp-btn-row">' +
        '<button class="btn btn-ghost btn-sm" id="cpPause">' + (C.paused ? '▶︎ 계속' : '⏸ 일시정지') + '</button>' +
        '<button class="btn btn-ghost btn-sm" id="cpHome0">홈으로 나가기</button></div>' +
        '<button class="btn btn-sky btn-block" id="cpSkip">⏭ 예열 마치고 통화 미션 보기</button></div>';
      bindCallPrepActions();
      paintCallPrepClock();
      return;
    }

    sub.textContent = '5분 예열 완료 · 통화 미션 전달';
    chip.textContent = '통화 미션';
    var hh = '<div class="cp-handoff">';
    hh += '<div class="cp-done-emoji">🎉</div>';
    hh += '<h2>5분 예열 완료! 이제 통화만 남았어요</h2>';
    hh += '<p class="cp-lead">아래 두 방법 중 편한 것으로 미션을 시중이에게 넘겨 주세요. 둘 다 이름·전화번호는 보내지 않아요.</p>';
    hh += topicBar;
    hh += '<div class="call-meta"><span class="call-chip">' + esc(m.label) + '</span>';
    hh += '<span class="call-chip role">역할 · ' + esc(m.role) + '</span></div>';
    hh += '<div class="cp-method"><div class="cp-method-head"><span class="cp-method-no">1</span><b>채팅에 붙여넣기</b></div>';
    hh += '<p class="cp-method-desc">복사한 미션을 시중이 채팅창에 붙여넣고 「지금 전화 걸어 줘」라고 보내면 바로 전화가 와요.</p>';
    hh += '<button class="btn btn-sky btn-block" id="cpCopy">📋 통화 미션 복사</button></div>';
    hh += '<div class="cp-method"><div class="cp-method-head"><span class="cp-method-no">2</span><b>GitHub 이슈로 보내기</b></div>';
    hh += '<p class="cp-method-desc">미션이 이슈로 등록되면 시중이가 5분마다 확인해서 먼저 전화를 걸어요. 레슨명·표현·역할만 담고 개인정보는 넣지 않아요.</p>';
    hh += '<a class="btn btn-ghost btn-block" id="cpIssue" href="' + esc(issueUrl(m)) + '" target="_blank" rel="noopener">📌 GitHub 이슈로 보내기</a>';
    hh += '<details class="cp-issue-prev"><summary>이슈에 들어갈 내용 보기</summary><pre>' + esc(buildIssueMission(m).body) + '</pre></details></div>';
    hh += '<div class="cp-preview"><div class="cp-method-head"><span class="cp-method-no">📄</span><b>미션 미리보기</b></div>';
    hh += '<pre class="report">' + esc(m.text) + '</pre></div>';
    hh += '</div>';
    body.innerHTML = hh;
    foot.innerHTML = '<div class="cp-foot-inner"><div class="cp-btn-row">' +
      '<button class="btn btn-ghost btn-sm" id="cpRestart">🔁 5분 예열 다시</button>' +
      '<button class="btn btn-ghost btn-sm" id="cpHome">홈으로</button></div></div>';
    bindCallPrepActions();
  }

  function bindCallPrepActions() {
    var C = CallPrep;
    if (!C) return;
    var b;
    b = $('#cpPause');
    if (b) b.addEventListener('click', function () { C.paused = !C.paused; renderCallPrep(); });
    b = $('#cpSkip');
    if (b) b.addEventListener('click', finishCallPrep);
    b = $('#cpHome0');
    if (b) b.addEventListener('click', function () { closeCallPrep(); switchTab('home'); });
    b = $('#cpCopy');
    if (b) b.addEventListener('click', function () { copyCallMission(C.lessonRef, C.mission); });
    b = $('#cpIssue');
    if (b) b.addEventListener('click', function () {
      var next = markMissionUsed(C.mission && C.mission.topicId);
      toast('GitHub 이슈 화면이 열렸어요. [Create]를 누르면 시중이가 확인합니다.' + (next ? ' 다음엔 「' + next.short + '」 주제로 준비해 둘게요.' : ''));
    });
    b = $('#cpRestart');
    if (b) b.addEventListener('click', function () { openCallPrep(C.lessonRef); });
    b = $('#cpHome');
    if (b) b.addEventListener('click', function () { closeCallPrep(); switchTab('home'); });
  }

  /* 예열 모달에서 주제를 바꾸면 미션·미리보기·이슈 링크가 바로 새 주제로 바뀝니다. */
  function changeCallPrepTopic(id) {
    var t = missionTopicById(id);
    if (!t || !CallPrep) return;
    setMissionTopic(t.id);
    CallPrep.topicId = t.id;
    CallPrep.lessonRef = null;
    CallPrep.mission = callMissionForTopic(t);
    renderCallPrep();
  }

  /* =========================================================
   * 13. SRS · 북마크 (내 표현집)
   *   1일 → 3일 → 7일 → 마스터 간격 복습
   * ======================================================= */
  var SRS_STAGE_LABEL = ['1일 간격', '3일 간격', '7일 간격', '마스터'];
  var SRS_NEXT_DAYS = [1, 3, 7];

  function srsStore() {
    if (!state.srs || typeof state.srs !== 'object') state.srs = {};
    return state.srs;
  }
  function srsKeyOf(text) { return normalize(text); }
  function addDaysKey(n) {
    var d = new Date();
    d.setDate(d.getDate() + (n || 0));
    return dateKey(d);
  }
  function daysBetween(fromKey, toKey) {
    var a = new Date(fromKey + 'T00:00:00');
    var b = new Date(toKey + 'T00:00:00');
    return Math.round((b - a) / 86400000);
  }
  function srsEntries() {
    var store = srsStore();
    return Object.keys(store).map(function (k) { return store[k]; })
      .filter(function (e) { return e && nonEmpty(e.en); });
  }
  function dueList() {
    var t = dateKey();
    return srsEntries().filter(function (e) { return (e.stage || 0) < 3 && (e.due || t) <= t; })
      .sort(function (a, b) { return (a.due || '') < (b.due || '') ? -1 : 1; });
  }
  function dueCount() { return dueList().length; }
  function pendingList() {
    return srsEntries().filter(function (e) { return (e.stage || 0) < 3; })
      .sort(function (a, b) { return (a.due || '') < (b.due || '') ? -1 : 1; });
  }
  function bookmarkList() {
    return srsEntries().filter(function (e) { return e.bookmarked; })
      .sort(function (a, b) { return (b.addedAt || 0) - (a.addedAt || 0); });
  }
  function wrongSrsEntries() {
    var ids = {};
    var store = srsStore();
    Object.keys(state.wrong || {}).forEach(function (k) {
      var w = state.wrong[k];
      if (!w || !w.q) return;
      ids[k] = 1;
      var bm = qSrsTarget(w.q);
      if (!bm) return;
      var key = srsKeyOf(bm.en);
      if (store[key]) {
        if (!store[key].qid) store[key].qid = k;
        return;
      }
      var e = registerSrs({ en: bm.en, ko: bm.ko, pron: bm.pron, src: w.source ? w.source.lessonTitle : '' }, 'wrong');
      if (e) { e.q = w.q; e.qid = k; saveState(); }
    });
    return srsEntries().filter(function (e) { return e.qid && ids[e.qid]; });
  }

  function registerSrs(p, kind) {
    if (!p || !nonEmpty(p.en)) return null;
    var key = srsKeyOf(p.en);
    if (!key) return null;
    var store = srsStore();
    var e = store[key];
    if (!e) {
      e = {
        en: String(p.en), ko: String(p.ko || ''), pron: String(p.pron || ''), src: String(p.src || ''),
        kind: kind || 'bookmark', bookmarked: kind === 'bookmark',
        stage: 0, due: addDaysKey(1), addedAt: Date.now(), lastAt: 0, reps: 0, lapses: 0,
      };
      store[key] = e;
    } else {
      if (kind === 'bookmark') e.bookmarked = true;
      if (kind === 'wrong') {
        e.stage = 0;
        e.due = addDaysKey(1);
        e.lapses = (e.lapses || 0) + 1;
        e.lastAt = Date.now();
      }
      if (!e.ko && p.ko) e.ko = p.ko;
      if (!e.pron && p.pron) e.pron = p.pron;
      if (!e.src && p.src) e.src = p.src;
    }
    saveState();
    return e;
  }

  function registerSrsFromQuestion(it) {
    if (!it || !it.q) return;
    var bm = qSrsTarget(it.q);
    if (!bm) return;
    var src = it.source || (it.unitId ? sourceOf(it.unitId, it.lessonId) : null);
    var e = registerSrs({ en: bm.en, ko: bm.ko, pron: bm.pron, src: src ? src.lessonTitle : '' }, 'wrong');
    if (e) {
      e.q = it.q;
      e.qid = it.qid;
      saveState();
    }
  }

  function isBookmarked(text) {
    if (!nonEmpty(text)) return false;
    var e = srsStore()[srsKeyOf(text)];
    return !!(e && e.bookmarked);
  }

  function toggleBookmark(p) {
    if (!p || !nonEmpty(p.en)) return false;
    var key = srsKeyOf(p.en);
    var store = srsStore();
    var e = store[key];
    if (e && e.bookmarked) {
      if (e.kind === 'bookmark' && !e.qid) delete store[key];
      else e.bookmarked = false;
      saveState();
      return false;
    }
    registerSrs(p, 'bookmark');
    return true;
  }

  function removeSrsEntry(key) {
    var store = srsStore();
    if (store[key]) delete store[key];
    saveState();
  }

  function srsAnswer(key, ok) {
    var store = srsStore();
    var e = store[key];
    if (!e) return null;
    var today = dateKey();
    if ((e.due || today) > today) return e; // 오늘 대상이 아니면 상태 유지
    if (ok) {
      e.reps = (e.reps || 0) + 1;
      e.stage = Math.min(3, (e.stage || 0) + 1);
      e.due = e.stage === 1 ? addDaysKey(3) : e.stage === 2 ? addDaysKey(7) : addDaysKey(365);
      e.lastAt = Date.now();
      if (e.qid && state.wrong[e.qid]) delete state.wrong[e.qid];
    } else {
      e.stage = 0;
      e.due = addDaysKey(1);
      e.lapses = (e.lapses || 0) + 1;
      e.lastAt = Date.now();
    }
    saveState();
    return e;
  }

  /* 문장 화면 공용 ★ 버튼 */
  function bmPayload(p) {
    return encodeURIComponent(JSON.stringify({
      en: String(p.en || ''), ko: String(p.ko || ''), pron: String(p.pron || ''), src: String(p.src || ''),
    }));
  }
  function decodeBm(raw) {
    try { return JSON.parse(decodeURIComponent(raw)); } catch (err) { return null; }
  }
  function starBtnHtml(p, cls) {
    if (!p || !nonEmpty(p.en)) return '';
    var on = isBookmarked(p.en);
    return '<button class="bm-star' + (on ? ' on' : '') + (cls ? ' ' + cls : '') + '" data-bm="' + esc(bmPayload(p)) + '"' +
      ' aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + (on ? '표현집에서 빼기' : '표현집에 담기') + '">' +
      (on ? '★' : '☆') + '</button>';
  }
  function syncStars(en, on) {
    var key = srsKeyOf(en);
    $$('[data-bm]').forEach(function (b) {
      var p = decodeBm(b.getAttribute('data-bm'));
      if (!p || srsKeyOf(p.en) !== key) return;
      b.classList.toggle('on', on);
      b.textContent = on ? '★' : '☆';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', on ? '표현집에서 빼기' : '표현집에 담기');
    });
  }
  function playBtnHtml(text, rate, label, cls) {
    return '<button class="btn btn-ghost btn-sm' + (cls ? ' ' + cls : '') + '" data-say="' + esc(encodeURIComponent(text)) + '" data-rate="' + rate + '">' + label + '</button>';
  }

  /* 문제에서 북마크할 영어 문장 뽑기 */
  function qSrsTarget(q) {
    if (!q) return null;
    var en = '', ko = qKo(q), pron = q.pron || qTip(q);
    if (q.type === 'blank') {
      if (!nonEmpty(q.sentence) || !Array.isArray(q.options) || q.options[q.answer] == null) return null;
      en = String(q.sentence).replace('___', q.options[q.answer]);
    } else if (q.type === 'choice') {
      var opt = Array.isArray(q.options) ? q.options[q.answer] : '';
      if (!nonEmpty(opt) || !/[a-zA-Z]/.test(opt)) return null;
      en = String(opt);
    } else {
      en = q.en || q.sentence || '';
    }
    if (!nonEmpty(en) || !/[a-zA-Z]/.test(en)) return null;
    return { en: en, ko: ko, pron: pron };
  }

  /* 별표는 문장이 보이는 화면에서만: 선택형 보기 문장은 문장 화면이 아니므로 제외 */
  function qBookmarkTarget(q) {
    if (!q || q.type === 'choice') return null;
    return qSrsTarget(q);
  }

  function srsToItem(e) {
    var q;
    if (e.q && e.q.type) q = e.q;
    else if (nonEmpty(e.ko)) q = { type: 'assemble', en: e.en, ko: e.ko, tip: e.pron || '' };
    else q = { type: 'shadow', en: e.en, ko: '', pron: e.pron || '' };
    return {
      q: q,
      qid: 'srs:' + srsKeyOf(e.en),
      unitId: '', lessonId: '',
      source: { unitTitle: 'SRS 복습', lessonTitle: e.src || '내 표현집' },
      srs: true,
    };
  }

  function startSrsSession(entries, allowEarly) {
    var today = dateKey();
    var list = (entries || []).filter(function (e) { return allowEarly || (e.due || today) <= today; });
    if (!list.length) { toast('복습할 문장이 없어요'); return; }
    startSession({
      items: list.slice(0, 20).map(srsToItem),
      mode: 'srs',
      title: allowEarly ? '미리 복습' : '간격 복습',
      unitTitle: 'SRS 복습',
    });
  }

  function awardXp(n) {
    n = n || 0;
    if (!n) return;
    state.xp = (state.xp || 0) + n;
    var day = ensureDay();
    day.xp = (day.xp || 0) + n;
    var today = dateKey();
    if (state.lastStudyDate !== today) {
      var y = dateKey(new Date(Date.now() - 86400000));
      state.streak = state.lastStudyDate === y ? (state.streak || 0) + 1 : 1;
      if (state.streak < 1) state.streak = 1;
      state.lastStudyDate = today;
    }
    saveState();
    refreshHud();
  }

  /* =========================================================
   * 14. 실전 드릴 (패턴 · 연음 · 시나리오)
   * ======================================================= */
  var PATTERNS = window.DL_PATTERNS || [];
  var LINKING = window.DL_LINKING || [];
  var REDUCTIONS = window.DL_REDUCTIONS || [];
  var SCENARIOS = window.DL_SCENARIOS || [];
  var Drill = null;

  function drillStats() {
    if (!state.drill || typeof state.drill !== 'object') state.drill = { patterns: {}, linking: {}, scenarios: {} };
    var d = state.drill;
    if (!d.patterns || typeof d.patterns !== 'object') d.patterns = {};
    if (!d.linking || typeof d.linking !== 'object') d.linking = {};
    if (!d.scenarios || typeof d.scenarios !== 'object') d.scenarios = {};
    return d;
  }
  function patternDoneCount() {
    var d = drillStats(), n = 0;
    PATTERNS.forEach(function (p) { if ((d.patterns[p.id] || 0) >= p.items.length) n++; });
    return n;
  }
  function linkingDoneCount() {
    var d = drillStats(), n = 0;
    LINKING.forEach(function (l) { if (d.linking[l.id]) n++; });
    return n;
  }
  function scenarioDoneCount() {
    var d = drillStats(), n = 0;
    SCENARIOS.forEach(function (s) { if (d.scenarios[s.id] && d.scenarios[s.id].done) n++; });
    return n;
  }
  function patternFull(pat, slot) { return String(pat.frame).replace('___', slot); }
  function patternById(id) {
    var out = null;
    PATTERNS.forEach(function (p) { if (p.id === id) out = p; });
    return out;
  }
  function linkingById(id) {
    var out = null;
    LINKING.forEach(function (l) { if (l.id === id) out = l; });
    return out;
  }
  function scenarioById(id) {
    var out = null;
    SCENARIOS.forEach(function (s) { if (s.id === id) out = s; });
    return out;
  }

  function drillCardsHtml() {
    /* ⚡ 실전 드릴은 카드 하나로 모았습니다.
     * 드릴 4종·Button-Up·팝송은 드릴 화면(renderDrillHub) 안에서 고릅니다. */
    var h = '<button class="drill-launch" data-drill="hub" aria-label="실전 드릴 열기">';
    h += '<span class="dl-ico">⚡</span>';
    h += '<span class="dl-body"><b>실전 드릴</b>';
    h += '<small>패턴 ' + PATTERNS.length + ' · 연음 ' + LINKING.length + ' · 시나리오 ' + SCENARIOS.length +
      ' · Button-Up ' + BU_LESSONS.length + ' · 팝송 ' + POP_LESSONS.length + '</small>';
    h += '<span class="dl-tags"><i>⚡ 워밍업</i><i>📘 Button-Up</i><i>🎵 팝송</i></span></span>';
    h += '<span class="dl-go">입장 ▶</span></button>';
    h += '<div class="section-title"><span>🥝 키위새 학습법</span><span class="muted" style="font-size:12px">이미지로 체화 · 뼈대 확장</span></div>';
    if (KLESSONS.length) {
      h += '<button class="kiwi-cta" data-drill="ktrack">' +
        '<span class="kc-emoji">🎮</span>' +
        '<span class="kc-text"><b>듀오링고식 키위새 레슨 ' + KLESSONS.length + '개</b>' +
        '<small>한 문제씩 · 콤보·하트·XP · 오답 복습 · ' + kiwiDoneCount() + '/' + KLESSONS.length + ' 완료</small></span>' +
        '<span class="kc-go">' + (kiwiDoneCount() ? '이어서 ▶' : '시작 ▶') + '</span></button>';
    }
    h += '<div class="drill-grid">';
    h += drillCard('buildup', '🥝', '문장 빌드업', '뼈대 → 긴 문장 ' + BUP.length + '세트', 'bup', kiwiDoneCount('bup') + '/' + BUP.length + ' 레슨');
    h += drillCard('nuance', '💡', '뉘앙스 이미지', '구동사·뉘앙스 ' + NUA.length + '장', 'nua', kiwiDoneCount('nua') + '/' + NUA.length + ' 레슨');
    h += drillCard('selftalk', '🗣', '1분 혼잣말', '혼자 한국어 하듯 영어로', 'talk', (kiwiStats().talk.runs || 0) + '회');
    h += drillCard('k72', '🎬', '72문장 & 핑퐁', '매일 쓰는 ' + k72All().length + '문장 · 대화', 'k72', kiwiDoneCount('k72') + '/' + K72.length + ' 레슨');
    h += '</div>';
    return h;
  }

  /* ⚡ 실전 드릴 허브 — 입풀기 4종 + Button-Up 패턴 32 + 팝송 20곡을 한 화면에서 고릅니다. */
  function renderDrillHub() {
    var wu = state.warmup || { runs: 0 };
    var patTotal = PATTERNS.reduce(function (n, p) { return n + p.items.length; }, 0);
    var scnTurns = SCENARIOS.reduce(function (n, s) { return n + s.turns.filter(function (t) { return t.who === 'me'; }).length; }, 0);
    drillHeader('⚡ 실전 드릴', '입풀기 4종 · Button-Up ' + BU_LESSONS.length + ' · 팝송 ' + POP_LESSONS.length, '');

    var h = '<div class="dh-wrap">';
    h += '<div class="dh-head"><h2>⚡ 실전 드릴</h2>';
    h += '<p class="drill-lead">짧게 풀고 바로 말해 보는 드릴이에요. 아래 입풀기와 <b>Button-Up 패턴 · 팝송</b>을 한 문제씩 풀고, 끝나면 완료 화면에서 전화 통화로 바로 이어져요.</p></div>';

    h += '<div class="section-title"><span>오늘의 입풀기</span><span class="muted" style="font-size:12px">5분이면 충분해요</span></div>';
    h += '<div class="drill-grid">';
    h += drillCard('warmup', '⚡', '8초 워밍업', '통화 전 입풀기 · 매번 새 문제', 'warm', wu.runs ? ('누적 ' + wu.runs + '세트') : '30문장 중 5문장씩');
    h += drillCard('pattern', '🔄', '패턴 드릴', '뼈대 ' + PATTERNS.length + '개 · ' + patTotal + '문장', 'pat', patternDoneCount() + '/' + PATTERNS.length + ' 패턴');
    h += drillCard('linking', '👂', '연음 듣기', '축약 ' + LINKING.length + '문장', 'lnk', linkingDoneCount() + '/' + LINKING.length + ' 완료');
    h += drillCard('scenario', '🎭', '시나리오 핑퐁', '실전 대화 ' + SCENARIOS.length + '종 · ' + scnTurns + '턴', 'scn', scenarioDoneCount() + '/' + SCENARIOS.length + ' 완료');
    h += '</div>';

    /* 📘 Button-Up English 패턴 32개 — 칩을 누르면 바로 그 레슨 */
    h += '<div class="dh-track" data-color="bue">';
    h += '<div class="dh-track-head"><span class="dh-ico">📘</span><div><b>Button-Up English 패턴</b>' +
      '<small>' + BU_UNITS.length + '유닛 · ' + BU_LESSONS.length + '개 · ' + buDoneCount() + '/' + BU_LESSONS.length + ' 완료</small></div>' +
      '<button class="dh-all" data-drill="butrack">전체 트랙 ▶</button></div>';
    h += '<div class="lbar"><i style="width:' + Math.round((buDoneCount() / (BU_LESSONS.length || 1)) * 100) + '%"></i></div>';
    h += '<div class="dh-chips">';
    BU_LESSONS.forEach(function (l) {
      var on = kiwiLessonDone(l.id);
      h += '<button class="dh-chip' + (on ? ' done' : '') + '" data-kq="' + esc(l.id) + '" aria-label="' + esc(l.title) + ' 레슨">' +
        '<span class="dhc-e">' + (on ? '⭐' : esc(l.emoji || '📘')) + '</span><span class="dhc-t">' + esc(l.title) + '</span></button>';
    });
    h += '</div></div>';

    /* 🎵 팝송으로 배우는 영어 20곡 */
    h += '<div class="dh-track" data-color="pop">';
    h += '<div class="dh-track-head"><span class="dh-ico">🎵</span><div><b>팝송으로 배우는 영어</b>' +
      '<small>' + POP_UNITS.length + '유닛 · ' + POP_LESSONS.length + '곡 · ' + popDoneCount() + '/' + POP_LESSONS.length + ' 완료</small></div>' +
      '<button class="dh-all" data-drill="poptrack">전체 트랙 ▶</button></div>';
    h += '<div class="lbar"><i style="width:' + Math.round((popDoneCount() / (POP_LESSONS.length || 1)) * 100) + '%"></i></div>';
    h += '<div class="dh-chips">';
    POP_LESSONS.forEach(function (l) {
      var on = kiwiLessonDone(l.id);
      h += '<button class="dh-chip' + (on ? ' done' : '') + '" data-kq="' + esc(l.id) + '" aria-label="' + esc(l.title + ' 레슨') + '">' +
        '<span class="dhc-e">' + (on ? '⭐' : esc(l.emoji || '🎵')) + '</span><span class="dhc-t">' + esc(l.title) +
        '<small>' + esc(l.artist) + '</small></span></button>';
    });
    h += '</div></div>';

    h += '<p class="drill-note">💡 레슨을 마치면 완료 화면에서 <b>📞 이 주제로 바로 전화 통화 준비하기</b>를 눌러 5분 예열 → 통화 미션까지 한 번에 이어갈 수 있어요.</p>';
    h += '</div>';

    $('#drillBody').innerHTML = h;
    $('#drillFoot').innerHTML = '';
  }
  function drillCard(kind, emoji, title, desc, cls, meta) {
    return '<button class="drill-card ' + cls + '" data-drill="' + kind + '">' +
      '<span class="drill-ico">' + emoji + '</span>' +
      '<span class="drill-name">' + title + '</span>' +
      '<span class="drill-desc">' + desc + '</span>' +
      '<span class="drill-meta">' + meta + '</span>' +
      '</button>';
  }

  function openDrill(kind) {
    if (kind === 'warmup') { openWarmup(); return; }
    if (kind === 'hub') Drill = { mode: 'hub', view: 'hub' };
    else if (kind === 'pattern') Drill = { mode: 'pattern', view: 'list' };
    else if (kind === 'linking') Drill = { mode: 'linking', view: 'play', idx: 0, correct: 0, answered: false, selected: null };
    else if (kind === 'scenario') Drill = { mode: 'scenario', view: 'list' };
    else if (kind === 'buildup') Drill = { mode: 'buildup', view: 'list', timers: [], interval: null };
    else if (kind === 'nuance') Drill = { mode: 'nuance', view: 'list', idx: 0, timers: [], interval: null };
    else if (kind === 'selftalk') Drill = { mode: 'selftalk', view: 'list', timers: [], interval: null };
    else if (kind === 'k72') Drill = { mode: 'k72', view: 'list', timers: [], interval: null };
    else if (kind === 'ktrack') Drill = { mode: 'ktrack', view: 'list', timers: [], interval: null };
    else if (kind === 'butrack') Drill = { mode: 'butrack', view: 'list', timers: [], interval: null };
    else if (kind === 'poptrack') Drill = { mode: 'poptrack', view: 'list', timers: [], interval: null };
    else return;
    $('#drill').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderDrill();
  }
  function closeDrill() {
    clearDrillTimers();
    Drill = null;
    TTS.stop();
    $('#drill').classList.add('hidden');
    document.body.style.overflow = '';
    renderAll();
  }
  function clearDrillTimers() {
    if (!Drill) return;
    if (Drill.timers) {
      Drill.timers.forEach(function (t) { clearTimeout(t); });
      Drill.timers = [];
    }
    if (Drill.interval) { clearInterval(Drill.interval); Drill.interval = null; }
  }
  function drillHeader(title, sub, dots) {
    $('#drillTitle').textContent = title;
    $('#drillSub').textContent = sub || '';
    $('#drillDots').innerHTML = dots || '';
  }
  function renderDrill() {
    if (!Drill) return;
    if (Drill.mode === 'hub') return renderDrillHub();
    if (Drill.mode === 'pattern') return renderPatternDrill();
    if (Drill.mode === 'linking') return renderLinkingDrill();
    if (Drill.mode === 'scenario') return renderScenarioDrill();
    if (Drill.mode === 'buildup') return renderBuildup();
    if (Drill.mode === 'nuance') return renderNuanceDrill();
    if (Drill.mode === 'selftalk') return renderSelftalk();
    if (Drill.mode === 'k72') return renderK72();
    if (Drill.mode === 'kdlg') return renderKdlg();
    if (Drill.mode === 'ktrack') return renderKiwiTrack();
    if (Drill.mode === 'butrack') return renderBuTrack();
    if (Drill.mode === 'poptrack') return renderPopTrack();
  }

  /* ---------- ① 패턴 드릴 ---------- */
  function patternDots(count, idx) {
    var h = '';
    for (var i = 0; i < count; i++) h += '<i class="' + (i < idx ? 'on' : i === idx ? 'cur' : '') + '"></i>';
    return h;
  }

  function renderPatternDrill() {
    if (Drill.view === 'list') return renderPatternList();
    if (Drill.view === 'done') return renderPatternDone();
    return renderPatternPlay();
  }

  function renderPatternList() {
    var patTotal = PATTERNS.reduce(function (n, p) { return n + p.items.length; }, 0);
    var perPattern = PATTERNS.length ? PATTERNS[0].items.length : 0;
    drillHeader('🔄 패턴 드릴', '뼈대 ' + PATTERNS.length + '개 · ' + patTotal + '문장', '');
    var d = drillStats();
    var h = '<div class="drill-choose">';
    h += '<h2>뼈대 하나로 ' + perPattern + '문장</h2>';
    h += '<p class="drill-lead">고정 뼈대는 그대로 두고 <b>___</b> 자리만 바꿔 말해요. ' + PATTERNS.length + '개 뼈대를 돌면 ' + patTotal + '문장이 입에 붙어요. Step 1은 생존 기초, Step 2는 일상 확장, Step 3은 실전 도약 표현이에요.</p>';
    PATTERNS.forEach(function (p) {
      var done = Math.min(p.items.length, d.patterns[p.id] || 0);
      h += '<button class="pat-card" data-pat="' + esc(p.id) + '">';
      h += '<span class="pat-emoji">' + p.emoji + '</span>';
      h += '<span class="pat-body"><b class="pat-frame">' + esc(p.frame).replace('___', '<i>___</i>') + '</b>';
      h += '<small>' + esc(p.ko) + ' · ' + esc(p.use) + (p.step ? ' · Step ' + p.step : '') + '</small></span>';
      h += '<span class="pat-meta' + (done >= p.items.length ? ' done' : '') + '">' + done + '/' + p.items.length + '</span>';
      h += '</button>';
    });
    h += '<p class="drill-note">💡 칩을 눌러도 되고, ⌨️로 직접 입력해도 돼요. 소리 내어 말하면 더 오래 남아요.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    $('#drillFoot').innerHTML = '';
    $$('[data-pat]', $('#drillBody')).forEach(function (b) {
      b.addEventListener('click', function () { startPattern(b.getAttribute('data-pat')); });
    });
  }

  function startPattern(pid) {
    var pat = patternById(pid);
    if (!pat) return;
    Drill = { mode: 'pattern', view: 'play', pid: pid, idx: 0, score: 0, answered: false, ok: false, selected: null, typed: '', typing: false, options: [], timers: [] };
    loadPatternItem();
    renderDrill();
  }

  function loadPatternItem() {
    var pat = patternById(Drill.pid);
    var item = pat.items[Drill.idx];
    var others = pat.items.filter(function (x) { return x !== item; }).map(function (x) { return x.slot; });
    var opts = shuffle(others).slice(0, 3);
    opts.push(item.slot);
    Drill.options = shuffle(opts);
    Drill.selected = null;
    Drill.typed = '';
    Drill.answered = false;
    Drill.ok = false;
  }

  function patternFrameHtml(pat, slotText, result) {
    var parts = String(pat.frame).split('___');
    var slot = slotText
      ? '<span class="pd-slot filled' + (result === true ? ' ok' : result === false ? ' no' : '') + '">' + esc(slotText) + '</span>'
      : '<span class="pd-slot">?</span>';
    return esc(parts[0]) + slot + esc(parts[1] || '');
  }

  function renderPatternPlay() {
    var pat = patternById(Drill.pid);
    var item = pat.items[Drill.idx];
    var full = patternFull(pat, item.slot);
    var chosen = Drill.answered ? item.slot : (Drill.selected !== null ? Drill.options[Drill.selected] : '');
    drillHeader('🔄 패턴 드릴', pat.frame.replace('___', '⋯') + ' · ' + (Drill.idx + 1) + '/' + pat.items.length, patternDots(pat.items.length, Drill.idx));

    var h = '<div class="pd-stage">';
    h += '<div class="pd-frame-card">';
    h += '<div class="pd-card-top"><span class="pd-kicker">고정 뼈대</span>' + starBtnHtml({ en: full, ko: item.ko, pron: item.note || '', src: '패턴 드릴' }) + '</div>';
    h += '<div class="pd-frame">' + patternFrameHtml(pat, chosen, Drill.answered ? Drill.ok : null) + '</div>';
    h += '<div class="pd-korean">' + esc(item.ko) + '</div>';
    h += '</div>';

    h += '<p class="pd-cue">빈칸에 들어갈 말을 고르세요.</p>';
    h += '<div class="pd-chips">';
    Drill.options.forEach(function (o, i) {
      var cls = 'chip pd-chip';
      if (Drill.answered) {
        if (o === item.slot) cls += ' right';
        else if (Drill.selected === i) cls += ' wrong';
      } else if (Drill.selected === i) cls += ' sel';
      h += '<button class="' + cls + '" data-pd-opt="' + i + '">' + esc(o) + '</button>';
    });
    h += '</div>';

    if (Drill.typing && !Drill.answered) {
      h += '<input class="pd-input" id="pdInput" type="text" autocomplete="off" placeholder="단어만 입력해도 돼요" value="' + esc(Drill.typed) + '" />';
    }

    if (Drill.answered) {
      h += '<div class="feedback ' + (Drill.ok ? 'ok' : 'no') + '">';
      h += '<div class="fb-title">' + (Drill.ok ? '🎉 정답이에요!' : '😅 아쉬워요') + '</div>';
      h += '<div class="fb-answer">' + (Drill.ok ? '' : '정답: ') + esc(full) + '</div>';
      h += '<div class="fb-explain">' + esc(item.note || pat.tip) + '</div></div>';
      h += '<div class="pd-listen">' + playBtnHtml(full, 1, '🔊 원어민 발음') + playBtnHtml(full, 0.72, '🐢 천천히') + '</div>';
    } else {
      h += '<p class="drill-note">' + esc(pat.tip) + '</p>';
    }
    h += '</div>';
    $('#drillBody').innerHTML = h;

    var f = '<div class="drill-foot-inner"><div class="drill-btn-row">';
    f += '<button class="btn btn-ghost btn-sm" id="pdTypeBtn">' + (Drill.typing ? '🔤 칩으로 고르기' : '⌨️ 직접 입력') + '</button>';
    f += '<button class="btn btn-ghost btn-sm" id="pdSayBtn">🎤 소리 내어 말하기</button>';
    f += '<button class="btn btn-ghost btn-sm" id="pdFramePlay">🔊 뼈대 듣기</button>';
    f += '</div>';
    if (Drill.answered) f += '<button class="btn btn-primary btn-block" id="drillPrimary">계속</button>';
    else {
      var ready = Drill.selected !== null || (Drill.typing && Drill.typed.trim().length > 0);
      f += '<button class="btn btn-primary btn-block" id="drillPrimary"' + (ready ? '' : ' disabled') + '>확인</button>';
    }
    f += '</div>';
    $('#drillFoot').innerHTML = f;

    $$('[data-pd-opt]', $('#drillBody')).forEach(function (b) {
      b.addEventListener('click', function () {
        if (Drill.answered) return;
        Drill.selected = parseInt(b.getAttribute('data-pd-opt'), 10);
        Drill.typed = '';
        Drill.typing = false;
        Sound.click();
        renderDrill();
      });
    });
    var inp = $('#pdInput');
    if (inp) {
      inp.addEventListener('input', function () {
        Drill.typed = inp.value;
        var pb = $('#drillPrimary');
        if (pb) pb.disabled = !inp.value.trim();
      });
      setTimeout(function () { try { inp.focus(); } catch (e) { } }, 30);
    }
    $('#pdTypeBtn').addEventListener('click', function () {
      Drill.typing = !Drill.typing;
      Drill.selected = null;
      renderDrill();
    });
    $('#pdSayBtn').addEventListener('click', function () { patternSpeak(item, full); });
    $('#pdFramePlay').addEventListener('click', function () { TTS.speak(full, 0.9); Sound.click(); });
    $('#drillPrimary').addEventListener('click', function () {
      if (Drill.answered) {
        Drill.idx++;
        if (Drill.idx >= pat.items.length) finishPattern();
        else { loadPatternItem(); renderDrill(); }
      } else {
        patternConfirm(pat, item, full);
      }
    });
  }

  function patternConfirm(pat, item, full) {
    if (Drill.answered) return;
    var typed = (Drill.typed || '').trim();
    var given = typed ? typed : (Drill.selected !== null ? Drill.options[Drill.selected] : '');
    if (!given) return;
    var ok = normalize(given) === normalize(item.slot) || normalize(given) === normalize(full);
    Drill.answered = true;
    Drill.ok = ok;
    if (ok) { Drill.score++; Sound.correct(); TTS.speak(full, 1); }
    else Sound.wrong();
    renderDrill();
  }

  function patternSpeak(item, full) {
    if (!SR) { toast('이 브라우저는 마이크 인식을 지원하지 않아요. 소리 내어 읽어 보세요.'); return; }
    TTS.stop();
    toast('듣고 있어요... 영어로 말해 보세요.');
    listenOnce(function (text) {
      var score = similarity(text, full);
      if (score >= 60) {
        if (!Drill.answered) {
          Drill.answered = true;
          Drill.ok = true;
          Drill.score++;
          Sound.correct();
        }
        renderDrill();
        toast('🎤 ' + score + '% · 아주 좋아요!');
      } else {
        toast('🎤 인식: "' + text + '" (' + score + '%) · 조금 더 또박또박 말해 보세요.');
      }
    }, function () { toast('잘 듣지 못했어요. 다시 시도하거나 칩으로 골라 주세요.'); }, function () { });
  }

  function finishPattern() {
    var pat = patternById(Drill.pid);
    var d = drillStats();
    d.patterns[pat.id] = Math.max(d.patterns[pat.id] || 0, pat.items.length);
    saveState();
    awardXp(15);
    Sound.complete();
    Drill.view = 'done';
    renderDrill();
  }

  function renderPatternDone() {
    var pat = patternById(Drill.pid);
    drillHeader('🔄 패턴 드릴', pat.frame, '');
    var h = '<div class="drill-done">';
    h += '<div class="drill-done-emoji">🎉</div>';
    h += '<h2>' + pat.items.length + '문장 완료!</h2>';
    h += '<p class="drill-lead">' + esc(pat.frame) + ' 하나로 ' + pat.items.length + '문장을 말했어요. ' + Drill.score + '/' + pat.items.length + ' 정답.</p>';
    h += '<div class="drill-lines">';
    pat.items.forEach(function (item) {
      var full = patternFull(pat, item.slot);
      h += '<div class="drill-line"><div class="dl-body"><b>' + esc(full) + '</b><small>' + esc(item.ko) + '</small></div>';
      h += starBtnHtml({ en: full, ko: item.ko, pron: item.note || '', src: '패턴 드릴' });
      h += '<button class="icon-btn dl-play" data-say="' + esc(encodeURIComponent(full)) + '" data-rate="1" aria-label="듣기">🔊</button>';
      h += '</div>';
    });
    h += '</div></div>';
    $('#drillBody').innerHTML = h;
    var f = '<div class="drill-foot-inner">';
    f += '<button class="btn btn-primary btn-block" id="drillPrimary">다른 패턴 고르기</button>';
    f += '<div class="drill-btn-row"><button class="btn btn-ghost btn-sm" id="pdAgain">🔁 이 패턴 다시</button>';
    f += '<button class="btn btn-ghost btn-sm" id="drillHome">홈으로</button></div></div>';
    $('#drillFoot').innerHTML = f;
    $('#drillPrimary').addEventListener('click', function () { Drill = { mode: 'pattern', view: 'list' }; renderDrill(); });
    $('#pdAgain').addEventListener('click', function () { startPattern(pat.id); });
    $('#drillHome').addEventListener('click', closeDrill);
  }

  /* ---------- ② 연음 듣기 ---------- */
  function renderLinkingDrill() {
    if (Drill.view === 'done') return renderLinkingDone();
    var item = LINKING[Drill.idx];
    if (!item) { Drill.view = 'done'; return renderLinkingDone(); }
    if (!Drill.options || Drill.optionsItem !== item.id) {
      Drill.options = linkingOptions(item);
      Drill.optionsItem = item.id;
      Drill.selected = null;
      Drill.answered = false;
    }
    drillHeader('👂 연음 듣기', '축약 ' + (Drill.idx + 1) + '/' + LINKING.length, patternDots(LINKING.length, Drill.idx));

    var h = '<div class="lk-stage">';
    h += '<div class="lk-card">';
    h += '<div class="lk-card-top"><span class="lk-kicker">쓴 문장</span>' + starBtnHtml({ en: item.spoken, ko: item.ko, pron: item.tip, src: '연음 듣기' }) + '</div>';
    h += '<div class="lk-sentence">' + highlightPhrase(item.sentence, item.written) + '</div>';
    h += '<div class="lk-ko">' + esc(item.ko) + '</div>';
    h += '<div class="lk-listen">';
    h += '<button class="btn btn-ghost lk-play" data-lk-play="slow">🐢 0.72x 또박</button>';
    h += '<button class="btn btn-sky lk-play" data-lk-play="fast">🎧 1.0x 실전</button>';
    h += '<button class="lk-fast2" data-lk-play="fast2">🐇 1.25x</button>';
    h += '</div></div>';

    h += '<div class="lk-quiz">';
    h += '<div class="lk-q">실전 발음에서는 <b>' + esc(item.written) + '</b> 부분이 어떻게 들릴까요?</div>';
    h += '<div class="lk-blank">' + blankPhrase(item.sentence, item.written, Drill.answered ? item.said : '') + '</div>';
    h += '<div class="lk-opts">';
    Drill.options.forEach(function (o, i) {
      var cls = 'opt lk-opt';
      if (Drill.answered) {
        if (o === item.said) cls += ' right';
        else if (Drill.selected === i) cls += ' wrong';
        else cls += ' dim';
      } else if (Drill.selected === i) cls += ' sel';
      h += '<button class="' + cls + '" data-lk-opt="' + i + '">' + esc(o) + '</button>';
    });
    h += '</div></div>';

    if (Drill.answered) {
      h += '<div class="feedback ' + (Drill.ok ? 'ok' : 'no') + '">';
      h += '<div class="fb-title">' + (Drill.ok ? '👂 귀가 뚫렸어요!' : '😅 아쉬워요') + '</div>';
      h += '<div class="fb-answer">' + esc(item.written) + ' → ' + esc(item.said) + '</div>';
      h += '<div class="fb-explain">' + esc(item.tip) + '</div></div>';
      h += '<div class="lk-final"><div class="lk-final-k">실전에서는 이렇게 말해요</div><div class="lk-final-s">' + esc(item.spoken) + '</div>';
      h += '<div class="pd-listen">' + playBtnHtml(item.spoken, 1, '🎧 실전 발음') + playBtnHtml(item.spoken, 0.72, '🐢 천천히') + '</div></div>';
    } else {
      h += '<p class="drill-note">💡 두 버튼을 번갈아 눌러 소리의 차이를 먼저 들어 보세요.</p>';
    }
    h += '</div>';
    $('#drillBody').innerHTML = h;

    var f = '<div class="drill-foot-inner">';
    if (Drill.answered) f += '<button class="btn btn-primary btn-block" id="drillPrimary">계속</button>';
    else f += '<button class="btn btn-primary btn-block" id="drillPrimary"' + (Drill.selected !== null ? '' : ' disabled') + '>확인</button>';
    f += '</div>';
    $('#drillFoot').innerHTML = f;

    $$('[data-lk-play]', $('#drillBody')).forEach(function (b) {
      b.addEventListener('click', function () {
        var mode = b.getAttribute('data-lk-play');
        if (mode === 'slow') TTS.speak(item.sentence, 0.72, null, { exact: true });
        else if (mode === 'fast') TTS.speak(item.spoken, 1, null, { exact: true });
        else TTS.speak(item.spoken, 1.25, null, { exact: true });
        Sound.click();
      });
    });
    $$('[data-lk-opt]', $('#drillBody')).forEach(function (b) {
      b.addEventListener('click', function () {
        if (Drill.answered) return;
        Drill.selected = parseInt(b.getAttribute('data-lk-opt'), 10);
        Sound.click();
        renderDrill();
      });
    });
    $('#drillPrimary').addEventListener('click', function () {
      if (Drill.answered) {
        var done = LINKING[Drill.idx];
        if (done) { drillStats().linking[done.id] = true; saveState(); }
        Drill.idx++;
        Drill.optionsItem = null;
        if (Drill.idx >= LINKING.length) finishLinking();
        else renderDrill();
      } else {
        linkingConfirm(item);
      }
    });
  }

  function linkingOptions(item) {
    var pool = REDUCTIONS.filter(function (r) { return String(r).toLowerCase() !== String(item.said).toLowerCase(); });
    var opts = shuffle(pool).slice(0, 3);
    opts.push(item.said);
    return shuffle(opts);
  }
  function highlightPhrase(sentence, phrase) {
    var s = String(sentence), p = String(phrase);
    var idx = s.toLowerCase().indexOf(p.toLowerCase());
    if (idx === -1) return esc(s);
    return esc(s.slice(0, idx)) + '<b class="lk-hi">' + esc(s.slice(idx, idx + p.length)) + '</b>' + esc(s.slice(idx + p.length));
  }
  function blankPhrase(sentence, phrase, fill) {
    var s = String(sentence), p = String(phrase);
    var idx = s.toLowerCase().indexOf(p.toLowerCase());
    if (idx === -1) return esc(s);
    var slot = fill ? '<span class="blank-slot filled ok">' + esc(fill) + '</span>' : '<span class="blank-slot" id="lkSlot">?</span>';
    return esc(s.slice(0, idx)) + slot + esc(s.slice(idx + p.length));
  }
  function linkingConfirm(item) {
    if (Drill.answered) return;
    if (Drill.selected === null) return;
    var pick = Drill.options[Drill.selected];
    var ok = String(pick).toLowerCase() === String(item.said).toLowerCase();
    Drill.answered = true;
    Drill.ok = ok;
    if (ok) { Drill.correct++; Sound.correct(); TTS.speak(item.spoken, 1); }
    else Sound.wrong();
    renderDrill();
  }
  function finishLinking() {
    awardXp(Drill.correct * 3 + 5);
    Sound.complete();
    Drill.view = 'done';
    renderDrill();
  }
  function renderLinkingDone() {
    drillHeader('👂 연음 듣기', '12문장', '');
    var h = '<div class="drill-done">';
    h += '<div class="drill-done-emoji">🎧</div>';
    h += '<h2>' + LINKING.length + '문장 완료!</h2>';
    h += '<p class="drill-lead">' + LINKING.length + '문장 중 ' + (Drill.correct || 0) + '개를 맞혔어요. 축약 소리가 들리기 시작하면 실제 대화가 훨씬 편해져요.</p>';
    h += '<div class="drill-lines">';
    LINKING.forEach(function (item) {
      h += '<div class="drill-line"><div class="dl-body"><b>' + esc(item.written) + ' → ' + esc(item.said) + '</b><small>' + esc(item.spoken) + '</small></div>';
      h += starBtnHtml({ en: item.spoken, ko: item.ko, pron: item.tip, src: '연음 듣기' });
      h += '<button class="icon-btn dl-play" data-say="' + esc(encodeURIComponent(item.spoken)) + '" data-rate="1" aria-label="듣기">🔊</button>';
      h += '</div>';
    });
    h += '</div></div>';
    $('#drillBody').innerHTML = h;
    var f = '<div class="drill-foot-inner"><button class="btn btn-primary btn-block" id="drillPrimary">처음부터 다시</button>';
    f += '<div class="drill-btn-row"><button class="btn btn-ghost btn-sm" id="drillHome">홈으로</button></div></div>';
    $('#drillFoot').innerHTML = f;
    $('#drillPrimary').addEventListener('click', function () {
      Drill = { mode: 'linking', view: 'play', idx: 0, correct: 0, answered: false, selected: null, optionsItem: null };
      renderDrill();
    });
    $('#drillHome').addEventListener('click', closeDrill);
  }

  /* ---------- ③ 시나리오 핑퐁 ---------- */
  function renderScenarioDrill() {
    if (Drill.view === 'list') return renderScenarioList();
    if (Drill.view === 'done') return renderScenarioDone();
    return renderScenarioPlay();
  }

  function renderScenarioList() {
    var scnTurns = SCENARIOS.reduce(function (n, s) { return n + s.turns.filter(function (t) { return t.who === 'me'; }).length; }, 0);
    drillHeader('🎭 시나리오 핑퐁', '실전 대화 ' + SCENARIOS.length + '종 · 내 대사 ' + scnTurns + '턴', '');
    var d = drillStats();
    var h = '<div class="drill-choose">';
    var turnCounts = SCENARIOS.map(function (s) { return s.turns.filter(function (t) { return t.who === 'me'; }).length; });
    var minTurn = Math.min.apply(null, turnCounts), maxTurn = Math.max.apply(null, turnCounts);
    h += '<h2>' + minTurn + '~' + maxTurn + '턴 대화 리허설</h2>';
    h += '<p class="drill-lead">상대가 먼저 말을 걸면 받아치고, 다시 상대가 이어 가요. 통화 직전 리허설로 딱 좋아요.</p>';
    SCENARIOS.forEach(function (s) {
      var rec = d.scenarios[s.id];
      var myTurns = s.turns.filter(function (t) { return t.who === 'me'; }).length;
      h += '<button class="scn-card" data-scn="' + esc(s.id) + '">';
      h += '<span class="scn-emoji">' + s.emoji + '</span>';
      h += '<span class="scn-body"><b>' + esc(s.title) + '</b><small>' + esc(s.intro) + '</small></span>';
      h += '<span class="scn-meta' + (rec && rec.done ? ' done' : '') + '">' + (rec && rec.done ? '완료' : myTurns + '턴') + '</span>';
      h += '</button>';
    });
    h += '<p class="drill-note">🎤 버튼으로 직접 말해도 되고, 보기를 골라도 돼요.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    $('#drillFoot').innerHTML = '';
    $$('[data-scn]', $('#drillBody')).forEach(function (b) {
      b.addEventListener('click', function () { startScenario(b.getAttribute('data-scn')); });
    });
  }

  function startScenario(sid) {
    var sc = scenarioById(sid);
    if (!sc) return;
    Drill = { mode: 'scenario', view: 'play', sid: sid, step: 0, log: [], auto: true, score: 0, wrongs: 0, hint: '', timers: [] };
    renderDrill();
    scheduleAdvance(420);
  }

  function scheduleAdvance(ms) {
    if (!Drill) return;
    if (!Drill.timers) Drill.timers = [];
    Drill.timers.push(setTimeout(function () { advanceScenario(); }, ms || 600));
  }

  function advanceScenario() {
    if (!Drill || Drill.mode !== 'scenario' || Drill.view !== 'play') return;
    var sc = scenarioById(Drill.sid);
    if (!sc) return;
    if (Drill.step >= sc.turns.length) { finishScenario(); return; }
    var turn = sc.turns[Drill.step];
    if (turn.who === 'them') {
      Drill.log.push({ who: 'them', en: turn.en, ko: turn.ko });
      Drill.step++;
      renderDrill();
      if (Drill.auto && TTS.ready) TTS.speak(turn.en, 0.95);
      scheduleAdvance(950);
      return;
    }
    renderDrill();
  }

  function renderScenarioPlay() {
    var sc = scenarioById(Drill.sid);
    var turn = sc.turns[Drill.step];
    var myTotal = sc.turns.filter(function (t) { return t.who === 'me'; }).length;
    var myDone = Drill.log.filter(function (l) { return l.who === 'me'; }).length;
    drillHeader('🎭 ' + sc.emoji + ' ' + sc.title, sc.place + ' · 내 차례 ' + Math.min(myDone + (turn && turn.who === 'me' ? 1 : 0), myTotal) + '/' + myTotal, patternDots(myTotal, myDone));

    var h = '<div class="sc-bar"><span class="sc-place">📍 ' + sc.partner.emoji + ' ' + esc(sc.partner.name) + ' · ' + esc(sc.place) + '</span>';
    h += '<button class="sc-auto' + (Drill.auto ? ' on' : '') + '" id="scAuto">' + (Drill.auto ? '🔈 자동 재생 켜짐' : '🔇 자동 재생 꺼짐') + '</button></div>';
    h += '<div class="sc-chat" id="scChat">';
    Drill.log.forEach(function (line) {
      h += scBubbleHtml(line, sc);
    });
    if (turn && turn.who === 'me') {
      h += '<div class="sc-typing"><span class="dot"></span><span class="dot"></span><span class="dot"></span> 내 차례예요</div>';
    }
    h += '</div>';
    $('#drillBody').innerHTML = h;
    var chat = $('#scChat');
    if (chat) chat.scrollTop = chat.scrollHeight;

    var f = '';
    if (turn && turn.who === 'me') {
      f = '<div class="drill-foot-inner sc-foot">';
      f += '<div class="sc-cue">🗣 ' + esc(turn.cue) + '</div>';
      if (Drill.hint) f += '<div class="sc-hint">' + esc(Drill.hint) + '</div>';
      f += '<div class="sc-opts">';
      turn.options.forEach(function (o, i) {
        f += '<button class="sc-opt" data-sc-opt="' + i + '">' + esc(o.en) + '</button>';
      });
      f += '</div>';
      f += '<div class="drill-btn-row"><button class="btn btn-ghost btn-sm" id="scMic">' + (SR ? '🎤 직접 말하기' : '🎤 마이크 미지원') + '</button></div>';
      f += '</div>';
    } else {
      f = '<div class="drill-foot-inner"><button class="btn btn-primary btn-block" id="drillPrimary">계속</button></div>';
    }
    $('#drillFoot').innerHTML = f;

    var auto = $('#scAuto');
    if (auto) auto.addEventListener('click', function () { Drill.auto = !Drill.auto; if (!Drill.auto) TTS.stop(); renderDrill(); });
    $$('[data-sc-opt]', $('#drillFoot')).forEach(function (b) {
      b.addEventListener('click', function () { scenarioChoose(parseInt(b.getAttribute('data-sc-opt'), 10)); });
    });
    var mic = $('#scMic');
    if (mic) mic.addEventListener('click', scenarioMic);
    var pb = $('#drillPrimary');
    if (pb) pb.addEventListener('click', function () { clearDrillTimers(); scheduleAdvance(120); });
  }

  function scBubbleHtml(line, sc) {
    var them = line.who === 'them';
    var h = '<div class="bubble-row ' + (them ? 'them' : 'me') + '">';
    if (them) h += '<div class="bubble-av">' + sc.partner.emoji + '</div>';
    h += '<div class="bubble-col">';
    h += '<div class="bubble ' + (them ? 'them' : 'me' + (line.ok === false ? ' bad' : '')) + '">' + esc(line.en) + '</div>';
    if (them && line.ko) h += '<div class="bubble-ko">' + esc(line.ko) + '</div>';
    if (!them && line.score) h += '<div class="bubble-ko ok">🎤 유사도 ' + line.score + '%</div>';
    h += '<div class="bubble-tools">';
    h += '<button class="mini' + '" data-say="' + esc(encodeURIComponent(line.en)) + '" data-rate="' + (them ? 0.95 : 1) + '" aria-label="다시 듣기">🔊</button>';
    h += starBtnHtml({ en: line.en, ko: line.ko || '', pron: '', src: sc.title });
    h += '</div></div></div>';
    return h;
  }

  function scenarioChoose(idx) {
    if (!Drill || Drill.mode !== 'scenario') return;
    var sc = scenarioById(Drill.sid);
    var turn = sc.turns[Drill.step];
    if (!turn || turn.who !== 'me') return;
    var opt = turn.options[idx];
    if (!opt) return;
    if (!opt.ok) {
      Drill.wrongs++;
      Drill.hint = '😅 ' + (opt.why || '조금 더 자연스러운 표현이 있어요.') + ' 다시 골라 보세요.';
      Sound.wrong();
      renderDrill();
      return;
    }
    Drill.log.push({ who: 'me', en: opt.en, ko: '', ok: true });
    Drill.score++;
    Drill.hint = '';
    Drill.step++;
    Sound.correct();
    TTS.speak(opt.en, 1);
    renderDrill();
    scheduleAdvance(700);
  }

  function scenarioMic() {
    if (!SR) { toast('이 브라우저는 마이크 인식을 지원하지 않아요. 보기를 골라 주세요.'); return; }
    var sc = scenarioById(Drill.sid);
    var turn = sc.turns[Drill.step];
    if (!turn || turn.who !== 'me') return;
    var good = null;
    turn.options.forEach(function (o) { if (o.ok && !good) good = o; });
    var target = good ? good.en : turn.options[0].en;
    TTS.stop();
    toast('듣고 있어요... 영어로 말해 보세요.');
    listenOnce(function (text) {
      var score = similarity(text, target);
      if (score >= 55) {
        Drill.log.push({ who: 'me', en: target, ko: '', ok: true, score: score });
        Drill.score++;
        Drill.hint = '';
        Drill.step++;
        Sound.correct();
        renderDrill();
        scheduleAdvance(700);
      } else {
        Drill.hint = '🎤 인식: "' + text + '" (' + score + '%) · 이렇게 말해 보세요: ' + target;
        renderDrill();
      }
    }, function () {
      Drill.hint = '잘 듣지 못했어요. 다시 시도하거나 보기를 골라 주세요.';
      renderDrill();
    }, function () { });
  }

  function finishScenario() {
    var d = drillStats();
    var rec = d.scenarios[Drill.sid] || { done: false, times: 0 };
    rec.done = true;
    rec.times = (rec.times || 0) + 1;
    rec.lastAt = Date.now();
    d.scenarios[Drill.sid] = rec;
    saveState();
    awardXp(20);
    Sound.complete();
    Drill.view = 'done';
    renderDrill();
  }

  function renderScenarioDone() {
    var sc = scenarioById(Drill.sid);
    drillHeader('🎭 시나리오 핑퐁', sc.title, '');
    var mine = Drill.log.filter(function (l) { return l.who === 'me'; });
    var h = '<div class="drill-done">';
    h += '<div class="drill-done-emoji">🎉</div>';
    h += '<h2>대화 완료!</h2>';
    h += '<p class="drill-lead">' + esc(sc.title) + ' · ' + mine.length + '턴을 받아쳤어요. 같은 상황을 통화에서 만나도 당황하지 않을 거예요.</p>';
    h += '<div class="drill-lines">';
    mine.forEach(function (line) {
      h += '<div class="drill-line"><div class="dl-body"><b>' + esc(line.en) + '</b></div>';
      h += starBtnHtml({ en: line.en, ko: '', pron: '', src: sc.title });
      h += '<button class="icon-btn dl-play" data-say="' + esc(encodeURIComponent(line.en)) + '" data-rate="1" aria-label="듣기">🔊</button>';
      h += '</div>';
    });
    h += '</div></div>';
    $('#drillBody').innerHTML = h;
    var f = '<div class="drill-foot-inner"><button class="btn btn-primary btn-block" id="drillPrimary">다른 시나리오</button>';
    f += '<div class="drill-btn-row"><button class="btn btn-ghost btn-sm" id="scAgain">🔁 다시 하기</button>';
    f += '<button class="btn btn-ghost btn-sm" id="drillHome">홈으로</button></div></div>';
    $('#drillFoot').innerHTML = f;
    $('#drillPrimary').addEventListener('click', function () { Drill = { mode: 'scenario', view: 'list' }; renderDrill(); });
    $('#scAgain').addEventListener('click', function () { startScenario(sc.id); });
    $('#drillHome').addEventListener('click', closeDrill);
  }

  /* =========================================================
   * 14-b. 영어 키위새 학습법 (v2.2.0)
   *   "아는 영어 → 말할 수 있는 영어"로 옮기는 세 가지 훈련
   *   ① 문장 빌드업: 주어+동사 뼈대에 덩어리를 하나씩 붙여 긴 문장까지
   *   ② 뉘앙스 이미지: 번역이 아니라 상황 그림으로 구동사·공손함을 이해
   *   ③ 1분 혼잣말 + 72문장 핑퐁: 혼자 말하기와 주고받기
   * ======================================================= */
  var BUP = window.DL_KIWI_BUILDUP || [];
  var NUA = window.DL_KIWI_NUANCE || [];
  var SELF = window.DL_KIWI_SELFTALK || { rules: [], steps: [] };
  var K72 = window.DL_KIWI72_THEMES || [];

  var K72_ROLES = {
    k1: { role: '처음 만난 사람', note: '서로를 알아 가는 자리에서 옆에 앉은 다정한 사람', opener: 'Hi! Nice to meet you. Tell me a little about yourself.' },
    k2: { role: '약속을 잡는 친구', note: '주말 약속을 함께 정하려는 편한 친구', opener: 'Hey! Are you free this weekend?' },
    k3: { role: '함께 식사한 친구', note: '계산대 앞에서 지갑을 꺼내는 친구', opener: 'That was a great dinner. Should we split the bill?' },
    k4: { role: '쇼핑을 돕는 친구', note: '매장에서 물건을 같이 골라 주는 친구', opener: 'This one looks nice. What do you think?' },
    k5: { role: '이야기를 나누는 친구', note: '오늘 있었던 일을 털어놓는 친구', opener: 'Can I tell you what happened today?' },
    k6: { role: '카페 점원', note: '주문을 받고 옵션을 확인하는 친절한 점원', opener: 'Hi there! What can I get for you?' },
    k7: { role: '하루를 나누는 친구', note: '응원과 위로를 주고받는 편한 친구', opener: 'Hey, how are you holding up these days?' },
  };

  function kiwiStats() {
    if (!state.kiwi || typeof state.kiwi !== 'object') state.kiwi = {};
    var k = state.kiwi;
    if (!k.buildup || typeof k.buildup !== 'object') k.buildup = {};
    if (!k.nuance || typeof k.nuance !== 'object') k.nuance = {};
    if (!k.dlg || typeof k.dlg !== 'object') k.dlg = {};
    if (!k.talk || typeof k.talk !== 'object') k.talk = { runs: 0, lastAt: 0 };
    return k;
  }
  function bupSet(id) {
    var hit = null;
    BUP.forEach(function (s) { if (s.id === id) hit = s; });
    return hit;
  }
  function bupDoneCount() {
    var k = kiwiStats(), n = 0;
    BUP.forEach(function (s) { if (k.buildup[s.id] && k.buildup[s.id].done) n++; });
    return n;
  }
  function nuaSeenCount() {
    var k = kiwiStats(), n = 0;
    NUA.forEach(function (c) { if (k.nuance[c.id]) n++; });
    return n;
  }
  function k72Theme(id) {
    var hit = null;
    K72.forEach(function (t) { if (t.id === id) hit = t; });
    return hit;
  }
  function k72All() {
    var out = [];
    K72.forEach(function (t) { out = out.concat(t.items || []); });
    return out;
  }
  function k72DoneCount() {
    var k = kiwiStats(), n = 0;
    K72.forEach(function (t) { if (k.dlg[t.id] && k.dlg[t.id].done) n++; });
    return n;
  }

  /* =========================================================
   * 14-c. 🎮 듀오링고형 키위새 레슨 (v2.3.3)
   *   kiwi-lessons.js(KLESSONS)를 본편과 같은 퀴즈 엔진으로 한 문제씩 풀어요.
   *   상단 진행 바 · 콤보 · 하트 · 즉시 피드백 · 오답 복습 · XP · 표현집 · 통화 미션
   * ======================================================= */
  var KLESSONS = window.DL_KIWI_LESSONS || [];
  /* 📘 Button-Up English 패턴 트랙 (buttonup-lessons.js) — 같은 퀴즈 엔진을 그대로 씁니다 */
  var BU_UNITS = window.DL_BUTTONUP_UNITS || [];
  var BU_LESSONS = window.DL_BUTTONUP_LESSONS || [];
  /* 🎵 팝송으로 배우는 영어 트랙 (pop-lessons.js) — 같은 퀴즈 엔진을 그대로 씁니다 */
  var POP_UNITS = window.DL_POP_UNITS || [];
  var POP_LESSONS = window.DL_POP_LESSONS || [];
  var ALL_LESSONS = KLESSONS.concat(BU_LESSONS).concat(POP_LESSONS);
  /* 레슨 트랙 이름 — 결과 화면·표현집 출처·AI 리포트에 같은 이름을 씁니다 */
  function trackLabel(track) {
    if (track === 'bue') return 'Button-Up English 패턴';
    if (track === 'pop') return '팝송으로 배우는 영어';
    return '키위새 학습법';
  }
  function trackShortName(track) {
    if (track === 'bue') return 'Button-Up English';
    if (track === 'pop') return '🎵 팝송 레슨';
    return '키위새 레슨';
  }
  var KIWI_TRACKS = [
    { id: 'bup', emoji: '🥝', title: '① 문장 빌드업', desc: '뼈대에 덩어리를 하나씩 붙여 긴 문장까지' },
    { id: 'nua', emoji: '💡', title: '② 뉘앙스 이미지', desc: '그림으로 고르는 구동사·뉘앙스' },
    { id: 'k72', emoji: '🎬', title: '③ 매일 쓰는 72문장', desc: '주제별로 받아치는 한 문장' },
  ];

  function kiwiLessonById(id) {
    var hit = null;
    ALL_LESSONS.forEach(function (l) { if (l.id === id) hit = l; });
    return hit;
  }
  function kiwiLessonsOf(track) {
    return ALL_LESSONS.filter(function (l) { return l.track === track; });
  }
  function buLessonsOf(unitId) {
    return BU_LESSONS.filter(function (l) { return !unitId || l.unit === unitId; });
  }
  function buDoneCount() {
    var n = 0;
    BU_LESSONS.forEach(function (l) { if (kiwiLessonDone(l.id)) n++; });
    return n;
  }
  function popLessonsOf(unitId) {
    return POP_LESSONS.filter(function (l) { return !unitId || l.unit === unitId; });
  }
  function popDoneCount() {
    var n = 0;
    POP_LESSONS.forEach(function (l) { if (kiwiLessonDone(l.id)) n++; });
    return n;
  }
  function kiwiLessonRec(id) {
    var k = kiwiStats();
    return k.lessons[id] || null;
  }
  function kiwiLessonDone(id) {
    var rec = kiwiLessonRec(id);
    return !!(rec && rec.done);
  }
  function kiwiDoneCount(track) {
    var list = track ? kiwiLessonsOf(track) : KLESSONS;
    var n = 0;
    list.forEach(function (l) { if (kiwiLessonDone(l.id)) n++; });
    return n;
  }
  function kiwiNextIn(track) {
    var list = kiwiLessonsOf(track);
    for (var i = 0; i < list.length; i++) if (!kiwiLessonDone(list[i].id)) return list[i];
    return list[0] || null;
  }
  function kiwiNextAfter(id) {
    var cur = kiwiLessonById(id);
    /* 같은 트랙 안에서 다음 레슨을 찾습니다 (Button-Up·팝송은 그 트랙 안에서만 이동) */
    var list = KLESSONS;
    if (cur && cur.track === 'bue') list = BU_LESSONS;
    else if (cur && cur.track === 'pop') list = POP_LESSONS;
    var i = -1;
    list.forEach(function (l, k) { if (l.id === id) i = k; });
    if (i < 0) return null;
    for (var j = i + 1; j < list.length; j++) if (!kiwiLessonDone(list[j].id)) return list[j];
    for (var m = 0; m < i; m++) if (!kiwiLessonDone(list[m].id)) return list[m];
    return null;
  }

  function startKiwiLesson(id) {
    var l = kiwiLessonById(id);
    if (!l) { toast('레슨을 찾지 못했어요'); return; }
    var trackTitle = trackLabel(l.track);
    var items = l.questions.map(function (q, i) {
      return {
        q: q,
        qid: 'kw/' + l.id + '/' + i,
        unitId: l.track === 'bue' ? 'buttonup' : (l.track === 'pop' ? 'pop' : 'kiwi'),
        lessonId: l.id,
        source: { unitTitle: trackTitle, lessonTitle: l.title },
      };
    });
    closeDrill();
    TTS.stop();
    startSession({
      items: items,
      mode: 'kiwi',
      title: l.title,
      unitTitle: trackTitle,
      kiwi: { lesson: l },
    });
  }

  function recordKiwiLesson(lesson, acc) {
    var k = kiwiStats();
    var rec = k.lessons[lesson.id] || { done: false, best: 0, times: 0, lastAt: 0 };
    rec.times = (rec.times || 0) + 1;
    rec.lastAt = Date.now();
    rec.best = Math.max(rec.best || 0, acc);
    rec.done = true;   /* 끝까지 풀면 완료 — 정답률은 best로 따로 남긴다 */
    k.lessons[lesson.id] = rec;
    /* 기존 읽기 화면의 완료 표시와도 맞춰 둔다 */
    if (lesson.track === 'bup') {
      var b = k.buildup[lesson.ref] || { done: false, times: 0 };
      b.done = rec.done; b.lastAt = Date.now();
      k.buildup[lesson.ref] = b;
    } else if (lesson.track === 'nua') {
      k.nuance[lesson.ref] = true;
    }
    saveState();
  }

  /* ---------- 레슨 트랙 목록 ---------- */
  function renderKiwiTrack() {
    var doneN = kiwiDoneCount(), total = KLESSONS.length || 1;
    drillHeader('🎮 키위새 레슨', doneN + '/' + total + ' 레슨 완료', '');
    var h = '<div class="drill-choose kt">';
    h += '<h2>듀오링고처럼 한 문제씩</h2>';
    h += '<p class="drill-lead">키위새 학습법 32레슨을 본편과 같은 방식(진행 바·콤보·하트·즉시 교정·오답 복습·XP)으로 풀어요. 틀린 문장은 자동으로 복습 목록에 담깁니다.</p>';
    h += '<div class="kt-total"><div class="lbar"><i style="width:' + Math.round((doneN / total) * 100) + '%"></i></div>' +
      '<b>' + doneN + ' / ' + total + '</b></div>';
    KIWI_TRACKS.forEach(function (t) {
      var list = kiwiLessonsOf(t.id);
      if (!list.length) return;
      var d = kiwiDoneCount(t.id);
      h += '<div class="kt-track" data-color="' + t.id + '">';
      h += '<div class="kt-head"><span class="kt-emoji">' + t.emoji + '</span><div><b>' + esc(t.title) + '</b><small>' + esc(t.desc) + '</small></div>' +
        '<i class="kt-count' + (d === list.length ? ' done' : '') + '">' + d + '/' + list.length + '</i></div>';
      h += '<div class="lbar"><i style="width:' + Math.round((d / list.length) * 100) + '%"></i></div>';
      h += '<div class="kt-list">';
      list.forEach(function (l, i) {
        var on = kiwiLessonDone(l.id);
        h += '<button class="kt-row' + (on ? ' done' : '') + '" data-kq="' + esc(l.id) + '">' +
          '<span class="kt-ico">' + (on ? '⭐' : l.emoji) + '</span>' +
          '<span class="kt-body"><b>' + (i + 1) + '. ' + esc(l.title) + '</b><small>' + esc(l.sub) + '</small></span>' +
          '<span class="kt-go">' + (on ? '다시' : '▶') + '</span></button>';
      });
      h += '</div></div>';
    });
    h += '<p class="drill-note">💡 레슨을 마치면 같은 주제의 핑퐁 대화·전화 미션으로 바로 이어집니다.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    $('#drillFoot').innerHTML = '';
  }

  /* ---------- 📘 Button-Up English 패턴 트랙 ---------- */
  function renderBuTrack() {
    var doneN = buDoneCount(), total = BU_LESSONS.length || 1;
    drillHeader('📘 Button-Up English', doneN + '/' + total + ' 레슨 완료', '');
    var h = '<div class="drill-choose kt">';
    h += '<h2>원어민이 자주 쓰는 패턴 32개</h2>';
    h += '<p class="drill-lead">유튜브 <b>Buttonup English</b> 채널의 “원어민이 자주 쓰는 영어회화 패턴”을 한 문제씩 풀어요. 진행 바·콤보·하트·즉시 교정·오답 복습·XP는 본편과 같습니다.</p>';
    h += '<div class="kt-total"><div class="lbar"><i style="width:' + Math.round((doneN / total) * 100) + '%"></i></div>' +
      '<b>' + doneN + ' / ' + total + '</b></div>';
    BU_UNITS.forEach(function (u) {
      var list = buLessonsOf(u.id);
      if (!list.length) return;
      var d = 0;
      list.forEach(function (l) { if (kiwiLessonDone(l.id)) d++; });
      h += '<div class="kt-track" data-color="bue">';
      h += '<div class="kt-head"><span class="kt-emoji">' + esc(u.emoji) + '</span><div><b>' + esc(u.title) + '</b><small>' + esc(u.desc) + '</small></div>' +
        '<i class="kt-count' + (d === list.length ? ' done' : '') + '">' + d + '/' + list.length + '</i></div>';
      h += '<div class="lbar"><i style="width:' + Math.round((d / list.length) * 100) + '%"></i></div>';
      h += '<div class="kt-list">';
      list.forEach(function (l) {
        var on = kiwiLessonDone(l.id);
        h += '<button class="kt-row' + (on ? ' done' : '') + '" data-kq="' + esc(l.id) + '">' +
          '<span class="kt-ico">' + (on ? '⭐' : l.emoji) + '</span>' +
          '<span class="kt-body"><b>' + esc(l.title) + '</b><small>' + esc(l.meaning) + '</small></span>' +
          '<span class="kt-go">' + (on ? '다시' : '▶') + '</span></button>';
      });
      h += '</div></div>';
    });
    h += '<p class="drill-note">💡 레슨을 마치면 같은 패턴으로 전화 회화 미션을 복사해 바로 연습할 수 있어요.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    $('#drillFoot').innerHTML = '';
  }

  function buMission(lesson) {
    var phrases = (lesson.phrases || []).slice(0, 6).map(function (p) { return { en: p.en, ko: p.ko }; });
    var label = 'Button-Up English · ' + lesson.title;
    var opener = (lesson.phrases && lesson.phrases[0]) ? lesson.phrases[0].en : 'Hi! Can I ask you something?';
    var L = [];
    L.push('📞 오늘의 통화 미션 · Daily Lingo');
    L.push('');
    L.push('■ 주제');
    L.push(label + ' (' + lesson.meaning + ')');
    L.push('');
    L.push('■ 네 역할');
    L.push('가게·호텔 직원이나 친한 친구 — 내가 이 패턴을 써서 말을 걸 수 있게 기다려 주는 사람');
    L.push('첫마디 예시: "' + opener + '"');
    L.push('');
    L.push('■ 진행 규칙 (영어 초급 맞춤)');
    L.push('- 말하는 속도는 아주 천천히, 또박또박 (평소의 70% 정도). 한 문장은 8단어 이내로.');
    L.push('- 한 번에 질문은 하나만. 내가 대답할 틈을 10초 이상 주세요.');
    L.push('- 내가 못 알아들으면 같은 말을 더 천천히 한 번만 다시 해 주세요.');
    L.push('- 한국어 설명 대신 더 쉬운 영어 단어로 바꿔서 다시 말해 주세요.');
    L.push('- 내가 대답하면 짧게 반응해 주고, 자연스럽게 다음 장면으로 이어 주세요. 통화는 3분 정도.');
    L.push('');
    L.push('■ 이번 통화에서 내가 꼭 써 볼 표현');
    phrases.forEach(function (p, i) { L.push((i + 1) + '. "' + p.en + '" — ' + p.ko); });
    L.push('');
    L.push('■ 요청');
    L.push('네가 먼저 나한테 전화를 걸어 위 역할과 첫마디로 시작해 주세요.');
    L.push('지금 나한테 전화 걸어서 이 패턴으로 3분 회화 연습하자! 통화 끝나면 내가 막힌 표현 3개로 Daily Lingo 맞춤 레슨 JSON도 만들어 줘.');
    return {
      text: L.join('\n'), label: label, role: '대화 상대', roleNote: '내가 패턴을 써 볼 수 있게 기다려 주는 사람',
      opener: opener, phrases: phrases, weak: [], phraseCount: phrases.length, weakCount: 0,
      topicId: 'BUE:' + lesson.id,
    };
  }

  /* ---------- 🎵 팝송으로 배우는 영어 트랙 ---------- */
  function renderPopTrack() {
    var doneN = popDoneCount(), total = POP_LESSONS.length || 1;
    drillHeader('🎵 팝송으로 배우는 영어', doneN + '/' + total + ' 레슨 완료', '');
    var h = '<div class="drill-choose kt">';
    h += '<h2>좋아하는 노래로 배우는 회화 표현 20곡</h2>';
    h += '<p class="drill-lead">오아시스·비틀즈·빌리 아일리시·올드팝·최신 히트곡에서 <b>회화에 바로 쓰는 가사 3줄</b>만 뽑아 한 문제씩 풀어요. 마지막에는 같은 표현을 <b>일상 대화 문장</b>으로 바꿔 말해 봅니다.</p>';
    h += '<div class="kt-total"><div class="lbar"><i style="width:' + Math.round((doneN / total) * 100) + '%"></i></div>' +
      '<b>' + doneN + ' / ' + total + '</b></div>';
    POP_UNITS.forEach(function (u) {
      var list = popLessonsOf(u.id);
      if (!list.length) return;
      var d = 0;
      list.forEach(function (l) { if (kiwiLessonDone(l.id)) d++; });
      h += '<div class="kt-track" data-color="pop">';
      h += '<div class="kt-head"><span class="kt-emoji">' + esc(u.emoji) + '</span><div><b>' + esc(u.title) + '</b><small>' + esc(u.desc) + '</small></div>' +
        '<i class="kt-count' + (d === list.length ? ' done' : '') + '">' + d + '/' + list.length + '</i></div>';
      h += '<div class="lbar"><i style="width:' + Math.round((d / list.length) * 100) + '%"></i></div>';
      h += '<div class="kt-list">';
      list.forEach(function (l) {
        var on = kiwiLessonDone(l.id);
        h += '<div class="kt-row-wrap">';
        h += '<button class="kt-row' + (on ? ' done' : '') + '" data-kq="' + esc(l.id) + '">' +
          '<span class="kt-ico">' + (on ? '⭐' : l.emoji) + '</span>' +
          '<span class="kt-body"><b>' + esc(l.title) + '</b><small>' + esc(l.artist + ' · ' + l.year + ' · ' + l.focus) + '</small></span>' +
          '<span class="kt-go">' + (on ? '다시' : '▶') + '</span></button>';
        h += '<a class="kt-yt" href="' + esc(l.video) + '" target="_blank" rel="noopener noreferrer" aria-label="유튜브에서 ' + esc(l.title) + ' 듣기" data-yt>🎧</a>';
        h += '</div>';
      });
      h += '</div></div>';
    });
    h += '<p class="drill-note">💡 🎧을 누르면 유튜브에서 원곡을 바로 찾아 들어요. 레슨을 마치면 같은 가사 표현으로 전화 회화 미션을 복사할 수 있어요.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    $('#drillFoot').innerHTML = '';
  }

  function popMission(lesson) {
    var phrases = (lesson.phrases || []).slice(0, 6).map(function (p) { return { en: p.en, ko: p.ko }; });
    var label = '팝송 · ' + lesson.title + ' (' + lesson.artist + ')';
    var opener = 'Do you like music? I learned some English from a song.';
    var L = [];
    L.push('📞 오늘의 통화 미션 · Daily Lingo');
    L.push('');
    L.push('■ 주제');
    L.push(label + ' — ' + lesson.focus);
    L.push('');
    L.push('■ 네 역할');
    L.push('음악을 좋아하는 친구 — 내가 노래에서 배운 가사를 써서 말을 걸 수 있게 기다려 주는 사람');
    L.push('첫마디 예시: "' + opener + '"');
    L.push('');
    L.push('■ 진행 규칙 (영어 초급 맞춤)');
    L.push('- 말하는 속도는 아주 천천히, 또박또박 (평소의 70% 정도). 한 문장은 8단어 이내로.');
    L.push('- 한 번에 질문은 하나만. 내가 대답할 틈을 10초 이상 주세요.');
    L.push('- 내가 못 알아들으면 같은 말을 더 천천히 한 번만 다시 해 주세요.');
    L.push('- 한국어 설명 대신 더 쉬운 영어 단어로 바꿔서 다시 말해 주세요.');
    L.push('- 내가 대답하면 짧게 반응해 주고, 자연스럽게 다음 장면으로 이어 주세요. 통화는 3분 정도.');
    L.push('');
    L.push('■ 이번 통화에서 내가 꼭 써 볼 표현');
    phrases.forEach(function (p, i) { L.push((i + 1) + '. "' + p.en + '" — ' + p.ko); });
    L.push('');
    L.push('■ 요청');
    L.push('네가 먼저 나한테 전화를 걸어 위 역할과 첫마디로 시작해 주세요.');
    L.push('지금 나한테 전화 걸어서 이 가사 표현으로 3분 회화 연습하자! 통화 끝나면 내가 막힌 표현 3개로 Daily Lingo 맞춤 레슨 JSON도 만들어 줘.');
    return {
      text: L.join('\n'), label: label, role: '대화 상대', roleNote: '내가 가사 표현을 써 볼 수 있게 기다려 주는 사람',
      opener: opener, phrases: phrases, weak: [], phraseCount: phrases.length, weakCount: 0,
      topicId: 'POP:' + lesson.id,
    };
  }

  /* ---------- 레슨 완료 화면 ---------- */
  function showKiwiResult(snap, r) {
    var l = snap.kiwi.lesson;
    var isBu = l.track === 'bue';
    var isPop = l.track === 'pop';
    var trackName = trackLabel(l.track);
    var doneN = isBu ? buDoneCount() : (isPop ? popDoneCount() : kiwiDoneCount());
    var total = isBu ? BU_LESSONS.length : (isPop ? POP_LESSONS.length : KLESSONS.length);
    var trackNameShort = trackShortName(l.track);
    var srcLabel = isPop ? ('팝송 · ' + l.title) : trackName;
    var title = r.perfect ? '완벽해요!' : r.acc >= 0.8 ? '레슨 완료!' : '끝까지 해냈어요!';
    var emoji = r.perfect ? '🏆' : r.acc >= 0.8 ? '🎉' : '💪';
    var next = kiwiNextAfter(l.id);

    var h = '<div class="result-inner">';
    h += '<div class="result-emoji">' + emoji + '</div>';
    h += '<h1>' + esc(title) + '</h1>';
    h += '<p class="sub">' + esc(l.emoji + ' ' + l.title) + ' · ' + Math.floor(r.duration / 60) + '분 ' + (r.duration % 60) + '초</p>';
    h += '<div class="result-stats">';
    h += '<div class="rs xp"><small>획득 XP</small><b>+' + r.xpEarned + '</b></div>';
    h += '<div class="rs acc"><small>정답률</small><b>' + Math.round(r.acc * 100) + '%</b></div>';
    h += '<div class="rs"><small>최고 콤보</small><b>' + (snap.bestCombo || 0) + '</b></div>';
    h += '</div>';
    h += '<p class="muted" style="font-size:12.5px;margin:-4px 0 16px">' + esc(trackNameShort) + ' ' + doneN + '/' + total + ' 완료 · 이번 하트 ' + snap.hearts + '/5</p>';

    if (l.phrases && l.phrases.length) {
      h += '<div class="result-list"><h4>이 레슨에서 만든 문장</h4>';
      l.phrases.forEach(function (p) {
        h += '<div class="ri"><b style="color:#3c3c3c;font-size:13.5px;flex:1">' + esc(p.en) + ' <span class="muted" style="font-weight:700">' + esc(p.ko) + '</span></b>' +
          starBtnHtml({ en: p.en, ko: p.ko, pron: '', src: srcLabel }) + '</div>';
      });
      h += '</div>';
    }
    if (r.misses.length) {
      h += '<div class="result-list"><h4>틀린 문장 ' + r.misses.length + '개 · 복습 목록에 담았어요</h4>';
      r.misses.slice(0, 4).forEach(function (m) {
        h += '<div class="ri"><b>✕</b><span>' + esc(m.text) + '</span></div>';
      });
      h += '</div>';
    }

    h += '<div style="display:grid;gap:10px">';
    if (l.track === 'k72') {
      h += '<button class="btn btn-sky btn-block" id="kwPingpong">🎬 이 주제로 핑퐁 대화</button>';
      h += '<button class="btn btn-ghost btn-block" id="kwMission">📋 통화 미션 복사</button>';
    }
    if (isBu) {
      h += '<button class="btn btn-primary btn-block" id="kwCallTopic">📞 이 주제로 바로 전화 통화 준비하기</button>';
      h += '<button class="btn btn-sky btn-block" id="kwMission">📋 이 패턴으로 통화 미션 복사</button>';
    }
    if (isPop) {
      h += '<button class="btn btn-primary btn-block" id="kwCallTopic">📞 이 주제로 바로 전화 통화 준비하기</button>';
      h += '<button class="btn btn-sky btn-block" id="kwMission">📋 이 가사로 통화 미션 복사</button>';
      if (l.video) h += '<a class="btn btn-ghost btn-block" href="' + esc(l.video) + '" target="_blank" rel="noopener noreferrer">🎧 유튜브에서 원곡 듣기</a>';
    }
    h += '<button class="btn btn-soft btn-block" id="kwSave">★ 이 레슨 표현 담기</button>';
    if (next) h += '<button class="btn btn-primary btn-block" id="kwNext">▶ 다음 레슨 · ' + esc(next.title) + '</button>';
    h += '<div class="drill-btn-row"><button class="btn btn-ghost btn-sm" id="kwAgain" style="flex:1">🔁 다시 풀기</button>' +
      '<button class="btn btn-ghost btn-sm" id="kwTrack" style="flex:1">🎮 레슨 목록</button></div>';
    h += '<button class="btn btn-ghost btn-block" id="resultHome">홈으로</button>';
    h += '</div></div>';

    var box = $('#result');
    box.innerHTML = h;
    box.classList.remove('hidden');
    $('#lesson').classList.add('hidden');
    document.body.style.overflow = 'hidden';

    var closeBox = function () {
      box.classList.add('hidden');
      document.body.style.overflow = '';
    };
    $('#resultHome').addEventListener('click', function () {
      closeBox();
      switchTab('home');
      refreshHud();
    });
    var nn = $('#kwNext');
    if (nn) nn.addEventListener('click', function () { closeBox(); startKiwiLesson(next.id); });
    $('#kwAgain').addEventListener('click', function () { closeBox(); startKiwiLesson(l.id); });
    $('#kwTrack').addEventListener('click', function () { closeBox(); openDrill(isBu ? 'butrack' : (isPop ? 'poptrack' : 'ktrack')); });
    $('#kwSave').addEventListener('click', function () {
      var n = 0;
      (l.phrases || []).forEach(function (p) {
        if (!isBookmarked(p.en)) { toggleBookmark({ en: p.en, ko: p.ko, pron: '', src: srcLabel }); n++; }
        syncStars(p.en, isBookmarked(p.en));
      });
      Sound.correct();
      toast(n ? n + '문장을 표현집에 담았어요 ★ 내일 첫 복습이 올라와요' : '이미 표현집에 담긴 문장이에요 ★');
    });
    var pp = $('#kwPingpong');
    if (pp) pp.addEventListener('click', function () {
      closeBox();
      openDrill('k72');
      startKdlg(l.ref);
    });
    /* 문제 풀이 → 바로 전화 통화: 이 레슨 주제를 그대로 고정해 5분 예열로 들어갑니다. */
    var kc = $('#kwCallTopic');
    if (kc) kc.addEventListener('click', function () {
      closeBox();
      openCallPrepTopic((isBu ? 'BUE:' : 'POP:') + l.id);
    });
    var ms = $('#kwMission');
    if (ms) ms.addEventListener('click', function () {
      var mission = isBu ? buMission(l) : (isPop ? popMission(l) : null);
      if (!isBu && !isPop) {
        var theme = k72Theme(l.ref);
        if (!theme) return;
        mission = kiwiMission(theme);
      }
      copyText(mission.text).then(function (ok) {
        toast(ok ? '통화 미션을 복사했어요. AI 비서에게 붙여넣고 지금 전화 걸어 달라고 해 보세요!' : '복사에 실패했어요.');
      });
    });
  }

  /* ---------- ① 문장 빌드업 ---------- */
  function renderBuildup() {
    if (Drill.view === 'list') return renderBuildupList();
    if (Drill.view === 'done') return renderBuildupDone();
    return renderBuildupPlay();
  }

  function renderBuildupList() {
    var k = kiwiStats();
    var steps = BUP.reduce(function (n, s) { return n + s.steps.length; }, 0);
    drillHeader('🥝 문장 빌드업', '세트 ' + BUP.length + '개 · ' + steps + '단계', '');
    var h = '<div class="drill-choose">';
    h += '<h2>주어 동사 하나에서 긴 문장까지</h2>';
    h += '<p class="drill-lead">짧은 <b>뼈대</b>에 덩어리를 하나씩 붙여요. 레슨은 듣기 → 조립 → 빈칸 → 완성 문장 조립 → 따라 말하기 → 상황 선택으로 한 문제씩 진행돼요.</p>';
    h += '<button class="btn btn-primary btn-block" data-kq-next="bup" style="margin:0 0 12px">🎮 레슨으로 풀기 · ' + kiwiDoneCount('bup') + '/' + BUP.length + '</button>';
    BUP.forEach(function (s, i) {
      var lid = 'kwb-' + s.id;
      var on = kiwiLessonDone(lid);
      h += '<div class="kq-item">';
      h += '<button class="pat-card bup-card" data-kq="' + esc(lid) + '">';
      h += '<span class="pat-emoji">' + s.emoji + '</span>';
      h += '<span class="pat-body"><b class="pat-frame">' + (i + 1) + '. ' + esc(s.title) + '</b><small>' + esc(s.scene) + '</small></span>';
      h += '<span class="pat-meta' + (on ? ' done' : '') + '">' + (on ? '⭐ 완료' : '레슨') + '</span>';
      h += '</button>';
      h += '<button class="kq-view" data-bup="' + esc(s.id) + '" aria-label="이 세트를 단계별로 읽기">📖</button>';
      h += '</div>';
    });
    h += '<p class="drill-note">💡 카드를 누르면 듀오링고식 레슨, 📖을 누르면 예전처럼 단계별로 읽고 10초 말하기를 할 수 있어요.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    $('#drillFoot').innerHTML = '';
    $$('[data-bup]', $('#drillBody')).forEach(function (b) {
      b.addEventListener('click', function () { startBuildup(b.getAttribute('data-bup'), false); });
    });
  }

  function startBuildup(setId, onlyFinal) {
    clearDrillTimers();
    var set = bupSet(setId);
    if (!set) return;
    var list = onlyFinal ? [set.steps[set.steps.length - 1]] : set.steps.slice();
    Drill = {
      mode: 'buildup', view: 'play', setId: setId, onlyFinal: !!onlyFinal, steps: list, idx: 0,
      phase: 'count', remain: 10, elapsed: 0, paused: false, hint: 0, timers: [], interval: null,
    };
    renderDrill();
    startBupTimer();
  }

  function bupStep() {
    if (!Drill || !Drill.steps) return null;
    return Drill.steps[Drill.idx] || null;
  }

  function bupBlockHtml(en, add) {
    var t = String(en);
    var i = add ? t.indexOf(add) : -1;
    if (i < 0) return '<span class="bd-t">' + esc(t) + '</span>';
    return '<span class="bd-t">' + esc(t.slice(0, i)) + '</span>' +
      '<span class="bd-new">' + esc(add) + '</span>' +
      '<span class="bd-t">' + esc(t.slice(i + add.length)) + '</span>';
  }

  function startBupTimer() {
    stopBupTimer();
    if (!Drill || Drill.mode !== 'buildup') return;
    Drill.phase = 'count';
    Drill.remain = 10;
    Drill.elapsed = 0;
    paintBupTimer();
    Drill.interval = setInterval(function () {
      if (!Drill || Drill.mode !== 'buildup' || Drill.paused) return;
      if (Drill.phase === 'count') {
        Drill.remain = Math.round((Drill.remain - 0.1) * 10) / 10;
        if (Drill.remain <= 0) { Drill.phase = 'speak'; Drill.elapsed = 0; Sound.tap(); }
      } else {
        Drill.elapsed = Math.round((Drill.elapsed + 0.1) * 10) / 10;
      }
      paintBupTimer();
    }, 100);
  }

  function stopBupTimer() {
    if (Drill && Drill.interval) { clearInterval(Drill.interval); Drill.interval = null; }
  }

  function paintBupTimer() {
    if (!Drill || Drill.mode !== 'buildup') return;
    var ring = $('#bdRing'), num = $('#bdCount'), line = $('#bdHintline');
    var pct = Drill.phase === 'count'
      ? Math.max(0, Math.min(100, (Drill.remain / 10) * 100))
      : Math.max(0, Math.min(100, (Drill.elapsed / 10) * 100));
    if (ring) {
      ring.style.setProperty('--p', String(pct));
      ring.classList.toggle('over', Drill.phase === 'speak' && Drill.elapsed >= 10);
    }
    if (num) num.textContent = Drill.phase === 'count' ? String(Math.max(0, Math.ceil(Drill.remain))) : Drill.elapsed.toFixed(1);
    if (line) line.textContent = Drill.phase === 'count'
      ? '지금 바로 이 문장을 말해 보세요'
      : (Drill.elapsed >= 10 ? '10초가 지났어요 · 그래도 끝까지 말해 보세요' : '말하는 중이에요');
  }

  function renderBuildupPlay() {
    var set = bupSet(Drill.setId);
    var st = bupStep();
    if (!set || !st) { Drill.view = 'list'; return renderBuildupList(); }
    var total = Drill.steps.length;
    var stepNo = Drill.onlyFinal ? set.steps.length : Drill.idx + 1;
    drillHeader('🥝 문장 빌드업', set.emoji + ' ' + set.title + ' · ' + stepNo + '/' + set.steps.length + '단계', patternDots(total, Drill.idx));

    var h = '<div class="bd-stage">';
    h += '<div class="bd-scene"><span class="bd-scene-k">📸 상황 그림</span><b>' + esc(st.image) + '</b></div>';
    h += '<div class="bd-card">';
    h += '<div class="pd-card-top"><span class="pd-kicker">' + (st.add ? '덩어리 하나 붙이기' : '① 기본 뼈대') + '</span>' +
      starBtnHtml({ en: st.en, ko: st.ko, pron: '', src: '문장 빌드업' }) + '</div>';
    h += '<div class="bd-frame">' + bupBlockHtml(st.en, st.add) + '</div>';
    h += '<div class="bd-ko">' + esc(st.ko) + '</div>';
    h += '</div>';
    if (st.add) {
      h += '<div class="bd-addrow"><span class="bd-plus">+</span><span class="bd-chip">' + esc(st.add) + '</span><span class="bd-hint">이 덩어리가 새로 붙었어요</span></div>';
    }
    h += '<div class="bd-note">💡 ' + esc(st.note) + '</div>';
    h += '<div class="bd-timer"><div class="wu-ring" id="bdRing" style="--p:100"><div><b id="bdCount">10</b><small>초</small></div></div>' +
      '<p class="bd-hintline" id="bdHintline">지금 바로 이 문장을 말해 보세요</p></div>';
    h += '<div class="pd-listen">' + playBtnHtml(st.en, 1, '🔊 원어민 발음') + playBtnHtml(st.en, 0.72, '🐢 천천히') +
      '<button class="btn btn-ghost btn-sm" id="bdMic">' + (SR ? '🎤 말해 보기' : '🎤 마이크 미지원') + '</button></div>';
    h += '</div>';
    $('#drillBody').innerHTML = h;

    var last = Drill.idx >= total - 1;
    var f = '<div class="drill-foot-inner"><div class="drill-btn-row">';
    f += '<button class="btn btn-ghost btn-sm" id="bdAgain">🔄 10초 다시</button>';
    if (st.add) f += '<button class="btn btn-ghost btn-sm" id="bdPrev">↩︎ 이전 단계</button>';
    f += '</div><button class="btn btn-primary btn-block" id="drillPrimary">' + (last ? '✓ 완성! 세트 마치기' : '✓ 말했어요 · 다음 단계') + '</button></div>';
    $('#drillFoot').innerHTML = f;

    $('#bdMic').addEventListener('click', function () { bupMic(st); });
    $('#bdAgain').addEventListener('click', startBupTimer);
    var prev = $('#bdPrev');
    if (prev) prev.addEventListener('click', function () { if (Drill.idx > 0) { Drill.idx--; renderDrill(); startBupTimer(); } });
    $('#drillPrimary').addEventListener('click', function () {
      if (last) { finishBuildup(); return; }
      Drill.idx++;
      renderDrill();
      startBupTimer();
    });
    paintBupTimer();
  }

  function bupMic(st) {
    if (!SR) { toast('이 브라우저는 마이크 인식을 지원하지 않아요. 소리 내어 읽어 보세요.'); return; }
    TTS.stop();
    toast('듣고 있어요... 영어로 말해 보세요.');
    listenOnce(function (text) {
      var score = similarity(text, st.en);
      toast('🎤 ' + score + '% · ' + (score >= 70 ? '아주 좋아요!' : '조금 더 또박또박 말해 보세요.'));
      if (score >= 70) Sound.correct();
    }, function () { toast('잘 듣지 못했어요. 다시 시도해 주세요.'); }, function () { });
  }

  function finishBuildup() {
    var k = kiwiStats();
    var rec = k.buildup[Drill.setId] || { done: false, times: 0 };
    rec.done = true;
    rec.times = (rec.times || 0) + 1;
    rec.lastAt = Date.now();
    k.buildup[Drill.setId] = rec;
    saveState();
    stopBupTimer();
    awardXp(20);
    Sound.complete();
    Drill.view = 'done';
    renderDrill();
  }

  function renderBuildupDone() {
    var set = bupSet(Drill.setId);
    drillHeader('🥝 문장 빌드업', set.emoji + ' ' + set.title, '');
    var last = set.steps[set.steps.length - 1];
    var h = '<div class="drill-done">';
    h += '<div class="drill-done-emoji">🥝</div>';
    h += '<h2>4단계 완성!</h2>';
    h += '<p class="drill-lead">뼈대 하나에서 ' + set.steps.length + '번 길어졌어요. 이제 이 문장은 외운 문장이 아니라 만든 문장이에요.</p>';
    h += '<div class="bd-final">' + esc(last.en) + '<small>' + esc(last.ko) + '</small></div>';
    h += '<div class="drill-lines">';
    set.steps.forEach(function (st, i) {
      h += '<div class="drill-line"><div class="dl-body"><b>' + (i + 1) + '. ' + esc(st.en) + '</b><small>' + esc(st.ko) + '</small></div>';
      h += starBtnHtml({ en: st.en, ko: st.ko, pron: '', src: '문장 빌드업' });
      h += '</div>';
    });
    h += '</div></div>';
    $('#drillBody').innerHTML = h;
    var f = '<div class="drill-foot-inner">';
    f += '<button class="btn btn-primary btn-block" id="bdSaveAll">★ 네 문장 표현집에 담기</button>';
    f += '<div class="drill-btn-row"><button class="btn btn-ghost btn-sm" id="bdFinal10">⏱ 완성 문장만 10초씩</button>';
    f += '<button class="btn btn-ghost btn-sm" id="bdAgain2">🔁 처음부터 다시</button>';
    f += '<button class="btn btn-ghost btn-sm" id="drillHome">홈으로</button></div></div>';
    $('#drillFoot').innerHTML = f;
    $('#bdSaveAll').addEventListener('click', function () {
      var n = 0;
      set.steps.forEach(function (st) {
        if (!isBookmarked(st.en)) { toggleBookmark({ en: st.en, ko: st.ko, pron: '', src: '문장 빌드업' }); n++; }
      });
      Sound.correct();
      toast(n ? '네 문장을 표현집에 담았어요 ★ 내일 첫 복습이 올라와요' : '이미 표현집에 담긴 문장이에요 ★');
      renderDrill();
    });
    $('#bdFinal10').addEventListener('click', function () { startBuildup(set.id, true); });
    $('#bdAgain2').addEventListener('click', function () { startBuildup(set.id, false); });
    $('#drillHome').addEventListener('click', closeDrill);
  }

  /* ---------- ② 뉘앙스 이미지 카드 ---------- */
  function renderNuanceDrill() {
    if (Drill.view === 'card') return renderNuanceCard();
    return renderNuanceList();
  }

  function renderNuanceList() {
    var k = kiwiStats();
    drillHeader('💡 뉘앙스 이미지', NUA.length + '장 · 그림으로 이해', '');
    var h = '<div class="drill-choose">';
    h += '<h2>외우지 말고 그림으로</h2>';
    h += '<p class="drill-lead">한국어 1:1 번역이 어긋나는 자리만 모았어요. 카드를 누르면 <b>그림 고르기 → 빈칸 → 조립 → 따라 말하기</b> 4문항 레슨이 열립니다.</p>';
    h += '<button class="btn btn-primary btn-block" data-kq-next="nua" style="margin:0 0 12px">🎮 레슨으로 풀기 · ' + kiwiDoneCount('nua') + '/' + NUA.length + '</button>';
    NUA.forEach(function (c, i) {
      var lid = 'kwn-' + c.id;
      var on = kiwiLessonDone(lid);
      h += '<div class="kq-item">';
      h += '<button class="pat-card nua-card" data-kq="' + esc(lid) + '">';
      h += '<span class="pat-emoji">' + c.emoji + '</span>';
      h += '<span class="pat-body"><b class="pat-frame">' + (i + 1) + '. ' + esc(c.title) + '</b><small>' + esc(c.a.en) + ' ↔ ' + esc(c.b.en) + '</small></span>';
      h += '<span class="pat-meta' + (on ? ' done' : '') + '">' + (on ? '⭐ 완료' : '레슨') + '</span>';
      h += '</button>';
      h += '<button class="kq-view" data-nua="' + esc(c.id) + '" aria-label="이 카드를 크게 보며 읽기">📖</button>';
      h += '</div>';
    });
    h += '<p class="drill-note">💡 말문이 막힐 때 떠올릴 그림을 하나씩만 정해 두세요. 📖은 두 표현을 크게 보며 읽는 화면이에요.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    $('#drillFoot').innerHTML = '';
    $$('[data-nua]', $('#drillBody')).forEach(function (b) {
      b.addEventListener('click', function () {
        Drill.view = 'card';
        NUA.forEach(function (c, i) { if (c.id === b.getAttribute('data-nua')) Drill.idx = i; });
        renderDrill();
      });
    });
  }

  function renderNuanceCard() {
    var c = NUA[Drill.idx];
    if (!c) { Drill.view = 'list'; return renderNuanceList(); }
    var k = kiwiStats();
    k.nuance[c.id] = true;
    saveState();
    drillHeader('💡 뉘앙스 이미지', (Drill.idx + 1) + '/' + NUA.length + ' · ' + c.title, patternDots(NUA.length, Drill.idx));
    var h = '<div class="nu-stage">';
    h += '<h2 class="nu-title">' + c.emoji + ' ' + esc(c.title) + '</h2>';
    [['a', c.a, 'A'], ['b', c.b, 'B']].forEach(function (row) {
      var d = row[1];
      h += '<div class="nu-block ' + row[0] + '">';
      h += '<div class="nu-top"><span class="nu-tag">' + row[2] + '</span>' + starBtnHtml({ en: d.en, ko: d.ko, pron: '', src: '뉘앙스 이미지' }) + '</div>';
      h += '<div class="nu-en">' + esc(d.en) + '</div>';
      h += '<div class="nu-ko">' + esc(d.ko) + '</div>';
      h += '<div class="nu-img">📸 ' + esc(d.image) + '</div>';
      h += '<div class="nu-note">' + esc(d.note) + '</div>';
      h += '<div class="pd-listen">' + playBtnHtml(d.en, 1, '🔊 듣기') + playBtnHtml(d.en, 0.72, '🐢 천천히') + '</div>';
      h += '</div>';
    });
    h += '<div class="nu-tip">🎯 ' + esc(c.tip) + '</div>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    var f = '<div class="drill-foot-inner"><div class="drill-btn-row">';
    f += '<button class="btn btn-ghost btn-sm" id="nuPrev"' + (Drill.idx === 0 ? ' disabled' : '') + '>← 이전 카드</button>';
    f += '<button class="btn btn-ghost btn-sm" id="nuList">카드 목록</button>';
    f += '</div><button class="btn btn-primary btn-block" id="drillPrimary">' + (Drill.idx >= NUA.length - 1 ? '✓ 마지막 카드예요' : '다음 카드 →') + '</button></div>';
    $('#drillFoot').innerHTML = f;
    $('#nuPrev').addEventListener('click', function () { if (Drill.idx > 0) { Drill.idx--; renderDrill(); } });
    $('#nuList').addEventListener('click', function () { Drill.view = 'list'; renderDrill(); });
    $('#drillPrimary').addEventListener('click', function () {
      if (Drill.idx >= NUA.length - 1) { awardXp(5); Sound.complete(); toast('뉘앙스 카드를 모두 봤어요 💡'); Drill.view = 'list'; renderDrill(); return; }
      Drill.idx++;
      renderDrill();
    });
  }

  /* ---------- ③ 1분 혼잣말 ---------- */
  function renderSelftalk() {
    if (Drill.view === 'run') return renderSelftalkRun();
    var k = kiwiStats();
    drillHeader('🗣 1분 혼잣말', '혼자 한국어 하듯 영어로', '');
    var h = '<div class="drill-choose">';
    h += '<h2>말할 상대가 없어도 됩니다</h2>';
    h += '<p class="drill-lead">지금 하는 일, 곧 할 일, 지금 드는 느낌을 영어로 한 문장씩. 장면 다섯 개를 돌면 1분이 채워져요.</p>';
    h += '<div class="st-rules">';
    (SELF.rules || []).forEach(function (r) { h += '<div class="st-rule">✓ ' + esc(r) + '</div>'; });
    h += '</div>';
    h += '<div class="st-steps">';
    (SELF.steps || []).forEach(function (s) {
      h += '<div class="st-card"><div class="st-head"><span class="st-emoji">' + s.emoji + '</span><div><b>' + esc(s.when) + '</b><small>' + esc(s.frame) + '</small></div></div>';
      h += '<div class="st-ex">' + esc(s.ex) + '</div><div class="st-ko">' + esc(s.ko) + '</div>';
      h += '<div class="st-tip">' + esc(s.tip) + '</div>';
      h += '<div class="pd-listen">' + playBtnHtml(s.ex, 1, '🔊 듣기') + starBtnHtml({ en: s.ex, ko: s.ko, pron: '', src: '1분 혼잣말' }) + '</div></div>';
    });
    h += '</div>';
    h += '<p class="drill-note">지금까지 ' + (k.talk.runs || 0) + '번 돌았어요. 1분 타이머로 바로 해 보세요.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    var f = '<div class="drill-foot-inner"><button class="btn btn-primary btn-block" id="stStart">⏱ 1분 혼잣말 시작</button></div>';
    $('#drillFoot').innerHTML = f;
    $('#stStart').addEventListener('click', startSelftalkRun);
  }

  function startSelftalkRun() {
    Drill.view = 'run';
    Drill.left = 60;
    Drill.tIdx = 0;
    Drill.count = 0;
    renderDrill();
    startTalkTimer();
  }

  function startTalkTimer() {
    stopTalkTimer();
    if (!Drill || Drill.mode !== 'selftalk') return;
    Drill.interval = setInterval(function () {
      if (!Drill || Drill.mode !== 'selftalk' || Drill.view !== 'run') return;
      Drill.left = Math.max(0, Drill.left - 1);
      Drill.count = 60 - Drill.left;
      var next = Math.min((SELF.steps || []).length - 1, Math.floor(Drill.count / 12));
      var changed = next !== Drill.tIdx;
      Drill.tIdx = next;
      paintTalkTimer();
      if (changed) paintTalkScene();
      if (Drill.left <= 0) finishSelftalkRun();
    }, 1000);
  }

  function stopTalkTimer() {
    if (Drill && Drill.interval) { clearInterval(Drill.interval); Drill.interval = null; }
  }

  function paintTalkTimer() {
    if (!Drill || Drill.mode !== 'selftalk') return;
    var el = $('#stClock'), ring = $('#stRing');
    if (el) el.textContent = fmtClock(Drill.left);
    if (ring) ring.style.setProperty('--p', String(Math.max(0, Math.min(100, (Drill.left / 60) * 100))));
  }

  function paintTalkScene() {
    var box = $('#stScene');
    if (!box) return;
    var s = (SELF.steps || [])[Drill.tIdx];
    if (!s) return;
    box.innerHTML = '<div class="st-head"><span class="st-emoji">' + s.emoji + '</span><div><b>' + esc(s.when) + '</b><small>' + esc(s.frame) + '</small></div></div>' +
      '<div class="st-ex">' + esc(s.ex) + '</div><div class="st-tip">' + esc(s.tip) + '</div>' +
      '<div class="pd-listen">' + playBtnHtml(s.ex, 1, '🔊 듣기') + '</div>';
  }

  function renderSelftalkRun() {
    var s = (SELF.steps || [])[Drill.tIdx] || { when: '', frame: '', ex: '', tip: '', emoji: '🗣' };
    drillHeader('🗣 1분 혼잣말', '멈추지 말고 계속', '');
    var h = '<div class="st-run">';
    h += '<div class="wu-ring" id="stRing" style="--p:100"><div><b id="stClock">01:00</b><small>남은 시간</small></div></div>';
    h += '<p class="bd-hintline">지금 하는 일을 그대로 영어로. 막히면 쉬운 단어로 바꿔서 이어 가세요.</p>';
    h += '<div class="st-card" id="stScene"><div class="st-head"><span class="st-emoji">' + s.emoji + '</span><div><b>' + esc(s.when) + '</b><small>' + esc(s.frame) + '</small></div></div>' +
      '<div class="st-ex">' + esc(s.ex) + '</div><div class="st-tip">' + esc(s.tip) + '</div>' +
      '<div class="pd-listen">' + playBtnHtml(s.ex, 1, '🔊 듣기') + '</div></div>';
    h += '<p class="drill-note">12초마다 장면이 바뀝니다. 끝나면 30초만 녹음해 들어 보세요.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    var f = '<div class="drill-foot-inner"><div class="drill-btn-row">';
    f += '<button class="btn btn-ghost btn-sm" id="stStop">⏹ 그만하기</button>';
    f += '<button class="btn btn-ghost btn-sm" id="stNext">다음 장면 →</button></div>';
    f += '<button class="btn btn-primary btn-block" id="drillPrimary">✓ 1분 끝냈어요</button></div>';
    $('#drillFoot').innerHTML = f;
    $('#stStop').addEventListener('click', function () { stopTalkTimer(); Drill.view = 'list'; renderDrill(); });
    $('#stNext').addEventListener('click', function () {
      Drill.tIdx = Math.min((SELF.steps || []).length - 1, Drill.tIdx + 1);
      paintTalkScene();
    });
    $('#drillPrimary').addEventListener('click', finishSelftalkRun);
    paintTalkTimer();
  }

  function finishSelftalkRun() {
    stopTalkTimer();
    var k = kiwiStats();
    k.talk.runs = (k.talk.runs || 0) + 1;
    k.talk.lastAt = Date.now();
    saveState();
    awardXp(10);
    Sound.complete();
    Drill.view = 'list';
    renderDrill();
    toast('1분 혼잣말 완료 🗣 말한 문장이 오늘의 표현이 됩니다');
  }

  /* ---------- ④ 72문장 · 핑퐁 대화 ---------- */
  function renderK72() {
    if (Drill.view === 'theme') return renderK72Theme();
    var k = kiwiStats();
    var all = k72All();
    drillHeader('🎬 72문장 & 핑퐁', all.length + '문장 · ' + K72.length + '주제', '');
    var h = '<div class="drill-choose">';
    h += '<h2>매일 쓰는 ' + all.length + '문장</h2>';
    h += '<p class="drill-lead">영어 키위새의 <b>원어민이 매일 쓰는 72문장</b>을 주제별로 담았어요. 문장을 듣고 ★로 담은 뒤, 그 주제로 <b>핑퐁 대화</b>를 해 보세요.</p>';
    K72.forEach(function (t) {
      var rec = k.dlg[t.id];
      h += '<button class="pat-card k72-card" data-k72="' + esc(t.id) + '">';
      h += '<span class="pat-emoji">' + t.emoji + '</span>';
      h += '<span class="pat-body"><b class="pat-frame">' + esc(t.title) + '</b><small>' + esc(t.desc) + '</small></span>';
      h += '<span class="pat-meta' + (rec && rec.done ? ' done' : '') + '">' +
        (rec && rec.done ? '대화 완료' : kiwiLessonDone('kwk-' + t.id) ? '⭐ 레슨 완료' : '레슨 + ' + t.items.length + '문장') + '</span>';
      h += '</button>';
    });
    h += '<p class="drill-note">💡 문장을 눌러도 소리가 나요. 외우지 말고 한 문장씩 입에 붙여 보세요.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    $('#drillFoot').innerHTML = '';
    $$('[data-k72]', $('#drillBody')).forEach(function (b) {
      b.addEventListener('click', function () {
        Drill.themeId = b.getAttribute('data-k72');
        Drill.view = 'theme';
        renderDrill();
      });
    });
  }

  function renderK72Theme() {
    var t = k72Theme(Drill.themeId);
    if (!t) { Drill.view = 'list'; return renderK72(); }
    drillHeader('🎬 ' + t.emoji + ' ' + t.title, t.items.length + '문장', '');
    var h = '<div class="k72-list">';
    h += '<p class="drill-lead">' + esc(t.desc) + '</p>';
    t.items.forEach(function (it) {
      h += '<div class="k72-row">';
      h += '<span class="k72-num">' + it.n + '</span>';
      h += '<div class="k72-body"><b>' + esc(it.en) + '</b><small>' + esc(it.ko) + '</small><em>' + esc(it.tip) + '</em></div>';
      h += starBtnHtml({ en: it.en, ko: it.ko, pron: '', src: '72문장' });
      h += '<button class="icon-btn dl-play" data-say="' + esc(encodeURIComponent(it.en)) + '" data-rate="1" aria-label="듣기">🔊</button>';
      h += '</div>';
    });
    h += '<p class="drill-note">영상 위치: ' + esc(t.items[0].time) + ' ~ ' + esc(t.items[t.items.length - 1].time) + ' · 원문은 유튜브 영어 키위새 영상에서 확인할 수 있어요.</p>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    var f = '<div class="drill-foot-inner"><button class="btn btn-primary btn-block" id="kqLesson">🎮 이 주제 레슨 ' + (kiwiLessonDone('kwk-' + t.id) ? '다시 풀기' : '시작') + '</button>';
    f += '<button class="btn btn-sky btn-block" id="kdStart">🎬 이 주제로 핑퐁 대화</button>';
    f += '<div class="drill-btn-row"><button class="btn btn-ghost btn-sm" id="k72Mission">📋 전화 미션 복사</button>' +
      issueLinkHtml(kiwiMission(t), 'btn-ghost btn-sm', '📌 이슈로 보내기') + '</div>';
    f += '<div class="drill-btn-row"><button class="btn btn-ghost btn-sm" id="k72Back">← 주제 목록</button>' +
      '<button class="btn btn-ghost btn-sm" id="drillHome">홈으로</button></div></div>';
    $('#drillFoot').innerHTML = f;
    $('#kqLesson').addEventListener('click', function () { startKiwiLesson('kwk-' + t.id); });
    $('#kdStart').addEventListener('click', function () { startKdlg(t.id); });
    $('#k72Mission').addEventListener('click', function () {
      var m = kiwiMission(t);
      copyText(m.text).then(function (ok) {
        toast(ok ? '통화 미션을 복사했어요. AI 비서에게 붙여넣고 지금 전화 걸어 달라고 해 보세요!' : '복사에 실패했어요.');
      });
    });
    $('#k72Back').addEventListener('click', function () { Drill.view = 'list'; renderDrill(); });
    $('#drillHome').addEventListener('click', closeDrill);
  }

  function kiwiMission(theme) {
    var role = K72_ROLES[theme.id] || { role: '친구', note: '편하게 영어로 수다 떠는 친구', opener: theme.items[0].them.en };
    var phrases = theme.items.slice(0, 8).map(function (it) { return { en: it.en, ko: it.ko }; });
    var label = '키위새 72문장 · ' + theme.title;
    var L = [];
    L.push('📞 오늘의 통화 미션 · Daily Lingo');
    L.push('');
    L.push('■ 주제');
    L.push(label + ' (' + theme.items.length + '문장 중 ' + phrases.length + '개)');
    L.push('');
    L.push('■ 네 역할');
    L.push(role.role + ' — ' + role.note);
    L.push('첫마디 예시: "' + role.opener + '"');
    L.push('');
    L.push('■ 진행 규칙 (영어 초급 맞춤)');
    L.push('- 말하는 속도는 아주 천천히, 또박또박 (평소의 70% 정도). 한 문장은 8단어 이내로.');
    L.push('- 한 번에 질문은 하나만. 내가 대답할 틈을 10초 이상 주세요.');
    L.push('- 내가 못 알아들으면 같은 말을 더 천천히 한 번만 다시 해 주세요.');
    L.push('- 한국어 설명 대신 더 쉬운 영어 단어로 바꿔서 다시 말해 주세요.');
    L.push('- 내가 대답하면 짧게 반응해 주고, 자연스럽게 다음 질문으로 이어 주세요. 통화는 3분 정도.');
    L.push('');
    L.push('■ 이번 통화에서 내가 꼭 써 볼 표현');
    phrases.forEach(function (p, i) { L.push((i + 1) + '. "' + p.en + '" — ' + p.ko); });
    L.push('');
    L.push('■ 요청');
    L.push('네가 먼저 나한테 전화를 걸어 위 역할과 첫마디로 시작해 주세요.');
    L.push('지금 나한테 전화 걸어서 이 주제로 3분 회화 연습하자! 통화 끝나면 내가 막힌 표현 3개로 Daily Lingo 맞춤 레슨 JSON도 만들어 줘.');
    return {
      text: L.join('\n'), label: label, role: role.role, roleNote: role.note, opener: role.opener,
      phrases: phrases, weak: [], phraseCount: phrases.length, weakCount: 0,
      topicId: 'K72:' + theme.id,
    };
  }

  function kdlgOptions(t, item) {
    var others = t.items.filter(function (x) { return x !== item; }).map(function (x) { return x.en; });
    return shuffle(shuffle(others).slice(0, 2).concat([item.en]));
  }

  function startKdlg(themeId) {
    clearDrillTimers();
    var t = k72Theme(themeId);
    if (!t) return;
    Drill = { mode: 'kdlg', view: 'play', themeId: themeId, idx: 0, log: [], score: 0, tries: 0, hint: '', options: null, optIdx: -1, timers: [], interval: null };
    renderDrill();
    Drill.timers.push(setTimeout(function () {
      if (Drill && Drill.mode === 'kdlg' && t.items[0] && TTS.ready) TTS.speak(t.items[0].them.en, 0.95);
    }, 260));
  }

  function kdlgLater(fn, ms) {
    if (!Drill || !Drill.timers) return;
    Drill.timers.push(setTimeout(fn, ms || 600));
  }

  function renderKdlg() {
    if (Drill.view === 'done') return renderKdlgDone();
    return renderKdlgPlay();
  }

  function renderKdlgPlay() {
    var t = k72Theme(Drill.themeId);
    if (!t) { Drill.view = 'list'; return renderK72(); }
    var item = t.items[Drill.idx];
    if (!item) { finishKdlg(); return; }
    if (!Drill.options || Drill.optIdx !== Drill.idx) {
      Drill.options = kdlgOptions(t, item);
      Drill.optIdx = Drill.idx;
    }
    drillHeader('🎬 ' + t.emoji + ' ' + t.title, '내 차례 ' + (Drill.idx + 1) + '/' + t.items.length, patternDots(t.items.length, Drill.idx));

    var h = '<div class="sc-bar"><span class="sc-place">📍 ' + t.emoji + ' ' + esc(t.title) + '</span>' +
      '<button class="sc-auto on" id="kdReplay">🔈 다시 듣기</button></div>';
    h += '<div class="sc-chat" id="scChat">';
    Drill.log.forEach(function (p) {
      h += '<div class="bubble-row them"><div class="bubble-av">🙂</div><div class="bubble-col"><div class="bubble them">' + esc(p.them) + '</div>' +
        '<div class="bubble-ko">' + esc(p.themKo) + '</div></div></div>';
      h += '<div class="bubble-row me"><div class="bubble-col"><div class="bubble me">' + esc(p.en) + '</div>' +
        '<div class="bubble-tools"><button class="mini" data-say="' + esc(encodeURIComponent(p.en)) + '" data-rate="1" aria-label="다시 듣기">🔊</button>' +
        starBtnHtml({ en: p.en, ko: p.ko, pron: '', src: '72문장' }) + '</div></div></div>';
    });
    h += '<div class="bubble-row them"><div class="bubble-av">🙂</div><div class="bubble-col"><div class="bubble them">' + esc(item.them.en) + '</div>' +
      '<div class="bubble-ko">' + esc(item.them.ko) + '</div><div class="bubble-tools">' +
      '<button class="mini" data-say="' + esc(encodeURIComponent(item.them.en)) + '" data-rate="0.95" aria-label="다시 듣기">🔊</button></div></div></div>';
    h += '<div class="sc-typing"><span class="dot"></span><span class="dot"></span><span class="dot"></span> 내 차례예요</div>';
    h += '</div>';
    $('#drillBody').innerHTML = h;
    var chat = $('#scChat');
    if (chat) chat.scrollTop = chat.scrollHeight;

    var f = '<div class="drill-foot-inner sc-foot">';
    f += '<div class="sc-cue">🗣 ' + esc(item.ko) + ' — 이 뜻이 되도록 받아치세요.</div>';
    if (Drill.hint) f += '<div class="sc-hint">' + esc(Drill.hint) + '</div>';
    f += '<div class="sc-opts">';
    Drill.options.forEach(function (o, i) { f += '<button class="sc-opt" data-kd-opt="' + i + '">' + esc(o) + '</button>'; });
    f += '</div>';
    f += '<div class="drill-btn-row"><button class="btn btn-ghost btn-sm" id="kdMic">' + (SR ? '🎤 직접 말하기' : '🎤 마이크 미지원') + '</button>' +
      '<button class="btn btn-ghost btn-sm" id="kdSkip">건너뛰기</button></div></div>';
    $('#drillFoot').innerHTML = f;

    $('#kdReplay').addEventListener('click', function () { TTS.speak(item.them.en, 0.95); });
    $$('[data-kd-opt]', $('#drillFoot')).forEach(function (b) {
      b.addEventListener('click', function () {
        var en = Drill.options[parseInt(b.getAttribute('data-kd-opt'), 10)];
        kdlgAnswer(en);
      });
    });
    $('#kdMic').addEventListener('click', function () { kdlgMic(item); });
    $('#kdSkip').addEventListener('click', function () { kdlgAdvance(false); });
  }

  function kdlgAnswer(en) {
    var t = k72Theme(Drill.themeId);
    var item = t.items[Drill.idx];
    Drill.tries++;
    if (en !== item.en) {
      Drill.hint = '😅 이 상황의 대답이 아니에요. 뜻을 보고 다시 골라 보세요.';
      Sound.wrong();
      renderDrill();
      return;
    }
    Drill.log.push({ en: item.en, ko: item.ko, them: item.them.en, themKo: item.them.ko });
    Drill.score++;
    Drill.hint = '';
    Sound.correct();
    TTS.speak(item.en, 1);
    kdlgAdvance(true);
  }

  function kdlgAdvance(correct) {
    if (!Drill || Drill.mode !== 'kdlg') return;
    Drill.idx++;
    Drill.options = null;
    Drill.optIdx = -1;
    var t = k72Theme(Drill.themeId);
    if (!t || Drill.idx >= t.items.length) { finishKdlg(); return; }
    renderDrill();
    var next = t.items[Drill.idx];
    kdlgLater(function () { if (next && TTS.ready) TTS.speak(next.them.en, 0.95); }, 420);
  }

  function kdlgMic(item) {
    if (!SR) { toast('이 브라우저는 마이크 인식을 지원하지 않아요. 보기를 골라 주세요.'); return; }
    TTS.stop();
    toast('듣고 있어요... 영어로 말해 보세요.');
    listenOnce(function (text) {
      var score = similarity(text, item.en);
      if (score >= 60) {
        Drill.log.push({ en: item.en, ko: item.ko, them: item.them.en, themKo: item.them.ko });
        Drill.score++;
        Drill.hint = '';
        Sound.correct();
        kdlgAdvance(true);
      } else {
        Drill.hint = '🎤 인식: ' + text + ' (' + score + '%) · 이렇게 말해 보세요: ' + item.en;
        renderDrill();
      }
    }, function () {
      Drill.hint = '잘 듣지 못했어요. 다시 시도하거나 보기를 골라 주세요.';
      renderDrill();
    }, function () { });
  }

  function finishKdlg() {
    if (!Drill || Drill.mode !== 'kdlg' || Drill.view !== 'play') return;
    var k = kiwiStats();
    var rec = k.dlg[Drill.themeId] || { done: false, times: 0 };
    rec.done = true;
    rec.times = (rec.times || 0) + 1;
    rec.lastAt = Date.now();
    rec.score = Drill.score;
    k.dlg[Drill.themeId] = rec;
    saveState();
    awardXp(20);
    Sound.complete();
    Drill.view = 'done';
    renderDrill();
  }

  function renderKdlgDone() {
    var t = k72Theme(Drill.themeId);
    var total = t.items.length;
    drillHeader('🎬 핑퐁 대화', t.emoji + ' ' + t.title, '');
    var h = '<div class="drill-done">';
    h += '<div class="drill-done-emoji">🎉</div>';
    h += '<h2>' + total + '문장 주고받기 완료!</h2>';
    h += '<p class="drill-lead">' + esc(t.title) + ' · ' + Drill.score + '문장을 내 말로 받아쳤어요. 같은 장면을 통화에서 만나도 이제 입이 먼저 움직여요.</p>';
    h += '<div class="drill-lines">';
    t.items.forEach(function (it) {
      h += '<div class="drill-line"><div class="dl-body"><b>' + esc(it.en) + '</b><small>' + esc(it.ko) + '</small></div>';
      h += starBtnHtml({ en: it.en, ko: it.ko, pron: '', src: '72문장' });
      h += '<button class="icon-btn dl-play" data-say="' + esc(encodeURIComponent(it.en)) + '" data-rate="1" aria-label="듣기">🔊</button>';
      h += '</div>';
    });
    h += '</div></div>';
    $('#drillBody').innerHTML = h;
    var f = '<div class="drill-foot-inner">';
    f += '<button class="btn btn-primary btn-block" id="kdSaveAll">★ 이 주제 문장 모두 담기</button>';
    f += '<div class="drill-btn-row"><button class="btn btn-ghost btn-sm" id="kdAgain">🔁 다시 하기</button>' +
      '<button class="btn btn-ghost btn-sm" id="kdMission">📋 전화 미션</button>' +
      '<button class="btn btn-ghost btn-sm" id="kdBack">다른 주제</button></div></div>';
    $('#drillFoot').innerHTML = f;
    $('#kdSaveAll').addEventListener('click', function () {
      var n = 0;
      t.items.forEach(function (it) {
        if (!isBookmarked(it.en)) { toggleBookmark({ en: it.en, ko: it.ko, pron: '', src: '72문장' }); n++; }
      });
      Sound.correct();
      toast(n ? n + '문장을 표현집에 담았어요 ★' : '이미 표현집에 담긴 문장이에요 ★');
      renderDrill();
    });
    $('#kdAgain').addEventListener('click', function () { startKdlg(t.id); });
    $('#kdMission').addEventListener('click', function () {
      copyText(kiwiMission(t).text).then(function (ok) { toast(ok ? '통화 미션을 복사했어요' : '복사에 실패했어요'); });
    });
    $('#kdBack').addEventListener('click', function () { Drill = { mode: 'k72', view: 'list', timers: [], interval: null }; renderDrill(); });
  }

  /* =========================================================
   * 15. global wiring
   * ======================================================= */
  function renderAll() {
    refreshHud();
    if (currentTab === 'home') renderHome();
    if (currentTab === 'review') renderReview();
    if (currentTab === 'shadow') renderShadow();
    if (currentTab === 'ai') renderAI();
  }

  $$('.tab').forEach(function (b) {
    b.addEventListener('click', function () { switchTab(b.getAttribute('data-tab')); });
  });
  $('#brandBtn').addEventListener('click', function () { switchTab('home'); });
  $('#soundBtn').addEventListener('click', function () {
    state.muted = !state.muted;
    saveState();
    refreshHud();
    Sound.init();
    if (!state.muted) Sound.click();
    toast(state.muted ? '효과음을 껐어요' : '효과음을 켰어요');
  });
  $('#settingsBtn').addEventListener('click', openSettings);

  /* 주제 선택 목록: 화면이 다시 그려져도 살아 있도록 문서 단위로 받습니다. */
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || !el.id) return;
    if (el.id === 'cpTopicSelect') {
      if (CallPrep) changeCallPrepTopic(el.value);
      return;
    }
    if (el.id === 'aiTopicSelect') {
      setMissionTopic(el.value);
      paintCallMissionCard();
    }
  });

  /* 주제 필터 칩·뽑기 버튼: 목록이 다시 그려져도 살아 있도록 문서 단위로 받습니다. */
  document.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-topic-filter]');
    if (chip) {
      e.preventDefault();
      setTopicFilter(chip.getAttribute('data-topic-prefix') || 'ai', chip.getAttribute('data-topic-filter') || 'all');
      return;
    }
    var roll = e.target.closest('[data-topic-roll]');
    if (roll) {
      e.preventDefault();
      rollTopicInFilter(roll.getAttribute('data-topic-roll') || 'ai');
    }
  });

  $('#screen-home').addEventListener('click', function (e) {
    var node = e.target.closest('[data-lesson]');
    if (node) {
      openLessonSheet(node.getAttribute('data-unit'), node.getAttribute('data-lesson'));
      return;
    }
    var cont = e.target.closest('[data-continue]');
    if (cont) {
      var cur = currentLesson();
      if (!cur) { toast('모든 레슨을 완료했어요 🏆'); return; }
      openLessonSheet(cur.unit.id, cur.lesson.id);
      return;
    }
    var go = e.target.closest('[data-goto]');
    if (go) { switchTab(go.getAttribute('data-goto')); return; }
    var wm = e.target.closest('[data-warmup]');
    if (wm) { openWarmup(); return; }
    var cs = e.target.closest('[data-call-start]');
    if (cs) { openCallPrep(null); return; }
  });
  $('#screen-review').addEventListener('click', function (e) {
    var go = e.target.closest('[data-goto]');
    if (go) switchTab(go.getAttribute('data-goto'));
  });

  $('#lessonClose').addEventListener('click', function () {
    if (Session && !window.confirm('레슨을 나가면 이번 진행은 저장되지 않아요. 나갈까요?')) return;
    closeLesson();
  });
  $('#warmupClose').addEventListener('click', closeWarmup);
  $('#callPrepClose').addEventListener('click', closeCallPrep);
  $('#drillClose').addEventListener('click', function () {
    if (Drill && Drill.mode === 'scenario' && Drill.view === 'play') { closeDrill(); return; }
    closeDrill();
  });
  $('#screen-shadow').addEventListener('click', function (e) {
    var wm = e.target.closest('[data-warmup]');
    if (wm) { openWarmup(); return; }
    var go = e.target.closest('[data-goto]');
    if (go) switchTab(go.getAttribute('data-goto'));
  });
  function closeLesson() {
    TTS.stop();
    Session = null;
    $('#lesson').classList.add('hidden');
    $('#result').classList.add('hidden');
    document.body.style.overflow = '';
    renderAll();
  }

  /* 문장 화면 공용: ★ 북마크 · 🔊 듣기 · 🗑 삭제 · 드릴 진입 */
  document.addEventListener('click', function (e) {
    var star = e.target.closest('[data-bm]');
    if (star) {
      e.preventDefault();
      e.stopPropagation();
      var payload = decodeBm(star.getAttribute('data-bm'));
      if (!payload) return;
      var on = toggleBookmark(payload);
      Sound.tap();
      syncStars(payload.en, on);
      toast(on ? '표현집에 담았어요 ★ · 내일 첫 복습이 올라와요' : '표현집에서 뺐어요');
      if (currentTab === 'review') renderReview();
      return;
    }
    var del = e.target.closest('[data-bm-del]');
    if (del) {
      e.preventDefault();
      removeSrsEntry(decodeURIComponent(del.getAttribute('data-bm-del')));
      toast('표현집에서 지웠어요');
      renderReview();
      return;
    }
    var say = e.target.closest('[data-say]');
    if (say) {
      e.preventDefault();
      TTS.speak(decodeURIComponent(say.getAttribute('data-say')), parseFloat(say.getAttribute('data-rate') || '1'));
      Sound.click();
      return;
    }
    var dv = e.target.closest('[data-drill]');
    if (dv) {
      e.preventDefault();
      openDrill(dv.getAttribute('data-drill'));
      return;
    }
    var kq = e.target.closest('[data-kq]');
    if (kq) {
      e.preventDefault();
      startKiwiLesson(kq.getAttribute('data-kq'));
      return;
    }
    var kqn = e.target.closest('[data-kq-next]');
    if (kqn) {
      e.preventDefault();
      var nx = kiwiNextIn(kqn.getAttribute('data-kq-next'));
      if (nx) startKiwiLesson(nx.id);
      return;
    }
    var iss = e.target.closest('#drill [data-call-issue]');
    if (iss) {
      toast('GitHub 이슈 화면이 열렸어요. [Create]를 누르면 시중이가 확인합니다.');
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (!$('#drill').classList.contains('hidden')) {
      if (e.key === 'Enter') {
        var dp = $('#drillPrimary');
        if (dp && !dp.disabled) { e.preventDefault(); dp.click(); }
      }
      return;
    }
    if (!$('#warmup').classList.contains('hidden') && Warmup) {
      if (e.key === ' ' || e.key === 'Spacebar') {
        if (Warmup.phase === 'count') { e.preventDefault(); Warmup.paused = !Warmup.paused; renderWarmup(); }
        return;
      }
      if (e.key === 'Enter') { e.preventDefault(); nextWarmupItem(); return; }
    }
    if (e.key !== 'Enter') return;
    if (!$('#result').classList.contains('hidden')) {
      var rh = $('#resultHome');
      if (rh) { e.preventDefault(); rh.click(); }
      return;
    }
    if ($('#lesson').classList.contains('hidden')) return;
    var btn = $('#checkBtn');
    if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
  });

  document.addEventListener('click', function () { Sound.init(); }, { once: true });

  /* =========================================================
   * 14. boot
   * ======================================================= */
  renderAll();
  // 첫 진입 시 오늘 기록 보장
  ensureDay();
  saveState();

  // 테스트/자동화에서 상태를 확인할 수 있게 (읽기 전용 참조)
  window.DL = {
    getState: function () { return state; },
    getSession: function () { return Session; },
    getWarmup: function () { return Warmup; },
    getCallPrep: function () { return CallPrep; },
    units: allUnits,
    validate: validateUnitInput,
    similarity: similarity,
    buildReport: buildReport,
    buildCallMission: buildCallMission,
    copyCallMission: copyCallMission,
    getLastCopied: function () { return lastCopied; },
    openLesson: function (u, l) { openLessonSheet(u, l); },
    openWarmup: openWarmup,
    openCallPrep: openCallPrep,
    closeCallPrep: closeCallPrep,
    finishCallPrep: finishCallPrep,
    buildIssueMission: buildIssueMission,
    issueUrl: issueUrl,
    closeWarmup: closeWarmup,
    openDrill: openDrill,
    closeDrill: closeDrill,
    getDrill: function () { return Drill; },
    patterns: PATTERNS,
    linking: LINKING,
    scenarios: SCENARIOS,
    buildup: BUP,
    nuance: NUA,
    selftalk: SELF,
    kiwi72: K72,
    kiwiMission: kiwiMission,
    kiwiLessons: function () { return KLESSONS; },
    buttonupLessons: function () { return BU_LESSONS; },
    buttonupUnits: function () { return BU_UNITS; },
    buttonupMission: buMission,
    popLessons: function () { return POP_LESSONS; },
    popUnits: function () { return POP_UNITS; },
    popMission: popMission,
    startKiwiLesson: startKiwiLesson,
    kiwiDone: kiwiDoneCount,
    dueList: dueList,
    dueCount: dueCount,
    bookmarkList: bookmarkList,
    srsEntries: srsEntries,
    toggleBookmark: toggleBookmark,
    registerSrs: registerSrs,
    startSrsSession: startSrsSession,
    version: APP_VERSION,
    missionTopics: missionTopicList,
    missionTopicById: missionTopicById,
    currentMissionTopic: currentMissionTopic,
    currentCallMission: currentCallMission,
    rollMissionTopic: rollMissionTopic,
    markMissionUsed: markMissionUsed,
    setMissionTopic: setMissionTopic,
  };
})();
