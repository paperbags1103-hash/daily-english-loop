/* Daily Lingo v3 — 시중이와 나눈 영어 대화만 모아 둔 복습 앱
 * · 홈: 날짜 최신순 대화 유닛 카드 + 문장·해설 노트
 * · 복습: 오답 SRS · 표현집
 * · 섀도잉: 내가 한 문장만 듣고 따라 말하기
 * · 기록: 오늘 학습 기록·복사
 * localStorage 기반 · GitHub Pages 정적 배포
 */
(function () {
  'use strict';

  var APP_VERSION = '3.4.43';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* =========================================================
   * 0. utils
   * ======================================================= */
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
  function dayLabel(dateStr) {
    var p = String(dateStr || '').split('-');
    if (p.length !== 3) return '';
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return (+p[1]) + '월 ' + (+p[2]) + '일 · ' + WEEK[d.getDay()];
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

  /* 직접 쓰기(type) 채점용 — 철자는 살리고, 대소문자·공백·문장부호(, . ! ? ; :)는 무시한다
     예: 'no not yet' == 'No, not yet.'  (중간 쉼표가 없어도 정답) */
  function normTyped(s) {
    var t = String(s == null ? '' : s);
    t = t.replace(/[\u2018\u2019\u02BC\u00B4`]/g, "'").replace(/[\u201C\u201D\u00AB\u00BB]/g, '"');
    t = t.replace(/[\u2013\u2014]/g, '-');
    t = t.replace(/\s+/g, ' ').trim();
    t = t.replace(/[,;:]/g, ' ');   /* 중간 쉼표는 띄어쓰기로 — 'No, not yet' → 'no not yet' */
    t = t.replace(/[.!?]/g, '');    /* 마침표·물음표·느낌표는 빼고 비교 — 'No, not yet.' → 'no not yet' */
    t = t.replace(/\s+/g, ' ').trim();
    return t.toLowerCase();
  }
  /* 말할 때 자주 쓰는 구어 줄임말 — 같은 뜻이면 정답으로 인정한다
     I'm going to ~ ↔ I'm gonna ~ · want to ↔ wanna · have to ↔ gotta
     'Going to bed makes me feel relaxed.'(잠자리에 드는 것)처럼 be동사 없이 쓰인 going to는
     줄임말로 바꿀 수 없으니 바꾸지 않는다. 문항에 noCasual: true를 주면 줄임말을 인정하지 않는다. */
  function casualForms(s) {
    var out = [];
    var x = String(s == null ? '' : s);
    var g = x.replace(/\b(am|is|are|was|were|'m|'re|'s|im)\s+(not\s+)?going to\b/gi, '$1 $2gonna');
    if (g !== x) out.push(g);
    var w = x.replace(/\bwant to\b/gi, 'wanna');
    if (w !== x) out.push(w);
    var h = x.replace(/\bhave to\b/gi, 'gotta');
    if (h !== x) out.push(h);
    return out;
  }
  /* 축약형 ↔ 비축약형 정준형 — 비교할 때만 쓴다(화면에 보여 주는 정답 문장은 그대로).
     I'm from Korea. == I am from Korea. · I don't do anything. == I do not do anything.
     · I won't go. == I will not go. · I can't sleep. == I cannot sleep. == I can not sleep.
     · I'm not gonna do anything. == I am not going to do anything.
     토큰(단어) 단위로만 바꾸므로 did/didn't·have/had 같은 문법 차이는 넘지 않는다.
     (I didn't had breakfast yet. != I have not had breakfast yet.) */
  var CONTRACT_FIXED = {
    "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are',
    "let's": 'let us', "here's": 'here is',
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
    "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
    "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not',
    "can't": 'can not', "cannot": 'can not', "couldn't": 'could not',
    "won't": 'will not', "wouldn't": 'would not', "shouldn't": 'should not', "mustn't": 'must not',
    "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
    "i'll": 'i will', "you'll": 'you will', "he'll": 'he will', "she'll": 'she will', "we'll": 'we will', "they'll": 'they will',
    "i'd": 'i would', "you'd": 'you would', "he'd": 'he would', "she'd": 'she would', "we'd": 'we would', "they'd": 'they would',
  };
  /* 's는 보통 be동사(is)지만 뒤에 과거분사가 오면 has일 수도 있다 — It's been ~ == It has been ~
     he's a doctor == he is a doctor (has는 아니다)처럼 뒤 단어를 보고 안전할 때만 has 후보를 더한다. */
  var CONTRACT_S_IS = {
    "he's": 'he', "she's": 'she', "it's": 'it', "that's": 'that',
    "there's": 'there', "what's": 'what', "who's": 'who', "where's": 'where', "how's": 'how',
  };
  var IRREG_PARTICIPLE = ' been got gotten gone done had seen eaten taken made come become left lost found heard felt met sent spent built bought brought thought taught caught kept slept meant dealt dreamt learnt paid said laid sold told held stood understood won sat hit put cut let set shut read run begun drunk sung swum written driven chosen spoken broken woken worn torn born forgotten given shown known flown grown thrown drawn blown ridden risen fallen forgiven hidden bitten shaken ';
  var BE_FORM = { am: 1, is: 1, are: 1, was: 1, were: 1 };
  function looksParticiple(w) {
    if (!w) return false;
    if (IRREG_PARTICIPLE.indexOf(' ' + w + ' ') >= 0) return true;
    return w.length > 3 && /(ed|en)$/.test(w);
  }
  function canonTokenForms(w, next, prev, prev2, casualOK) {
    if (casualOK) {
      /* gonna는 be동사(또는 be + not) 뒤에서만 'going to'로 편다 — 'gonna bed' 같은 오답을 막는다 */
      if (w === 'gonna') return (BE_FORM[prev] || (prev === 'not' && BE_FORM[prev2])) ? ['going to'] : ['gonna'];
      if (w === 'wanna') return ['want to'];
      if (w === 'gotta') return ['got to'];
    }
    if (CONTRACT_FIXED[w]) {
      var arr = [CONTRACT_FIXED[w]];
      if (/'d$/.test(w) && next === 'better') arr.push(CONTRACT_FIXED[w].replace(/ would$/, ' had'));
      return arr;
    }
    if (CONTRACT_S_IS[w]) {
      var base = CONTRACT_S_IS[w], arr2 = [base + ' is'];
      if (looksParticiple(next)) arr2.push(base + ' has');
      return arr2;
    }
    return [w];
  }
  function canonForms(s, casualOK) {
    var t = normTyped(s);
    if (!t) return [];
    var toks = t.split(' '), out = [''];
    for (var i = 0; i < toks.length; i++) {
      var nxt = [], nextTok = toks[i + 1] || '';
      for (var p = 0; p < out.length; p++) {
        var words = out[p] ? out[p].split(' ') : [];
        var opts = canonTokenForms(toks[i], nextTok, words[words.length - 1] || '', words[words.length - 2] || '', casualOK);
        for (var k = 0; k < opts.length; k++) {
          var np = out[p] ? out[p] + ' ' + opts[k] : opts[k];
          if (nxt.indexOf(np) < 0) nxt.push(np);
        }
      }
      out = nxt;
      if (out.length > 8) out = out.slice(0, 8);
    }
    return out;
  }
  function typeCandidates(q) {
    var list = [];
    if (nonEmpty(q && q.answer)) list.push(String(q.answer));
    ((q && q.accept) || []).forEach(function (a) { if (nonEmpty(a)) list.push(String(a)); });
    if (!(q && q.noCasual)) {
      list.slice().forEach(function (a) {
        casualForms(a).forEach(function (v) { if (list.indexOf(v) < 0) list.push(v); });
      });
    }
    return list;
  }
  /* 'ok' 정답 · 'apos' 어퍼스트로피만 빠짐(dont → don't) · 'no' 오답 */
  function checkTyped(typed, q) {
    var t = normTyped(typed);
    if (!t) return 'no';
    var cands = typeCandidates(q), i, j;
    var casualOK = !(q && q.noCasual);
    var mine = canonForms(typed, casualOK);
    for (i = 0; i < cands.length; i++) {
      var cc = canonForms(cands[i], casualOK);
      for (j = 0; j < mine.length; j++) if (cc.indexOf(mine[j]) >= 0) return 'ok';
    }
    var bare = t.replace(/'/g, '');
    for (i = 0; i < cands.length; i++) if (normTyped(cands[i]).replace(/'/g, '') === bare) return 'apos';
    return 'no';
  }
  function typeHintText(q) {
    if (nonEmpty(q && q.hint)) return String(q.hint);
    var ans = String((q && (q.answer || (q.accept || [])[0])) || '');
    var words = ans.split(/\s+/).filter(Boolean);
    if (!ans) return '정답을 먼저 들어 보세요.';
    if (words.length <= 1) return ans.charAt(0) + '로 시작 · ' + ans.length + '글자';
    return words[0] + '로 시작 · ' + words.length + '단어 · ' + ans.length + '글자';
  }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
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

  /* =========================================================
   * 1. sound (Web Audio API)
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
      g.gain.exponentialRampToValueAtTime(gain || 0.13, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    },
    correct: function () { this.tone(784, 0, 0.12, 'sine', 0.12); this.tone(1046, 0.1, 0.18, 'sine', 0.11); },
    wrong: function () { this.tone(196, 0, 0.16, 'sawtooth', 0.06); this.tone(147, 0.13, 0.22, 'sawtooth', 0.05); },
    complete: function () {
      var self = this;
      [523, 659, 784, 1046].forEach(function (f, i) { self.tone(f, i * 0.11, 0.26, 'triangle', 0.1); });
    },
    click: function () { this.tone(520, 0, 0.06, 'square', 0.03); },
  };

  /* =========================================================
   * 2. speech (TTS + recognition)
   * ======================================================= */
  var TTS = {
    ready: 'speechSynthesis' in window,
    voice: null,
    DEFAULT_RATE: 0.92,   /* 대화체 기본 속도 */
    SLOW_RATE: 0.78,      /* '천천히' — 낭독처럼 늘어지지 않는 선 */
    GOOD_NAMES: ['siri', 'ava', 'samantha', 'allison', 'nicky', 'aaron', 'evan', 'nathan', 'joelle', 'zoe',
      'susan', 'serena', 'kate', 'stephanie', 'martha', 'tessa', 'paulina', 'veena',
      'google us english', 'google us', 'microsoft aria', 'microsoft jenny', 'microsoft guy',
      'microsoft michelle', 'microsoft andrew', 'microsoft emma', 'microsoft brandon', 'microsoft ashley'],
    BAD_NAMES: ['albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'wobble', 'zarvox',
      'trinoids', 'whisper', 'fred', 'junior', 'ralph', 'kathy', 'princess', 'agnes', 'vicki', 'grandma',
      'grandpa', 'rocko', 'shelley', 'deranged', 'hysterical', 'jester'],

    scoreVoice: function (v) {
      if (!v) return -1;
      var name = String(v.name || '');
      var lower = name.toLowerCase();
      var uri = String(v.voiceURI || '').toLowerCase();
      var lang = String(v.lang || '').replace(/_/g, '-').toLowerCase();
      if (lang.indexOf('en') !== 0) return -1;
      var s = lang.indexOf('en-us') === 0 ? 100 : (lang.indexOf('en-gb') === 0 ? 30 : 10);
      if (/(premium|enhanced|neural|natural)/.test(lower + ' ' + uri)) s += 80;
      if (/siri/.test(lower + ' ' + uri)) s += 60;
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
      var best = null, bestScore = 0;
      for (var i = 0; i < list.length; i++) {
        var sc = this.scoreVoice(list[i]);
        if (sc > bestScore) { bestScore = sc; best = list[i]; }
      }
      if (best) this.voice = best;
      return this.voice;
    },

    voiceLabel: function () {
      if (this.audioCount() > 0) return '시중이 스타일 자연 음성 (Aoede)';
      var v = this.voice || this.pick();
      if (!v) return '브라우저 기본 음성';
      return String(v.name || '기본 음성') + ' · ' + String(v.lang || 'en-US').replace(/_/g, '-');
    },

    /* audio-map.js가 등록한 자연 음성 MP3 — 문장(대소문자 무시)으로 찾는다 */
    audioSrcFor: function (say) {
      var map = window.AUDIO_MAP;
      if (!map || !say) return '';
      if (Object.prototype.hasOwnProperty.call(map, say) && map[say]) return map[say];
      if (!this._mapLow) {
        var low = {};
        for (var k in map) {
          if (!Object.prototype.hasOwnProperty.call(map, k)) continue;
          var lk = String(k).toLowerCase();
          if (!Object.prototype.hasOwnProperty.call(low, lk)) low[lk] = map[k];
        }
        this._mapLow = low;
      }
      var key = String(say).toLowerCase();
      return Object.prototype.hasOwnProperty.call(this._mapLow, key) ? this._mapLow[key] : '';
    },
    audioCount: function () {
      if (this._acount != null) return this._acount;
      var map = window.AUDIO_MAP, n = 0;
      if (map) for (var k in map) if (Object.prototype.hasOwnProperty.call(map, k)) n++;
      this._acount = n;
      return n;
    },

    /* 낭독처럼 끊기지 않게 대화하듯 읽도록 문장을 다듬는다 */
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

    baseRate: function () {
      var r = state && typeof state.ttsRate === 'number' ? state.ttsRate : this.DEFAULT_RATE;
      return r >= 0.8 && r <= 1.05 ? r : this.DEFAULT_RATE;
    },
    tuneRate: function (rate) {
      var r = (typeof rate === 'number' && isFinite(rate) && rate > 0) ? rate : 1;
      var base = this.baseRate();
      if (r >= 0.99) return base;
      if (r >= 0.85) return Math.min(base, Math.max(0.86, r));
      return Math.max(0.7, Math.min(this.SLOW_RATE, base - 0.12));
    },

    /* 자연 음성 MP3가 있으면 그것부터 재생하고, 없거나 실패하면 speechSynthesis로 넘어간다 */
    speak: function (text, rate, onEnd) {
      var say = this.speakable(text);
      if (!say) { if (onEnd) onEnd(); return; }
      var src = this.audioSrcFor(say);
      if (src && this.playAudio(src, rate, say, onEnd)) return;
      if (!this.ready) { toast('이 브라우저는 음성 재생을 지원하지 않아요.'); return; }
      var tok = (this._tok = (this._tok || 0) + 1);
      this.speakSynth(say, rate, onEnd, tok);
    },

    /* MP3 재생을 시작했으면 true — 실패하면 false를 돌려 기계음으로 대체하게 한다 */
    playAudio: function (src, rate, say, onEnd) {
      var self = this;
      var tok = (this._tok = (this._tok || 0) + 1);
      this._stopAudio();
      try {
        var synth0 = window.speechSynthesis;
        if (synth0 && (synth0.speaking || synth0.pending)) synth0.cancel();
      } catch (e) { }
      var a;
      try { a = new Audio(src); } catch (e) { a = null; }
      if (!a || typeof a.play !== 'function') return false;
      a.preload = 'auto';
      try { a.playbackRate = clamp(this.tuneRate(rate), 0.5, 1.5); } catch (e) { }
      try { if ('preservesPitch' in a) a.preservesPitch = true; } catch (e) { }
      a.onended = function () {
        if (self._audioEl === a) self._audioEl = null;
        if (onEnd) onEnd();
      };
      a.onerror = function () {
        if (self._audioEl === a) self._audioEl = null;
        if (tok === self._tok) self.speakSynth(say, rate, onEnd, tok);
        else if (onEnd) onEnd();
      };
      this._audioEl = a;
      var p = null;
      try { p = a.play(); } catch (e) { this._audioEl = null; return false; }
      if (p && typeof p.catch === 'function') {
        p.catch(function () {   /* 자동재생 차단·디코딩 실패 → 기계음으로 */
          if (self._audioEl === a) self._audioEl = null;
          if (tok === self._tok) self.speakSynth(say, rate, onEnd, tok);
          else if (onEnd) onEnd();
        });
      }
      return true;
    },

    _stopAudio: function () {
      var a = this._audioEl;
      this._audioEl = null;
      if (!a) return;
      try { a.onended = null; a.onerror = null; a.pause(); a.currentTime = 0; } catch (e) { }
    },

    /* 브라우저 내장 음성 — MP3가 없는 문장(단어·설정 등)만 여기로 온다 */
    speakSynth: function (say, rate, onEnd, tok) {
      var synth = window.speechSynthesis;
      if (!synth) { if (onEnd) onEnd(); return; }
      var self = this;
      var fire = function () {
        if (tok !== self._tok) { if (onEnd) onEnd(); return; }
        var v = self.voice || self.pick();
        var u = new SpeechSynthesisUtterance(say);
        u.lang = (v && /^en[-_]/i.test(String(v.lang || ''))) ? String(v.lang).replace(/_/g, '-') : 'en-US';
        u.rate = self.tuneRate(rate);
        u.pitch = 1;
        u.volume = 1;
        if (v) u.voice = v;
        if (onEnd) { u.onend = onEnd; u.onerror = onEnd; }
        try { synth.speak(u); } catch (e) { if (onEnd) onEnd(); }
      };
      try {
        if (synth.speaking || synth.pending) {
          synth.cancel();
          setTimeout(fire, 60);   /* iOS는 cancel 직후 바로 말하면 소리가 묻힌다 */
        } else {
          fire();
        }
      } catch (e) { fire(); }
    },

    stop: function () {
      this._tok = (this._tok || 0) + 1;
      this._stopAudio();
      if (!this.ready) return;
      try { window.speechSynthesis.cancel(); } catch (e) { }
    },
  };

  /* iOS Safari는 음성 목록을 늦게 채운다 — 이벤트 + 재시도로 확실히 받아온다 */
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
    return Math.round((1 - dp[m][n] / Math.max(m, n)) * 100);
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
   * 2b. 내 목소리 녹음 · 다시 듣기 · 말하기 채점
   *   한 번 누르면 녹음(MediaRecorder) → 내 목소리 다시 듣기 →
   *   (가능하면) 음성 인식으로 단어별 채점.
   *   인식이 안 되거나 마이크를 나눠 쓰지 못해도 녹음·재생은 늘 된다.
   * ======================================================= */
  var REC_MAX_MS = 15000;        /* 한 번에 최대 15초 */
  var recSession = null;         /* 지금 녹음 중인 세션 */
  var recAudio = null;           /* 녹음 재생은 하나만 */
  var liveAttempt = null;        /* 지금 진행 중인 '따라 말하기' */
  var lessonRecUrl = '';         /* 레슨 안에서 방금 녹음한 목소리 */

  function recSupported() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  }
  /* iOS Safari는 audio/mp4, 크롬은 audio/webm — 지원하는 첫 번째 형식을 쓴다 */
  function recPickMime() {
    var list = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/ogg'];
    try {
      if (window.MediaRecorder && MediaRecorder.isTypeSupported) {
        for (var i = 0; i < list.length; i++) if (MediaRecorder.isTypeSupported(list[i])) return list[i];
      }
    } catch (e) { }
    return '';   /* 브라우저 기본값에 맡긴다 */
  }
  function recMicError(err) {
    var n = err && err.name ? err.name : '';
    if (n === 'NotAllowedError' || n === 'SecurityError' || n === 'PermissionDeniedError') return 'not-allowed';
    if (n === 'NotFoundError' || n === 'DevicesNotFoundError' || n === 'OverconstrainedError') return 'no-mic';
    if (n === 'NotReadableError' || n === 'TrackStartError' || n === 'AbortError') return 'busy';
    return 'failed';
  }
  function micErrText(err) {
    if (err === 'not-allowed') return '마이크를 쓸 수 없어요. 아이폰이면 설정 → Safari → 마이크를 허용해 주세요.';
    if (err === 'no-mic') return '마이크를 찾지 못했어요. 이어폰·마이크를 확인해 주세요.';
    if (err === 'busy') return '다른 앱이 마이크를 쓰고 있어요. 잠시 뒤 다시 해 주세요.';
    if (err === 'unsupported') return '이 브라우저는 녹음을 지원하지 않아요. 사파리나 크롬에서 열어 주세요.';
    return '녹음을 시작하지 못했어요. 다시 한 번 눌러 주세요.';
  }
  function recTracksStop(s) {
    try { s.stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) { } }); } catch (e) { }
  }
  function recRevoke(url) {
    if (!url) return;
    try { URL.revokeObjectURL(url); } catch (e) { }
  }

  function recFinish(s, why) {
    if (!s || s.finished) return;
    s.finished = true;
    if (s.timer) { clearInterval(s.timer); s.timer = 0; }
    recTracksStop(s);
    var blob = null;
    try { blob = new Blob(s.chunks, { type: s.mime || 'audio/mp4' }); } catch (e) { blob = null; }
    var url = '';
    if (blob && blob.size > 0) {
      try { url = URL.createObjectURL(blob); } catch (e) { url = ''; }
    }
    if (recSession === s) recSession = null;
    s.result = { url: url, ms: Date.now() - s.startedAt, size: blob ? blob.size : 0, mime: s.mime || '', why: why || 'stop' };
    if (s.resolveEnd) s.resolveEnd(s.result);
  }

  function recBegin(opts) {
    opts = opts || {};
    return new Promise(function (resolve, reject) {
      if (!recSupported()) { reject('unsupported'); return; }
      recAbort();   /* 남아 있던 녹음은 버린다 */
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        var mime = recPickMime();
        var mr = null;
        try {
          mr = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
        } catch (e) {
          try { mr = new MediaRecorder(stream); } catch (e2) { recTracksStop({ stream: stream }); reject('start-failed'); return; }
        }
        var s = { mr: mr, stream: stream, chunks: [], mime: '', startedAt: Date.now(), finished: false, timer: 0, result: null, resolveEnd: null };
        s.mime = mr.mimeType || mime || '';
        s.promise = new Promise(function (res) { s.resolveEnd = res; });
        mr.ondataavailable = function (ev) { try { if (ev.data && ev.data.size > 0) s.chunks.push(ev.data); } catch (e) { } };
        mr.onerror = function () { recFinish(s, 'error'); };
        mr.onstop = function () { recFinish(s, 'stop'); };
        try { mr.start(250); } catch (e) { recTracksStop(s); reject('start-failed'); return; }
        recSession = s;
        s.timer = setInterval(function () {
          var ms = Date.now() - s.startedAt;
          if (opts.onTick) { try { opts.onTick(Math.floor(ms / 1000)); } catch (e) { } }
          if (ms >= REC_MAX_MS) {
            var handled = false;
            if (opts.onLimit) { try { opts.onLimit(); handled = true; } catch (e) { } }
            if (!handled) recEnd();   /* 한계 도달: 정해진 처리(채점까지)가 없으면 그냥 멈춘다 */
          }
        }, 220);
        resolve(s);
      }).catch(function (err) { reject(recMicError(err)); });
    });
  }

  function recEnd() {
    var s = recSession;
    if (!s) return Promise.resolve({ url: '', ms: 0, size: 0 });
    if (s.finished) return s.promise;
    try {
      if (s.mr && s.mr.state !== 'inactive') s.mr.stop();
      else recFinish(s, 'stop');
    } catch (e) { recFinish(s, 'stop'); }
    return s.promise;
  }

  function recAbort() {
    var s = recSession;
    recSession = null;
    if (!s) return;
    if (s.timer) { clearInterval(s.timer); s.timer = 0; }
    try { if (s.mr && s.mr.state !== 'inactive') s.mr.stop(); } catch (e) { }
    recTracksStop(s);
    s.finished = true;
    if (s.resolveEnd) s.resolveEnd({ url: '', ms: Date.now() - s.startedAt, size: 0, why: 'abort' });
  }

  /* 녹음한 내 목소리 재생 (TTS와 겹치지 않게) */
  function playRecorded(url, onFail) {
    if (!url) { if (onFail) onFail(); return; }
    TTS.stop();
    try { if (recAudio) recAudio.pause(); } catch (e) { }
    var a = null;
    try { a = new Audio(url); } catch (e) { a = null; }
    if (!a) { toast('녹음을 재생하지 못했어요.'); if (onFail) onFail(); return; }
    recAudio = a;
    try { a.setAttribute('playsinline', ''); } catch (e) { }
    var p = a.play();
    if (p && p.catch) p.catch(function () { if (onFail) onFail(); });
  }

  /* ---------- 단어별 맞춤 비교 ---------- */
  function levChars(a, b) {
    var m = a.length, n = b.length, i, j;
    if (!m) return n;
    if (!n) return m;
    var prev = [];
    for (j = 0; j <= n; j++) prev.push(j);
    for (i = 1; i <= m; i++) {
      var cur = [i];
      for (j = 1; j <= n; j++) {
        cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)));
      }
      prev = cur;
    }
    return prev[n];
  }
  /* 인식이 살짝 다르게 적은 같은 단어(walked/walking, coffee/coffe 등)는 맞은 것으로 본다 */
  function wordNear(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    if (Math.min(a.length, b.length) < 4) return false;
    if (Math.abs(a.length - b.length) > 1) return false;
    return levChars(a, b) <= 1;
  }
  /* 원래 문장 단어들을 하나씩 맞춰 본다: eq(맞음) · miss(빠짐/다름) · extra(더 들린 말) */
  function wordDiff(target, heard) {
    var T = String(target || '').split(/\s+/).filter(Boolean);
    var H = String(heard || '').split(/\s+/).filter(Boolean);
    var tn = T.map(function (w) { return normalize(w); });
    var hn = H.map(function (w) { return normalize(w); });
    var m = T.length, n = H.length, i, j;
    var dp = [];
    for (i = 0; i <= m; i++) {
      dp.push([]);
      for (j = 0; j <= n; j++) dp[i].push(0);
    }
    for (i = 0; i <= m; i++) dp[i][0] = i;
    for (j = 0; j <= n; j++) dp[0][j] = j;
    for (i = 1; i <= m; i++) {
      for (j = 1; j <= n; j++) {
        var same = wordNear(tn[i - 1], hn[j - 1]);
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (same ? 0 : 1));
      }
    }
    var ops = [];
    i = m; j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0) {
        var s2 = wordNear(tn[i - 1], hn[j - 1]);
        if (s2 && dp[i][j] === dp[i - 1][j - 1]) { ops.push({ t: 'eq', w: T[i - 1] }); i--; j--; continue; }
        if (dp[i][j] === dp[i - 1][j - 1] + 1) { ops.push({ t: 'miss', w: T[i - 1], alt: H[j - 1] }); i--; j--; continue; }
      }
      if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) { ops.push({ t: 'miss', w: T[i - 1] }); i--; continue; }
      if (j > 0 && dp[i][j] === dp[i][j - 1] + 1) { ops.push({ t: 'extra', w: H[j - 1] }); j--; continue; }
      if (i > 0) { ops.push({ t: 'miss', w: T[i - 1] }); i--; }
      else { ops.push({ t: 'extra', w: H[j - 1] }); j--; }
    }
    return { ops: ops.reverse(), total: m };
  }

  function speakVerdict(score, missed) {
    var m = (missed || []).filter(Boolean);
    if (score === null || score === undefined) {
      return { cls: 'mid', icon: '🎧', title: '내 목소리를 들어 봐요', sub: '녹음은 저장했어요. 원어민 소리와 번갈아 들으며 스스로 확인해 보세요.' };
    }
    if (score >= 85) {
      return { cls: 'ok', icon: '🎉', title: '아주 잘했어요!', sub: m.length
        ? '아주 자연스러워요. “' + m.slice(0, 2).join('”, “') + '”만 조금 더 또렷하게 말해 보세요.'
        : '발음과 문장이 아주 자연스러워요.' };
    }
    if (score >= 55) {
      var tip = m.length
        ? '“' + m.slice(0, 2).join('”, “') + '” 부분을 조금 더 또렷하게 말해 보세요.'
        : '거의 다 들렸어요. 한 번만 더 말해 보세요.';
      return { cls: 'mid', icon: '👍', title: '거의 다 맞았어요!', sub: tip };
    }
    return { cls: 'low', icon: '💪', title: '다시 한 번 해봐요!', sub: '원어민 소리를 0.78x로 먼저 듣고 천천히 따라 해 보세요.' };
  }

  function srFailText(f) {
    if (f === 'not-allowed' || f === 'service-not-allowed') return '마이크 권한이 꺼져 있어 자동 채점을 못 했어요. 아이폰은 설정 → Safari → 마이크를 허용해 주세요. 녹음은 저장돼 있어요.';
    if (f === 'no-speech') return '말소리가 잘 안 들려 자동 채점을 못 했어요. 조금 크게 다시 말해 보세요. 녹음은 저장돼 있어요.';
    if (f === 'unsupported') return '이 브라우저는 자동 채점(음성 인식)을 지원하지 않아요. 녹음은 저장돼 있으니 내 목소리와 원어민 소리를 번갈아 들어 보세요.';
    return '녹음과 인식이 동시에 잘 안 될 때가 있어요(아이폰 사파리). 녹음은 저장돼 있으니 두 소리를 번갈아 들으며 확인해 보세요.';
  }

  /* 채점 결과 + 다시 듣기 패널 */
  function speakResultHtml(cfg) {
    var diff = cfg.text ? wordDiff(cfg.target, cfg.text) : null;
    var missed = diff ? diff.ops.filter(function (o) { return o.t === 'miss'; }).map(function (o) { return o.w; }) : [];
    var v = speakVerdict(cfg.score, missed);
    var hasScore = cfg.score !== null && cfg.score !== undefined;
    var h = '<div class="sp-box ' + v.cls + '">';
    h += '<div class="sp-verdict"><span class="sp-ico">' + v.icon + '</span><div class="sp-vtxt">' +
      '<b>' + esc(v.title) + (hasScore ? ' <span class="sp-pct">(' + cfg.score + '%)</span>' : '') + '</b>' +
      '<span>' + esc(v.sub) + '</span></div></div>';
    if (diff && diff.ops.length) {
      h += '<div class="sp-cmp"><div class="sp-cmp-label">🎯 이렇게 말해야 해요' +
        '<small>초록 = 맞게 말한 단어 · 빨강 = 빠지거나 다르게 들린 단어</small></div>';
      h += '<p class="sp-line">' + diff.ops.filter(function (o) { return o.t !== 'extra'; }).map(function (o) {
        if (o.t === 'eq') return '<span class="sp-w ok">' + esc(o.w) + '</span>';
        return '<button class="sp-w miss" data-sp-say="' + esc(normalize(o.w)) + '" title="' +
          esc(o.alt ? '이렇게 들렸어요: ' + o.alt : '이 단어는 들리지 않았어요') + '">' + esc(o.w) + '</button>';
      }).join(' ') + '</p>';
      h += '<div class="sp-raw">🗣 들린 말: “' + esc(cfg.text) + '” · 빨간 단어를 누르면 그 단어만 들려드려요</div>';
      h += '</div>';
    } else if (cfg.srFailed) {
      h += '<p class="sp-note">' + esc(srFailText(cfg.srFailed)) + '</p>';
    }
    if (!cfg.url) {
      h += '<p class="sp-note">목소리 녹음이 저장되지 않았어요. 다시 한 번 눌러 말해 주세요.</p>';
    }
    h += '<div class="sp-play">' +
      (cfg.url ? '<button class="btn btn-primary btn-sm" data-sp-play="mine">▶️ 내 목소리 듣기</button>' : '') +
      '<button class="btn btn-sky btn-sm" data-sp-play="native">🔊 원어민 듣기</button>' +
      '<button class="btn btn-ghost btn-sm" data-sp-play="slow">🐢 0.78x</button>' +
      '</div>';
    if (!hasScore) {
      h += '<div class="sp-self">' +
        (SR ? '<button class="btn btn-ghost btn-sm" data-sp-rescore="1">🔍 자동 채점 다시</button>' : '') +
        '<button class="btn btn-soft btn-sm" data-sp-ok="1">👍 잘 말했어요</button>' +
        '</div>';
    }
    h += '</div>';
    return h;
  }

  function bindSpeakResult(root, cfg) {
    if (!root) return;
    $$('[data-sp-play]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-sp-play');
        Sound.click();
        if (k === 'mine') { playRecorded(cfg.url); return; }
        TTS.speak(cfg.target, k === 'slow' ? 0.78 : 1);
      });
    });
    $$('[data-sp-say]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        Sound.click();
        TTS.speak(b.getAttribute('data-sp-say'), 0.7);
      });
    });
    var ok = $('[data-sp-ok]', root);
    if (ok) ok.addEventListener('click', function () {
      Sound.correct();
      awardXp(2);
      ok.textContent = '✓ 확인했어요';
      ok.disabled = true;
      toast('좋아요! 소리 내어 말하는 연습이 가장 효과적이에요');
    });
    var rs = $('[data-sp-rescore]', root);
    if (rs && cfg.onRescore) rs.addEventListener('click', function () { cfg.onRescore(); });
  }

  /* 한 번의 '따라 말하기': 녹음(핵심) + 자동 채점(가능하면) */
  function speakAttempt(cfg) {
    cfg = cfg || {};
    var api = { active: false, target: String(cfg.target || ''), rec: null, sr: null, srText: '', srFailed: SR ? '' : 'unsupported' };
    var setState = function (s, info) { if (cfg.onState) { try { cfg.onState(s, info || {}); } catch (e) { } } };

    TTS.stop();
    if (!recSupported()) {
      api.srFailed = 'unsupported';
      setState('error', { error: 'unsupported' });
      return api;
    }
    if (liveAttempt && liveAttempt !== api) { try { liveAttempt.cancel(); } catch (e) { } }
    liveAttempt = api;
    api.active = true;
    setState('starting');

    recBegin({
      onTick: function (sec) { if (cfg.onTick) { try { cfg.onTick(sec); } catch (e) { } } },
      onLimit: function () {
        if (cfg.onAutoStop) { try { cfg.onAutoStop(); } catch (e) { } }
        api.stop();   /* 15초가 차면 채점해서 결과까지 보여 준다 */
      }
    }).then(function (s) {
      api.rec = s;
      if (!api.active) { recEnd(); return; }
      setState('recording');
      if (SR) {
        try {
          api.sr = listenOnce(
            function (text) { api.srText = String(text || ''); },
            function (err) { api.srFailed = err || 'error'; },
            function () { if (!api.srText) api.srFailed = api.srFailed || 'no-speech'; }
          );
        } catch (e) { api.srFailed = 'start-failed'; }
      }
    }).catch(function (err) {
      api.active = false;
      if (liveAttempt === api) liveAttempt = null;
      setState('error', { error: err });
    });

    /* 인식은 말이 끝난 뒤 조금 늦게 온다 — 최대 2.6초 기다린다 */
    function settle(cb) {
      var waited = 0;
      (function loop() {
        if (api.srText || api.srFailed || waited >= 2600) { cb(); return; }
        waited += 120;
        setTimeout(loop, 120);
      })();
    }

    api.stop = function () {
      if (!api.active) return;
      if (!api.rec) { api.cancel(); return; }   /* 마이크를 여는 중에 멈추면 그냥 취소 */
      api.active = false;
      setState('scoring');
      recEnd().then(function (res) {
        settle(function () {
          if (api.sr) { try { api.sr.abort(); } catch (e) { } api.sr = null; }
          if (liveAttempt === api) liveAttempt = null;
          var text = String(api.srText || '').trim();
          var out = {
            url: res && res.url ? res.url : '',
            ms: res ? res.ms : 0,
            size: res ? res.size : 0,
            text: text,
            score: text ? similarity(text, api.target) : null,
            srFailed: api.srFailed
          };
          setState('done', out);
          if (out.url) setTimeout(function () { playRecorded(out.url); }, 160);   /* 바로 다시 들려준다 */
          if (cfg.onScore) { try { cfg.onScore(out); } catch (e) { } }
        });
      });
    };
    api.cancel = function () {
      api.active = false;
      if (api.sr) { try { api.sr.abort(); } catch (e) { } api.sr = null; }
      if (liveAttempt === api) liveAttempt = null;
      recAbort();
      setState('canceled');
    };
    return api;
  }

  function dropLiveAttempt() {
    if (liveAttempt) { try { liveAttempt.cancel(); } catch (e) { } liveAttempt = null; }
  }

  /* =========================================================
   * 3. store
   * ======================================================= */
  var STORE_KEY = 'dailyLingo.state.v1';   /* v2 기록(진도·오답·SRS)을 그대로 이어 쓴다 */

  function defaultState() {
    return {
      version: 3,
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      dailyGoal: 30,
      muted: false,
      ttsRate: 0.92,
      lessons: {},
      wrong: {},
      days: {},
      srs: {},
      cards: {},
      cardsDir: 'ko',
      lessonProgress: {},
    };
  }
  function loadState() {
    var st = defaultState();
    var raw = null;
    try { raw = localStorage.getItem(STORE_KEY); } catch (e) { raw = null; }
    if (!raw) return st;
    try {
      var parsed = JSON.parse(raw);
      ['xp', 'streak', 'lastStudyDate', 'dailyGoal', 'muted', 'ttsRate', 'lessons', 'wrong', 'days', 'srs', 'cards', 'cardsDir', 'lessonProgress'].forEach(function (k) {
        if (parsed[k] !== undefined && parsed[k] !== null) st[k] = parsed[k];
      });
      if (!st.lessons || typeof st.lessons !== 'object') st.lessons = {};
      if (!st.wrong || typeof st.wrong !== 'object') st.wrong = {};
      if (!st.days || typeof st.days !== 'object') st.days = {};
      if (!st.srs || typeof st.srs !== 'object') st.srs = {};
      if (!st.cards || typeof st.cards !== 'object') st.cards = {};
      if (!st.lessonProgress || typeof st.lessonProgress !== 'object') st.lessonProgress = {};
      if (st.cardsDir !== 'en' && st.cardsDir !== 'ko') st.cardsDir = 'ko';
      if (typeof st.ttsRate !== 'number' || !(st.ttsRate >= 0.8 && st.ttsRate <= 1.05)) st.ttsRate = 0.92;
    } catch (e) { return defaultState(); }
    return st;
  }
  var state = loadState();

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* quota / private mode */ }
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
   * 4. units (시중이와 나눈 대화)
   * ======================================================= */
  var UNITS = (window.DL_APP_UNITS || []).slice();
  var BY_ID = {};
  UNITS.forEach(function (u) { BY_ID[u.id] = u; });

  /* 날짜 최신순. 같은 날짜면 파일 아래쪽(더 나중에 만든) 유닛이 먼저. */
  var ORDER = UNITS.map(function (u, i) { return { u: u, i: i }; }).sort(function (a, b) {
    var da = a.u.date || '', db = b.u.date || '';
    if (da !== db) return da < db ? 1 : -1;
    return b.i - a.i;
  }).map(function (x) { return x.u; });

  function lessonKey(uid, lid) { return uid + '/' + lid; }
  function lessonRec(uid, lid) { return state.lessons[lessonKey(uid, lid)] || null; }
  /* v3.4.34: 문제풀이 이어 풀기 — 레슨 ID별 진행 상태 {index, correct, wrong, total, updatedAt} */
  function lessonProgressStore() {
    if (!state.lessonProgress || typeof state.lessonProgress !== 'object') state.lessonProgress = {};
    return state.lessonProgress;
  }
  function lessonProgressOf(lesson) {
    if (!lesson || !lesson.id) return null;
    var store = lessonProgressStore();
    var p = store[lesson.id];
    if (!p || typeof p !== 'object') return null;
    var total = (lesson.questions || []).length;
    var idx = Number(p.index);
    if (typeof p.index !== 'number' || p.total !== total || !(idx > 0) || idx >= total) {
      /* 문항 수가 바뀌었거나 범위를 벗어난 기록은 안전하게 정리한다 */
      delete store[lesson.id];
      saveState();
      return null;
    }
    return {
      index: Math.floor(idx),
      correct: Math.max(0, Number(p.correct) || 0),
      wrong: Math.max(0, Number(p.wrong) || 0),
      total: total,
      updatedAt: p.updatedAt || 0,
    };
  }
  function isDone(uid, lid) { var r = lessonRec(uid, lid); return !!(r && r.done); }
  function unitLessons(u) { return (u && u.lessons) || []; }

  function cardTitle(u) {
    return String(u.title || '')
      .replace(/^Unit\s*·\s*/, '')
      .replace(/\s*\(\d{1,2}월\s*\d{1,2}일\)\s*$/, '');
  }

  var QINDEX = {};
  ORDER.forEach(function (u) {
    unitLessons(u).forEach(function (l) {
      (l.questions || []).forEach(function (q, i) {
        QINDEX[u.id + '/' + l.id + '/' + i] = { unit: u, lesson: l, q: q, idx: i, qid: u.id + '/' + l.id + '/' + i };
      });
    });
  });

  function qText(q) {
    if (!q) return '';
    if (q.type === 'type') return qSentence(q) || q.sentence || q.prompt || '';
    return q.en || q.sentence || q.prompt || '';
  }
  function qKo(q) { return q.ko || ''; }
  function qTip(q) { return q.explain || q.tip || ''; }
  function qSentence(q) {
    if (!q) return '';
    if (q.type === 'type') {
      var ans = String(q.answer || '');
      if (q.sentence) return String(q.sentence).replace('___', function () { return ans; });
      return ans;
    }
    if (q.type === 'blank') {
      var opt = q.options && q.options[q.answer];
      return String(q.sentence || '').replace('___', opt == null ? '' : opt);
    }
    if (q.type === 'choice') return (q.options && q.options[q.answer]) || '';
    return q.en || '';
  }
  function isEnglish(s) { return /[a-zA-Z]/.test(String(s || '')) && !/[가-힣]/.test(String(s || '')); }

  /* 이 앱이 다루는 '내 문장' 전체(표현 + 문제 문장) — 복습·섀도잉·SRS를 여기에만 묶는다 */
  var CONV_SET = (function () {
    var set = {};
    ORDER.forEach(function (u) {
      unitLessons(u).forEach(function (l) {
        (l.phrases || []).forEach(function (p) { if (p && p.en) set[normalize(p.en)] = true; });
        (l.questions || []).forEach(function (q) {
          var en = qSentence(q);
          if (isEnglish(en)) set[normalize(en)] = true;
        });
      });
    });
    return set;
  })();
  function inConv(en) { return !!CONV_SET[normalize(en)]; }

  function countLessons() {
    var total = 0, done = 0;
    ORDER.forEach(function (u) {
      unitLessons(u).forEach(function (l) { total++; if (isDone(u.id, l.id)) done++; });
    });
    return { total: total, done: done };
  }
  function currentLesson() {
    for (var ui = 0; ui < ORDER.length; ui++) {
      var u = ORDER[ui];
      var ls = unitLessons(u);
      for (var li = 0; li < ls.length; li++) {
        if (!isDone(u.id, ls[li].id)) return { unit: u, lesson: ls[li] };
      }
    }
    return null;
  }
  function firstLessonOf(uid) {
    var u = BY_ID[uid];
    if (!u) return null;
    var ls = unitLessons(u);
    for (var i = 0; i < ls.length; i++) if (!isDone(u.id, ls[i].id)) return { unit: u, lesson: ls[i] };
    return ls.length ? { unit: u, lesson: ls[ls.length - 1] } : null;
  }
  function findLessonByKey(key) {
    var p = String(key || '').split('/');
    var u = BY_ID[p[0]];
    if (!u) return null;
    var ls = unitLessons(u);
    for (var i = 0; i < ls.length; i++) if (ls[i].id === p[1]) return { unit: u, lesson: ls[i] };
    return null;
  }

  /* =========================================================
   * 5. HUD / tabs
   * ======================================================= */
  var currentTab = 'home';

  function refreshHud() {
    var el = $('#hudStreak'); if (el) el.textContent = state.streak || 0;
    el = $('#hudXp'); if (el) el.textContent = state.xp || 0;
    el = $('#soundBtn'); if (el) el.textContent = state.muted ? '🔇' : '🔊';
    var due = dueCount();
    var dot = $('#reviewDot');
    if (dot) {
      dot.hidden = due === 0;
      dot.textContent = due > 99 ? '99+' : String(due);
    }
    var cdue = cardDueCount();
    var cdot = $('#cardDot');
    if (cdot) {
      cdot.hidden = cdue === 0;
      cdot.textContent = cdue > 99 ? '99+' : String(cdue);
    }
  }

  function switchTab(tab) {
    currentTab = tab;
    dropLiveAttempt();   /* 다른 탭으로 옮겨도 마이크는 꺼 둔다 */
    $$('.tab').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tab') === tab); });
    $$('.screen').forEach(function (s) { s.classList.remove('active'); });
    var scr = $('#screen-' + tab);
    if (scr) scr.classList.add('active');
    if (tab === 'home') renderHome();
    else if (tab === 'review') renderReview();
    else if (tab === 'cards') renderCards();
    else if (tab === 'shadow') renderShadow();
    else if (tab === 'report') renderReport();
    TTS.stop();
    refreshHud();
    if (window.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* =========================================================
   * 6. home
   * ======================================================= */
  var noteOpen = {};
  /* 날짜 유닛 접기 상태 — 기본은 최신 2개만 펼친다 */
  var HOME_OPEN_COUNT = 2;
  var unitOpen = {};
  function unitOpenOf(uid, index) {
    if (unitOpen[uid] !== undefined) return !!unitOpen[uid];
    return index < HOME_OPEN_COUNT;
  }

  function unitMeta(u) {
    var sentences = 0, questions = 0, tips = 0;
    unitLessons(u).forEach(function (l) {
      sentences += (l.phrases || []).length;
      questions += (l.questions || []).length;
      tips += noteTipsOf(l).length;
    });
    return { sentences: sentences, questions: questions, tips: tips };
  }

  /* 해설 노트 — 같은 문장은 하나로 모으고, 가장 자세한 설명을 고른다 */
  function noteTipsOf(lesson) {
    /* 문제를 표현당 3문항으로 줄인 레슨은 원래 📖 해설 노트를 lesson.notes 에 그대로 보존한다 */
    if (lesson && Array.isArray(lesson.notes)) {
      return lesson.notes.filter(function (n) { return n && n.tip; }).map(function (n) {
        return { en: n.en || '', ko: n.ko || '', tip: n.tip || '', koreanAnswer: n.koreanAnswer || '' };
      });
    }
    var order = [], map = {};
    (lesson.questions || []).forEach(function (q) {
      var tip = q.explain || q.tip || q.pron || '';
      if (!tip) return;
      var en = qSentence(q);
      var koreanAnswer = '';
      if (q.type === 'choice' && !isEnglish(en)) {
        koreanAnswer = en;
        en = q.prompt || '';
      }
      var key = normalize(en) || ('#' + order.length);
      var prev = map[key];
      if (prev) {
        if (tip.length > prev.tip.length) prev.tip = tip;
        if (!prev.koreanAnswer && koreanAnswer) prev.koreanAnswer = koreanAnswer;
        if (!prev.ko && q.ko) prev.ko = q.ko;
        return;
      }
      map[key] = { en: en, ko: q.ko || '', tip: tip, koreanAnswer: koreanAnswer };
      order.push(map[key]);
    });
    return order;
  }

  function notePanelHtml(u) {
    var h = '<div class="note-inner">';
    unitLessons(u).forEach(function (l) {
      var phrases = (l.phrases || []).map(function (p) {
        return '<li class="np">' +
          '<button class="np-say" data-say="' + esc(encodeURIComponent(p.en)) + '" aria-label="듣기">🔊</button>' +
          '<div class="np-body"><b class="np-en">' + esc(p.en) + '</b>' +
          (p.ko ? '<span class="np-ko">' + esc(p.ko) + '</span>' : '') +
          (p.pron ? '<em class="np-pron">🗣 ' + esc(p.pron) + '</em>' : '') +
          '</div></li>';
      }).join('');
      var tips = noteTipsOf(l).map(function (t) {
        var h2 = '<div class="nt">';
        if (t.en) h2 += '<b class="nt-en">' + esc(t.en) + '</b>';
        if (t.ko) h2 += '<span class="nt-ko">' + esc(t.ko) + '</span>';
        if (t.koreanAnswer) h2 += '<span class="nt-ans">정답 · ' + esc(t.koreanAnswer) + '</span>';
        h2 += '<p class="nt-tip"><span class="nt-label">💡</span>' + esc(t.tip) + '</p></div>';
        return h2;
      }).join('');
      h += '<section class="note-sec">';
      h += '<h4>' + esc(l.emoji || '📖') + ' ' + esc(l.title) + '</h4>';
      if (l.intro) h += '<p class="note-intro">' + esc(l.intro) + '</p>';
      if (phrases) h += '<div class="note-cap">내가 한 문장</div><ul class="note-phrases">' + phrases + '</ul>';
      if (tips) h += '<div class="note-cap">해설 노트</div><div class="note-tips">' + tips + '</div>';
      h += '</section>';
    });
    h += '</div>';
    return h;
  }

  function lessonRowHtml(u, l) {
    var rec = lessonRec(u.id, l.id);
    var done = !!(rec && rec.done);
    var key = lessonKey(u.id, l.id);
    var totalQ = (l.questions || []).length;
    var prog = lessonProgressOf(l);
    var status = prog ? '⏸ 이어서 ' + (prog.index + 1) + '/' + totalQ : (done ? '완료 ✓' : '아직 안 풀었어요');
    return '<div class="cc-lesson' + (prog ? ' is-prog' : '') + '">' +
      '<button class="cl-main" data-lesson-open="' + esc(key) + '">' +
      '<span class="cl-emoji">' + esc(l.emoji || '📖') + '</span>' +
      '<span class="cl-text"><b>' + esc(l.title) + '</b>' +
      '<small>' + totalQ + '문항 · ' + status + '</small></span>' +
      '</button>' +
      '<button class="cl-go' + (done ? ' is-done' : '') + (prog ? ' is-prog' : '') + '" data-lesson-start="' + esc(key) + '">' +
      (prog ? '▶ 이어서' : (done ? '다시' : '▶ 풀기')) + '</button>' +
      '</div>';
  }

  function unitCardHtml(u, index) {
    var meta = unitMeta(u);
    var total = unitLessons(u).length;
    var done = unitLessons(u).filter(function (l) { return isDone(u.id, l.id); }).length;
    var open = unitOpenOf(u.id, index);
    var openNote = !!noteOpen[u.id];
    var allDone = total > 0 && done === total;
    var h = '<article class="conv-card' + (open ? ' is-open' : ' is-closed') + '" data-color="' + esc(u.color || 'green') + '" data-unit="' + esc(u.id) + '" data-open="' + (open ? 'true' : 'false') + '">';
    h += '<button class="cc-head" data-unit-toggle="' + esc(u.id) + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="cc-body-' + esc(u.id) + '">';
    h += '<span class="cc-head-main">';
    h += '<span class="cc-date">' + esc(dayLabel(u.date)) + '</span>';
    h += '<span class="cc-head-title"><span class="cc-emoji">' + esc(u.emoji || '💬') + '</span><span>' + esc(cardTitle(u)) + '</span></span>';
    if (u.subtitle) h += '<span class="cc-head-sub">' + esc(u.subtitle) + '</span>';
    h += '</span>';
    h += '<span class="cc-head-side">';
    h += '<span class="cc-prog' + (allDone ? ' done' : '') + '">' + done + '/' + total + ' 완료</span>';
    h += '<span class="cc-chev" aria-hidden="true">▾</span>';
    h += '</span>';
    h += '</button>';
    h += '<div class="cc-body" id="cc-body-' + esc(u.id) + '"' + (open ? ' aria-hidden="false"' : ' aria-hidden="true" inert') + '><div class="cc-body-in">';
    h += '<div class="cc-lessons">';
    unitLessons(u).forEach(function (l) { h += lessonRowHtml(u, l); });
    h += '</div>';
    h += '<div class="cc-actions">';
    h += '<button class="btn btn-primary" data-unit-start="' + esc(u.id) + '">▶ ' + (allDone ? '다시 풀기' : '바로 풀기') + '</button>';
    h += '<button class="btn btn-ghost' + (openNote ? ' active' : '') + '" data-note-toggle="' + esc(u.id) + '" aria-expanded="' + (openNote ? 'true' : 'false') + '">📖 문장·해설 보기</button>';
    h += '</div>';
    h += '<div class="note-panel' + (openNote ? '' : ' hidden') + '" data-note-panel="' + esc(u.id) + '">' + (openNote ? notePanelHtml(u) : '') + '</div>';
    h += '<div class="cc-foot"><span>완료 ' + done + '/' + total + ' 레슨</span>';
    if (meta.tips) h += '<span>해설 ' + meta.tips + '개</span>';
    h += '</div>';
    h += '</div></div>';
    h += '</article>';
    return h;
  }

  function renderHome() {
    var cnt = countLessons();
    var today = ensureDay();
    var goalPct = clamp(Math.round(((today.xp || 0) / (state.dailyGoal || 30)) * 100), 0, 100);
    var cur = currentLesson();
    var h = '';

    h += '<div class="home-hero">';
    h += '<p class="eyebrow">' + esc(todayLabel()) + '</p>';
    h += '<h1 class="hero-title">시중이랑 나눈<br>영어 대화 복습</h1>';
    h += '<p class="hero-lede">내가 한 말, 막혔던 표현, 물어봤던 해설까지 모아 두었어요.</p>';
    h += '<div class="hero-chips">';
    h += '<span class="hero-chip">🔥 연속 ' + (state.streak || 0) + '일</span>';
    h += '<span class="hero-chip">💎 ' + (state.xp || 0) + ' XP</span>';
    h += '<span class="hero-chip">✅ ' + cnt.done + '/' + cnt.total + ' 레슨</span>';
    h += '</div>';
    h += '<div class="hero-goal"><div class="goal-row"><span>오늘 ' + (today.xp || 0) + ' XP</span><b>' + goalPct + '%</b></div>';
    h += '<div class="goal-bar"><i style="width:' + goalPct + '%"></i></div></div>';
    if (cur) {
      h += '<button class="hero-cta" data-lesson-start="' + esc(lessonKey(cur.unit.id, cur.lesson.id)) + '">▶ 이어서 학습 · ' + esc(cur.lesson.title) + '</button>';
    } else {
      h += '<p class="hero-done">🏆 이번 주 대화는 다 풀었어요. 복습 탭에서 다시 만나요!</p>';
    }
    h += '</div>';

    h += '<div class="list-head"><b>대화 복습</b><span>최신순 · ' + ORDER.length + '개</span></div>';
    h += '<p class="list-hint">최신 ' + Math.min(HOME_OPEN_COUNT, ORDER.length) + '개는 펼쳐 두었어요. 날짜 카드를 누르면 접히거나 펼쳐져요.</p>';
    h += '<div class="conv-list">';
    ORDER.forEach(function (u, i) { h += unitCardHtml(u, i); });
    h += '</div>';
    h += '<p class="foot-note">시중이랑 대화를 나누면 새 복습이 이 목록 맨 위에 들어와요.</p>';

    $('#screen-home').innerHTML = h;
  }

  /* =========================================================
   * 7. modal / lesson sheet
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

  function openLessonSheet(unit, lesson) {
    var rec = lessonRec(unit.id, lesson.id);
    var phrases = (lesson.phrases || []).map(function (p) {
      return '<li class="np">' +
        '<button class="np-say" data-say="' + esc(encodeURIComponent(p.en)) + '" aria-label="듣기">🔊</button>' +
        '<div class="np-body"><b class="np-en">' + esc(p.en) + '</b>' +
        (p.ko ? '<span class="np-ko">' + esc(p.ko) + '</span>' : '') +
        (p.pron ? '<em class="np-pron">🗣 ' + esc(p.pron) + '</em>' : '') +
        '</div></li>';
    }).join('');
    var h = '<button class="icon-btn modal-close" data-close aria-label="닫기">✕</button>';
    h += '<h2 class="modal-title">' + esc(lesson.emoji || '📖') + ' ' + esc(lesson.title) + '</h2>';
    h += '<p class="m-sub">' + esc(unit.title) + (lesson.intro ? ' · ' + esc(lesson.intro) : '') + '</p>';
    var totalQ = (lesson.questions || []).length;
    var prog = lessonProgressOf(lesson);
    h += '<div class="pill-row"><span class="pill">' + totalQ + '문항</span>';
    if (prog) h += '<span class="pill prog">⏸ 이어서 ' + (prog.index + 1) + '/' + totalQ + '</span>';
    if (rec && rec.done) h += '<span class="pill ok">완료 · 최고 ' + Math.round((rec.best || 0) * 100) + '%</span>';
    h += '</div>';
    if (phrases) h += '<div class="note-cap">들어 두면 좋은 문장</div><ul class="note-phrases modal-phrases">' + phrases + '</ul>';
    h += '<button class="btn btn-primary btn-block" id="sheetStart">' +
      (prog ? '▶ 이어서 풀기 · ' + (prog.index + 1) + '/' + totalQ : (rec && rec.done ? '다시 하기' : '시작하기')) + '</button>';
    openModal(h);
    bindSay($('#modal'));
    $('#sheetStart').addEventListener('click', function () {
      closeModal();
      startLesson(unit, lesson);
    });
  }

  function openSettings() {
    var h = '<button class="icon-btn modal-close" data-close aria-label="닫기">✕</button>';
    h += '<h2 class="modal-title">⚙️ 설정</h2><p class="m-sub">듣기 환경을 바꿀 수 있어요.</p>';
    h += '<div class="setting-row"><div><b>효과음</b><small>정답·오답·완료 소리</small></div>' +
      '<button class="switch ' + (state.muted ? '' : 'on') + '" id="swSound" aria-label="효과음"></button></div>';
    h += '<div class="setting-row"><div><b>말하기 속도</b><small>대화하듯 들려드려요</small></div>' +
      '<div class="seg">' + [[0.86, '느리게'], [0.92, '대화체'], [1, '보통']].map(function (x) {
        return '<button data-rate="' + x[0] + '" class="' + (Math.abs((state.ttsRate || 0.92) - x[0]) < 0.01 ? 'active' : '') + '">' + x[1] + '</button>';
      }).join('') + '</div></div>';
    h += '<div class="setting-row"><div><b>낭독 음성</b><small>' + esc(TTS.voiceLabel()) + '</small></div>' +
      '<button class="btn btn-ghost btn-sm" id="voiceTest">미리 듣기</button></div>';
    h += '<p class="setting-note">학습 기록은 이 기기 안에만 저장돼요.</p>';
    openModal(h);
    $('#swSound').addEventListener('click', function () {
      state.muted = !state.muted;
      saveState();
      this.classList.toggle('on', !state.muted);
      refreshHud();
    });
    $$('[data-rate]', $('#modal')).forEach(function (b) {
      b.addEventListener('click', function () {
        state.ttsRate = parseFloat(b.getAttribute('data-rate'));
        saveState();
        $$('[data-rate]', $('#modal')).forEach(function (x) { x.classList.toggle('active', x === b); });
        TTS.speak("It was a clear day. You are my best partner.");
      });
    });
    $('#voiceTest').addEventListener('click', function () {
      TTS.speak('Will you fix all my sentences?');
    });
  }

  /* =========================================================
   * 8. session (quiz)
   * ======================================================= */
  var Session = null;
  var TYPE_LABEL = {
    assemble: '단어 블록 조립',
    choice: '4지선다',
    blank: '빈칸 채우기',
    listen: '듣기',
    shadow: '따라 말하기',
    type: '직접 쓰기',
  };

  function startLesson(unit, lesson) {
    var items = (lesson.questions || []).map(function (q, i) {
      return {
        q: q,
        qid: unit.id + '/' + lesson.id + '/' + i,
        unitId: unit.id,
        lessonId: lesson.id,
        source: { unitTitle: unit.title, lessonTitle: lesson.title },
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
  function startLessonByKey(key) {
    var found = findLessonByKey(key);
    if (!found) { toast('레슨을 찾지 못했어요'); return; }
    closeModal();
    startLesson(found.unit, found.lesson);
  }
  function playUnitNow(uid) {
    var found = firstLessonOf(uid);
    if (!found) { toast('레슨이 없어요'); return; }
    startLesson(found.unit, found.lesson);
  }

  function startSession(opts) {
    var resume = (opts.mode === 'lesson' && opts.lesson) ? lessonProgressOf(opts.lesson) : null;
    Session = {
      items: opts.items,
      idx: resume ? resume.index : 0,
      correct: resume ? resume.correct : 0,
      wrong: resume ? resume.wrong : 0,
      combo: 0,
      bestCombo: 0,
      hearts: resume ? Math.max(0, 5 - resume.wrong) : 5,
      results: [],
      mode: opts.mode,
      title: opts.title,
      unitTitle: opts.unitTitle,
      lesson: opts.lesson || null,
      unit: opts.unit || null,
      startedAt: Date.now(),
      answered: false,
      resumed: !!resume,
    };
    $('#result').classList.add('hidden');
    $('#lesson').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (resume && opts.items.length) toast('이어서 풀기 · ' + (resume.index + 1) + '/' + opts.items.length);
    renderQuestion();
  }

  /* v3.4.34: 레슨 문제풀이 진행 상태 저장 — 한 문제를 풀거나 다음으로 넘어갈 때마다 즉시 저장 */
  function saveLessonProgress(nextIdx) {
    if (!Session || Session.mode !== 'lesson' || !Session.lesson) return;
    var total = Session.items.length;
    var idx = typeof nextIdx === 'number' ? nextIdx : Session.idx;
    if (idx >= total) idx = Math.max(0, total - 1);   /* 마지막 문항을 푼 직후엔 마지막 문항 위치를 남긴다 */
    if (!(idx > 0)) return;
    lessonProgressStore()[Session.lesson.id] = {
      index: idx,
      correct: Session.correct || 0,
      wrong: Session.wrong || 0,
      total: total,
      updatedAt: Date.now(),
    };
    saveState();
  }
  function clearLessonProgress(lessonId) {
    if (!lessonId) return;
    var store = lessonProgressStore();
    if (store[lessonId]) { delete store[lessonId]; saveState(); }
  }
  function restartLessonFromTop() {
    if (!Session) return;
    if (Session.lesson) clearLessonProgress(Session.lesson.id);
    Session.idx = 0;
    Session.correct = 0;
    Session.wrong = 0;
    Session.combo = 0;
    Session.bestCombo = 0;
    Session.hearts = 5;
    Session.results = [];
    Session.resumed = false;
    Session.answered = false;
    Sound.click();
    renderQuestion();
  }

  function renderQuestion() {
    var it = Session.items[Session.idx];
    if (!it) { finishSession(); return; }
    dropLiveAttempt();
    recRevoke(lessonRecUrl);
    lessonRecUrl = '';
    var q = it.q;
    var opts = (q.options || []).slice();
    var ansIdx = q.answer;
    if (opts.length > 1 && (q.type === 'choice' || q.type === 'blank' || q.type === 'listen')) {
      var indices = [];
      for (var oi = 0; oi < opts.length; oi++) indices.push(oi);
      var shuffled = shuffle(indices);
      opts = shuffled.map(function (idx) { return q.options[idx]; });
      ansIdx = shuffled.indexOf(q.answer);
    }

    Session.answered = false;
    Session.state = {
      arranged: [],
      selected: null,
      shadowScore: null,
      shadowHeard: '',
      typed: '',
      options: opts,
      answer: ansIdx
    };
    var label = Session.mode === 'review' ? '오답 복습 · ' + TYPE_LABEL[q.type]
      : Session.mode === 'srs' ? '간격 복습 · ' + TYPE_LABEL[q.type]
        : TYPE_LABEL[q.type];
    var body = '';
    if (Session.resumed) {
      body += '<div class="resume-bar"><span class="resume-note">▶ 이어서 풀기 · ' + (Session.idx + 1) + '/' + Session.items.length + '</span>' +
        '<button class="resume-reset" id="lessonRestart" type="button">처음부터</button></div>';
    }
    body += '<div class="q-head"><span class="q-label">' + esc(label) + '</span>';
    if (Session.lesson) body += '<span class="q-src">' + esc(Session.lesson.title) + '</span>';
    body += '</div>';

    if (q.type === 'assemble') {
      var words = String(q.en).split(/\s+/);
      Session.state.bank = shuffleDifferent(words);
      body += '<p class="q-prompt">' + esc(q.ko) + '</p>';
      body += '<div class="answer-zone empty" id="answerZone"></div>';
      body += '<div class="bank" id="bank">' + Session.state.bank.map(function (w, i) {
        return '<button class="chip" data-bank="' + i + '">' + esc(w) + '</button>';
      }).join('') + '</div>';
      body += '<p class="q-hint">단어를 탭하면 위로 올라가요. 다시 탭하면 되돌아가요.</p>';
    } else if (q.type === 'choice') {
      body += '<p class="q-prompt">' + esc(q.prompt) + '</p>';
      body += Session.state.options.map(function (o, i) {
        return '<button class="opt" data-opt="' + i + '">' + esc(o) + '</button>';
      }).join('');
    } else if (q.type === 'blank') {
      var parts = String(q.sentence).split('___');
      var tail = String(parts[1] || '');
      var tight = /^[.,!?;:~ ]*$/.test(tail);
      body += '<div class="blank-sentence" id="blankSentence">' + esc(parts[0]) +
        '<span class="blank-slot' + (tight ? ' tight' : '') + '" id="blankSlot">?</span>' + esc(tail) + '</div>';
      if (q.ko) body += '<p class="q-ko">' + esc(q.ko) + '</p>';
      body += '<div class="opt-list">' + Session.state.options.map(function (o, i) {
        return '<button class="opt" data-opt="' + i + '">' + esc(o) + '</button>';
      }).join('') + '</div>';
    } else if (q.type === 'type') {
      var tPrompt = nonEmpty(q.prompt) ? q.prompt
        : (q.sentence ? '빈칸에 들어갈 철자를 직접 써 보세요.' : '영어로 직접 써 보세요.');
      body += '<p class="q-prompt">' + esc(tPrompt) + '</p>';
      if (q.sentence) {
        var tParts = String(q.sentence).split('___');
        var tTail = String(tParts[1] || '');
        var tTight = /^[.,!?;:~ ]*$/.test(tTail);
        body += '<div class="blank-sentence type-sentence">' + esc(tParts[0]) +
          '<span class="blank-slot type-slot' + (tTight ? ' tight' : '') + '" id="typeSlot">?</span>' + esc(tTail) + '</div>';
      }
      if (q.ko) body += '<p class="q-ko">' + esc(q.ko) + '</p>';
      body += '<input class="type-input" id="typeInput" type="text" inputmode="text" enterkeyhint="done" lang="en" ' +
        'autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" ' +
        'placeholder="' + esc(q.sentence ? '빈칸에 들어갈 단어를 써 보세요' : '문장을 그대로 써 보세요') + '" ' +
        'aria-label="답을 직접 쓰기" />';
      body += '<div class="type-tools">' +
        '<button class="btn btn-ghost btn-sm" id="hintBtn">💡 힌트</button>' +
        (q.tts || q.answer ? '<button class="btn btn-ghost btn-sm" id="typeListen">🔊 듣기</button>' : '') +
        '</div>';
      body += '<div class="type-hint hidden" id="typeHintBox"></div>';
      body += '<p class="q-hint">대소문자·문장부호는 상관없어요. 철자만 맞춰 보세요.</p>';
    } else if (q.type === 'listen') {
      body += '<p class="q-prompt">잘 듣고, 들은 문장을 고르세요.</p>';
      body += '<div class="speaker-wrap">';
      body += '<button class="speaker" id="speakerBtn" aria-label="다시 듣기">🔊</button>';
      body += '<div class="speaker-side"><button class="btn btn-ghost btn-sm" id="normalBtn">▶︎ 보통</button>' +
        '<button class="btn btn-ghost btn-sm" id="slowBtn">🐢 천천히</button></div>';
      body += '</div>';
      body += Session.state.options.map(function (o, i) {
        return '<button class="opt" data-opt="' + i + '">' + esc(o) + '</button>';
      }).join('');
    } else if (q.type === 'shadow') {
      body += '<p class="q-prompt">듣고 그대로 따라 말해 보세요.</p>';
      body += '<div class="shadow-target">' + esc(q.en) + '</div>';
      if (q.ko) body += '<p class="q-ko">' + esc(q.ko) + '</p>';
      if (q.pron) body += '<div class="shadow-pron">🗣 ' + esc(q.pron) + '</div>';
      body += '<div class="speaker-wrap">';
      body += '<button class="speaker" id="speakerBtn" aria-label="듣기">🔊</button>';
      body += '<div class="speaker-side"><button class="btn btn-ghost btn-sm" id="normalBtn">▶︎ 보통</button>' +
        '<button class="btn btn-ghost btn-sm" id="slowBtn">🐢 천천히</button></div>';
      body += '</div>';
      body += '<button class="mic-big" id="micBtn" aria-label="따라 말하기">🎤</button>';
      body += '<div class="mic-cap" id="micCap">' + (recSupported() ? '누르면 녹음해서 내 목소리를 다시 들려드려요' : '마이크 녹음을 쓸 수 없는 브라우저예요') + '</div>';
      body += '<div class="shadow-heard" id="heard"></div>';
      body += '<div class="sp-panel" id="spPanel"></div>';
    }

    $('#lessonBody').innerHTML = body;
    $('#lessonBody').scrollTop = 0;

    var foot = '<div class="lesson-foot-inner" id="footInner"><div id="fbSlot"></div>';
    if (q.type === 'shadow') {
      foot += '<button class="btn btn-primary btn-block" id="checkBtn">따라 읽었어요 ✓</button>';
    } else {
      foot += '<button class="btn btn-primary btn-block" id="checkBtn" disabled>확인</button>';
    }
    foot += '</div>';
    $('#lessonFoot').innerHTML = foot;

    updateProgress();
    bindQuestion(it);
    var rbtn = $('#lessonRestart');
    if (rbtn) rbtn.addEventListener('click', restartLessonFromTop);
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
      if (Session.combo >= 2) { combo.hidden = false; combo.innerHTML = '🔥 <b>' + Session.combo + '</b> 연속'; }
      else { combo.hidden = true; }
    }
    var step = $('#lessonStep');
    if (step) step.textContent = Math.min(Session.idx + 1, total) + ' / ' + total;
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
            if (slot) { slot.textContent = Session.state.options[i]; slot.classList.add('filled'); }
          }
          Sound.click();
          setCheckEnabled(true);
        });
      });
    }

    if (q.type === 'type') {
      var inp = $('#typeInput');
      var slotEl = $('#typeSlot');
      if (inp) {
        inp.addEventListener('input', function () {
          if (Session.answered) return;
          Session.state.typed = inp.value;
          var v = inp.value.trim();
          if (slotEl) {
            slotEl.textContent = v || '?';
            slotEl.classList.toggle('filled', !!v);
          }
          setCheckEnabled(v.length > 0);
        });
        inp.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.keyCode === 13) {
            e.preventDefault();
            if (!Session.answered && inp.value.trim()) submitAnswer(it);
          }
        });
      }
      var hintBtn = $('#hintBtn');
      if (hintBtn) hintBtn.addEventListener('click', function () {
        var box = $('#typeHintBox');
        if (!box) return;
        box.textContent = '힌트 · ' + typeHintText(q);
        box.classList.remove('hidden');
        Sound.click();
      });
      var listenBtn = $('#typeListen');
      if (listenBtn) listenBtn.addEventListener('click', function () {
        TTS.speak(q.tts || q.answer, 1);
        Sound.click();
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
      var cap = $('#micCap');
      var panel = $('#spPanel');
      var attempt = null;

      function lessonIdle(label) {
        if (mic) mic.classList.remove('rec');
        if (cap) cap.textContent = label;
      }
      function lessonShow(info) {
        var cfg2 = {
          target: q.en, text: info.text || '', score: info.score,
          url: info.url || lessonRecUrl, srFailed: info.srFailed || '',
          onRescore: function () {
            if (!SR) return;
            TTS.stop();
            panel.innerHTML = '<div class="sp-box mid"><p class="sp-note">🔍 이제 조금 크게 한 번 더 말해 주세요. 듣고 있어요…</p></div>';
            listenOnce(function (text) {
              Session.state.shadowHeard = text;
              Session.state.shadowScore = similarity(text, q.en);
              lessonShow({ text: text, score: Session.state.shadowScore, srFailed: text ? '' : 'no-speech' });
            }, function (err) {
              lessonShow({ text: '', score: null, srFailed: err });
            }, function () { });
          }
        };
        panel.innerHTML = speakResultHtml(cfg2);
        bindSpeakResult(panel, cfg2);
      }

      mic.addEventListener('click', function () {
        if (Session.answered) return;
        if (attempt && attempt.active) { attempt.stop(); return; }
        if (panel) panel.innerHTML = '';
        attempt = speakAttempt({
          target: q.en,
          onTick: function (sec) { if ($('#heard')) $('#heard').textContent = '● 녹음 중 ' + sec + '초 · 최대 15초'; },
          onAutoStop: function () { toast('15초까지 녹음했어요. 채점해서 들려드릴게요.'); },
          onState: function (st, info) {
            var heard = $('#heard');
            if (st === 'starting') {
              mic.classList.add('rec'); if (cap) cap.textContent = '마이크 여는 중…';
            } else if (st === 'recording') {
              mic.classList.add('rec'); if (cap) cap.textContent = '⏹ 다시 누르면 멈춰요';
              if (heard) heard.textContent = '● 듣고 있어요. 영어로 따라 말해 보세요.';
            } else if (st === 'scoring') {
              mic.classList.remove('rec'); if (cap) cap.textContent = '채점하는 중…';
              if (heard) heard.textContent = '내 목소리를 저장하고 채점하고 있어요…';
            } else if (st === 'done') {
              lessonIdle('다시 들으려면 ▶️ 내 목소리 듣기');
              if (info.url) { recRevoke(lessonRecUrl); lessonRecUrl = info.url; }
              if (heard) heard.textContent = '';
              Session.state.shadowScore = info.score;
              Session.state.shadowHeard = info.text || '';
              lessonShow({ text: info.text, score: info.score, url: info.url, srFailed: info.srFailed });
            } else if (st === 'error') {
              lessonIdle('누르면 녹음해서 내 목소리를 다시 들려드려요');
              if (heard) heard.textContent = micErrText(info.error);
            } else if (st === 'canceled') {
              lessonIdle('누르면 녹음해서 내 목소리를 다시 들려드려요');
            }
          }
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

  function explainBlock(q, ok) {
    var tip = q.explain || q.tip || '';
    if (!tip && q.pron) tip = q.pron;
    if (!tip) return '';
    return '<div class="fb-explain"><span class="fb-explain-label">💡 해설</span><span>' + esc(tip) + '</span></div>';
  }

  function submitShadow(it) {
    if (Session.answered) return;
    dropLiveAttempt();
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
    if (Session.mode === 'srs' && it.srsKey) srsAnswer(it.srsKey, true);
    var v = speakVerdict(score, []);
    var fb = '<div class="feedback ok"><div class="fb-title">' + v.icon + ' ' + esc(v.title) + '</div>' +
      '<div class="fb-answer">' + esc(q.en) + '</div>' +
      (score !== null && score !== undefined ? '<div class="fb-score">유사도 ' + score + '% · “' + esc(v.sub) + '”</div>' : '') +
      explainBlock(q, true) + '</div>';
    $('#fbSlot').innerHTML = fb;
    updateProgress();
    var btn = $('#checkBtn');
    btn.textContent = '계속';
    btn.onclick = function () { nextQuestion(); };
    countDay(true);
    saveLessonProgress(Session.idx + 1);
  }

  function submitAnswer(it) {
    if (Session.answered) return;
    var q = it.q;
    var ok = false;
    var correctText = '';
    var aposOnly = false;

    if (q.type === 'type') {
      var typed = String(Session.state.typed || '').trim();
      correctText = String(q.answer || '');
      var verdict = checkTyped(typed, q);
      ok = verdict !== 'no';
      aposOnly = verdict === 'apos';
      Session.state.typed = typed;
      Session.answered = true;
      var typeIn = $('#typeInput');
      if (typeIn) {
        typeIn.readOnly = true;
        typeIn.classList.add(ok ? 'ok' : 'no');
        try { typeIn.blur(); } catch (e) { }
      }
    } else if (q.type === 'assemble') {
      var built = Session.state.arranged.map(function (i) { return Session.state.bank[i]; }).join(' ');
      correctText = q.en;
      ok = normalize(built) === normalize(q.en);
      Session.answered = true;
      $$('.chip', $('#answerZone')).forEach(function (c) { c.style.pointerEvents = 'none'; });
    } else {
      var sel = Session.state.selected;
      var curOpts = Session.state.options || q.options || [];
      var curAns = (Session.state.answer !== undefined && Session.state.answer !== null) ? Session.state.answer : q.answer;
      correctText = curOpts[curAns];
      if (q.type === 'listen') correctText = q.en;
      ok = sel === curAns;
      Session.answered = true;
      $$('.opt', $('#lessonBody')).forEach(function (o) {
        var i = parseInt(o.getAttribute('data-opt'), 10);
        o.classList.add('dim');
        if (i === curAns) o.classList.add('right');
        if (i === sel && !ok) o.classList.add('wrong');
        o.style.pointerEvents = 'none';
      });
      if (q.type === 'blank') {
        var slot = $('#blankSlot');
        if (slot) { slot.textContent = curOpts[curAns]; slot.classList.add(ok ? 'ok' : 'no'); }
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
    if (Session.mode === 'srs' && it.srsKey) srsAnswer(it.srsKey, ok);
    Session.results.push({ qid: it.qid, ok: ok });
    countDay(ok);
    updateProgress();

    var fb = '';
    if (ok) {
      fb += '<div class="feedback ok"><div class="fb-title">🎉 정답이에요!' + (Session.combo >= 3 ? ' ' + Session.combo + '연속!' : '') + '</div>';
      if (q.type === 'type') {
        fb += '<div class="fb-typed-ok">내가 쓴 답: ' + esc(Session.state.typed) + ' ✓</div>';
        fb += '<div class="fb-answer">' + esc(correctText) + '</div>';
        if (aposOnly) fb += '<div class="fb-ko">어퍼스트로피(\')까지 쓰면 더 정확해요 — ' + esc(correctText) + '</div>';
      } else {
        fb += '<div class="fb-answer">' + esc(correctText) + (q.type === 'listen' && q.ko ? ' — ' + esc(q.ko) : '') + '</div>';
      }
      fb += explainBlock(q, true);
      fb += '</div>';
    } else {
      fb += '<div class="feedback no"><div class="fb-title">😅 아쉬워요</div>';
      if (q.type === 'type') {
        fb += '<div class="fb-typed">내가 쓴 답: ' + esc(Session.state.typed || '(아무것도 안 썼어요)') + '</div>';
        fb += '<div class="fb-answer">정답: <b class="fb-right">' + esc(correctText) + '</b></div>';
        if (q.sentence) fb += '<div class="fb-filled">' + esc(qSentence(q)) + '</div>';
      } else {
        fb += '<div class="fb-answer">정답: ' + esc(correctText) + '</div>';
      }
      if (q.ko) fb += '<div class="fb-ko">' + esc(q.ko) + '</div>';
      fb += explainBlock(q, false);
      fb += '</div>';
    }
    $('#fbSlot').innerHTML = fb;
    var btn = $('#checkBtn');
    btn.textContent = '계속';
    btn.disabled = false;
    btn.onclick = function () { nextQuestion(); };
    saveLessonProgress(Session.idx + 1);
  }

  function countDay(ok) {
    var day = ensureDay();
    day.total = (day.total || 0) + 1;
    if (ok) day.correct = (day.correct || 0) + 1;
    saveState();
  }

  function nextQuestion() {
    Session.idx++;
    if (Session.idx >= Session.items.length) { finishSession(); return; }
    saveLessonProgress(Session.idx);
    renderQuestion();
  }

  function addWrong(it) {
    if (!it || it.srs || !it.q) return;
    var id = it.qid;
    if (!id) return;
    var prev = state.wrong[id];
    state.wrong[id] = {
      q: it.q,
      qid: id,
      unitId: it.unitId,
      lessonId: it.lessonId,
      source: it.source || { unitTitle: it.unitId, lessonTitle: it.lessonId },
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
    saveState();
  }
  function removeWrong(qid) {
    if (state.wrong[qid]) { delete state.wrong[qid]; saveState(); }
  }

  function finishSession() {
    var snap = Session;
    var total = snap.items.length || 0;
    var accuracy = total ? snap.correct / total : 0;
    var gained = 5 + snap.correct * 10 + (accuracy >= 0.9 ? 20 : 0);

    if (snap.mode === 'lesson' && snap.lesson) {
      var key = lessonKey(snap.unit.id, snap.lesson.id);
      var rec = state.lessons[key] || { done: false, best: 0, tries: 0 };
      rec.done = true;
      rec.best = Math.max(rec.best || 0, accuracy);
      rec.tries = (rec.tries || 0) + 1;
      rec.lastAt = Date.now();
      state.lessons[key] = rec;
      var day = ensureDay();
      if (day.lessons.indexOf(snap.lesson.id) === -1) day.lessons.push(snap.lesson.id);
      clearLessonProgress(snap.lesson.id);
      saveState();
    }
    awardXp(gained);
    Sound.complete();
    showResult(snap, { total: total, accuracy: accuracy, gained: gained });
  }

  function awardXp(n) {
    if (!n) return 0;
    state.xp = (state.xp || 0) + n;
    var today = dateKey();
    var day = ensureDay(today);
    day.xp = (day.xp || 0) + n;
    if (state.lastStudyDate !== today) {
      var y = new Date();
      y.setDate(y.getDate() - 1);
      state.streak = state.lastStudyDate === dateKey(y) ? (state.streak || 0) + 1 : 1;
      state.lastStudyDate = today;
    }
    saveState();
    refreshHud();
    return n;
  }

  function showResult(snap, r) {
    var pct = Math.round(r.accuracy * 100);
    var msg = pct >= 90 ? '완벽에 가까워요! 👏' : pct >= 70 ? '좋아요, 이대로 쭉 가요!' : '틀린 문장은 해설로 한 번 더 봐요.';
    var wrongItems = snap.results.filter(function (x) { return !x.ok; });
    var h = '<div class="result-card">';
    h += '<div class="result-emoji">' + (pct >= 90 ? '🏆' : '🎉') + '</div>';
    h += '<h2 class="result-title">' + (snap.mode === 'lesson' ? '레슨 완료!' : '복습 완료!') + '</h2>';
    h += '<p class="result-sub">' + esc(snap.title) + '</p>';
    h += '<div class="result-score"><b>' + pct + '%</b><small>정답률</small></div>';
    h += '<div class="result-chips">';
    h += '<span class="result-chip ok">✅ ' + snap.correct + '개 정답</span>';
    h += '<span class="result-chip no">✕ ' + snap.wrong + '개 틀림</span>';
    h += '<span class="result-chip xp">💎 +' + r.gained + ' XP</span>';
    h += '</div>';
    h += '<p class="result-msg">' + esc(msg) + '</p>';

    if (wrongItems.length) {
      h += '<div class="result-wrong"><div class="rw-cap">틀린 문장 · 해설</div>';
      wrongItems.forEach(function (w) {
        var idx = -1;
        for (var i = 0; i < snap.items.length; i++) if (snap.items[i].qid === w.qid) idx = i;
        var it = idx >= 0 ? snap.items[idx] : null;
        if (!it) return;
        var q = it.q;
        h += '<div class="rw-item"><b>' + esc(qSentence(q)) + '</b>';
        if (q.ko) h += '<span>' + esc(q.ko) + '</span>';
        var tip = q.explain || q.tip || q.pron || '';
        if (tip) h += '<p><span class="fb-explain-label">💡</span>' + esc(tip) + '</p>';
        h += '</div>';
      });
      h += '</div>';
    }

    h += '<div class="result-actions">';
    if (snap.mode === 'lesson' && snap.unit && snap.lesson) {
      h += '<button class="btn btn-primary btn-block" id="resAgain">다시 풀기</button>';
    }
    h += '<button class="btn btn-sky btn-block" id="resReview">🔁 복습 탭 가기</button>';
    h += '<button class="btn btn-ghost btn-block" id="resHome">🏠 학습 홈으로</button>';
    h += '</div></div>';

    var box = $('#result');
    box.innerHTML = h;
    box.classList.remove('hidden');
    $('#lesson').classList.add('hidden');
    var again = $('#resAgain');
    if (again) again.addEventListener('click', function () {
      box.classList.add('hidden');
      startLesson(snap.unit, snap.lesson);
    });
    $('#resReview').addEventListener('click', function () {
      box.classList.add('hidden');
      document.body.style.overflow = '';
      switchTab('review');
    });
    $('#resHome').addEventListener('click', function () {
      box.classList.add('hidden');
      document.body.style.overflow = '';
      switchTab('home');
    });
  }

  function closeLesson() {
    dropLiveAttempt();
    TTS.stop();
    $('#lesson').classList.add('hidden');
    $('#result').classList.add('hidden');
    document.body.style.overflow = '';
    if (currentTab === 'home') renderHome();
    else if (currentTab === 'review') renderReview();
    else if (currentTab === 'shadow') renderShadow();
    else if (currentTab === 'report') renderReport();
    refreshHud();
  }

  /* =========================================================
   * 9. SRS · 표현집
   * ======================================================= */
  var SRS_STAGE_LABEL = ['1일 간격', '3일 간격', '7일 간격', '마스터'];
  var SRS_NEXT_DAYS = [1, 3, 7];

  function srsStore() { if (!state.srs || typeof state.srs !== 'object') state.srs = {}; return state.srs; }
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
      .filter(function (e) { return e && nonEmpty(e.en) && inConv(e.en); });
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
  function wrongEntries() {
    return Object.keys(state.wrong || {}).map(function (k) { return state.wrong[k]; })
      .filter(function (w) {
        if (!w || !w.q) return false;
        var live = QINDEX[w.qid];
        if (live) return true;
        return inConv(qSentence(w.q)) || inConv(w.q.en || '');
      })
      .map(function (w) {
        var live = QINDEX[w.qid];
        if (live) {
          return {
            q: live.q, qid: w.qid, unitId: live.unit.id, lessonId: live.lesson.id,
            source: { unitTitle: live.unit.title, lessonTitle: live.lesson.title },
            count: w.count, lastAt: w.lastAt,
          };
        }
        return w;
      })
      .sort(function (a, b) { return (b.lastAt || 0) - (a.lastAt || 0); });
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
    var en = qSentence(it.q);
    if (!isEnglish(en)) return;
    var src = it.source ? it.source.lessonTitle : '';
    var e = registerSrs({ en: en, ko: it.q.ko || '', pron: it.q.pron || qTip(it.q), src: src }, 'wrong');
    if (e) { e.q = it.q; e.qid = it.qid; saveState(); }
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
    if ((e.due || today) > today) return e;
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

  function starBtnHtml(p) {
    if (!p || !nonEmpty(p.en)) return '';
    var on = isBookmarked(p.en);
    return '<button class="bm-star' + (on ? ' on' : '') + '" data-bm="' + esc(encodeURIComponent(JSON.stringify({
      en: String(p.en || ''), ko: String(p.ko || ''), pron: String(p.pron || ''), src: String(p.src || ''),
    }))) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + (on ? '표현집에서 빼기' : '표현집에 담기') + '">' + (on ? '★' : '☆') + '</button>';
  }
  function syncStars(en, on) {
    var key = srsKeyOf(en);
    $$('[data-bm]').forEach(function (b) {
      var p = null;
      try { p = JSON.parse(decodeURIComponent(b.getAttribute('data-bm'))); } catch (e) { p = null; }
      if (!p || srsKeyOf(p.en) !== key) return;
      b.classList.toggle('on', on);
      b.textContent = on ? '★' : '☆';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', on ? '표현집에서 빼기' : '표현집에 담기');
    });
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
      source: { unitTitle: '복습', lessonTitle: e.src || '내 표현집' },
      srs: true,
      srsKey: srsKeyOf(e.en),
    };
  }
  function startSrsSession(entries, allowEarly) {
    var today = dateKey();
    var list = (entries || []).filter(function (e) { return allowEarly || (e.due || today) <= today; });
    if (!list.length) { toast('복습할 문장이 없어요'); return; }
    startSession({
      items: list.slice(0, 20).map(srsToItem),
      mode: 'srs',
      title: allowEarly ? '미리 복습' : '오늘의 복습',
      unitTitle: '복습',
    });
  }

  /* =========================================================
   * 9b. 망각곡선 카드 (간격 반복 플래시카드)
   *   daily-lessons.js 의 모든 문장을 중복 없이 모아
   *   😎 외웠어요는 3 → 7 → 14 → 30일 간격으로 다시 만나고,
   *   🕰 오래된기억은 7일 뒤에 다시 만난다.
   * ======================================================= */
  var CARD_DAY = 86400000;
  var CARD_AGAIN_MS = 10 * 60000;        /* 😵 다시 → 10분 뒤 큐 */
  var CARD_STEPS = [3, 7, 14, 30];       /* 😎 외웠어요 간격 (v3.4.27: 첫 간격 1일 → 3일) */
  var CARD_OLD_DAYS = 7;                 /* 🕰 오래된기억 → 7일 뒤 */

  function cardStore() { if (!state.cards || typeof state.cards !== 'object') state.cards = {}; return state.cards; }

  /* 카드 키 — 축약형(I'm ↔ I am)만 다른 문장은 같은 카드로 본다 */
  var CARD_SAME_FORM = [
    [/\bim\b/g, 'i am'], [/\bive\b/g, 'i have'], [/\byoure\b/g, 'you are'],
    [/\btheyre\b/g, 'they are'], [/\bhes\b/g, 'he is'], [/\bshes\b/g, 'she is'],
    [/\bits\b/g, 'it is'], [/\bthats\b/g, 'that is'], [/\bwhats\b/g, 'what is'],
    [/\bwheres\b/g, 'where is'], [/\bwhos\b/g, 'who is'],
    [/\bdont\b/g, 'do not'], [/\bdoesnt\b/g, 'does not'], [/\bdidnt\b/g, 'did not'],
    [/\bcant\b/g, 'cannot'], [/\bwont\b/g, 'will not'], [/\bhavent\b/g, 'have not'],
    [/\bhasnt\b/g, 'has not'], [/\bisnt\b/g, 'is not'], [/\barent\b/g, 'are not'],
    [/\bwasnt\b/g, 'was not'], [/\bwerent\b/g, 'were not'],
    [/\bwouldnt\b/g, 'would not'], [/\bshouldnt\b/g, 'should not'], [/\bcouldnt\b/g, 'could not'],
    [/\blets\b/g, 'let us'],
  ];
  function cardKey(en) {
    var k = normalize(en);
    for (var i = 0; i < CARD_SAME_FORM.length; i++) k = k.replace(CARD_SAME_FORM[i][0], CARD_SAME_FORM[i][1]);
    return k;
  }
  /* 한국어 뜻 키 — 앞의 '나·네·A:'나 '(설명)' 괄호만 다른 뜻은 같은 카드로 본다 */
  function cardKoKey(ko) {
    var k = normalize(ko);
    k = k.replace(/\([^)]*\)/g, ' ').replace(/다시\s*한\s*번/g, '다시');
    k = k.replace(/\s+/g, ' ').trim();
    k = k.replace(/^(a|b|나|나는|내가|저|저는|네|예|아니요|아니)\s+/, '');
    return k;
  }
  /* 대표 카드 고르기 — 긴 문장 우선, 'No,' 같은 대답 문장은 뒤로 */
  function cardScore(c) {
    var n = String(c.en).split(/\s+/).length;
    if (/^(no|yes|a|b)\b/i.test(String(c.en).trim())) n -= 1;
    return n;
  }
  /* 카드로 쓸 수 있는 문장인지 — 단어 하나짜리 보기나 소문자 조각은 카드로 만들지 않는다 */
  function cardableSentence(en) {
    var s = String(en || '').trim();
    if (!s) return false;
    var words = s.split(/\s+/).length;
    if (words < 2) return false;
    if (words < 3 && !/^["'A-Z0-9]/.test(s)) return false;   /* 두 단어짜리 소문자 조각(예: take a nap) 제외 */
    return true;
  }

  /* 모든 유닛의 표현(phrases) + 문제 문장을 영어·한국어 뜻 기준으로 중복 없이 모은다
     · 한국어 뜻이 없으면 카드에 넣지 않는다(영어-영어 카드 방지)
     · I'm/I am, 문장부호만 다른 문장과 뜻이 같은 카드는 1장으로 합친다 */
  var DECK = (function () {
    var raw = [];
    function put(en, ko, pron, tip, u, l, strict) {
      en = String(en == null ? '' : en).trim();
      ko = String(ko == null ? '' : ko).trim();
      if (!en || !isEnglish(en)) return;
      if (!ko || !/[가-힣]/.test(ko)) return;              /* 뜻이 없으면 카드 아님 */
      if (strict && !cardableSentence(en)) return;         /* 문제 보기 조각은 카드 아님 */
      if (strict && /^(a|b)\s*[:,]/i.test(en)) return;        /* 'A: … B: …' 대화 연습은 카드 아님 */
      var key = normalize(en);                             /* 저장 키 — 그대로인 카드는 예전 학습 기록이 이어진다 */
      var dk = cardKey(en);                                /* 합치기용 키 — 축약형만 다른 문장을 묶는다 */
      if (!key || !dk) return;
      raw.push({
        key: key, dk: dk, koKey: cardKoKey(ko), en: en, ko: ko, own: !strict,
        pron: String(pron || ''), tip: String(tip || ''),
        uid: u.id, date: u.date || '', dateText: dayLabel(u.date), context: (l && l.title) || '',
        emoji: u.emoji || '💬', unitTitle: cardTitle(u),
      });
    }
    ORDER.forEach(function (u) {
      unitLessons(u).forEach(function (l) {
        (l.phrases || []).forEach(function (p) {
          if (!p || p.noCard) return;
          put(p.en, p.ko, p.pron, '', u, l, false);
        });
        (l.questions || []).forEach(function (q) {
          if (!q || q.noCard) return;
          if (q.type === 'type' && String(q.answer || '').trim().indexOf(' ') < 0) return;  /* 단어 받아쓰기 문제 */
          put(qSentence(q), q.ko, q.pron || '', q.explain || q.tip || '', u, l, true);
        });
      });
    });

    function fill(cur, c) {              /* 빈 발음·해설은 채워 준다 */
      if (!cur.pron && c.pron) cur.pron = c.pron;
      if (!cur.tip && c.tip) cur.tip = c.tip;
    }
    function adopt(cur, c) {             /* 더 나은 표기를 대표로 삼는다 */
      var pron = cur.pron, tip = cur.tip;
      cur.en = c.en; cur.key = c.key; cur.dk = c.dk; cur.ko = c.ko || cur.ko; cur.own = cur.own || c.own;
      cur.pron = pron || c.pron; cur.tip = tip || c.tip;
      cur.uid = c.uid; cur.date = c.date; cur.dateText = c.dateText;
      cur.context = c.context; cur.emoji = c.emoji; cur.unitTitle = c.unitTitle;
    }

    /* 내가 한 문장(phrases)을 먼저 넣고, 문제에서만 나온 문장은 뒤에 붙인다.
       겹치면 내가 한 문장이 대표가 된다(카드는 표현 중심으로 짧게). */
    var byEn = {}, list = [];
    raw.forEach(function (c) {
      var cur = byEn[c.dk];
      if (!cur) { byEn[c.dk] = c; list.push(c); return; }
      fill(cur, c);                     /* I'm / I am 은 먼저 나온 표기를 그대로 둔다 */
      if (!cur.own && c.own) adopt(cur, c);
    });

    var byKo = {}, out = [];
    list.forEach(function (c) {
      if (!c.koKey) { out.push(c); return; }
      var cur = byKo[c.koKey];
      if (!cur) { byKo[c.koKey] = c; out.push(c); return; }
      fill(cur, c);
      if (cur.own === c.own ? cardScore(c) > cardScore(cur) : c.own) adopt(cur, c);
    });
    window.DL_DECK = out;                /* 검증용: 카드 전체를 그대로 들여다볼 수 있게 */
    return out;
  })();
  var DECK_BY_KEY = {};
  DECK.forEach(function (c) { DECK_BY_KEY[c.key] = c; });

  function isCardDue(c) {
    var r = cardStore()[c.key];
    if (!r) return true;                              /* 아직 안 본 새 카드 */
    return (typeof r.due === 'number' ? r.due : 0) <= Date.now();
  }
  function cardDueList() { return DECK.filter(isCardDue); }
  function cardDueCount() { return cardDueList().length; }
  function cardIntervalOf(c) { var r = cardStore()[c.key]; return r && typeof r.interval === 'number' ? r.interval : 0; }
  function cardLevelOf(c) { var r = cardStore()[c.key]; return r ? (r.level || 'new') : 'new'; }

  function cardNextGap(c) {
    var cur = cardIntervalOf(c), next = CARD_STEPS[0];
    for (var i = 0; i < CARD_STEPS.length; i++) {
      if (CARD_STEPS[i] > cur) { next = CARD_STEPS[i]; break; }
      if (i === CARD_STEPS.length - 1) next = CARD_STEPS[i];
    }
    return next;
  }
  function cardLevelLabel(c) {
    var lv = cardLevelOf(c), gap = cardIntervalOf(c);
    if (lv === 'mastered') return '😎 외움';
    if (lv === 'learning') return gap ? '📚 간격 ' + gap + '일' : '📚 다시 보는 중';
    return '✨ 새 카드';
  }
  function dueWhenLabel(ts) {
    var diff = ts - Date.now();
    if (diff <= 0) return '지금';
    if (diff < 3600000) return Math.max(1, Math.round(diff / 60000)) + '분 뒤';
    if (diff < CARD_DAY) return Math.round(diff / 3600000) + '시간 뒤';
    var d = new Date(ts);
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }
  function nextCardDueText() {
    var soon = null;
    DECK.forEach(function (c) {
      var r = cardStore()[c.key];
      if (!r || typeof r.due !== 'number') return;
      if (soon === null || r.due < soon) soon = r.due;
    });
    return soon === null ? '' : dueWhenLabel(soon);
  }

  /* 카드 한 장 채점 — interval·due·reps·level 저장 */
  function rateCard(card, kind) {
    var store = cardStore();
    var now = Date.now();
    var e = store[card.key] || { interval: 0, due: 0, reps: 0, level: 'new', lapses: 0 };
    if (kind === 'again') {
      e.interval = 0;
      e.due = now + CARD_AGAIN_MS;
      e.level = 'learning';
      e.lapses = (e.lapses || 0) + 1;
    } else if (kind === 'hard') {
      e.interval = 1;
      e.due = now + CARD_DAY;
      e.level = 'learning';
      e.lapses = (e.lapses || 0) + 1;
    } else if (kind === 'old') {
      e.interval = CARD_OLD_DAYS;
      e.due = now + CARD_OLD_DAYS * CARD_DAY;
      e.level = 'learning';
    } else {
      var next = cardNextGap(card);
      e.interval = next;
      e.due = now + next * CARD_DAY;
      e.level = next >= 30 ? 'mastered' : 'learning';
    }
    e.reps = (e.reps || 0) + 1;
    e.lastAt = now;
    if (!e.en) e.en = card.en;
    store[card.key] = e;
    saveState();
  }

  var cardSession = { filter: 'due', keys: [], pos: 0, flipped: false, stat: { again: 0, hard: 0, good: 0, old: 0 }, inited: false, includeRated: false };
  var CARD_BATCH = 20;                   /* 한 번에 넘기는 카드 수 — 하루에 다 몰아 보지 않게 */

  function cardDir() { return state.cardsDir === 'en' ? 'en' : 'ko'; }

  function startCardSession(filter, includeRated) {
    cardSession.filter = filter === 'all' ? 'all' : 'due';
    cardSession.includeRated = cardSession.filter === 'all' && !!includeRated;
    if (cardSession.filter === 'all') {
      /* v3.4.28: '전체 카드'는 맨 윗장(첫 카드)이 아니라 맨 아랫장(마지막 카드)부터 넘긴다
         v3.4.34: 이미 분류해서 복습 시각이 아직 안 된 카드는 건너뛰고
         아직 안 본 새 카드 + 복습 시각(due <= now)이 돌아온 카드만 맨 아랫장부터 차례로 넘긴다.
         '처음부터 다시 보기'(includeRated=true)일 때만 분류와 상관없이 전체 카드를 로드한다. */
      cardSession.keys = (cardSession.includeRated ? DECK.slice() : DECK.filter(isCardDue))
        .map(function (c) { return c.key; }).reverse();
    } else {
      var store = cardStore();
      cardSession.keys = cardDueList().sort(function (a, b) {
        var ra = store[a.key], rb = store[b.key];
        return ((ra && ra.due) || 0) - ((rb && rb.due) || 0);
      }).slice(0, CARD_BATCH).map(function (c) { return c.key; });
    }
    cardSession.pos = 0;
    cardSession.flipped = false;
    cardSession.stat = { again: 0, hard: 0, good: 0, old: 0 };
    cardSession.inited = true;
  }

  function flipCard() {
    var wrap = $('#flashWrap');
    if (!wrap) return;
    var flip = !wrap.classList.contains('flipped');
    wrap.classList.toggle('flipped', flip);
    cardSession.flipped = flip;
    var row = $('#rateRow');
    if (row) row.classList.toggle('idle', !flip);
    var front = $('.flash-face.front', wrap);
    var back = $('.flash-face.back', wrap);
    if (front) { front.inert = flip; front.setAttribute('aria-hidden', flip ? 'true' : 'false'); }
    if (back) { back.inert = !flip; back.setAttribute('aria-hidden', flip ? 'false' : 'true'); }
    /* 정답을 보면 바로 채점할 수 있게 버튼을 탭바 위로 끌어올린다 */
    if (flip && row) {
      var r = row.getBoundingClientRect();
      var limit = window.innerHeight - 76;
      if (r.bottom > limit && window.scrollBy) {
        window.scrollBy({ top: r.bottom - limit + 8, behavior: 'smooth' });
      }
    }
    Sound.click();
  }

  function answerCard(kind) {
    var key = cardSession.keys[cardSession.pos];
    var card = key ? DECK_BY_KEY[key] : null;
    if (!card) return;
    if (!cardSession.flipped) { flipCard(); return; }   /* 정답을 먼저 보게 한다 */
    rateCard(card, kind);
    if (kind === 'again') cardSession.stat.again++;
    else if (kind === 'hard') cardSession.stat.hard++;
    else if (kind === 'old') cardSession.stat.old++;
    else cardSession.stat.good++;
    cardSession.pos += 1;
    cardSession.flipped = false;
    if (kind !== 'again') awardXp(2);
    renderCards();
    refreshHud();
    if (cardSession.pos >= cardSession.keys.length) Sound.complete();
  }

  function renderCards() {
    var scr = $('#screen-cards');
    if (!scr) return;
    if (!cardSession.inited) startCardSession('due');
    var due = cardDueCount(), total = DECK.length;
    var allLeft = due;                    /* v3.4.34: 아직 안 본 새 카드 + 복습 시각 돌아온 카드 = '전체 카드'에 남은 장수 */
    var dir = cardDir();
    var batchLeft = Math.max(0, cardSession.keys.length - cardSession.pos);
    var remaining = cardSession.filter === 'all' ? batchLeft : (cardSession.keys.length ? batchLeft : due);

    var h = '<div class="page-head"><h1>🃏 카드</h1><p>한 장씩 넘기며 잊어버릴 때 맞춰 다시 봐요. 외운 카드는 간격이 벌어져요.</p></div>';

    h += '<div class="cards-hero">';
    h += '<div class="ch-top"><span class="ch-kicker">오늘 볼 카드</span><span class="ch-all">전체 ' + total + '장</span></div>';
    h += '<div class="ch-num"><b>' + Math.min(due, CARD_BATCH) + '</b>장 <span>준비됐어요</span></div>';
    h += '<div class="ch-sub">한 번에 ' + CARD_BATCH + '장씩 · 복습할 카드 ' + due + '장 중에서 골라요 · 간격 3→7→14→30일</div>';
    h += '</div>';

    h += '<div class="filter-row">';
    h += '<button class="chip-filter' + (cardSession.filter === 'due' ? ' active' : '') + '" data-card-filter="due">오늘 복습 ' + Math.min(due, CARD_BATCH) + '</button>';
    h += '<button class="chip-filter' + (cardSession.filter === 'all' ? ' active' : '') + '" data-card-filter="all">전체 카드 ' + allLeft + '</button>';
    h += '</div>';
    h += '<p class="card-left-note">' + (cardSession.filter === 'all' && cardSession.includeRated
      ? '전체 ' + total + '장을 처음부터 다시 보는 중'
      : '<b>' + allLeft + '</b> / ' + total + '장 남음 · 분류한 카드는 복습 시각이 되면 다시 나와요') + '</p>';

    h += '<div class="card-tools"><span class="ct-label">앞면</span><div class="seg">';
    h += '<button data-card-dir="ko" class="' + (dir === 'ko' ? 'active' : '') + '">한 → 영</button>';
    h += '<button data-card-dir="en" class="' + (dir === 'en' ? 'active' : '') + '">영 → 한</button>';
    h += '</div></div>';

    var key = cardSession.keys[cardSession.pos];
    var card = key ? DECK_BY_KEY[key] : null;

    if (!card) {
      var noneToday = cardSession.keys.length === 0;
      var allClassified = cardSession.filter === 'all' && !cardSession.includeRated && allLeft === 0;
      var nextDue = nextCardDueText();
      if (allClassified) {
        /* v3.4.34: 전체 카드 남은 수 0 → 모든 카드를 분류했어요! + 다음 복습 시각 + 처음부터 다시 보기 */
        h += '<div class="cards-done">';
        h += '<div class="cd-big">🎉</div>';
        h += '<h2>모든 카드를 분류했어요!</h2>';
        h += '<p>남은 카드 <b>0</b> / ' + total + '장' + (nextDue ? ' · 다음 복습은 <b>' + esc(nextDue) + '</b>에 있어요.' : '') + '</p>';
        if (cardSession.keys.length) {
          h += '<div class="cd-stats">';
          h += '<span>😵 다시 <b>' + (cardSession.stat.again || 0) + '</b></span>';
          h += '<span>🤔 헷갈림 <b>' + (cardSession.stat.hard || 0) + '</b></span>';
          h += '<span>😎 외웠어요 <b>' + (cardSession.stat.good || 0) + '</b></span>';
          h += '<span>🕰️ 오래된기억 <b>' + (cardSession.stat.old || 0) + '</b></span>';
          h += '</div>';
          h += '<p class="cd-note">' + cardSession.keys.length + '장을 분류했어요. 기억이 흐려질 때 다시 나와요.</p>';
        }
        h += '<div class="cd-actions">';
        h += '<button class="btn btn-ghost" data-card-restart-all>📚 처음부터 다시 보기</button>';
        h += '</div>';
        h += '</div>';
        scr.innerHTML = h;
        return;
      }
      h += '<div class="cards-done">';
      h += '<div class="cd-big">' + (noneToday ? '🌿' : '🎉') + '</div>';
      h += '<h2>' + (noneToday ? '오늘 복습할 카드가 없어요' : '오늘 카드 다 넘겼어요!') + '</h2>';
      if (noneToday) {
        h += '<p>' + (nextDue ? '다음 복습은 <b>' + esc(nextDue) + '</b>에 있어요.' : '아직 저장된 카드가 없어요.') + '</p>';
      } else {
        h += '<p>' + cardSession.keys.length + '장을 넘겼어요. 기억이 흐려질 때 다시 나와요.</p>';
        h += '<div class="cd-stats">';
        h += '<span>😵 다시 <b>' + (cardSession.stat.again || 0) + '</b></span>';
        h += '<span>🤔 헷갈림 <b>' + (cardSession.stat.hard || 0) + '</b></span>';
        h += '<span>😎 외웠어요 <b>' + (cardSession.stat.good || 0) + '</b></span>';
        h += '<span>🕰️ 오래된기억 <b>' + (cardSession.stat.old || 0) + '</b></span>';
        h += '</div>';
        if (due > 0) h += '<p class="cd-note">아직 오늘 볼 카드가 ' + due + '장 더 있어요. 한 번에 ' + CARD_BATCH + '장씩 나눠 봐요.</p>';
      }
      h += '<div class="cd-actions">';
      h += '<button class="btn btn-primary" data-card-next>' + (due > 0 ? '▶ 다음 ' + Math.min(CARD_BATCH, due) + '장 보기' : '🔄 오늘 복습 다시 보기') + '</button>';
      if (cardSession.filter === 'all' && !cardSession.includeRated) {
        h += '<button class="btn btn-ghost" data-card-restart-all>📚 처음부터 다시 보기</button>';
      } else {
        h += '<button class="btn btn-ghost" data-card-all>🗂 전체 카드 보기</button>';
      }
      h += '</div>';
      h += '</div>';
      scr.innerHTML = h;
      return;
    }

    var frontText = dir === 'ko' ? (card.ko || card.en) : card.en;
    h += '<div class="flash-wrap' + (cardSession.flipped ? ' flipped' : '') + '" id="flashWrap">';
    h += '<div class="flash" id="flashCard" role="button" tabindex="0" aria-label="카드를 눌러 정답 보기">';
    h += '<div class="flash-inner">';

    h += '<div class="flash-face front"' + (cardSession.flipped ? ' inert aria-hidden="true"' : '') + '>';
    h += '<div class="ff-top"><span class="ff-tag">' + esc(card.dateText) + (card.context ? ' · ' + esc(card.context) : '') + '</span><span class="ff-level">' + cardLevelLabel(card) + '</span></div>';
    h += '<p class="ff-text">' + esc(frontText) + '</p>';
    if (dir === 'en') h += '<button class="btn btn-sky btn-sm ff-say" data-say="' + esc(encodeURIComponent(card.en)) + '">🔊 듣기</button>';
    h += '<span class="ff-hint">👆 카드를 누르면 ' + (dir === 'ko' ? '영어 문장' : '뜻') + '이 보여요</span>';
    h += '</div>';

    h += '<div class="flash-face back"' + (cardSession.flipped ? '' : ' inert aria-hidden="true"') + '>';
    h += '<div class="ff-top"><span class="ff-tag">' + (dir === 'ko' ? '영어로' : '뜻은') + '</span><span class="ff-level">' + cardLevelLabel(card) + '</span></div>';
    h += '<p class="ff-en">' + esc(card.en) + '</p>';
    if (card.ko) h += '<p class="ff-ko">' + esc(card.ko) + '</p>';
    h += '<div class="ff-actions"><button class="btn btn-sky btn-sm" data-say="' + esc(encodeURIComponent(card.en)) + '">🔊 원어민 발음</button></div>';
    if (card.pron) h += '<p class="ff-pron">🗣 ' + esc(card.pron) + '</p>';
    if (card.tip) h += '<p class="ff-tip"><span class="ff-tip-ico">💡</span>' + esc(card.tip) + '</p>';
    h += '</div>';

    h += '</div></div>';

    h += '<div class="rate-row' + (cardSession.flipped ? '' : ' idle') + '" id="rateRow">';
    h += '<button class="rate-btn again" data-rate="again"><span>😵</span><b>다시</b><small>10분 뒤</small></button>';
    h += '<button class="rate-btn hard" data-rate="hard"><span>🤔</span><b>헷갈림</b><small>1일 뒤</small></button>';
    h += '<button class="rate-btn good" data-rate="good"><span>😎</span><b>외웠어요</b><small>' + cardNextGap(card) + '일 뒤</small></button>';
    h += '<button class="rate-btn old" data-rate="old"><span>🕰️</span><b>오래된기억</b><small>' + CARD_OLD_DAYS + '일 뒤</small></button>';
    h += '</div>';
    h += '</div>';

    h += '<p class="foot-note">' + remaining + '장 남았어요 · 카드를 누르면 뒤집혀요</p>';

    scr.innerHTML = h;
  }

  function bindCards() {
    var scr = $('#screen-cards');
    if (!scr) return;
    scr.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-say]'))) { Sound.click(); TTS.speak(decodeSay(t), 1); return; }
      if ((t = e.target.closest('[data-rate]'))) { answerCard(t.getAttribute('data-rate')); return; }
      if ((t = e.target.closest('[data-card-dir]'))) {
        state.cardsDir = t.getAttribute('data-card-dir') === 'en' ? 'en' : 'ko';
        saveState();
        cardSession.flipped = false;
        renderCards();
        return;
      }
      if ((t = e.target.closest('[data-card-filter]'))) { startCardSession(t.getAttribute('data-card-filter')); renderCards(); return; }
      if ((t = e.target.closest('[data-card-restart-all]'))) { startCardSession('all', true); renderCards(); return; }
      if ((t = e.target.closest('[data-card-restart]'))) { startCardSession(cardSession.filter); renderCards(); return; }
      if ((t = e.target.closest('[data-card-next]'))) { startCardSession('due'); renderCards(); return; }
      if ((t = e.target.closest('[data-card-all]'))) { startCardSession('all'); renderCards(); return; }
      if ((t = e.target.closest('#flashCard'))) { flipCard(); return; }
    });
    scr.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (!e.target.closest('#flashCard')) return;
      e.preventDefault();
      flipCard();
    });
  }

  /* =========================================================
   * 10. review screen
   * ======================================================= */
  function renderReview() {
    var due = dueList();
    var pending = pendingList();
    var wrongs = wrongEntries();
    var bm = bookmarkList();
    var today = dateKey();

    var h = '<div class="page-head"><h1>🔁 복습</h1><p>내가 틀린 문장과 ★로 담은 표현을 1일 → 3일 → 7일 간격으로 다시 만나요.</p></div>';

    if (due.length) {
      var byStage = [0, 0, 0];
      due.forEach(function (e) { var s = e.stage || 0; if (s < 3) byStage[s]++; });
      h += '<div class="due-card">';
      h += '<div class="due-kicker">오늘의 복습</div>';
      h += '<div class="due-num"><b>' + due.length + '</b>문장이 기다려요</div>';
      h += '<div class="due-chips"><span>1일 간격 ' + byStage[0] + '</span><span>3일 간격 ' + byStage[1] + '</span><span>7일 간격 ' + byStage[2] + '</span></div>';
      h += '<button class="btn btn-primary btn-block" id="startDueReview">오늘의 복습 시작 · ' + Math.min(due.length, 20) + '문장</button>';
      h += '</div>';
    } else {
      h += '<div class="review-empty"><div class="big">🌿</div><h2>오늘 복습할 문장이 없어요</h2>';
      if (pending.length) {
        var next = pending[0].due || '';
        var days = next ? daysBetween(today, next) : 0;
        var nextLabel = next ? String(dayLabel(next)).split(' · ')[0] : '내일';
        h += '<p class="muted">다음 복습은 ' + esc(nextLabel) + (days > 0 ? ' (' + days + '일 뒤)' : '') + ' · 대기 중인 문장 ' + pending.length + '개</p>';
        h += '<button class="btn btn-ghost btn-sm" id="previewReview">미리 복습하기 · ' + Math.min(pending.length, 20) + '문장</button>';
      } else {
        h += '<p class="muted">퀴즈에서 틀리거나 문장 옆 ☆를 누르면 1일·3일·7일 간격으로 다시 만나요.</p>';
        h += '<button class="btn btn-primary btn-sm" data-goto="home">새 복습 하러 가기</button>';
      }
      h += '</div>';
    }

    h += '<div class="section-title"><span>오답 노트</span><span>' + wrongs.length + '개</span></div>';
    if (!wrongs.length) {
      h += '<div class="empty-line">틀린 문장이 없어요. 이대로 쭉 가요! 🌱</div>';
    } else {
      h += '<button class="btn btn-sky btn-block" id="startWrongAll">오답 노트 한 번에 풀기 · ' + Math.min(wrongs.length, 20) + '문장</button>';
      wrongs.slice(0, 30).forEach(function (w) {
        var q = w.q;
        h += '<div class="wrong-item">';
        h += '<span class="w-ico">' + (q.type === 'shadow' ? '🎤' : '✕') + '</span>';
        h += '<div class="w-body"><b>' + esc(qSentence(q) || qText(q)) + '</b>' +
          '<small>' + esc(q.ko || (w.source ? w.source.lessonTitle : '')) + '</small>' +
          '<small class="w-tip">' + esc(TYPE_LABEL[q.type] || q.type) + ' · ' + w.count + '회 틀림</small></div>';
        h += '<button class="icon-btn w-say" data-say="' + esc(encodeURIComponent(qSentence(q) || q.en || '')) + '" aria-label="듣기">🔊</button>';
        h += '</div>';
      });
      if (wrongs.length > 30) h += '<p class="muted center">최근 30개만 보여요 · 전체 ' + wrongs.length + '개</p>';
    }

    h += '<div class="section-title"><span>내 표현집</span><span>' + bm.length + '개</span></div>';
    if (!bm.length) {
      h += '<div class="empty-line">문장 옆 ☆를 누르면 여기에 담겨요.</div>';
    } else {
      bm.forEach(function (e) {
        var stage = e.stage || 0;
        var dueDate = e.due || today;
        var dueLabel = stage >= 3 ? '마스터' : dueDate <= today ? (dueDate < today ? '복습 밀림' : '오늘 복습') : 'D-' + daysBetween(today, dueDate);
        h += '<div class="bm-row">';
        h += starBtnHtml({ en: e.en, ko: e.ko, pron: e.pron, src: e.src });
        h += '<div class="bm-body"><b>' + esc(e.en) + '</b>' + (e.ko ? '<small>' + esc(e.ko) + '</small>' : '');
        h += '<div class="bm-meta"><span class="pill stage s' + stage + '">' + SRS_STAGE_LABEL[stage] + '</span>';
        if (e.src) h += '<span class="pill">' + esc(e.src) + '</span>';
        h += '<span class="pill ' + (stage >= 3 ? 'next' : 'due') + '">' + esc(dueLabel) + '</span></div></div>';
        h += '<button class="icon-btn" data-say="' + esc(encodeURIComponent(e.en)) + '" aria-label="듣기">🔊</button>';
        h += '<button class="icon-btn" data-srs-del="' + esc(encodeURIComponent(srsKeyOf(e.en))) + '" aria-label="표현집에서 지우기">🗑</button>';
        h += '</div>';
      });
    }

    $('#screen-review').innerHTML = h;

    var sd = $('#startDueReview');
    if (sd) sd.addEventListener('click', function () { startSrsSession(due, false); });
    var pv = $('#previewReview');
    if (pv) pv.addEventListener('click', function () { startSrsSession(pending, true); });
    var sw = $('#startWrongAll');
    if (sw) sw.addEventListener('click', function () {
      if (!wrongs.length) return;
      startSession({
        items: wrongs.slice(0, 20).map(function (w) {
          return { q: w.q, qid: w.qid, unitId: w.unitId, lessonId: w.lessonId, source: w.source || { unitTitle: '', lessonTitle: '' }, review: true };
        }),
        mode: 'review',
        title: '오답 노트',
        unitTitle: '복습',
      });
    });
    bindSay($('#screen-review'));
    bindStars($('#screen-review'));
    $$('[data-srs-del]', $('#screen-review')).forEach(function (b) {
      b.addEventListener('click', function () {
        removeSrsEntry(decodeURIComponent(b.getAttribute('data-srs-del')));
        renderReview();
        refreshHud();
      });
    });
  }

  /* =========================================================
   * 11. shadowing screen
   * ======================================================= */
  var shadowFilter = 'all';
  var shadowRecs = {};   /* qid → 내 목소리 녹음 URL (화면을 다시 그리면 정리) */

  function dropShadowRecs() {
    Object.keys(shadowRecs).forEach(function (k) { recRevoke(shadowRecs[k]); });
    shadowRecs = {};
  }

  function collectShadow() {
    var wrongSent = {};
    Object.keys(state.wrong || {}).forEach(function (k) {
      var w = state.wrong[k];
      if (!w || !w.q) return;
      var s = qSentence(w.q);
      if (s) wrongSent[normalize(s)] = true;
      if (w.q.en) wrongSent[normalize(w.q.en)] = true;
    });
    var out = [], seen = {};
    ORDER.forEach(function (u) {
      unitLessons(u).forEach(function (l) {
        (l.phrases || []).forEach(function (p, i) {
          var key = normalize(p.en);
          if (!key || seen[key]) return;   /* 같은 문장은 가장 최근 유닛 것 하나만 */
          seen[key] = true;
          out.push({
            en: p.en, ko: p.ko || '', pron: p.pron || '',
            qid: u.id + '/' + l.id + '/p' + i, unitId: u.id, unitTitle: u.title,
            lessonTitle: l.title, date: u.date || '',
            done: isDone(u.id, l.id),
            weak: !!wrongSent[key],
          });
        });
      });
    });
    return out;
  }

  function renderShadow() {
    var all = collectShadow();
    var newest = ORDER.length ? ORDER[0].date : '';
    var list = all;
    if (shadowFilter === 'new') list = all.filter(function (x) { return x.date === newest; });
    if (shadowFilter === 'weak') list = all.filter(function (x) { return x.weak; });
    var weakCount = all.filter(function (x) { return x.weak; }).length;

    dropLiveAttempt();
    dropShadowRecs();

    var h = '<div class="page-head"><h1>🎤 섀도잉</h1><p>원어민 소리를 듣고 그대로 따라 말해요. 녹음해서 <b>내 목소리를 다시 듣고</b>, 얼마나 비슷하게 말했는지 바로 확인할 수 있어요.</p></div>';
    h += '<div class="filter-row">';
    h += '<button class="chip-filter ' + (shadowFilter === 'all' ? 'active' : '') + '" data-filter="all">전체 ' + all.length + '</button>';
    h += '<button class="chip-filter ' + (shadowFilter === 'new' ? 'active' : '') + '" data-filter="new">최근 대화</button>';
    h += '<button class="chip-filter ' + (shadowFilter === 'weak' ? 'active' : '') + '" data-filter="weak">취약 ' + weakCount + '</button>';
    h += '</div>';

    if (!recSupported()) {
      h += '<div class="notice">이 브라우저는 녹음(마이크)을 지원하지 않아요. 아이폰은 사파리에서 열거나 홈 화면 앱으로 다시 열어 주세요.</div>';
    } else if (!SR) {
      h += '<div class="notice">이 브라우저는 자동 채점(음성 인식)이 안 돼요. 녹음해서 내 목소리는 들을 수 있고, ‘원어민’ 소리와 번갈아 들으며 스스로 확인할 수 있어요.</div>';
    }
    if (!list.length) {
      h += '<div class="review-empty"><div class="big">🎧</div><p class="muted">해당하는 문장이 없어요.</p></div>';
    }

    list.forEach(function (it, idx) {
      h += '<div class="shadow-card" data-card="' + idx + '" data-qid="' + esc(it.qid) + '">';
      h += '<div class="sc-top"><span class="sc-tag">' + esc(dayLabel(it.date)) + ' · ' + esc(it.lessonTitle) + '</span>';
      h += '<span class="sc-right">' + starBtnHtml({ en: it.en, ko: it.ko, pron: it.pron, src: it.lessonTitle }) + '</span></div>';
      h += '<div class="shadow-en">' + esc(it.en) + '</div>';
      if (it.ko) h += '<div class="shadow-ko">' + esc(it.ko) + '</div>';
      if (it.pron) h += '<div class="shadow-pron">🗣 ' + esc(it.pron) + '</div>';
      h += '<div class="shadow-actions">' +
        '<button class="btn btn-sky btn-sm" data-play="1">🔊 원어민</button>' +
        '<button class="btn btn-ghost btn-sm" data-play="0.72">🐢 천천히</button>' +
        '<button class="btn btn-soft btn-sm" data-check="1">✓ 읽었어요</button>' +
        '</div>';
      h += '<button class="btn btn-mint sp-mic" data-mic="1">' +
        '<span class="sp-mic-ico">🎤</span><span data-mic-label>따라 말하기</span></button>';
      h += '<div class="shadow-heard" data-heard></div>';
      h += '<div class="sp-panel" data-panel></div>';
      h += '</div>';
    });

    $('#screen-shadow').innerHTML = h;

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
      var en = item.en;
      var micBtn = $('[data-mic]', card);
      var micLabel = $('[data-mic-label]', card);
      var heard = $('[data-heard]', card);
      var panel = $('[data-panel]', card);
      var attempt = null;

      function idle(label) {
        if (micBtn) micBtn.classList.remove('rec');
        if (micLabel) micLabel.textContent = label || '다시 말하기';
      }
      function showResult(info) {
        if (!panel) return;
        var cfg2 = {
          target: en, text: info.text || '', score: info.score,
          url: info.url || shadowRecs[qid] || '', srFailed: info.srFailed || '',
          onRescore: rescore
        };
        panel.innerHTML = speakResultHtml(cfg2);
        bindSpeakResult(panel, cfg2);
      }
      /* 자동 채점만 다시 — 녹음은 그대로 두고 한 번 더 말해 본다 */
      function rescore() {
        if (!SR || !panel) return;
        TTS.stop();
        panel.innerHTML = '<div class="sp-box mid"><p class="sp-note">🔍 이제 조금 크게 한 번 더 말해 주세요. 듣고 있어요…</p></div>';
        listenOnce(function (text) {
          showResult({ text: text, score: similarity(text, en), srFailed: text ? '' : 'no-speech' });
        }, function (err) {
          showResult({ text: '', score: null, srFailed: err });
        }, function () { if (!panel.querySelector('.sp-cmp')) showResult({ text: '', score: null, srFailed: 'no-speech' }); });
      }

      $$('[data-play]', card).forEach(function (b) {
        b.addEventListener('click', function () {
          TTS.speak(en, parseFloat(b.getAttribute('data-play')));
          Sound.click();
        });
      });
      micBtn.addEventListener('click', function () {
        if (attempt && attempt.active) { attempt.stop(); return; }
        if (heard) heard.textContent = '';
        if (panel) panel.innerHTML = '';
        attempt = speakAttempt({
          target: en,
          onTick: function (sec) { if (heard) heard.textContent = '● 녹음 중 ' + sec + '초 · 최대 15초'; },
          onAutoStop: function () { toast('15초까지 녹음했어요. 채점해서 들려드릴게요.'); },
          onState: function (st, info) {
            if (st === 'starting') {
              micBtn.classList.add('rec'); micLabel.textContent = '마이크 여는 중…';
            } else if (st === 'recording') {
              micBtn.classList.add('rec'); micLabel.textContent = '⏹ 그만 말하기';
              if (heard) heard.textContent = '● 듣고 있어요. 천천히 말해 보세요.';
            } else if (st === 'scoring') {
              micBtn.classList.remove('rec'); micLabel.textContent = '채점하는 중…';
              if (heard) heard.textContent = '내 목소리를 저장하고 채점하고 있어요…';
            } else if (st === 'done') {
              idle('다시 말하기');
              if (info.url) { recRevoke(shadowRecs[qid]); shadowRecs[qid] = info.url; }
              if (heard) heard.textContent = '';
              showResult({ text: info.text, score: info.score, url: info.url, srFailed: info.srFailed });
              if (panel && panel.scrollIntoView) { try { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { } }
            } else if (st === 'error') {
              idle('따라 말하기');
              if (heard) heard.textContent = micErrText(info.error);
            } else if (st === 'canceled') {
              idle('따라 말하기');
            }
          }
        });
      });
      $('[data-check]', card).addEventListener('click', function () {
        if (heard) heard.textContent = '따라 읽기 완료 ✓';
        Sound.correct();
        awardXp(2);
        toast('좋아요! 소리 내어 말하는 연습이 가장 효과적이에요');
      });
    });
    bindStars($('#screen-shadow'));
  }

  /* =========================================================
   * 12. report screen
   * ======================================================= */
  function buildReport() {
    var day = ensureDay();
    var cnt = countLessons();
    var acc = day.total ? Math.round((day.correct / day.total) * 100) : 0;
    var lines = [];
    lines.push('[Daily Lingo 학습 기록] ' + todayLabel());
    lines.push('연속 ' + (state.streak || 0) + '일 · 총 ' + (state.xp || 0) + ' XP · 완료 ' + cnt.done + '/' + cnt.total + ' 레슨');
    lines.push('오늘: ' + (day.total || 0) + '문항 중 ' + (day.correct || 0) + '개 정답 (' + acc + '%)');
    if (day.wrong && day.wrong.length) {
      lines.push('오늘 틀린 문장:');
      day.wrong.forEach(function (w) { lines.push('- ' + (w.text || w.qid) + (w.ko ? ' (' + w.ko + ')' : '')); });
    } else {
      lines.push('오늘 틀린 문장: 없어요');
    }
    var left = [];
    ORDER.forEach(function (u) {
      unitLessons(u).forEach(function (l) { if (!isDone(u.id, l.id)) left.push(cardTitle(u) + ' · ' + l.title); });
    });
    lines.push('남은 레슨: ' + (left.length ? left.join(' / ') : '없어요'));
    return lines.join('\n');
  }

  function renderReport() {
    var day = ensureDay();
    var cnt = countLessons();
    var acc = day.total ? Math.round((day.correct / day.total) * 100) : 0;
    var wrongs = wrongEntries();

    var h = '<div class="page-head"><h1>📊 학습 기록</h1><p>오늘 얼마나 했는지, 어디서 막혔는지 모아 봤어요.</p></div>';
    h += '<div class="stat-grid">';
    h += '<div class="stat"><b>' + (state.streak || 0) + '</b><small>연속일</small></div>';
    h += '<div class="stat"><b>' + (state.xp || 0) + '</b><small>총 XP</small></div>';
    h += '<div class="stat"><b>' + cnt.done + '/' + cnt.total + '</b><small>완료 레슨</small></div>';
    h += '<div class="stat"><b>' + acc + '%</b><small>오늘 정답률</small></div>';
    h += '</div>';

    h += '<div class="card report-today"><b>오늘 · ' + (day.total || 0) + '문항 풀었어요</b>';
    h += '<div class="goal-row"><span>정답 ' + (day.correct || 0) + ' · 틀림 ' + Math.max(0, (day.total || 0) - (day.correct || 0)) + '</span><b>' + (day.xp || 0) + ' XP</b></div>';
    h += '<div class="goal-bar"><i style="width:' + clamp(Math.round(((day.xp || 0) / (state.dailyGoal || 30)) * 100), 0, 100) + '%"></i></div>';
    h += '</div>';

    h += '<div class="section-title"><span>대화별 진행</span><span>' + ORDER.length + '개</span></div>';
    ORDER.forEach(function (u) {
      var ls = unitLessons(u);
      var done = ls.filter(function (l) { return isDone(u.id, l.id); }).length;
      var pct = ls.length ? Math.round((done / ls.length) * 100) : 0;
      h += '<div class="prog-row"><div class="pr-top"><b>' + esc(u.emoji || '💬') + ' ' + esc(cardTitle(u)) + '</b><span>' + done + '/' + ls.length + '</span></div>';
      h += '<div class="goal-bar"><i style="width:' + pct + '%"></i></div></div>';
    });

    h += '<div class="section-title"><span>자주 틀린 문장</span><span>' + wrongs.length + '개</span></div>';
    if (!wrongs.length) h += '<div class="empty-line">아직 없어요 🌱</div>';
    wrongs.slice(0, 5).forEach(function (w) {
      h += '<div class="wrong-item compact"><div class="w-body"><b>' + esc(qSentence(w.q) || qText(w.q)) + '</b>' +
        '<small>' + esc(w.q.ko || '') + '</small></div><span class="pill">' + w.count + '회</span></div>';
    });

    h += '<button class="btn btn-primary btn-block" id="copyReport">📋 오늘 기록 복사하기</button>';
    h += '<p class="foot-note">복사한 기록을 시중이에게 보내면 그에 맞춰 새 복습을 만들어 드려요.</p>';

    $('#screen-report').innerHTML = h;
    $('#copyReport').addEventListener('click', function () {
      copyText(buildReport()).then(function (ok) {
        toast(ok ? '복사했어요. 시중이에게 붙여넣어 주세요!' : '복사가 안 됐어요. 화면의 기록을 눌러 직접 선택해 주세요.');
      });
    });
  }

  /* =========================================================
   * 13. bindings
   * ======================================================= */
  function decodeSay(el) {
    return decodeURIComponent(el.getAttribute('data-say') || '');
  }
  function bindSay(root) {
    if (!root) return;
    $$('[data-say]', root).forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        TTS.speak(decodeSay(b), 1);
        Sound.click();
      });
    });
  }
  function bindStars(root) {
    if (!root) return;
    $$('[data-bm]', root).forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var p = null;
        try { p = JSON.parse(decodeURIComponent(b.getAttribute('data-bm'))); } catch (err) { p = null; }
        if (!p) return;
        var on = toggleBookmark(p);
        syncStars(p.en, on);
        Sound.click();
        toast(on ? '표현집에 담았어요 ★' : '표현집에서 뺐어요');
      });
    });
  }

  function bindHome() {
    var scr = $('#screen-home');
    scr.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-unit-toggle]'))) {
        var uid = t.getAttribute('data-unit-toggle');
        var card = t.closest('.conv-card');
        if (!card) return;
        var willOpen = !card.classList.contains('is-open');
        card.classList.toggle('is-open', willOpen);
        card.classList.toggle('is-closed', !willOpen);
        card.setAttribute('data-open', willOpen ? 'true' : 'false');
        t.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        var body = $('[id="cc-body-' + uid + '"]', card);
        if (body) {
          body.inert = !willOpen;
          body.setAttribute('aria-hidden', willOpen ? 'false' : 'true');
        }
        unitOpen[uid] = willOpen;
        Sound.click();
        if (willOpen) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      if ((t = e.target.closest('[data-lesson-start]'))) { startLessonByKey(t.getAttribute('data-lesson-start')); return; }
      if ((t = e.target.closest('[data-unit-start]'))) { playUnitNow(t.getAttribute('data-unit-start')); return; }
      if ((t = e.target.closest('[data-lesson-open]'))) {
        var found = findLessonByKey(t.getAttribute('data-lesson-open'));
        if (!found) return;
        openLessonSheet(found.unit, found.lesson);
        return;
      }
      if ((t = e.target.closest('[data-note-toggle]'))) {
        var uid = t.getAttribute('data-note-toggle');
        var panel = $('[data-note-panel="' + uid + '"]', scr);
        if (!panel) return;
        var willOpen = panel.classList.contains('hidden');
        if (willOpen && !panel.innerHTML) panel.innerHTML = notePanelHtml(BY_ID[uid]);
        panel.classList.toggle('hidden', !willOpen);
        t.classList.toggle('active', willOpen);
        t.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        noteOpen[uid] = willOpen;
        bindSay(panel);
        if (willOpen) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      if ((t = e.target.closest('[data-goto]'))) { switchTab(t.getAttribute('data-goto')); return; }
    });
  }

  function bindGlobal() {
    $$('.tab').forEach(function (b) {
      b.addEventListener('click', function () { switchTab(b.getAttribute('data-tab')); });
    });
    $('#brandBtn').addEventListener('click', function () { switchTab('home'); });
    $('#soundBtn').addEventListener('click', function () {
      state.muted = !state.muted;
      saveState();
      refreshHud();
      toast(state.muted ? '소리를 껐어요' : '소리를 켰어요');
    });
    $('#settingsBtn').addEventListener('click', openSettings);
    $('#lessonClose').addEventListener('click', closeLesson);
    $('#modalWrap').addEventListener('click', function (e) { if (e.target === this) closeModal(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!$('#modalWrap').classList.contains('hidden')) { closeModal(); return; }
        if (!$('#lesson').classList.contains('hidden')) closeLesson();
      }
    });
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-goto]');
      if (t && !e.target.closest('#screen-home')) switchTab(t.getAttribute('data-goto'));
    });
  }

  /* =========================================================
   * 14. init
   * ======================================================= */
  function init() {
    if (!ORDER.length) {
      $('#screen-home').innerHTML = '<div class="review-empty"><div class="big">🦜</div><h2>아직 담긴 대화가 없어요</h2><p class="muted">시중이에게 오늘 대화를 넣어 달라고 해 보세요.</p></div>';
      return;
    }
    renderHome();
    bindHome();
    bindGlobal();
    bindCards();
    refreshHud();
    window.DL_APP_VERSION = APP_VERSION;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
