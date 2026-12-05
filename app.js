/* ==========================================================================
   DSS10149 ISW 期末考衝刺網 — Pure Vanilla JS Interactive Engine
   Zero build step · Zero fetch/CORS · Offline file:// & GitHub Pages Ready
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'isw_dss10149_sprint_v1';
  const MODULES_ORDER = ['module1', 'module2', 'module3'];

  const EPS_STANDARD_ORDER = [
    'Protection of life',
    'Social justice',
    'Confidentiality',
    'Truthfulness',
    'Fidelity',
    'Autonomy',
    'Beneficence'
  ];

  const T5_COLUMNS = [
    '1. Intervention level (micro, mezzo, macro)',
    '2. Target',
    '3. Intervention method (case, group, program etc.)',
    '4. Aim (Bio / Psycho / Social)',
    '5. Intervention strategy (strength-based / empowerment / ecosystems)',
    '6. Action plan',
    '7. KPI',
    '8. Evaluation method'
  ];

  const MARSHA_SAMPLE_ROW = [
    'Micro (Individual / Case)',
    'Marsha (single mother recovering self-efficacy)',
    'Casework & Individual Strengths Counseling',
    'Psychological & Social: Rebuild self-confidence, reframe past resilience, & identify community support goals',
    'Strengths-Based Perspective & Personal Empowerment',
    'Conduct 4 weekly 50-min strengths-focused sessions exploring how she previously managed crises, co-creating a step-by-step daily coping and job-readiness schedule',
    'Client identifies 3 personal strengths in Session 2 and completes 2 scheduled weekly action steps by Week 4',
    'Weekly coping goal tracking log & pre-/post-session self-efficacy rating (1–10)'
  ];

  const VAGUE_ACTION_PHRASES = [
    'give counselling',
    'give counseling',
    'provide counselling',
    'provide counseling',
    'do counselling',
    'do counseling',
    'provide support',
    'give support',
    'offer support',
    'help the client',
    'help client',
    'refer services',
    'refer service',
    'make referral',
    'empower the client',
    'empower client',
    'talk to client',
    'talk with client'
  ];

  const SPRINT_DAYS = [
    {
      id: 'day1',
      day: 'Day 1',
      title: '價值觀、守則與 Biestek 原則',
      scope: 'L3 定義／NASW 6 價值 · L4 SWRB 私下招攬規定 · L5 Biestek 7 大原則與限制',
      targetModule: 'module1',
      targetLecture: 'L3'
    },
    {
      id: 'day2',
      day: 'Day 2',
      title: '反壓迫與 5-Step＋EPS 倫理實戰',
      scope: 'L6/Supp L6 解放價值 · 5-Step 決策與 EPS 7 級絕對次序 · 長題 A 雙案例',
      targetModule: 'module1',
      targetLecture: 'L6'
    },
    {
      id: 'day3',
      day: 'Day 3',
      title: '社會系統、生態配對與同心圓',
      scope: 'L7 結構/互動/生物心理社會 · Adaptive Fit 無責難 · L8 全才三層與同心圓 Ecomap',
      targetModule: 'module2',
      targetLecture: 'L7'
    },
    {
      id: 'day4',
      day: 'Day 4',
      title: '五點評估架構與 T5 八欄介入表',
      scope: 'Five-Point Schema Q3 現況/資源 · Table 4.1 偏見 · T5 8 欄具體 Action Plan（長題 B）',
      targetModule: 'module2',
      targetLecture: 'L8'
    },
    {
      id: 'day5',
      day: 'Day 5',
      title: 'L10 助人過程＋純英文總模擬',
      scope: 'L10 4 階段與角色 · Ending in transition · 清空 12h 重做隊列 · 限時長題演練（長題 C）',
      targetModule: 'module3',
      targetLecture: 'L10'
    }
  ];

  const ERROR_BUCKETS = {
    sequence_knowledge: {
      id: 'sequence_knowledge',
      icon: '🟣',
      badgeClass: 'badge-sequence',
      titleZh: '知識／次序錯誤',
      descZh: '未能排對規定次序（如 EPS 七級、Biestek、L10 四階段）或遺漏核心重點。'
    },
    concept_confusion: {
      id: 'concept_confusion',
      icon: '⚠️',
      badgeClass: 'badge-confusion',
      titleZh: '相似概念混淆',
      descZh: '混淆相近概念，例如 Promised vs Entrusted secret、Mediator vs Facilitator、Non-voluntary vs Involuntary。'
    },
    vague_no_evidence: {
      id: 'vague_no_evidence',
      icon: '🚫',
      badgeClass: 'badge-vague',
      titleZh: '空泛／缺案例證據',
      descZh: '寫了「give counselling / provide support」等空泛句子，或短／長案例未引述案件具體證據。'
    },
    zh_dependency: {
      id: 'zh_dependency',
      icon: '🈶',
      badgeClass: 'badge-missing',
      titleZh: '英文記憶不足（曾開中文／提示）',
      descZh: '雖然最終答對，但過程按過「中文支援」或「提示」，需於 12 小時內以純英文重做過關！'
    }
  };

  const CANTONESE_SLANG_PRAISES = [
    '🔥 CLS，你真係好 L 叻！呢題啲關鍵字同重點一字不漏，Professor 睇到都呆咗！',
    '🤩 痴線！咁快手又秒殺咗，你個腦直頭裝咗 ISW 人肉字典外掛！',
    '🚀 世一呀大佬！今鋪直頭滿分示範級，Exam 實食無黐牙！',
    '💅 屈機到爆！呢啲陰濕混淆位你都一 Take 過，服到五體投地！',
    '⚡ 咪玩啦你咁勁得唔得㗎！英文精準到好似外國教授親筆寫咁！',
    '👑 Firm 到無朋友！連啲細節順位都紋絲不動，今日溫書戰鬥力 10000 分！',
    '🥳 大癲！呢個 Concept 你已經打通任督二脈，考場出親都係送分題！',
    '🏆 頂流學霸模式 ON！寫得又準又快，今晚記住獎勵自己飲杯最愛嘅嘢飲！',
    '🌟 唔係講笑，呢下真係勁到離地！請受教練我一拜！',
    '💖 卡比同埋比卡超都幫你舉牌畀 10 分！Keep 住呢個勢，高分穩陣到極！',
    '🎯 準到好似開咗 Auto-aim 咁！每一隻得分字眼都踩到正一正！',
    '🫡 勁到傻咗！原本最難背嗰啲位都畀你 KO 埋，Exam Ready 實至名歸！',
    '💥 爆晒燈呀喂！咁短時間記憶力升呢升到上天花板，真心好嘢！',
    '🎉 靚仔／靚女到暈！完全冇中陷阱，呢鋪真係贏晒成班同學！',
    '🦄 稀有級神操作！背到滾瓜爛熟仲要寫得極有條理，你今日係咪食咗聰明豆？',
    '🧠 超級大腦啟動成功！呢段英文順暢到可以直印落 Marking Scheme！'
  ];

  let recentPraiseIndexes = [];
  function getFreshCantonesePraise() {
    const pool = CANTONESE_SLANG_PRAISES
      .map((_, i) => i)
      .filter((i) => !recentPraiseIndexes.includes(i));
    const candidates = pool.length ? pool : CANTONESE_SLANG_PRAISES.map((_, i) => i);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    recentPraiseIndexes.push(chosen);
    if (recentPraiseIndexes.length > 6) recentPraiseIndexes.shift();
    return CANTONESE_SLANG_PRAISES[chosen];
  }

  // Strict-syllabus Vocabulary & Core Short Sentences extracted strictly from L3–L6, Supp L6, L7–L8 & L10 notes
  const VOCAB_BANK = [
    // --- Hard / Essential Vocabulary Terms ---
    { id: 'v-m1-01', moduleId: 'module1', lecture: 'L3', kind: 'vocab', en: 'Belief', zh: '信念（比個人意見或偏好更強烈穩固的觀念）' },
    { id: 'v-m1-02', moduleId: 'module1', lecture: 'L3', kind: 'vocab', en: 'Accountability', zh: '問責性／專業交代責任' },
    { id: 'v-m1-03', moduleId: 'module1', lecture: 'L3', kind: 'vocab', en: 'Pro bono service', zh: '無償專業義務服務', aliases: ['pro bono'] },
    { id: 'v-m1-04', moduleId: 'module1', lecture: 'L4', kind: 'vocab', en: 'Adjudication', zh: '裁決／紀律違規研訊的依據（basis for adjudication）', aliases: ['basis for adjudication'] },
    { id: 'v-m1-05', moduleId: 'module1', lecture: 'L4', kind: 'vocab', en: 'Institutional affiliation', zh: '機構職員身份／受僱機構連繫' },
    { id: 'v-m1-06', moduleId: 'module1', lecture: 'L5', kind: 'vocab', en: 'Individualization', zh: '個別化原則（承認並理解每位案主的獨特特質）' },
    { id: 'v-m1-07', moduleId: 'module1', lecture: 'L5', kind: 'vocab', en: 'Purposeful Expression of Feelings', zh: '有目的地表達感受（容許案主自由流露情感）' },
    { id: 'v-m1-08', moduleId: 'module1', lecture: 'L5', kind: 'vocab', en: 'Controlled Emotional Involvement', zh: '有控制的情緒投入（敏感度、理解與溫暖專業回應）' },
    { id: 'v-m1-09', moduleId: 'module1', lecture: 'L5', kind: 'vocab', en: 'Nonjudgemental attitude', zh: '非批判態度（不判定有罪或責備，但客觀評估行為）', aliases: ['nonjudgemental'] },
    { id: 'v-m1-10', moduleId: 'module1', lecture: 'L5', kind: 'vocab', en: 'Unrealistic reassurances', zh: '不切實際的安慰（表達感受三大阻礙之一）' },
    { id: 'v-m1-11', moduleId: 'module1', lecture: 'L5', kind: 'vocab', en: 'Overidentification', zh: '過度認同（接納原則八大障礙之一）' },
    { id: 'v-m1-12', moduleId: 'module1', lecture: 'L5', kind: 'vocab', en: 'Entrusted secret', zh: '託付秘密（事前明示或暗示不外洩協議下透露的秘密）', aliases: ['the entrusted secret'] },
    { id: 'v-m1-13', moduleId: 'module1', lecture: 'L5', kind: 'vocab', en: 'The promised secret', zh: '承諾秘密（聽完秘密「之後」才承諾不告訴他人）', aliases: ['promised secret'] },
    { id: 'v-m1-14', moduleId: 'module1', lecture: 'L5', kind: 'vocab', en: 'Principle of preponderant right', zh: '優勢權利原則（機構或公眾較高權利凌駕案主保密）' },
    { id: 'v-m1-15', moduleId: 'module1', lecture: 'L6', kind: 'vocab', en: 'De-individualization', zh: '去個人化（視問題源於社會結構而非單純責怪個人）' },
    { id: 'v-m1-16', moduleId: 'module1', lecture: 'L6', kind: 'vocab', en: 'Emancipatory practice', zh: '解放式社會工作實務（回應不公及結構性壓迫）' },
    { id: 'v-m1-17', moduleId: 'module1', lecture: 'Supp L6', kind: 'vocab', en: 'Beneficence', zh: '行善／促進福祉（EPS 第 7 級）' },
    { id: 'v-m1-18', moduleId: 'module1', lecture: 'Supp L6', kind: 'vocab', en: 'Fidelity', zh: '忠誠守信／履行承諾（EPS 第 5 級）' },
    { id: 'v-m2-01', moduleId: 'module2', lecture: 'L7', kind: 'vocab', en: 'Equilibrium', zh: '系統平衡狀態（系統互動維持穩定或邁向新平衡）' },
    { id: 'v-m2-02', moduleId: 'module2', lecture: 'L7', kind: 'vocab', en: 'Circular causality', zh: '循環因果（人與環境之間互相影響的來回因果）' },
    { id: 'v-m2-03', moduleId: 'module2', lecture: 'L7', kind: 'vocab', en: 'Wholeness', zh: '系統整體性（系統內一部分改變會牽動其餘部分改變）' },
    { id: 'v-m2-04', moduleId: 'module2', lecture: 'L7', kind: 'vocab', en: 'Adaptive fit', zh: '適應配對／適切度（人與環境的互動適應，消除責難）', aliases: ['goodness of fit', 'goodness-of-fit'] },
    { id: 'v-m2-05', moduleId: 'module2', lecture: 'L8', kind: 'vocab', en: 'Closed systems', zh: '封閉系統（彼此缺乏互動與相互回饋的外部系統）' },
    { id: 'v-m2-06', moduleId: 'module2', lecture: 'L8', kind: 'vocab', en: 'Powerlessness', zh: '無力感（長期面對壓迫與權力障礙衍生的消極退縮）' },
    { id: 'v-m2-07', moduleId: 'module2', lecture: 'L8', kind: 'vocab', en: 'Victim Blaming', zh: '責怪受害者（將制度或結構不公歸咎於受壓迫個人）' },
    { id: 'v-m2-08', moduleId: 'module2', lecture: 'L8', kind: 'vocab', en: 'Ethnocentrism', zh: '民族中心主義（Table 4.1 偏見態度之一：以己族為優越）' },
    { id: 'v-m2-09', moduleId: 'module2', lecture: 'L8', kind: 'vocab', en: 'Ableism', zh: '能力歧視（對身體、心智或發展障礙人士的偏見歧視）' },
    { id: 'v-m2-10', moduleId: 'module2', lecture: 'L8', kind: 'vocab', en: 'Conscientization', zh: '覺醒意識（喚醒群體辨識壓迫結構並共同行動）' },
    { id: 'v-m3-01', moduleId: 'module3', lecture: 'L10', kind: 'vocab', en: 'Non-voluntary applicant', zh: '非自願求助者（受學校、老師或家人轉介而前來）', aliases: ['non voluntary'] },
    { id: 'v-m3-02', moduleId: 'module3', lecture: 'L10', kind: 'vocab', en: 'Involuntary applicant', zh: '強制求助者（受法庭判令或感化官等公權力要求見社工）' },
    { id: 'v-m3-03', moduleId: 'module3', lecture: 'L10', kind: 'vocab', en: 'Reciprocal obligations', zh: '互惠責任／雙方共同義務（契約的本質）' },
    { id: 'v-m3-04', moduleId: 'module3', lecture: 'L10', kind: 'vocab', en: 'Social broker', zh: '社會經紀（評估需要、提供服務選擇並促進轉介）' },
    { id: 'v-m3-05', moduleId: 'module3', lecture: 'L10', kind: 'vocab', en: 'Mediator', zh: '調解者（協助處於衝突中的雙方澄清觀點並尋求共識協議）' },
    { id: 'v-m3-06', moduleId: 'module3', lecture: 'L10', kind: 'vocab', en: 'Advocate', zh: '倡導者（運用專業知識助案主陳述個案及爭取應有權益）' },
    { id: 'v-m3-07', moduleId: 'module3', lecture: 'L10', kind: 'vocab', en: 'Ambivalence', zh: '矛盾心理（案主在改變與維持現狀之間搖擺的抗拒表現）' },
    { id: 'v-m3-08', moduleId: 'module3', lecture: 'L10', kind: 'vocab', en: 'Ending in transition', zh: '過渡結束階段（將所學策略轉移至未來生活並完成三項結案任務）' },

    // --- Core Exam Short Sentences ---
    { id: 's-m1-01', moduleId: 'module1', lecture: 'L3', kind: 'sentence', en: 'Ethics are constructed norms of internal consistency.', zh: '倫理是建構出來、具內在一致性的行為規範。' },
    { id: 's-m1-02', moduleId: 'module1', lecture: 'L3', kind: 'sentence', en: 'Ethical dilemmas occur when different values and principles spin around in a single issue.', zh: '當單一事件中涉及多個不同的價值觀與倫理原則互相衝突時，便會出現倫理兩難。' },
    { id: 's-m1-03', moduleId: 'module1', lecture: 'L4', kind: 'sentence', en: 'A social worker must not use institutional affiliation to recruit clients for private practice without consent.', zh: '社工未經機構同意，絕不得利用機構職員身份招攬案主作私人執業。' },
    { id: 's-m1-04', moduleId: 'module1', lecture: 'L5', kind: 'sentence', en: 'Acceptance does not mean approval of deviancy or antisocial behaviors.', zh: '接納並不等於贊同偏差、不道德或反社會行為。' },
    { id: 's-m1-05', moduleId: 'module1', lecture: 'L5', kind: 'sentence', en: 'Too early or too much interpretation cuts off client expression and underestimates capacity to bear anxiety.', zh: '過早或過度詮釋會截斷案主表達，並低估案主承受焦慮的能力。' },
    { id: 's-m1-06', moduleId: 'module1', lecture: 'L5', kind: 'sentence', en: 'Client self-determination is limited by decision-making capacity, civil law, moral law, and agency function.', zh: '案主自決受四項限制約束：作建設性決策的能力、民法、道德律及機構職能。' },
    { id: 's-m1-07', moduleId: 'module1', lecture: 'L6', kind: 'sentence', en: 'Equality does not mean uniformity; equal value requires respecting unique individual needs.', zh: '平等並不等於劃一對待；同等價值需要尊重每個人獨特的需要。' },
    { id: 's-m1-08', moduleId: 'module1', lecture: 'Supp L6', kind: 'sentence', en: 'In EPS, protection of life takes absolute precedence over confidentiality and autonomy.', zh: '在倫理原則篩選（EPS）中，保護生命絕對凌駕於保密原則與自主權之上。' },
    { id: 's-m1-09', moduleId: 'module1', lecture: 'Supp L6', kind: 'sentence', en: 'Social workers should obtain consultation from supervisors and seek approval before key decisions.', zh: '社工在作出重要倫理決定前，應隨時諮詢督導並尋求批准。' },
    { id: 's-m2-01', moduleId: 'module2', lecture: 'L7', kind: 'sentence', en: 'An individual problem can best be explained when looking at the difficulty in the environment.', zh: '唯有把個人困難放在其身處的環境中檢視，才能最準確地解釋個人問題。' },
    { id: 's-m2-02', moduleId: 'module2', lecture: 'L7', kind: 'sentence', en: 'Whether something is a system, subsystem, or environment is relative depending on the focus.', zh: '某事物屬於系統、次系統抑或環境屬於相對概念，視乎分析焦點而定。' },
    { id: 's-m2-03', moduleId: 'module2', lecture: 'L7', kind: 'sentence', en: 'Adaptive fit removes blame by viewing problems as transactional, so dysfunctional labels do not apply.', zh: '適應配對把問題視為互動結果從而消除責難，因此不採用「失功能」標籤。' },
    { id: 's-m2-04', moduleId: 'module2', lecture: 'L8', kind: 'sentence', en: 'Generalist practice promotes human and social well-being across micro, mezzo, and macro levels.', zh: '全才社會工作實務在微觀、中觀及宏觀層面促進個人與社會福祉。' },
    { id: 's-m2-05', moduleId: 'module2', lecture: 'L8', kind: 'sentence', en: 'Strengths-based empowerment works with clients as partners rather than doing things for them.', zh: '優勢充權取向強調與案主作為夥伴同行，而非代他們包辦做事。' },
    { id: 's-m3-01', moduleId: 'module3', lecture: 'L10', kind: 'sentence', en: 'Immediate problems are the service user primary concern, while underlying problems perpetuate the issue.', zh: '即時問題是求助者最關切的困擾，而深層問題則是造成並延續該困擾的整體處境。' },
    { id: 's-m3-02', moduleId: 'module3', lecture: 'L10', kind: 'sentence', en: 'Selection of alternative methods considers maximum feasibility, availability of resources, and intervention strategies.', zh: '選擇替代介入方法須考慮最大可行性、資源可及性及介入策略。' },
    { id: 's-m3-03', moduleId: 'module3', lecture: 'L10', kind: 'sentence', en: 'Assessment spans across both the Beginning and Contracting stages of the helping process.', zh: '評估工作橫跨助人過程中的開始階段與立約階段。' },
    { id: 's-m3-04', moduleId: 'module3', lecture: 'L10', kind: 'sentence', en: 'Termination must accomplish unfinished business, feelings about termination, and direction for the future.', zh: '結案必須完成三項任務：處理未竟事宜、處理離別感受及提供未來方向。' }
  ];

  // ----------------------- Global State -----------------------
  let DATA = window.ISW_DATA || {};
  let timerIntervalId = null;

  const defaultPersistedState = () => ({
    version: 1,
    theme: 'kirby',
    fontSize: 'md',
    activeTab: 'notes',
    sprintChecklist: { day1: false, day2: false, day3: false, day4: false, day5: false },
    bookmarks: [],
    notMasteredNotes: [],
    vocabStats: { right: 0, wrongIds: [] },
    records: {}
  });

  let persisted = loadPersistedState();
  if (!persisted.vocabStats) persisted.vocabStats = { right: 0, wrongIds: [] };

  const uiState = {
    notes: {
      subMode: 'read', // 'read' | 'vocab'
      search: '',
      module: 'all',
      lecture: 'all',
      tag: 'all',
      onlyBookmarks: false,
      onlyNotMastered: false,
      showAllZh: false,
      zhOpenMap: {},
      vocab: {
        dir: 'en2zh', // 'en2zh' | 'zh2en'
        kindFilter: 'all', // 'all' | 'vocab' | 'sentence'
        moduleFilter: 'all',
        onlyWrong: false,
        queue: [],
        index: 0,
        options: [],
        selectedOptionIdx: null,
        userInput: '',
        hintShown: false,
        result: null,
        lastPraise: ''
      }
    },
    short: {
      sidebarCollapsed: false,
      selectedId: null,
      mode: 'guided', // 'guided' | 'exam'
      stage: 1,
      filterModule: 'all',
      filterTag: 'all',
      filterConfusionOnly: false,
      filterDueOnly: false,
      shuffledItems: [],
      orderSelected: [],
      zhOpened: false,
      hintLevel: 0,
      stage1Result: null,
      stage1Praise: '',
      stage2Text: '',
      stage2Result: null,
      stage2Praise: '',
      stage3Text: '',
      stage3Result: null,
      stage3Praise: '',
      modelMode: 'en' // 'en' | 'bilingual' | 'keywords' | 'structure'
    },
    long: {
      selectedId: null,
      mode: 'guided', // 'guided' | 'timed'
      timerSeconds: 2700, // 45 mins
      timerRunning: false,
      zhOpened: false,
      showMarshaRef: false,
      modelMode: 'en',
      submitted: false,
      rubricChecked: {},
      epsPool: [],
      drafts: {}
    },
    dashboard: {
      filterBucket: 'all'
    }
  };

  // ----------------------- Utility Helpers -----------------------
  function escHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/['’`]/g, '')
      .replace(/[-–—/(),.:;!?]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function formatDueLabel(ts) {
    if (!ts) return '立即練習';
    const diff = ts - Date.now();
    if (diff <= 0) return '已到期 · 立即重做';
    const hrs = Math.ceil(diff / (1000 * 60 * 60));
    if (hrs <= 24) return `${hrs} 小時內重溫`;
    return '1 日後總複習';
  }

  function showToast(msg) {
    const el = document.getElementById('toastMsg');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
      el.classList.add('hidden');
    }, 3200);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg || '✅ 已複製到剪貼簿！'),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || '✅ 已複製到剪貼簿！');
    } catch (_) {
      showToast('⚠️ 瀏覽器阻擋自動複製，請手動全選複製。');
    }
    document.body.removeChild(ta);
  }

  // ----------------------- Persistence -----------------------
  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultPersistedState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultPersistedState(), parsed || {});
    } catch (_) {
      return defaultPersistedState();
    }
  }

  function savePersistedState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch (_) {
      // ignore storage quota issue gracefully
    }
    updateHeaderSummary();
  }

  // ----------------------- Data Accessors -----------------------
  function getAllModules() {
    return MODULES_ORDER.map((id) => DATA[id]).filter(Boolean);
  }

  function getAllShortDrills() {
    const list = [];
    getAllModules().forEach((mod) => {
      (mod.shortDrills || []).forEach((d) => list.push(d));
    });
    return list;
  }

  function getAllLongCases() {
    const list = [];
    getAllModules().forEach((mod) => {
      (mod.longCases || []).forEach((c) => list.push(Object.assign({ moduleId: mod.meta.id }, c)));
    });
    return list;
  }

  function getShortDrillById(id) {
    return getAllShortDrills().find((d) => d.id === id) || getAllShortDrills()[0] || null;
  }

  function getLongCaseById(id) {
    return getAllLongCases().find((c) => c.id === id) || getAllLongCases()[0] || null;
  }

  // ----------------------- Mascot SVGs & Theme/Font Controls -----------------------
  function getMascotSvg(theme) {
    if (theme === 'pikachu') {
      return `<svg viewBox="0 0 64 64" width="38" height="38" role="img" aria-label="Pikachu Spark Badge">
        <path d="M12 24 L8 6 L24 18 Z" fill="#F5B700" stroke="#2B2118" stroke-width="2.5"/>
        <path d="M8 6 L13 13 L10 15 Z" fill="#2B2118"/>
        <path d="M52 24 L56 6 L40 18 Z" fill="#F5B700" stroke="#2B2118" stroke-width="2.5"/>
        <path d="M56 6 L51 13 L54 15 Z" fill="#2B2118"/>
        <circle cx="32" cy="36" r="20" fill="#F5B700" stroke="#2B2118" stroke-width="2.5"/>
        <circle cx="24" cy="33" r="3.2" fill="#2B2118"/>
        <circle cx="40" cy="33" r="3.2" fill="#2B2118"/>
        <circle cx="23" cy="32" r="1" fill="#FFF"/>
        <circle cx="39" cy="32" r="1" fill="#FFF"/>
        <circle cx="19" cy="40" r="4.2" fill="#E63946"/>
        <circle cx="45" cy="40" r="4.2" fill="#E63946"/>
        <path d="M29 41 Q32 45 35 41" fill="none" stroke="#2B2118" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    }
    if (theme === 'night') {
      return `<svg viewBox="0 0 64 64" width="38" height="38" role="img" aria-label="Starry Night Badge">
        <circle cx="32" cy="32" r="24" fill="#232336" stroke="#FFD166" stroke-width="2.2"/>
        <path d="M38 15 A15 15 0 1 0 49 38 A12 12 0 1 1 38 15 Z" fill="#FFD166"/>
        <polygon points="46,16 48,21 53,22 49,25 50,30 46,27 42,30 43,25 39,22 44,21" fill="#FF7EB3"/>
        <circle cx="20" cy="21" r="2" fill="#F4F4F9"/>
      </svg>`;
    }
    // Default Kirby Dream
    return `<svg viewBox="0 0 64 64" width="38" height="38" role="img" aria-label="Kirby Star Badge">
      <ellipse cx="20" cy="52" rx="8" ry="4.5" fill="#D6336C"/>
      <ellipse cx="44" cy="52" rx="8" ry="4.5" fill="#D6336C"/>
      <circle cx="32" cy="33" r="20" fill="#FF9EC4" stroke="#D6336C" stroke-width="2.2"/>
      <ellipse cx="25" cy="29" rx="2.6" ry="5" fill="#3A2634"/>
      <ellipse cx="39" cy="29" rx="2.6" ry="5" fill="#3A2634"/>
      <circle cx="25" cy="26.5" r="1.1" fill="#FFFFFF"/>
      <circle cx="39" cy="26.5" r="1.1" fill="#FFFFFF"/>
      <ellipse cx="19" cy="35" rx="3.8" ry="2.2" fill="#FF6B9E"/>
      <ellipse cx="45" cy="35" rx="3.8" ry="2.2" fill="#FF6B9E"/>
      <path d="M29 36 Q32 40 35 36" fill="none" stroke="#3A2634" stroke-width="2" stroke-linecap="round"/>
      <polygon points="52,8 54,13 59,13 55,16 56.5,21 52,18 47.5,21 49,16 45,13 50,13" fill="#FFD166" stroke="#D6336C" stroke-width="1"/>
    </svg>`;
  }

  function applyTheme(theme) {
    const valid = ['kirby', 'pikachu', 'night'].includes(theme) ? theme : 'kirby';
    persisted.theme = valid;
    document.documentElement.setAttribute('data-theme', valid);
    document.querySelectorAll('.theme-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === valid);
    });
    const svg = getMascotSvg(valid);
    const hm = document.getElementById('headerMascot');
    const cm = document.getElementById('coachMascot');
    if (hm) hm.innerHTML = svg;
    if (cm) cm.innerHTML = svg;
    savePersistedState();
  }

  function applyFontSize(sz) {
    const valid = ['sm', 'md', 'lg'].includes(sz) ? sz : 'md';
    persisted.fontSize = valid;
    document.body.classList.remove('font-sm', 'font-md', 'font-lg');
    document.body.classList.add(`font-${valid}`);
    document.documentElement.setAttribute('data-font', valid);
    document.querySelectorAll('.font-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.font === valid);
    });
    savePersistedState();
  }

  function updateCoach(tag, message, actionLabel, onAction) {
    const tagEl = document.getElementById('coachTag');
    const msgEl = document.getElementById('coachMessage');
    const btnEl = document.getElementById('coachQuickActionBtn');
    if (tagEl) tagEl.textContent = tag;
    if (msgEl) msgEl.textContent = message;
    if (btnEl) {
      if (actionLabel && typeof onAction === 'function') {
        btnEl.textContent = actionLabel;
        btnEl.classList.remove('hidden');
        btnEl.onclick = onAction;
      } else {
        btnEl.classList.add('hidden');
        btnEl.onclick = null;
      }
    }
  }

  function updateHeaderSummary() {
    const allRecs = Object.values(persisted.records || {});
    const dueCount = allRecs.filter((r) => r.lastStatus !== 'exam_ready').length;
    const readyCount = allRecs.filter((r) => r.lastStatus === 'exam_ready').length;
    const duePill = document.getElementById('headerDuePill');
    const masteryPill = document.getElementById('headerMasteryPill');
    const badge = document.getElementById('dueBadgeCount');
    if (duePill) duePill.textContent = `待重溫：${dueCount}`;
    if (masteryPill) masteryPill.textContent = `純英過關：${readyCount}`;
    if (badge) {
      badge.textContent = String(dueCount);
      badge.classList.toggle('hidden', dueCount === 0);
    }
  }

  // ----------------------- Tab Switching -----------------------
  function switchTab(tabId) {
    const valid = ['notes', 'short', 'long', 'dashboard'].includes(tabId) ? tabId : 'notes';
    persisted.activeTab = valid;
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const isAct = btn.dataset.tab === valid;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${valid}`);
    });
    savePersistedState();
    renderActiveTab();
  }

  function renderActiveTab() {
    const tab = persisted.activeTab;
    if (tab === 'notes') renderNotesTab();
    else if (tab === 'short') renderShortTab();
    else if (tab === 'long') renderLongTab();
    else if (tab === 'dashboard') renderDashboardTab();
  }

  // ----------------------- Record Keeping & Spaced Intervals -----------------------
  function saveDrillRecord({ id, kind, moduleId, title, passed, zhUsed, hintUsed, buckets, draftSnapshot }) {
    const prev = persisted.records[id] || {
      id,
      kind,
      moduleId,
      title,
      attempts: 0,
      cleanPasses: 0,
      errorBuckets: [],
      zhUsedCount: 0,
      hintUsedCount: 0,
      lastStatus: 'immediate_redo',
      nextReviewAt: Date.now()
    };

    const nextBuckets = new Set(buckets || []);
    if (zhUsed || hintUsed) {
      nextBuckets.add('zh_dependency');
    }

    let status = 'immediate_redo';
    let nextReviewAt = Date.now();

    if (!passed) {
      status = 'immediate_redo';
      nextReviewAt = Date.now();
    } else if (zhUsed || hintUsed) {
      status = 'redo_12h_en';
      nextReviewAt = Date.now() + 12 * 60 * 60 * 1000;
    } else {
      status = 'exam_ready';
      nextReviewAt = Date.now() + 24 * 60 * 60 * 1000;
      prev.cleanPasses += 1;
      nextBuckets.clear(); // Clean English pass clears active error buckets!
    }

    persisted.records[id] = {
      id,
      kind,
      moduleId,
      title,
      attempts: prev.attempts + 1,
      cleanPasses: prev.cleanPasses,
      errorBuckets: Array.from(nextBuckets),
      zhUsedCount: prev.zhUsedCount + (zhUsed ? 1 : 0),
      hintUsedCount: prev.hintUsedCount + (hintUsed ? 1 : 0),
      lastStatus: status,
      nextReviewAt,
      lastUserDraft: draftSnapshot || prev.lastUserDraft || null,
      updatedAt: Date.now()
    };
    savePersistedState();
    return persisted.records[id];
  }

  function getRecordStatusBadgeHtml(rec) {
    if (!rec) return '<span class="status-badge">⚪ 未開始</span>';
    if (rec.lastStatus === 'exam_ready') {
      return '<span class="status-badge badge-correct">🟢 Exam Ready（純英過關 · 1日後總複習）</span>';
    }
    if (rec.lastStatus === 'redo_12h_en') {
      return '<span class="status-badge badge-missing">🟠 未完全掌握（曾用中文/提示 · 12小時內純英重做）</span>';
    }
    return '<span class="status-badge badge-confusion">🔴 即時重做（需補強後再試）</span>';
  }

  // =========================================================================
  // TAB 1: NOTES & 5-DAY SPRINT MAP
  // =========================================================================
  function renderNotesTab() {
    const container = document.getElementById('tab-notes');
    if (!container) return;

    const doneDays = SPRINT_DAYS.filter((d) => persisted.sprintChecklist[d.id]).length;
    const sprintPct = Math.round((doneDays / SPRINT_DAYS.length) * 100);

    // Collect all notes matching filters
    const modules = getAllModules();
    const qNorm = normalizeText(uiState.notes.search);
    const filteredNotes = [];

    modules.forEach((mod) => {
      if (uiState.notes.module !== 'all' && mod.meta.id !== uiState.notes.module) return;
      (mod.notes || []).forEach((note) => {
        if (uiState.notes.lecture !== 'all' && note.lecture !== uiState.notes.lecture) return;
        if (uiState.notes.tag !== 'all' && !(note.tags || []).includes(uiState.notes.tag)) return;
        if (uiState.notes.onlyBookmarks && !persisted.bookmarks.includes(note.id)) return;
        if (uiState.notes.onlyNotMastered && !persisted.notMasteredNotes.includes(note.id)) return;

        if (qNorm) {
          const hay = [
            note.lecture,
            note.titleEn,
            note.titleZh,
            ...(note.tags || []),
            ...(note.items || []).map((i) => `${i.termEn} ${i.termZh} ${i.en} ${i.zh}`),
            ...(note.bulletsEn || []),
            ...(note.bulletsZh || []),
            ...(note.table ? [note.table.headers.join(' '), ...note.table.rows.flat()] : [])
          ]
            .join(' ')
            .toLowerCase();
          if (!normalizeText(hay).includes(qNorm)) return;
        }

        filteredNotes.push({ mod, note });
      });
    });

    const lectureOptions = ['all', 'L3', 'L4', 'L5', 'L6', 'Supp L6', 'L7', 'L8', 'L10'];
    const tagOptions = ['all', 'Must Memorize', 'Exact Order', 'Long Q Core', 'Common Confusion', 'Teacher Emphasis'];

    container.innerHTML = `
      <div class="card">
        <h2 class="section-heading">🗓️ 5–7 日期末考衝刺路線圖（${doneDays}/5 日已完成 · ${sprintPct}%）</h2>
        <p class="section-sub">嚴選官方範圍（L3, L4, L5, L6, Supp L6, L7, L8, L10）。剔選每日完成進度，或點擊跳去對應板塊筆記！</p>
        <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${sprintPct}%"></div></div>
        <div class="sprint-grid">
          ${SPRINT_DAYS.map((d) => {
            const isChecked = !!persisted.sprintChecklist[d.id];
            return `
              <div class="sprint-day-card ${isChecked ? 'checked' : ''}">
                <div class="sprint-day-header">
                  <label class="sprint-checkbox-label">
                    <input type="checkbox" class="sprint-day-cb" data-day="${d.id}" ${isChecked ? 'checked' : ''} />
                    <span>${escHtml(d.day)}：${escHtml(d.title)}</span>
                  </label>
                </div>
                <div style="font-size:var(--fs-xs);color:var(--text-muted)">${escHtml(d.scope)}</div>
                <div class="btn-row" style="margin-top:auto">
                  <button type="button" class="mini-toggle-btn jump-sprint-note-btn" data-mod="${d.targetModule}" data-lec="${d.targetLecture}">📖 溫習筆記</button>
                  <button type="button" class="mini-toggle-btn jump-sprint-drill-btn" data-mod="${d.targetModule}">⚡ 去練短答</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card" style="padding:0.75rem 1.1rem">
        <div class="builder-header-bar">
          <div class="btn-row">
            <button type="button" class="primary-btn ${uiState.notes.subMode === 'read' ? '' : 'secondary-btn'}" id="notesSubReadBtn">📖 筆記閱讀與搜尋</button>
            <button type="button" class="${uiState.notes.subMode === 'vocab' ? 'primary-btn' : 'secondary-btn'}" id="notesSubVocabBtn">🔤 Vocabulary &amp; 短句特訓（睇英揀中／睇中打英）</button>
          </div>
          <span class="summary-chip">已累積答對詞彙／短句：${persisted.vocabStats.right} 次 · 待重練錯項：${persisted.vocabStats.wrongIds.length}</span>
        </div>
      </div>

      ${uiState.notes.subMode === 'vocab' ? renderNotesVocabTrainer() : `
      <div class="card">
        <div class="filter-toolbar">
          <div class="search-box-wrap">
            <input type="search" id="noteSearchInput" class="text-input" value="${escHtml(uiState.notes.search)}" placeholder="🔍 搜尋中／英概念關鍵字（如 Adaptive fit, EPS, Entrusted secret, T5...）" />
          </div>
          <button type="button" class="secondary-btn ${uiState.notes.onlyBookmarks ? 'active' : ''}" id="toggleBookmarksBtn">⭐ 收藏書籤 (${persisted.bookmarks.length})</button>
          <button type="button" class="secondary-btn ${uiState.notes.onlyNotMastered ? 'active' : ''}" id="toggleNotMasteredBtn">🎯 尚未掌握 (${persisted.notMasteredNotes.length})</button>
          <button type="button" class="zh-support-btn" id="toggleAllNotesZhBtn">${uiState.notes.showAllZh ? '🙈 全部隱藏繁中' : '🈶 全部顯示繁中對照'}</button>
        </div>

        <div class="module-pills-row">
          <button type="button" class="tag-chip note-mod-btn ${uiState.notes.module === 'all' ? 'active' : ''}" data-mod="all">全部板塊</button>
          ${modules
            .map(
              (m) => `<button type="button" class="tag-chip note-mod-btn ${uiState.notes.module === m.meta.id ? 'active' : ''}" data-mod="${m.meta.id}">${m.meta.badgeEmoji} ${escHtml(m.meta.sprintDays)} · ${escHtml(m.meta.id === 'module1' ? '板塊一 倫理' : m.meta.id === 'module2' ? '板塊二 評估/T5' : '板塊三 助人過程')}</button>`
            )
            .join('')}
        </div>

        <div class="module-pills-row">
          ${lectureOptions
            .map(
              (lec) => `<button type="button" class="tag-chip note-lec-btn ${uiState.notes.lecture === lec ? 'active' : ''}" data-lec="${lec}">${lec === 'all' ? '全部課次' : lec}</button>`
            )
            .join('')}
        </div>

        <div class="tag-filter-row">
          ${tagOptions
            .map(
              (t) => `<button type="button" class="tag-chip note-tag-btn ${uiState.notes.tag === t ? 'active' : ''}" data-tag="${t}">${t === 'all' ? '全部標籤' : escHtml(t)}</button>`
            )
            .join('')}
        </div>
      </div>

      ${
        filteredNotes.length === 0
          ? `<div class="card"><p class="section-sub">找不到符合條件的筆記卡，試吓清除搜尋字眼或轉返「全部課次／全部標籤」。</p></div>`
          : filteredNotes.map(({ mod, note }) => renderSingleNoteCard(mod, note)).join('')
      }
      `}
    `;

    bindNotesTabEvents();
  }

  // ---- PART 1 Notes Vocabulary & Short-Sentence Trainer Helpers ----
  function getFilteredVocabPool() {
    const v = uiState.notes.vocab;
    return VOCAB_BANK.filter((item) => {
      if (v.kindFilter !== 'all' && item.kind !== v.kindFilter) return false;
      if (v.moduleFilter !== 'all' && item.moduleId !== v.moduleFilter) return false;
      if (v.onlyWrong && !persisted.vocabStats.wrongIds.includes(item.id)) return false;
      return true;
    });
  }

  function buildVocabQueue(shuffleFlag) {
    const pool = getFilteredVocabPool();
    uiState.notes.vocab.queue = shuffleFlag ? shuffleArray(pool.map((x) => x.id)) : pool.map((x) => x.id);
    uiState.notes.vocab.index = 0;
    prepareVocabQuestionState();
  }

  function prepareVocabQuestionState() {
    const v = uiState.notes.vocab;
    const curId = v.queue[v.index];
    const item = VOCAB_BANK.find((x) => x.id === curId) || null;
    v.selectedOptionIdx = null;
    v.userInput = '';
    v.hintShown = false;
    v.result = null;
    v.lastPraise = '';

    if (item && v.dir === 'en2zh') {
      const sameKindDistractors = VOCAB_BANK.filter((x) => x.id !== item.id && x.kind === item.kind);
      const fallbackDistractors = VOCAB_BANK.filter((x) => x.id !== item.id);
      const distSource = sameKindDistractors.length >= 3 ? sameKindDistractors : fallbackDistractors;
      const picks = shuffleArray(distSource).slice(0, 3);
      v.options = shuffleArray([
        { zh: item.zh, isCorrect: true },
        ...picks.map((p) => ({ zh: p.zh, isCorrect: false }))
      ]);
    } else {
      v.options = [];
    }
  }

  function buildMaskedEnglishHint(text) {
    return String(text || '')
      .split(' ')
      .map((w) => {
        const clean = w.replace(/[^a-zA-Z0-9-]/g, '');
        if (clean.length <= 2) return w;
        return w[0] + '_'.repeat(Math.min(clean.length - 1, 5)) + w.slice(clean.length);
      })
      .join(' ');
  }

  function evaluateVocabZh2En(userRaw, item) {
    const normUser = normalizeText(userRaw);
    const normTarget = normalizeText(item.en);
    const aliasExact = (item.aliases || []).some((a) => normalizeText(a) === normUser);

    if (normUser && (normUser === normTarget || aliasExact)) {
      return {
        passed: true,
        exact: true,
        matchedWords: item.en.split(' '),
        missedWords: [],
        pct: 100
      };
    }

    const rawWords = item.en.split(/\s+/).filter(Boolean);
    const userTokens = normUser.split(' ').filter(Boolean);
    const matchedWords = [];
    const missedWords = [];

    rawWords.forEach((rawW) => {
      const cleanW = normalizeText(rawW);
      if (!cleanW) return;
      if (userTokens.includes(cleanW) || normUser.includes(cleanW)) {
        matchedWords.push(rawW);
      } else {
        missedWords.push(rawW);
      }
    });

    const pct = rawWords.length ? Math.round((matchedWords.length / rawWords.length) * 100) : 0;
    const passThreshold = item.kind === 'sentence' ? 80 : 95;
    return {
      passed: pct >= passThreshold,
      exact: false,
      matchedWords,
      missedWords,
      pct
    };
  }

  function renderNotesVocabTrainer() {
    const v = uiState.notes.vocab;
    const pool = getFilteredVocabPool();
    if (!v.queue.length || !pool.some((x) => x.id === v.queue[v.index])) {
      if (pool.length) {
        v.queue = shuffleArray(pool.map((x) => x.id));
        v.index = 0;
        prepareVocabQuestionState();
      }
    }

    const item = VOCAB_BANK.find((x) => x.id === v.queue[v.index]) || null;

    return `
      <div class="card">
        <div class="builder-header-bar">
          <div>
            <h2 class="section-heading">🔤 Notes 詞彙與短句特訓</h2>
            <p class="section-sub">嚴選自筆記核心難字與高頻短句！練「睇英文揀中文」快手認義，再練「睇中文輸入英文」確保寫得出！</p>
          </div>
          <div class="control-group">
            <button type="button" class="pill-btn vocab-dir-btn ${v.dir === 'en2zh' ? 'active' : ''}" data-vdir="en2zh">🇬🇧 睇英文揀中文</button>
            <button type="button" class="pill-btn vocab-dir-btn ${v.dir === 'zh2en' ? 'active' : ''}" data-vdir="zh2en">🇭🇰 睇中文輸入英文</button>
          </div>
        </div>

        <div class="module-pills-row" style="margin-top:0.65rem">
          <button type="button" class="tag-chip vocab-kind-btn ${v.kindFilter === 'all' ? 'active' : ''}" data-vkind="all">全部 (${VOCAB_BANK.length})</button>
          <button type="button" class="tag-chip vocab-kind-btn ${v.kindFilter === 'vocab' ? 'active' : ''}" data-vkind="vocab">🔤 核心難字／專有名詞</button>
          <button type="button" class="tag-chip vocab-kind-btn ${v.kindFilter === 'sentence' ? 'active' : ''}" data-vkind="sentence">💬 核心短句子</button>
          <button type="button" class="tag-chip vocab-mod-btn ${v.moduleFilter === 'all' ? 'active' : ''}" data-vmod="all">全部板塊</button>
          <button type="button" class="tag-chip vocab-mod-btn ${v.moduleFilter === 'module1' ? 'active' : ''}" data-vmod="module1">🧭 板塊一 L3–L6</button>
          <button type="button" class="tag-chip vocab-mod-btn ${v.moduleFilter === 'module2' ? 'active' : ''}" data-vmod="module2">🌱 板塊二 L7–L8</button>
          <button type="button" class="tag-chip vocab-mod-btn ${v.moduleFilter === 'module3' ? 'active' : ''}" data-vmod="module3">🤝 板塊三 L10</button>
          <button type="button" class="tag-chip ${v.onlyWrong ? 'active' : ''}" id="vocabOnlyWrongBtn">🔥 只練答錯 (${persisted.vocabStats.wrongIds.length})</button>
          <button type="button" class="tag-chip" id="vocabReshuffleBtn">🎲 重新洗牌</button>
        </div>

        ${
          !item
            ? `<div class="card-alt" style="margin-top:0.75rem"><p class="section-sub" style="margin:0">🎉 呢個篩選暫時無題目（可能答錯清單已經清零！），按上面「只練答錯」取消篩選或轉返「全部」。</p></div>`
            : `
          <div class="vocab-prompt-box">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem">
              <div class="note-meta-badges">
                <span class="lecture-pill">${escHtml(item.lecture)}</span>
                <span class="tag-chip">${item.kind === 'vocab' ? '🔤 核心難字／詞彙' : '💬 核心短句子'}</span>
                <span class="tag-chip">第 ${v.index + 1} / ${v.queue.length} 題</span>
              </div>
              <div class="btn-row">
                <button type="button" class="mini-toggle-btn" id="vocabPrevBtn" ${v.queue.length <= 1 ? 'disabled' : ''}>⬅️ 上一題</button>
                <button type="button" class="mini-toggle-btn" id="vocabNextBtn" ${v.queue.length <= 1 ? 'disabled' : ''}>下一題 ➡️</button>
              </div>
            </div>

            ${
              v.dir === 'en2zh'
                ? `
              <div class="vocab-prompt-text">${escHtml(item.en)}</div>
              <p class="section-sub" style="margin:0.3rem 0 0">請選出最準確的繁體中文解釋：</p>
              <div class="vocab-choice-grid">
                ${v.options
                  .map((opt, idx) => {
                    let cls = '';
                    if (v.selectedOptionIdx !== null) {
                      if (opt.isCorrect) cls = 'is-correct';
                      else if (idx === v.selectedOptionIdx) cls = 'is-wrong';
                    }
                    return `<button type="button" class="vocab-choice-btn ${cls}" data-optidx="${idx}" ${v.selectedOptionIdx !== null ? 'disabled' : ''}>${String.fromCharCode(65 + idx)}. ${escHtml(opt.zh)}</button>`;
                  })
                  .join('')}
              </div>
              ${
                v.selectedOptionIdx !== null
                  ? v.options[v.selectedOptionIdx]?.isCorrect
                    ? `<div class="praise-callout">${escHtml(v.lastPraise)}</div>`
                    : `<div class="zh-support-box"><strong>🔴 答錯咗！正確意思：</strong>${escHtml(item.zh)}</div>`
                  : ''
              }
            `
                : `
              <div class="vocab-prompt-text">${escHtml(item.zh)}</div>
              <p class="section-sub" style="margin:0.3rem 0 0">請輸入對應英文（提示：目標約 ${item.en.split(' ').length} 個英文字）：</p>
              <div class="btn-row" style="margin:0.5rem 0">
                <button type="button" class="secondary-btn" id="vocabZh2EnHintBtn">${v.hintShown ? '🙈 隱藏首字母提示' : '💡 提示首字母'}</button>
              </div>
              ${
                v.hintShown
                  ? `<div class="hint-box" style="margin-bottom:0.55rem"><strong>首字母骨架：</strong><code>${escHtml(buildMaskedEnglishHint(item.en))}</code></div>`
                  : ''
              }
              <textarea id="vocabZh2EnInput" class="answer-textarea" rows="${item.kind === 'sentence' ? 3 : 2}" placeholder="Type exact English ${item.kind === 'vocab' ? 'term' : 'short sentence'} here...">${escHtml(v.userInput)}</textarea>
              <div class="btn-row" style="margin-top:0.6rem">
                <button type="button" class="primary-btn" id="vocabZh2EnCheckBtn">✅ 核對英文</button>
                <button type="button" class="secondary-btn" id="vocabNextAfterCheckBtn">下一題 ➡️</button>
              </div>
              ${
                v.result
                  ? `<div style="margin-top:0.75rem">
                      ${
                        v.result.passed
                          ? `<div class="praise-callout">${escHtml(v.lastPraise)}（吻合度 ${v.result.pct}%）</div>`
                          : `<div class="zh-support-box"><strong>🔴 仲差少少（吻合度 ${v.result.pct}%）！睇下下面紅綠對比改返就得：</strong></div>`
                      }
                      <div class="keyword-diff-wrap" style="margin-top:0.5rem">
                        ${v.result.matchedWords.map((w) => `<span class="status-badge badge-correct">🟢 ${escHtml(w)}</span>`).join('')}
                        ${v.result.missedWords.map((w) => `<span class="status-badge badge-missing">🟠 漏／錯：${escHtml(w)}</span>`).join('')}
                      </div>
                      <div class="card-alt" style="margin-top:0.55rem">
                        <div><strong>✅ 標準英文：</strong>${escHtml(item.en)}</div>
                        <div style="font-size:var(--fs-sm);color:var(--text-muted);margin-top:0.2rem"><strong>中文意思：</strong>${escHtml(item.zh)}</div>
                      </div>
                    </div>`
                  : ''
              }
            `
            }
          </div>`
        }
      </div>
    `;
  }

  function bindVocabTrainerEvents() {
    document.querySelectorAll('.vocab-dir-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.notes.vocab.dir = b.dataset.vdir;
        prepareVocabQuestionState();
        renderNotesTab();
      })
    );

    document.querySelectorAll('.vocab-kind-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.notes.vocab.kindFilter = b.dataset.vkind;
        buildVocabQueue(true);
        renderNotesTab();
      })
    );

    document.querySelectorAll('.vocab-mod-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.notes.vocab.moduleFilter = b.dataset.vmod;
        buildVocabQueue(true);
        renderNotesTab();
      })
    );

    document.getElementById('vocabOnlyWrongBtn')?.addEventListener('click', () => {
      uiState.notes.vocab.onlyWrong = !uiState.notes.vocab.onlyWrong;
      buildVocabQueue(true);
      renderNotesTab();
    });

    document.getElementById('vocabReshuffleBtn')?.addEventListener('click', () => {
      buildVocabQueue(true);
      renderNotesTab();
      showToast('🎲 已重新隨機洗牌！');
    });

    const moveVocabIdx = (delta) => {
      const v = uiState.notes.vocab;
      if (!v.queue.length) return;
      v.index = (v.index + delta + v.queue.length) % v.queue.length;
      prepareVocabQuestionState();
      renderNotesTab();
    };

    document.getElementById('vocabPrevBtn')?.addEventListener('click', () => moveVocabIdx(-1));
    document.getElementById('vocabNextBtn')?.addEventListener('click', () => moveVocabIdx(1));
    document.getElementById('vocabNextAfterCheckBtn')?.addEventListener('click', () => moveVocabIdx(1));

    const v = uiState.notes.vocab;
    const item = VOCAB_BANK.find((x) => x.id === v.queue[v.index]);
    if (!item) return;

    document.querySelectorAll('.vocab-choice-btn').forEach((b) =>
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.optidx);
        v.selectedOptionIdx = idx;
        const chosen = v.options[idx];
        if (chosen && chosen.isCorrect) {
          persisted.vocabStats.right += 1;
          persisted.vocabStats.wrongIds = persisted.vocabStats.wrongIds.filter((id) => id !== item.id);
          const praise = getFreshCantonesePraise();
          v.lastPraise = praise;
          updateCoach('詞彙揀選過關！', praise);
        } else {
          if (!persisted.vocabStats.wrongIds.includes(item.id)) {
            persisted.vocabStats.wrongIds.push(item.id);
          }
          updateCoach('詞彙錯題記錄', `記實：「${item.en}」解作「${item.zh}」，呢條已放入你嘅重溫錯項清單！`);
        }
        savePersistedState();
        renderNotesTab();
      })
    );

    document.getElementById('vocabZh2EnHintBtn')?.addEventListener('click', () => {
      v.hintShown = !v.hintShown;
      renderNotesTab();
    });

    const inp = document.getElementById('vocabZh2EnInput');
    if (inp) {
      inp.addEventListener('input', (e) => {
        v.userInput = e.target.value;
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          document.getElementById('vocabZh2EnCheckBtn')?.click();
        }
      });
    }

    document.getElementById('vocabZh2EnCheckBtn')?.addEventListener('click', () => {
      const res = evaluateVocabZh2En(v.userInput, item);
      v.result = res;
      if (res.passed) {
        persisted.vocabStats.right += 1;
        persisted.vocabStats.wrongIds = persisted.vocabStats.wrongIds.filter((id) => id !== item.id);
        const praise = getFreshCantonesePraise();
        v.lastPraise = praise;
        updateCoach('中翻英默寫過關！', praise);
      } else {
        if (!persisted.vocabStats.wrongIds.includes(item.id)) {
          persisted.vocabStats.wrongIds.push(item.id);
        }
        updateCoach('中翻英微調', `命中 ${res.pct}%！留意橙色漏咗嘅字眼（${res.missedWords.slice(0, 4).join(', ')}），睇完標準英文再撳下一題！`);
      }
      savePersistedState();
      renderNotesTab();
    });
  }

  function renderSingleNoteCard(mod, note) {
    const isBookmarked = persisted.bookmarks.includes(note.id);
    const isNotMastered = persisted.notMasteredNotes.includes(note.id);
    const showZh = uiState.notes.showAllZh || !!uiState.notes.zhOpenMap[note.id];

    return `
      <article class="note-card" id="note-${note.id}">
        <div class="note-card-top">
          <div>
            <div class="note-meta-badges">
              <span class="lecture-pill">${mod.meta.badgeEmoji} ${escHtml(note.lecture)}</span>
              ${(note.tags || []).map((t) => `<span class="tag-chip">${escHtml(t)}</span>`).join('')}
            </div>
            <h3 class="note-title-en">${escHtml(note.titleEn)}</h3>
            <p class="note-title-zh">${escHtml(note.titleZh)}</p>
          </div>
          <div class="note-actions-mini">
            <button type="button" class="mini-toggle-btn note-zh-btn ${showZh ? 'active' : ''}" data-id="${note.id}">${showZh ? '🙈 收起中文' : '🈶 繁中對照'}</button>
            <button type="button" class="mini-toggle-btn note-bm-btn ${isBookmarked ? 'active' : ''}" data-id="${note.id}">${isBookmarked ? '⭐ 已收藏' : '☆ 收藏'}</button>
            <button type="button" class="mini-toggle-btn note-nm-btn ${isNotMastered ? 'active' : ''}" data-id="${note.id}">${isNotMastered ? '🎯 尚未掌握中' : '📌 標記尚未掌握'}</button>
          </div>
        </div>

        ${
          note.items && note.items.length
            ? `<div class="note-items-grid">
                ${note.items
                  .map(
                    (it) => `
                  <div class="note-term-row">
                    <div class="note-term-head">${escHtml(it.termEn)} ${showZh && it.termZh ? `<span style="font-weight:600;color:var(--text-muted)">（${escHtml(it.termZh)}）</span>` : ''}</div>
                    <p class="note-en-text">${escHtml(it.en)}</p>
                    ${showZh && it.zh ? `<p class="note-zh-text">繁中：${escHtml(it.zh)}</p>` : ''}
                  </div>`
                  )
                  .join('')}
              </div>`
            : ''
        }

        ${
          note.table
            ? `<div class="table-scroll">
                <table class="data-table">
                  <thead><tr>${note.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join('')}</tr></thead>
                  <tbody>
                    ${note.table.rows.map((r) => `<tr>${r.map((cell) => `<td>${escHtml(cell)}</td>`).join('')}</tr>`).join('')}
                  </tbody>
                </table>
              </div>`
            : ''
        }

        ${
          note.bulletsEn && note.bulletsEn.length
            ? `<ul class="note-bullet-list" style="margin-top:0.65rem">
                ${note.bulletsEn
                  .map((b, idx) => {
                    const zhB = note.bulletsZh && note.bulletsZh[idx] ? note.bulletsZh[idx] : '';
                    return `<li>
                      <div>${escHtml(b)}</div>
                      ${showZh && zhB ? `<div class="note-zh-text">${escHtml(zhB)}</div>` : ''}
                    </li>`;
                  })
                  .join('')}
              </ul>`
            : ''
        }

        ${
          note.crossLinks && note.crossLinks.length
            ? `<div class="cross-links-row">
                <span style="font-size:var(--fs-xs);font-weight:800;color:var(--text-muted)">🔗 跨課次連結：</span>
                ${note.crossLinks
                  .map(
                    (cl) => `<button type="button" class="cross-link-btn" data-mod="${cl.targetModule}" data-lec="${cl.targetLecture}">${escHtml(cl.label)} →</button>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </article>
    `;
  }

  function bindNotesTabEvents() {
    document.getElementById('notesSubReadBtn')?.addEventListener('click', () => {
      uiState.notes.subMode = 'read';
      renderNotesTab();
    });
    document.getElementById('notesSubVocabBtn')?.addEventListener('click', () => {
      uiState.notes.subMode = 'vocab';
      if (!uiState.notes.vocab.queue.length) buildVocabQueue(true);
      renderNotesTab();
    });

    if (uiState.notes.subMode === 'vocab') {
      bindVocabTrainerEvents();
    }

    document.querySelectorAll('.sprint-day-cb').forEach((cb) => {
      cb.addEventListener('change', (e) => {
        persisted.sprintChecklist[e.target.dataset.day] = e.target.checked;
        savePersistedState();
        const done = SPRINT_DAYS.filter((d) => persisted.sprintChecklist[d.id]).length;
        updateCoach(
          '5日衝刺路標',
          e.target.checked
            ? `叻仔！你完成咗 ${e.target.dataset.day.toUpperCase()}！累計完成 ${done}/5 日，記住要去「短答精準背誦機」測試英文關鍵字喎！`
            : `好，我幫你重開 ${e.target.dataset.day.toUpperCase()} 嘅項目，一步步穩紮穩打！`
        );
        renderNotesTab();
      });
    });

    document.querySelectorAll('.jump-sprint-note-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.notes.module = btn.dataset.mod;
        uiState.notes.lecture = btn.dataset.lec;
        uiState.notes.tag = 'all';
        renderNotesTab();
      });
    });

    document.querySelectorAll('.jump-sprint-drill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.short.filterModule = btn.dataset.mod;
        uiState.short.selectedId = null;
        switchTab('short');
      });
    });

    const searchInput = document.getElementById('noteSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const val = e.target.value;
        const pos = e.target.selectionStart;
        uiState.notes.search = val;
        renderNotesTab();
        const fresh = document.getElementById('noteSearchInput');
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      });
    }

    document.getElementById('toggleBookmarksBtn')?.addEventListener('click', () => {
      uiState.notes.onlyBookmarks = !uiState.notes.onlyBookmarks;
      renderNotesTab();
    });
    document.getElementById('toggleNotMasteredBtn')?.addEventListener('click', () => {
      uiState.notes.onlyNotMastered = !uiState.notes.onlyNotMastered;
      renderNotesTab();
    });
    document.getElementById('toggleAllNotesZhBtn')?.addEventListener('click', () => {
      uiState.notes.showAllZh = !uiState.notes.showAllZh;
      renderNotesTab();
    });

    document.querySelectorAll('.note-mod-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.notes.module = b.dataset.mod;
        uiState.notes.lecture = 'all';
        renderNotesTab();
      })
    );
    document.querySelectorAll('.note-lec-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.notes.lecture = b.dataset.lec;
        renderNotesTab();
      })
    );
    document.querySelectorAll('.note-tag-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.notes.tag = b.dataset.tag;
        renderNotesTab();
      })
    );

    document.querySelectorAll('.note-zh-btn').forEach((b) =>
      b.addEventListener('click', () => {
        const id = b.dataset.id;
        uiState.notes.zhOpenMap[id] = !uiState.notes.zhOpenMap[id];
        renderNotesTab();
      })
    );

    document.querySelectorAll('.note-bm-btn').forEach((b) =>
      b.addEventListener('click', () => {
        const id = b.dataset.id;
        const idx = persisted.bookmarks.indexOf(id);
        if (idx >= 0) persisted.bookmarks.splice(idx, 1);
        else persisted.bookmarks.push(id);
        savePersistedState();
        renderNotesTab();
      })
    );

    document.querySelectorAll('.note-nm-btn').forEach((b) =>
      b.addEventListener('click', () => {
        const id = b.dataset.id;
        const idx = persisted.notMasteredNotes.indexOf(id);
        if (idx >= 0) persisted.notMasteredNotes.splice(idx, 1);
        else persisted.notMasteredNotes.push(id);
        savePersistedState();
        renderNotesTab();
      })
    );

    document.querySelectorAll('.cross-link-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.notes.module = b.dataset.mod;
        uiState.notes.lecture = b.dataset.lec;
        uiState.notes.tag = 'all';
        uiState.notes.search = '';
        renderNotesTab();
        window.scrollTo({ top: 180, behavior: 'smooth' });
        showToast(`🔗 已跳轉至 ${b.dataset.lec}`);
      })
    );
  }

  // =========================================================================
  // TAB 2: SHORT Q & 3-STAGE PRECISION RECALL TRAINER
  // =========================================================================
  function getFilteredShortDrills() {
    return getAllShortDrills().filter((d) => {
      if (uiState.short.filterModule !== 'all' && d.moduleId !== uiState.short.filterModule) return false;
      if (uiState.short.filterConfusionOnly && !(d.tags || []).includes('Common Confusion')) return false;
      if (uiState.short.filterDueOnly) {
        const rec = persisted.records[d.id];
        if (!rec || rec.lastStatus === 'exam_ready') return false;
      }
      return true;
    });
  }

  function initShortDrillSession(drill, preserveStage) {
    if (!drill) return;
    uiState.short.selectedId = drill.id;
    uiState.short.stage = preserveStage || (uiState.short.mode === 'exam' ? 3 : 1);
    uiState.short.shuffledItems = shuffleArray((drill.stage1 && drill.stage1.items) || []);
    uiState.short.orderSelected = [];
    uiState.short.zhOpened = false;
    uiState.short.hintLevel = 0;
    uiState.short.stage1Result = null;
    uiState.short.stage1Praise = '';
    uiState.short.stage2Text = '';
    uiState.short.stage2Result = null;
    uiState.short.stage2Praise = '';
    uiState.short.stage3Text = '';
    uiState.short.stage3Result = null;
    uiState.short.stage3Praise = '';
  }

  function renderShortTab() {
    const container = document.getElementById('tab-short');
    if (!container) return;

    const list = getFilteredShortDrills();
    let current = list.find((d) => d.id === uiState.short.selectedId) || list[0] || getAllShortDrills()[0];
    if (current && uiState.short.selectedId !== current.id) {
      initShortDrillSession(current);
    }

    container.innerHTML = `
      <div class="card">
        <div class="builder-header-bar">
          <div>
            <h2 class="section-heading">⚡ 短答精準背誦機（三階訓練 · 無 MC 模式）</h2>
            <p class="section-sub">先記名與絕對次序（Stage 1）→ 寫齊英文關鍵字與辨混淆（Stage 2）→ 英文全句／短案例引證實戰（Stage 3）。按「中文支援」或「提示」會即時標記為需 12 小時內純英文重做！</p>
          </div>
          <div class="control-group">
            <button type="button" class="pill-btn short-mode-btn ${uiState.short.mode === 'guided' ? 'active' : ''}" data-mode="guided">🧭 3-Stage 引導模式</button>
            <button type="button" class="pill-btn short-mode-btn ${uiState.short.mode === 'exam' ? 'active' : ''}" data-mode="exam">📝 Exam 直接實戰（無提示）</button>
          </div>
        </div>

        <div class="module-pills-row" style="margin-top:0.55rem">
          <button type="button" class="tag-chip short-mod-btn ${uiState.short.filterModule === 'all' ? 'active' : ''}" data-mod="all">全部板塊 (${getAllShortDrills().length})</button>
          <button type="button" class="tag-chip short-mod-btn ${uiState.short.filterModule === 'module1' ? 'active' : ''}" data-mod="module1">🧭 板塊一 L3–L6</button>
          <button type="button" class="tag-chip short-mod-btn ${uiState.short.filterModule === 'module2' ? 'active' : ''}" data-mod="module2">🌱 板塊二 L7–L8</button>
          <button type="button" class="tag-chip short-mod-btn ${uiState.short.filterModule === 'module3' ? 'active' : ''}" data-mod="module3">🤝 板塊三 L10</button>
          <button type="button" class="tag-chip ${uiState.short.filterConfusionOnly ? 'active' : ''}" id="shortConfusionFilterBtn">⚠️ 專攻易混淆題</button>
          <button type="button" class="tag-chip ${uiState.short.filterDueOnly ? 'active' : ''}" id="shortDueFilterBtn">🔥 只看錯題／12h待重溫</button>
          <button type="button" class="tag-chip" id="shortShufflePickBtn">🎲 隨機抽題</button>
          <button type="button" class="tag-chip ${uiState.short.sidebarCollapsed ? 'active' : ''}" id="shortToggleSidebarTopBtn">${uiState.short.sidebarCollapsed ? `📋 展開題目清單 (${list.length}題)` : '📂 收起題目清單'}</button>
        </div>
      </div>

      <div class="drill-layout ${uiState.short.sidebarCollapsed ? 'sidebar-collapsed' : ''}">
        <aside class="drill-sidebar" aria-label="短答題目清單">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.55rem">
            <span style="font-weight:800">題目清單（${list.length} 題）</span>
            <button type="button" class="mini-toggle-btn" id="shortCollapseSidebarBtn">📂 收起</button>
          </div>
          ${
            list.length === 0
              ? '<div class="section-sub">目前篩選無題目，按上面「全部板塊」重設。</div>'
              : list
                  .map((d, idx) => {
                    const rec = persisted.records[d.id];
                    const dot = !rec ? '⚪' : rec.lastStatus === 'exam_ready' ? '🟢' : rec.lastStatus === 'redo_12h_en' ? '🟠' : '🔴';
                    return `
                      <button type="button" class="drill-list-item ${current && current.id === d.id ? 'active' : ''}" data-id="${d.id}">
                        <div style="display:flex;justify-content:space-between;align-items:center;font-size:var(--fs-xs);font-weight:800;margin-bottom:0.2rem">
                          <span>${dot} #${idx + 1} · ${escHtml(d.lecture)} · ${escHtml(d.category)}</span>
                          ${d.isOrderSensitive ? '<span>🔒嚴格次序</span>' : ''}
                        </div>
                        <div style="font-size:var(--fs-xs);font-weight:600;line-height:1.35">${escHtml(d.promptEn.slice(0, 78))}${d.promptEn.length > 78 ? '…' : ''}</div>
                      </button>
                    `;
                  })
                  .join('')
          }
        </aside>

        <div>
          ${current ? renderShortQuestionCard(current, list) : ''}
        </div>
      </div>
    `;

    bindShortTabEvents(current, list);
  }

  function renderShortQuestionCard(drill, list) {
    const rec = persisted.records[drill.id];
    const isExam = uiState.short.mode === 'exam';
    const curIdx = (list || []).findIndex((d) => d.id === drill.id);
    const totalCount = (list || []).length;

    return `
      <div class="card">
        <div class="short-top-strip">
          <div class="btn-row">
            <button type="button" class="mini-toggle-btn" id="shortToggleSidebarCardBtn">
              ${uiState.short.sidebarCollapsed ? `📋 展開題目清單 (${totalCount} 題)` : '📂 收起左側清單（全寬作答）'}
            </button>
            <span class="summary-chip">第 ${curIdx >= 0 ? curIdx + 1 : 1} / ${totalCount} 題</span>
          </div>
          <div class="btn-row">
            <button type="button" class="mini-toggle-btn" id="shortPrevBtn" ${totalCount <= 1 ? 'disabled' : ''}>⬅️ 上一題</button>
            <button type="button" class="mini-toggle-btn" id="shortNextBtn" ${totalCount <= 1 ? 'disabled' : ''}>下一題 ➡️</button>
          </div>
        </div>

        <div class="note-card-top">
          <div>
            <div class="note-meta-badges">
              <span class="lecture-pill">${escHtml(drill.lecture)} · ${escHtml(drill.category)}</span>
              ${drill.isOrderSensitive ? '<span class="status-badge badge-sequence">🟣 次序必考題 Exact Order</span>' : ''}
              ${getRecordStatusBadgeHtml(rec)}
            </div>
            <h3 class="note-title-en" style="margin-top:0.35rem">${escHtml(drill.promptEn)}</h3>
          </div>
          <div class="btn-row">
            <button type="button" class="zh-support-btn" id="shortZhBtn">
              ${uiState.short.zhOpened ? '🙈 隱藏中文支援（已記作需純英重做）' : '🈶 中文支援（睇題目意思）'}
            </button>
          </div>
        </div>

        ${
          drill.caseSnippetEn
            ? `<div class="case-scenario-box">
                <div style="font-size:var(--fs-xs);font-weight:800;color:var(--accent);margin-bottom:0.25rem">📋 Case Snippet（必須引述案例具體證據）</div>
                <div>${escHtml(drill.caseSnippetEn)}</div>
                ${uiState.short.zhOpened && drill.caseSnippetZh ? `<div class="note-zh-text">繁中處境：${escHtml(drill.caseSnippetZh)}</div>` : ''}
              </div>`
            : ''
        }

        ${
          uiState.short.zhOpened
            ? `<div class="zh-support-box">
                <strong>🈶 題目繁體中文意思：</strong>${escHtml(drill.promptZh)}
                <div style="font-size:var(--fs-xs);margin-top:0.3rem;font-weight:700">⚠️ 注意：已開啟中文支援，本輪即使答啱亦會自動歸入「未完全掌握（12小時內純英文重做）」！</div>
              </div>`
            : ''
        }

        ${
          !isExam
            ? `<div class="stage-stepper">
                <button type="button" class="stage-pill ${uiState.short.stage === 1 ? 'active' : ''}" data-stage="1">Stage 1 · 架構與次序</button>
                <button type="button" class="stage-pill ${uiState.short.stage === 2 ? 'active' : ''}" data-stage="2">Stage 2 · 關鍵字默寫</button>
                <button type="button" class="stage-pill ${uiState.short.stage === 3 ? 'active' : ''}" data-stage="3">Stage 3 · 英文全句實戰</button>
              </div>`
            : `<div class="status-badge badge-confusion" style="margin-bottom:0.75rem">📝 Exam 模式：直入 Stage 3 · 提示與步驟跳過已鎖定</div>`
        }

        ${uiState.short.stage === 1 && !isExam ? renderShortStage1(drill) : ''}
        ${uiState.short.stage === 2 && !isExam ? renderShortStage2(drill) : ''}
        ${uiState.short.stage === 3 || isExam ? renderShortStage3(drill, isExam) : ''}
      </div>
    `;
  }

  function renderShortStage1(drill) {
    const s1 = drill.stage1 || { promptEn: '', items: [], correctOrder: [] };
    const selected = uiState.short.orderSelected;
    const pool = uiState.short.shuffledItems;
    const res = uiState.short.stage1Result;

    return `
      <div class="card-alt">
        <div class="field-label">Stage 1：${escHtml(s1.promptEn)}</div>
        <p class="section-sub" style="margin-bottom:0.55rem">請依正確次序點擊下方項目卡，排入答案槽內：</p>

        <div class="order-tray" id="stage1Tray">
          ${
            selected.length === 0
              ? '<div style="color:var(--text-muted);font-size:var(--fs-sm)">（尚未揀選項目，請點擊下方方塊依次放入）</div>'
              : selected
                  .map((txt, idx) => {
                    const expectedAtIdx = s1.correctOrder[idx];
                    let slotCls = '';
                    let mark = '';
                    if (res) {
                      if (txt === expectedAtIdx) {
                        slotCls = 'slot-correct';
                        mark = '🟢 正確位置';
                      } else {
                        slotCls = 'slot-seq-error';
                        const realPos = s1.correctOrder.indexOf(txt) + 1;
                        mark = `🟣 次序錯誤（應排第 ${realPos} 位）`;
                      }
                    }
                    return `
                      <div class="order-slot-row ${slotCls}">
                        <span><strong>#${idx + 1}</strong> ${escHtml(txt)} ${mark ? `<small style="margin-left:0.4rem">${mark}</small>` : ''}</span>
                        <span class="btn-row" style="gap:0.25rem">
                          <button type="button" class="mini-move-btn s1-up-btn" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''}>↑</button>
                          <button type="button" class="mini-move-btn s1-down-btn" data-idx="${idx}" ${idx === selected.length - 1 ? 'disabled' : ''}>↓</button>
                          <button type="button" class="mini-move-btn s1-rem-btn" data-idx="${idx}">✕</button>
                        </span>
                      </div>
                    `;
                  })
                  .join('')
          }
        </div>

        <div class="order-bank">
          ${pool
            .map((item) => {
              const isUsed = selected.includes(item) || selected.length >= s1.correctOrder.length;
              return `<button type="button" class="order-tile-btn s1-pick-btn" data-item="${escHtml(item)}" ${isUsed ? 'disabled' : ''}>${escHtml(item)}</button>`;
            })
            .join('')}
        </div>

        <div class="btn-row">
          <button type="button" class="primary-btn" id="s1CheckBtn" ${selected.length !== s1.correctOrder.length ? 'disabled' : ''}>✅ 核對 Stage 1 次序 (${selected.length}/${s1.correctOrder.length})</button>
          <button type="button" class="ghost-btn" id="s1ResetBtn">🔄 重洗次序</button>
          <button type="button" class="secondary-btn" id="s1NextStageBtn">直接跳到 Stage 2 ➡️</button>
        </div>

        ${
          res
            ? `<div style="margin-top:0.85rem">
                ${
                  res.allCorrect
                    ? `<div class="praise-callout">${escHtml(uiState.short.stage1Praise || '🟢 全中！架構與次序 100% 準確，可以挑戰 Stage 2 默寫關鍵字！')}</div>`
                    : `<div class="status-badge badge-sequence">🟣 次序或配對有誤（${res.correctCount}/${s1.correctOrder.length} 位啱）。下面列出正確順序：</div>
                       <ol style="margin:0.45rem 0 0;padding-left:1.3rem;font-size:var(--fs-sm);font-weight:700">
                         ${s1.correctOrder.map((c) => `<li>${escHtml(c)}</li>`).join('')}
                       </ol>`
                }
              </div>`
            : ''
        }
      </div>
    `;
  }

  function evaluateKeywords(userText, requiredList) {
    const normUser = normalizeText(userText);
    const matched = [];
    const missing = [];
    const confusions = [];

    (requiredList || []).forEach((kwObj) => {
      const candidates = [kwObj.word, ...(kwObj.aliases || [])].map(normalizeText).filter(Boolean);
      const isHit = candidates.some((cand) => {
        if (normUser.includes(cand)) return true;
        // Forgiving token subset match for multi-word phrases (all main words >=3 chars present)
        const words = cand.split(' ').filter((w) => w.length >= 3);
        return words.length >= 2 && words.every((w) => normUser.includes(w));
      });

      if (isHit) matched.push(kwObj.word);
      else missing.push(kwObj.word);

      // Check confusable trap
      if (kwObj.confusableWith && kwObj.confusableWith.length) {
        const hitConfusable = kwObj.confusableWith.some((cw) => normUser.includes(normalizeText(cw)));
        if (hitConfusable && !isHit) {
          confusions.push({ term: kwObj.word, tip: kwObj.confusionTip || `小心同 ${kwObj.confusableWith.join('/')} 混淆！` });
        } else if (hitConfusable && kwObj.confusionTip) {
          confusions.push({ term: kwObj.word, tip: kwObj.confusionTip });
        }
      }
    });

    return { matched, missing, confusions };
  }

  function renderShortStage2(drill) {
    const s2 = drill.stage2 || { promptEn: '', requiredKeywords: [] };
    const res = uiState.short.stage2Result;

    return `
      <div class="card-alt">
        <div class="field-label">Stage 2：${escHtml(s2.promptEn)}</div>
        <p class="section-sub" style="margin-bottom:0.5rem">可用逗號或換行輸入全部關鍵英文詞彙（系統容許大小寫與細微連字號差異）。目標關鍵字數：${s2.requiredKeywords.length} 個</p>
        <textarea id="s2Input" class="answer-textarea" placeholder="Type core English keywords here...">${escHtml(uiState.short.stage2Text)}</textarea>
        <div class="btn-row" style="margin-top:0.6rem">
          <button type="button" class="primary-btn" id="s2CheckBtn">✅ 批改關鍵字</button>
          <button type="button" class="secondary-btn" id="s2NextStageBtn">去 Stage 3 寫全句 ➡️</button>
        </div>

        ${
          res
            ? `<div style="margin-top:0.85rem">
                ${uiState.short.stage2Praise && res.missing.length === 0 && res.confusions.length === 0 ? `<div class="praise-callout" style="margin-bottom:0.55rem">${escHtml(uiState.short.stage2Praise)}</div>` : ''}
                <div class="keyword-diff-wrap">
                  ${res.matched.map((w) => `<span class="status-badge badge-correct">🟢 正確關鍵字：${escHtml(w)}</span>`).join('')}
                  ${res.missing.map((w) => `<span class="status-badge badge-missing">🟠 遺漏關鍵字：${escHtml(w)}</span>`).join('')}
                </div>
                ${
                  res.confusions.length
                    ? res.confusions
                        .map(
                          (cf) => `<div class="zh-support-box" style="margin-top:0.55rem"><strong>⚠️ 概念混淆提醒（${escHtml(cf.term)}）：</strong>${escHtml(cf.tip)}</div>`
                        )
                        .join('')
                    : ''
                }
              </div>`
            : ''
        }
      </div>
    `;
  }

  function renderShortStage3(drill, isExam) {
    const s3 = drill.stage3 || {};
    const res = uiState.short.stage3Result;
    const hints = drill.hints || [];
    const rec = persisted.records[drill.id];

    return `
      <div class="card-alt">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.35rem">
          <span class="field-label" style="margin:0">Stage 3（${escHtml(s3.questionType || 'Full Answer')}）：${escHtml(s3.promptEn || '')}</span>
          ${
            !isExam
              ? `<button type="button" class="secondary-btn" id="s3HintBtn" ${uiState.short.hintLevel >= hints.length ? 'disabled' : ''}>
                  💡 遞進提示 (${uiState.short.hintLevel}/${hints.length})
                </button>`
              : ''
          }
        </div>

        ${
          uiState.short.hintLevel > 0 && !isExam
            ? `<div class="hint-box">
                ${hints
                  .slice(0, uiState.short.hintLevel)
                  .map((h, i) => `<div style="margin-bottom:0.25rem"><strong>Hint ${i + 1}:</strong> ${escHtml(h)}</div>`)
                  .join('')}
                <div style="font-size:var(--fs-xs);color:var(--missing-text);font-weight:700">⚠️ 已使用提示：本題即使答啱亦會標記為「12小時內純英文重做」</div>
              </div>`
            : ''
        }

        <textarea id="s3Input" class="answer-textarea" rows="6" style="margin-top:0.65rem" placeholder="Write your full English exam answer here${s3.mustIncludeEvidence ? ' — remember to state BOTH exact Concept AND quoted Case Evidence!' : '...'}">${escHtml(uiState.short.stage3Text)}</textarea>

        <div class="btn-row" style="margin-top:0.65rem">
          <button type="button" class="primary-btn" id="s3SubmitBtn">✅ 提交並核對參考答案</button>
          <button type="button" class="ghost-btn" id="s3ToggleAnsBtn">${res ? '🔄 重新隱藏參考答案' : '👀 直接對照 Model Answer（將記為待重溫）'}</button>
        </div>

        ${res ? renderShortStage3Result(drill, res, rec) : ''}
      </div>
    `;
  }

  function renderShortStage3Result(drill, res, rec) {
    const s3 = drill.stage3 || {};
    const mMode = uiState.short.modelMode;

    return `
      <div style="margin-top:0.9rem">
        ${uiState.short.stage3Praise ? `<div class="praise-callout" style="margin-bottom:0.65rem">${escHtml(uiState.short.stage3Praise)}</div>` : ''}
        <div class="btn-row" style="margin-bottom:0.55rem">
          ${getRecordStatusBadgeHtml(rec)}
          <span class="status-badge badge-correct">🟢 命中關鍵字 ${res.matched.length}/${res.matched.length + res.missing.length}</span>
          ${res.missingEvidence ? '<span class="status-badge badge-vague">🚫 缺案例證據／過於空泛：短案例題必須寫出案情實例！</span>' : ''}
        </div>

        <div class="keyword-diff-wrap">
          ${res.matched.map((w) => `<span class="status-badge badge-correct">🟢 ${escHtml(w)}</span>`).join('')}
          ${res.missing.map((w) => `<span class="status-badge badge-missing">🟠 遺漏：${escHtml(w)}</span>`).join('')}
        </div>

        ${
          res.confusions.length
            ? res.confusions
                .map((cf) => `<div class="zh-support-box" style="margin-top:0.5rem"><strong>⚠️ 易混淆警號：</strong>${escHtml(cf.tip)}</div>`)
                .join('')
            : ''
        }

        ${
          s3.confusionCheckTip
            ? `<div class="hint-box"><strong>⚠️ 本題高危分辨位：</strong>${escHtml(s3.confusionCheckTip)}</div>`
            : ''
        }

        <div class="model-answer-card">
          <div style="font-weight:800;margin-bottom:0.35rem">📚 Model Answer 參考答案與結構切換：</div>
          <div class="mode-switch-bar">
            <button type="button" class="pill-btn s3-model-mode-btn ${mMode === 'en' ? 'active' : ''}" data-mmode="en">English Only</button>
            <button type="button" class="pill-btn s3-model-mode-btn ${mMode === 'bilingual' ? 'active' : ''}" data-mmode="bilingual">English + 繁體中文逐句對照</button>
            <button type="button" class="pill-btn s3-model-mode-btn ${mMode === 'keywords' ? 'active' : ''}" data-mmode="keywords">Keywords Only</button>
            <button type="button" class="pill-btn s3-model-mode-btn ${mMode === 'structure' ? 'active' : ''}" data-mmode="structure">Answer Structure Only</button>
          </div>
          ${renderModelAnswerBody(s3, mMode, false)}
        </div>
      </div>
    `;
  }

  function renderModelAnswerBody(ansObj, mode, isLong) {
    if (mode === 'keywords') {
      return `<div class="keyword-diff-wrap">
        ${(ansObj.keywordsOnly || []).map((k) => `<span class="tag-chip">${escHtml(k)}</span>`).join('')}
      </div>`;
    }
    if (mode === 'structure') {
      return `<ol class="note-bullet-list">
        ${(ansObj.structureOnly || []).map((s) => `<li style="font-weight:700">${escHtml(s)}</li>`).join('')}
      </ol>`;
    }
    if (mode === 'bilingual') {
      if (isLong) {
        return (ansObj.bilingualPairs || [])
          .map(
            (sec) => `
          <div class="bilingual-pair-row">
            <div style="font-weight:800;color:var(--accent)">${escHtml(sec.headingEn)} <span style="color:var(--text-muted);font-weight:600">(${escHtml(sec.headingZh)})</span></div>
            ${(sec.points || [])
              .map(
                (pt) => `
              <div style="margin-top:0.4rem">
                <div>${escHtml(pt.en)}</div>
                <div class="bilingual-pair-zh">繁中：${escHtml(pt.zh)}</div>
              </div>`
              )
              .join('')}
          </div>`
          )
          .join('');
      }
      return (ansObj.answerBilingualPairs || [])
        .map(
          (p) => `
        <div class="bilingual-pair-row">
          <div>${escHtml(p.en)}</div>
          <div class="bilingual-pair-zh">繁中：${escHtml(p.zh)}</div>
        </div>`
        )
        .join('');
    }
    // English Only
    const lines = isLong ? ansObj.englishOnly || [] : ansObj.answerEnglishOnly || [];
    return lines.map((p) => `<p style="margin:0.42rem 0">${escHtml(p)}</p>`).join('');
  }

  function bindShortTabEvents(drill, list) {
    document.querySelectorAll('.short-mode-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.short.mode = b.dataset.mode;
        if (uiState.short.mode === 'exam') uiState.short.stage = 3;
        renderShortTab();
      })
    );

    document.querySelectorAll('.short-mod-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.short.filterModule = b.dataset.mod;
        uiState.short.selectedId = null;
        renderShortTab();
      })
    );

    document.getElementById('shortConfusionFilterBtn')?.addEventListener('click', () => {
      uiState.short.filterConfusionOnly = !uiState.short.filterConfusionOnly;
      uiState.short.selectedId = null;
      renderShortTab();
    });

    document.getElementById('shortDueFilterBtn')?.addEventListener('click', () => {
      uiState.short.filterDueOnly = !uiState.short.filterDueOnly;
      uiState.short.selectedId = null;
      renderShortTab();
    });

    document.getElementById('shortShufflePickBtn')?.addEventListener('click', () => {
      if (!list.length) return;
      const pick = list[Math.floor(Math.random() * list.length)];
      initShortDrillSession(pick);
      renderShortTab();
      updateCoach('隨機抽題成功', `今題抽中 ${pick.lecture}（${pick.category}），唔好急住睇中文，試吓靠英文關鍵字頂住先！`);
    });

    const toggleSidebar = () => {
      uiState.short.sidebarCollapsed = !uiState.short.sidebarCollapsed;
      renderShortTab();
    };
    document.getElementById('shortToggleSidebarTopBtn')?.addEventListener('click', toggleSidebar);
    document.getElementById('shortCollapseSidebarBtn')?.addEventListener('click', toggleSidebar);
    document.getElementById('shortToggleSidebarCardBtn')?.addEventListener('click', toggleSidebar);

    const stepShortQuestion = (delta) => {
      if (!list.length) return;
      const idx = list.findIndex((d) => d.id === (drill && drill.id));
      const nextIdx = ((idx >= 0 ? idx : 0) + delta + list.length) % list.length;
      initShortDrillSession(list[nextIdx]);
      renderShortTab();
    };
    document.getElementById('shortPrevBtn')?.addEventListener('click', () => stepShortQuestion(-1));
    document.getElementById('shortNextBtn')?.addEventListener('click', () => stepShortQuestion(1));

    document.querySelectorAll('.drill-list-item').forEach((b) =>
      b.addEventListener('click', () => {
        const picked = getShortDrillById(b.dataset.id);
        initShortDrillSession(picked);
        renderShortTab();
      })
    );

    if (!drill) return;

    document.getElementById('shortZhBtn')?.addEventListener('click', () => {
      uiState.short.zhOpened = !uiState.short.zhOpened;
      if (uiState.short.zhOpened) {
        updateCoach(
          '中文支援已開啟',
          '開咗中文理解題意完全冇問題，最重要係真正搞明概念！不過跟返衝刺規則，呢題之後會排入「12小時內純英文重做」，等你試到真・純英秒殺為止！'
        );
      }
      renderShortTab();
    });

    document.querySelectorAll('.stage-pill').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.short.stage = Number(b.dataset.stage);
        renderShortTab();
      })
    );

    // Stage 1 listeners
    document.querySelectorAll('.s1-pick-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.short.orderSelected.push(b.dataset.item);
        uiState.short.stage1Result = null;
        renderShortTab();
      })
    );

    document.querySelectorAll('.s1-up-btn').forEach((b) =>
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.idx);
        if (idx > 0) {
          const arr = uiState.short.orderSelected;
          [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
          uiState.short.stage1Result = null;
          renderShortTab();
        }
      })
    );

    document.querySelectorAll('.s1-down-btn').forEach((b) =>
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.idx);
        const arr = uiState.short.orderSelected;
        if (idx < arr.length - 1) {
          [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
          uiState.short.stage1Result = null;
          renderShortTab();
        }
      })
    );

    document.querySelectorAll('.s1-rem-btn').forEach((b) =>
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.idx);
        uiState.short.orderSelected.splice(idx, 1);
        uiState.short.stage1Result = null;
        renderShortTab();
      })
    );

    document.getElementById('s1ResetBtn')?.addEventListener('click', () => {
      uiState.short.orderSelected = [];
      uiState.short.shuffledItems = shuffleArray((drill.stage1 && drill.stage1.items) || []);
      uiState.short.stage1Result = null;
      renderShortTab();
    });

    document.getElementById('s1NextStageBtn')?.addEventListener('click', () => {
      uiState.short.stage = 2;
      renderShortTab();
    });

    document.getElementById('s1CheckBtn')?.addEventListener('click', () => {
      const correctOrder = (drill.stage1 && drill.stage1.correctOrder) || [];
      let correctCount = 0;
      uiState.short.orderSelected.forEach((val, idx) => {
        if (val === correctOrder[idx]) correctCount++;
      });
      const allCorrect = correctCount === correctOrder.length;
      uiState.short.stage1Result = { allCorrect, correctCount };
      if (!allCorrect) {
        saveDrillRecord({
          id: drill.id,
          kind: 'short',
          moduleId: drill.moduleId,
          title: `${drill.lecture}: ${drill.promptEn.slice(0, 62)}`,
          passed: false,
          zhUsed: uiState.short.zhOpened,
          hintUsed: uiState.short.hintLevel > 0,
          buckets: ['sequence_knowledge']
        });
        updateCoach(
          '🟣 次序／架構修正',
          `Stage 1 中咗 ${correctCount}/${correctOrder.length} 位。特別留意紫色標示「次序錯誤」嗰幾格——呢科考步驟同 EPS 順位極嚴格，記實正確位置再去 Stage 2！`
        );
      } else {
        const praise = getFreshCantonesePraise();
        uiState.short.stage1Praise = praise;
        updateCoach('Stage 1 全中！', `${praise} 即刻㩒 Stage 2 默寫英文關鍵字！`);
      }
      renderShortTab();
    });

    // Stage 2 listeners
    const s2El = document.getElementById('s2Input');
    if (s2El) {
      s2El.addEventListener('input', (e) => {
        uiState.short.stage2Text = e.target.value;
      });
    }

    document.getElementById('s2NextStageBtn')?.addEventListener('click', () => {
      uiState.short.stage = 3;
      renderShortTab();
    });

    document.getElementById('s2CheckBtn')?.addEventListener('click', () => {
      const reqs = (drill.stage2 && drill.stage2.requiredKeywords) || [];
      const evalRes = evaluateKeywords(uiState.short.stage2Text, reqs);
      uiState.short.stage2Result = evalRes;

      const buckets = [];
      if (evalRes.missing.length > 0) buckets.push('sequence_knowledge');
      if (evalRes.confusions.length > 0) buckets.push('concept_confusion');

      if (evalRes.missing.length > 0 || evalRes.confusions.length > 0) {
        saveDrillRecord({
          id: drill.id,
          kind: 'short',
          moduleId: drill.moduleId,
          title: `${drill.lecture}: ${drill.promptEn.slice(0, 62)}`,
          passed: false,
          zhUsed: uiState.short.zhOpened,
          hintUsed: uiState.short.hintLevel > 0,
          buckets
        });
        updateCoach(
          '關鍵字檢查結果',
          `命中 ${evalRes.matched.length}/${reqs.length} 個關鍵字${
            evalRes.missing.length ? `，仲爭 ${evalRes.missing.slice(0, 3).join('、')}` : ''
          }。${evalRes.confusions.length ? '留意下面黃色「概念混淆提醒」，唔好被相近字眼陰到！' : ''}`
        );
      } else {
        const praise = getFreshCantonesePraise();
        uiState.short.stage2Praise = praise;
        updateCoach('Stage 2 關鍵字全中！', `${praise} 依家去 Stage 3 寫成完整英文答案！`);
      }
      renderShortTab();
    });

    // Stage 3 listeners
    const s3El = document.getElementById('s3Input');
    if (s3El) {
      s3El.addEventListener('input', (e) => {
        uiState.short.stage3Text = e.target.value;
      });
    }

    document.getElementById('s3HintBtn')?.addEventListener('click', () => {
      const maxH = (drill.hints || []).length;
      if (uiState.short.hintLevel < maxH) {
        uiState.short.hintLevel += 1;
        updateCoach('已開遞進提示', '用提示幫你諗返個框架冇問題，但完題後記得要 12 小時內零提示重練一次喎！');
        renderShortTab();
      }
    });

    document.getElementById('s3ToggleAnsBtn')?.addEventListener('click', () => {
      if (uiState.short.stage3Result) {
        uiState.short.stage3Result = null;
      } else {
        const reqs = (drill.stage2 && drill.stage2.requiredKeywords) || [];
        const evalRes = evaluateKeywords(uiState.short.stage3Text, reqs);
        uiState.short.zhOpened = true; // Peeking model answer directly also marks review needed
        saveDrillRecord({
          id: drill.id,
          kind: 'short',
          moduleId: drill.moduleId,
          title: `${drill.lecture}: ${drill.promptEn.slice(0, 62)}`,
          passed: false,
          zhUsed: true,
          hintUsed: uiState.short.hintLevel > 0,
          buckets: ['zh_dependency']
        });
        uiState.short.stage3Result = { ...evalRes, missingEvidence: false };
      }
      renderShortTab();
    });

    document.getElementById('s3SubmitBtn')?.addEventListener('click', () => {
      const text = uiState.short.stage3Text || '';
      const reqs = (drill.stage2 && drill.stage2.requiredKeywords) || [];
      const evalRes = evaluateKeywords(text, reqs);

      // Check Case Evidence requirement if short case
      let missingEvidence = false;
      if (drill.stage3 && drill.stage3.mustIncludeEvidence) {
        const wordCount = normalizeText(text).split(' ').filter(Boolean).length;
        const snippetTokens = normalizeText(drill.caseSnippetEn || '')
          .split(' ')
          .filter((w) => w.length >= 5);
        const normAns = normalizeText(text);
        const snippetHits = snippetTokens.filter((tok) => normAns.includes(tok));
        if (wordCount < 10 || snippetHits.length < 2) {
          missingEvidence = true;
        }
      }

      const ratio = reqs.length ? evalRes.matched.length / reqs.length : 1;
      const passed = ratio >= 0.65 && !missingEvidence;
      const buckets = [];
      if (!passed && evalRes.missing.length > 0) buckets.push('sequence_knowledge');
      if (evalRes.confusions.length > 0) buckets.push('concept_confusion');
      if (missingEvidence) buckets.push('vague_no_evidence');

      const rec = saveDrillRecord({
        id: drill.id,
        kind: 'short',
        moduleId: drill.moduleId,
        title: `${drill.lecture}: ${drill.promptEn.slice(0, 62)}`,
        passed,
        zhUsed: uiState.short.zhOpened,
        hintUsed: uiState.short.hintLevel > 0,
        buckets,
        draftSnapshot: text
      });

      uiState.short.stage3Result = { ...evalRes, missingEvidence };
      uiState.short.stage3Praise = '';

      if (rec.lastStatus === 'exam_ready') {
        const praise = getFreshCantonesePraise();
        uiState.short.stage3Praise = praise;
        updateCoach(
          '🌟 純英文過關！',
          `${praise}（零提示＋零中文寫中 ${evalRes.matched.length}/${reqs.length} 個核心字${
            drill.stage3.mustIncludeEvidence ? '＋案例證據' : ''
          }，已列入 1 日後總複習！）`
        );
      } else if (rec.lastStatus === 'redo_12h_en') {
        updateCoach(
          '🟠 答啱但未算完全獨立過關',
          `內容方面你過到關（命中 ${evalRes.matched.length}/${reqs.length} 字），但因為今輪曾開過「中文支援」或「提示」，系統已安排 12 小時內用純英文模式重做一次鎖實記憶！`
        );
      } else {
        updateCoach(
          '🔴 即時檢討時間',
          `${
            missingEvidence
              ? '呢題係案例辨認，記得除咗 Concept 名之外一定要 Quote 返個案情入面嘅具體說話或行為作 Evidence！'
              : `仲漏咗關鍵字：${evalRes.missing.join('、')}。`
          } 即刻睇下 Model Answer 再用英文重寫一次就入腦！`
        );
      }

      renderShortTab();
    });

    document.querySelectorAll('.s3-model-mode-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.short.modelMode = b.dataset.mmode;
        renderShortTab();
      })
    );
  }

  // =========================================================================
  // TAB 3: LONG QUESTION EXAM BUILDERS (A: Ethics | B: Assessment+T5 | C: Helping)
  // =========================================================================
  function getDraftForCase(lc) {
    if (uiState.long.drafts[lc.id]) return uiState.long.drafts[lc.id];
    const saved = persisted.records[lc.id] && persisted.records[lc.id].lastUserDraft;
    if (saved && typeof saved === 'object') {
      uiState.long.drafts[lc.id] = JSON.parse(JSON.stringify(saved));
      return uiState.long.drafts[lc.id];
    }

    let draft;
    if (lc.builderType === 'A') {
      draft = {
        dilemmaAndCodes: '',
        biestekLimits: '',
        epsPicked: [],
        epsChecked: false,
        steps: [
          { step: 'Step 1: Identify dilemmas & potential issues', consider: '', action: '' },
          { step: 'Step 2: Apply applicable laws & ethics codes', consider: '', action: '' },
          { step: 'Step 3: Apply Ethical Principles Screen (EPS)', consider: '', action: '' },
          { step: 'Step 4: Consider possible actions & consequences', consider: '', action: '' },
          { step: 'Step 5: Decide, follow up & document (incl. consultation)', consider: '', action: '' }
        ]
      };
    } else if (lc.builderType === 'B') {
      draft = {
        ecomap: {
          bio: '',
          psycho: '',
          social: '',
          cultural: '',
          mezzo: '',
          macro: '',
          handDrawnChecks: { center: false, mezzo: false, macro: false, lines: false }
        },
        schema: {
          q1Focal: '',
          q2Inside: '',
          q3Systems: [
            { name: '', situation: '', resources: '' },
            { name: '', situation: '', resources: '' }
          ],
          q3ClosedCheck: false,
          q3ClosedNote: '',
          q4Connections: '',
          q5Time: ''
        },
        t5Rows: [
          ['Micro (Individual)', '', '', '', '', '', '', ''],
          ['Mezzo (Family / School / Group)', '', '', '', '', '', '', ''],
          ['Macro (Policy / Community)', '', '', '', '', '', '', '']
        ]
      };
    } else {
      draft = {
        applicantType: '',
        beginningText: '',
        immediateProb: '',
        underlyingProb: '',
        workingProb: '',
        criteriaChecked: [],
        levelsChecked: [],
        servicesChecked: [],
        contractText: '',
        rolesChecked: [],
        workingText: '',
        endingText: ''
      };
    }
    uiState.long.drafts[lc.id] = draft;
    return draft;
  }

  function detectVagueT5Row(row) {
    const action = normalizeText(row[5] || '');
    const kpi = normalizeText(row[6] || '');
    const warnings = [];
    if (!action && !kpi) return warnings;

    const matchedVague = VAGUE_ACTION_PHRASES.find((p) => action.includes(p));
    const actionWords = action.split(' ').filter(Boolean).length;
    if (matchedVague && actionWords < 12) {
      warnings.push(`偵測到空泛字眼「${matchedVague}」而欠具體對象、次數／週期或方法細節！請寫明 e.g. weekly 45-min sessions, 4-week group 等。`);
    } else if (action && actionWords < 7) {
      warnings.push('Action Plan 過短（少於 7 字），建議加入具體形式、頻率與介入步驟！');
    }

    if (kpi && kpi.split(' ').filter(Boolean).length < 4) {
      warnings.push('KPI 過於簡略，需包含可量度數字／百分比或前後測準則（measurable KPI）！');
    }
    return warnings;
  }

  function renderLongTab() {
    const container = document.getElementById('tab-long');
    if (!container) return;

    const cases = getAllLongCases();
    const current = cases.find((c) => c.id === uiState.long.selectedId) || cases[0];
    if (current && uiState.long.selectedId !== current.id) {
      uiState.long.selectedId = current.id;
      uiState.long.submitted = false;
      uiState.long.zhOpened = false;
      uiState.long.rubricChecked = {};
    }

    const draft = current ? getDraftForCase(current) : null;
    const isTimed = uiState.long.mode === 'timed';

    container.innerHTML = `
      <div class="card">
        <div class="builder-header-bar">
          <div>
            <h2 class="section-heading">🏛️ 三大長題建構器 + 實戰批改工作台（Type A / B / C）</h2>
            <p class="section-sub">真實模擬考試要求：A 倫理 5-Step＋EPS 排序表 ｜ B 同心圓 Ecomap＋五點現況資源分拆＋T5 八欄防空泛表 ｜ C L10 助人四階段與替代方案選擇</p>
          </div>
          <div class="btn-row">
            <div class="control-group">
              <button type="button" class="pill-btn long-mode-btn ${!isTimed ? 'active' : ''}" data-lmode="guided">🧭 Guided 引導建構</button>
              <button type="button" class="pill-btn long-mode-btn ${isTimed ? 'active' : ''}" data-lmode="timed">⏱️ Timed Exam（45分鐘無提示）</button>
            </div>
            <div class="timer-badge" id="longTimerDisplay">⏱️ ${formatSeconds(uiState.long.timerSeconds)}</div>
            <button type="button" class="secondary-btn" id="longTimerToggleBtn">${uiState.long.timerRunning ? '⏸️ 暫停' : '▶️ 開始計時'}</button>
            <button type="button" class="ghost-btn" id="longTimerResetBtn">↺ 重設 45m</button>
          </div>
        </div>

        <div class="module-pills-row" style="margin-top:0.75rem">
          ${cases
            .map((c) => {
              const rec = persisted.records[c.id];
              const badge = c.builderType === 'A' ? '🧭 Builder A' : c.builderType === 'B' ? '🌱 Builder B' : '🤝 Builder C';
              const dot = !rec ? '⚪' : rec.lastStatus === 'exam_ready' ? '🟢' : rec.lastStatus === 'redo_12h_en' ? '🟠' : '🔴';
              return `<button type="button" class="tag-chip long-case-pick-btn ${current && current.id === c.id ? 'active' : ''}" data-cid="${c.id}">${dot} ${badge} · ${escHtml(c.titleEn.split('—')[0].trim())}</button>`;
            })
            .join('')}
        </div>
      </div>

      ${current ? renderCurrentLongCase(current, draft, isTimed) : ''}
    `;

    bindLongTabEvents(current, draft);
  }

  function renderCurrentLongCase(lc, draft, isTimed) {
    const rec = persisted.records[lc.id];
    return `
      <div class="card">
        <div class="note-card-top">
          <div>
            <div class="note-meta-badges">
              <span class="lecture-pill">Builder ${lc.builderType} · ${escHtml(lc.lectures)}</span>
              ${getRecordStatusBadgeHtml(rec)}
            </div>
            <h3 class="note-title-en">${escHtml(lc.titleEn)}</h3>
            <p class="note-title-zh">${escHtml(lc.titleZh)}</p>
          </div>
          <div class="btn-row">
            <button type="button" class="zh-support-btn" id="longZhBtn" ${isTimed ? 'disabled title="限時考試模式不可開中文支援"' : ''}>
              ${uiState.long.zhOpened ? '🙈 隱藏中文案情支援' : '🈶 中文支援（睇案情與題旨）'}
            </button>
          </div>
        </div>

        <div class="case-scenario-box">
          <div style="font-weight:800;color:var(--accent);margin-bottom:0.25rem">Case Scenario:</div>
          <div>${escHtml(lc.scenarioEn)}</div>
          <div style="margin-top:0.55rem;font-weight:800">Task Prompt: <span style="font-weight:600">${escHtml(lc.questionPromptEn)}</span></div>
          ${
            uiState.long.zhOpened && !isTimed
              ? `<div class="zh-support-box" style="margin-top:0.65rem">
                  <div><strong>🈶 案情繁體中文：</strong>${escHtml(lc.scenarioZh)}</div>
                  <div style="margin-top:0.35rem"><strong>題目要求：</strong>${escHtml(lc.questionPromptZh)}</div>
                </div>`
              : ''
          }
        </div>

        ${lc.builderType === 'A' ? renderBuilderA(lc, draft, isTimed) : ''}
        ${lc.builderType === 'B' ? renderBuilderB(lc, draft, isTimed) : ''}
        ${lc.builderType === 'C' ? renderBuilderC(lc, draft, isTimed) : ''}

        <div class="btn-row" style="margin-top:1rem">
          <button type="button" class="primary-btn" id="longSubmitBtn">✅ 提交並開啟自評批改與 Model Answer</button>
          <button type="button" class="danger-outline-btn" id="longClearDraftBtn">🗑️ 清空本題作答</button>
        </div>

        ${uiState.long.submitted ? renderLongGradingSuite(lc, draft) : ''}
      </div>
    `;
  }

  // ---- Builder A: Ethics & EPS ----
  function renderBuilderA(lc, draft) {
    if (!uiState.long.epsPool || uiState.long.epsPool.length !== 7) {
      uiState.long.epsPool = shuffleArray(EPS_STANDARD_ORDER);
    }
    const epsPool = uiState.long.epsPool;
    const picked = draft.epsPicked || [];
    const expected = lc.expectedEPSOrder || EPS_STANDARD_ORDER;

    return `
      <div class="card-alt" style="margin-top:0.85rem">
        <h4 style="margin:0 0 0.65rem">1. Dilemma, Ethical Codes &amp; Biestek Principles</h4>
        <div class="two-col-grid">
          <div>
            <label class="field-label" for="aDilemmaInput">Core Dilemma + NASW / SWRB Code Citations:</label>
            <textarea id="aDilemmaInput" class="answer-textarea" rows="4" placeholder="State the core conflicting values + NASW Core Values/Standards (e.g. 1.07, 1.14, 2.08, 4.05) + SWRB Code rules...">${escHtml(draft.dilemmaAndCodes)}</textarea>
          </div>
          <div>
            <label class="field-label" for="aBiestekInput">Biestek Limitations (Self-Determination 4 limits / Secret Class &amp; Conflicts):</label>
            <textarea id="aBiestekInput" class="answer-textarea" rows="4" placeholder="Apply Entrusted vs Promised secret, Self-Determination limits (capacity, civil/moral law, agency function), conflict within client/rights of society...">${escHtml(draft.biestekLimits)}</textarea>
          </div>
        </div>

        <h4 style="margin:1rem 0 0.45rem">2. Ethical Principles Screen (EPS) — 必須依次排列 Rank 1 → Rank 7</h4>
        <div class="order-tray">
          ${
            picked.length === 0
              ? '<div style="font-size:var(--fs-sm);color:var(--text-muted)">請依次點擊下方 EPS 原則排入 Rank 1 至 Rank 7：</div>'
              : picked
                  .map((item, idx) => {
                    const isRight = draft.epsChecked && item === expected[idx];
                    const cls = draft.epsChecked ? (isRight ? 'slot-correct' : 'slot-seq-error') : '';
                    return `
                      <div class="order-slot-row ${cls}">
                        <span><strong>Rank ${idx + 1}:</strong> ${escHtml(item)} ${
                      draft.epsChecked ? (isRight ? '🟢 正確順位' : `🟣 次序錯誤（應為 Rank ${expected.indexOf(item) + 1}）`) : ''
                    }</span>
                        <button type="button" class="mini-move-btn a-eps-rem-btn" data-idx="${idx}">✕</button>
                      </div>
                    `;
                  })
                  .join('')
          }
        </div>
        <div class="order-bank">
          ${epsPool
            .map(
              (item) => `<button type="button" class="order-tile-btn a-eps-pick-btn" data-item="${escHtml(item)}" ${picked.includes(item) ? 'disabled' : ''}>${escHtml(item)}</button>`
            )
            .join('')}
        </div>
        <div class="btn-row" style="margin-bottom:0.9rem">
          <button type="button" class="secondary-btn" id="aEpsCheckBtn" ${picked.length !== 7 ? 'disabled' : ''}>✅ 核對 EPS 7級絕對次序 (${picked.length}/7)</button>
          <button type="button" class="ghost-btn" id="aEpsResetBtn">🔄 重設 EPS</button>
        </div>

        <h4 style="margin:0.85rem 0 0.45rem">3. 5-Step Ethical Decision-Making Model（三欄互動表 · 記得 Step 5 諮詢督導與文件紀錄）</h4>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:22%">Step</th>
                <th style="width:39%">Case Considerations &amp; Stakeholders / Consequences</th>
                <th style="width:39%">Applied Principles, Action &amp; Documentation</th>
              </tr>
            </thead>
            <tbody>
              ${draft.steps
                .map(
                  (st, i) => `
                <tr>
                  <td style="font-weight:800">${escHtml(st.step)}</td>
                  <td><textarea class="t5-cell-input a-step-consider" data-idx="${i}" placeholder="Facts, cultural values, capacity, EPS comparison or option consequences...">${escHtml(st.consider)}</textarea></td>
                  <td><textarea class="t5-cell-input a-step-action" data-idx="${i}" placeholder="Laws/codes, least-harm choice, supervisor consultation & documentation...">${escHtml(st.action)}</textarea></td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ---- Builder B: Concentric Ecomap + Five-Point Schema + T5 8-Column Plan ----
  function renderEcomapSvg(eco) {
    const clean = (s, maxLen) => {
      const t = String(s || '').trim() || '—';
      return t.length > maxLen ? `${t.slice(0, maxLen - 1)}…` : t;
    };
    const isDark = persisted.theme === 'night';
    const outerFill = isDark ? '#2b2b42' : '#fff7fa';
    const midFill = isDark ? '#323250' : '#ffe8f1';
    const innerFill = isDark ? '#3f2f4d' : '#ffd1e3';
    const strokeCol = isDark ? '#ff7eb3' : '#d6336c';
    const txtCol = isDark ? '#f4f4f9' : '#3a2634';

    const bio = clean(eco.bio, 26);
    const psy = clean(eco.psycho, 26);
    const soc = clean(eco.social, 26);
    const cul = clean(eco.cultural, 26);
    const mezLines = String(eco.mezzo || '')
      .split(/[,;\n]/)
      .map((x) => x.trim())
      .filter(Boolean)
      .slice(0, 3);
    const macLines = String(eco.macro || '')
      .split(/[,;\n]/)
      .map((x) => x.trim())
      .filter(Boolean)
      .slice(0, 2);

    return `
      <svg viewBox="0 0 420 420" role="img" aria-label="Live Three-Layer Concentric Ecomap">
        <!-- Macro Outer Circle -->
        <circle cx="210" cy="210" r="204" fill="${outerFill}" stroke="${strokeCol}" stroke-width="2.5" stroke-dasharray="6 4"/>
        <text x="210" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="${strokeCol}">MACRO (Policies &amp; Society)</text>
        <text x="210" y="52" text-anchor="middle" font-size="10.5" fill="${txtCol}">${escHtml(clean(macLines[0] || 'Enter Macro systems...', 34))}</text>
        <text x="210" y="388" text-anchor="middle" font-size="10.5" fill="${txtCol}">${escHtml(clean(macLines[1] || '', 34))}</text>

        <!-- Mezzo Middle Circle -->
        <circle cx="210" cy="210" r="144" fill="${midFill}" stroke="${strokeCol}" stroke-width="2.2"/>
        <text x="210" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="${strokeCol}">MEZZO (Family / School / NGO)</text>
        <text x="210" y="108" text-anchor="middle" font-size="10.2" fill="${txtCol}">${escHtml(clean(mezLines[0] || 'Enter Mezzo systems...', 32))}</text>
        <text x="210" y="324" text-anchor="middle" font-size="10.2" fill="${txtCol}">${escHtml(clean(mezLines[1] || '', 32))}</text>
        <text x="210" y="340" text-anchor="middle" font-size="10.2" fill="${txtCol}">${escHtml(clean(mezLines[2] || '', 30))}</text>

        <!-- Focal Micro Inner Circle -->
        <circle cx="210" cy="210" r="84" fill="${innerFill}" stroke="${strokeCol}" stroke-width="2.6"/>
        <text x="210" y="152" text-anchor="middle" font-size="11.5" font-weight="900" fill="${strokeCol}">FOCAL / MICRO</text>
        <text x="210" y="175" text-anchor="middle" font-size="10" fill="${txtCol}">Bio: ${escHtml(bio)}</text>
        <text x="210" y="196" text-anchor="middle" font-size="10" fill="${txtCol}">Psy: ${escHtml(psy)}</text>
        <text x="210" y="217" text-anchor="middle" font-size="10" fill="${txtCol}">Soc: ${escHtml(soc)}</text>
        <text x="210" y="238" text-anchor="middle" font-size="10" fill="${txtCol}">Cul: ${escHtml(cul)}</text>
      </svg>
    `;
  }

  function renderBuilderB(lc, draft, isTimed) {
    const eco = draft.ecomap;
    const sch = draft.schema;
    const rows = draft.t5Rows;

    return `
      <div class="card-alt" style="margin-top:0.85rem">
        <div class="builder-header-bar" style="margin-bottom:0.65rem">
          <h4 style="margin:0">1. Concentric Ecomap Builder（同心圓三層系統 ＋ 即時圖解預覽）</h4>
          ${
            !isTimed && lc.defaultEcomap
              ? `<button type="button" class="secondary-btn" id="bLoadSampleEcomapBtn">✨ 載入本題 S1/個案 Ecomap 參考點（練習用）</button>`
              : ''
          }
        </div>

        <div class="ecomap-layout">
          <div>
            <div class="two-col-grid">
              <div>
                <label class="field-label" for="bEcoBio">Micro — Biological 生理</label>
                <input id="bEcoBio" class="text-input b-eco-input" data-field="bio" value="${escHtml(eco.bio)}" placeholder="e.g. Adolescence" />
              </div>
              <div>
                <label class="field-label" for="bEcoPsy">Micro — Psychological 心理</label>
                <input id="bEcoPsy" class="text-input b-eco-input" data-field="psycho" value="${escHtml(eco.psycho)}" placeholder="e.g. Worried, lacks problem-solving" />
              </div>
              <div>
                <label class="field-label" for="bEcoSoc">Micro — Social 社會</label>
                <input id="bEcoSoc" class="text-input b-eco-input" data-field="social" value="${escHtml(eco.social)}" placeholder="e.g. No friends, study stress" />
              </div>
              <div>
                <label class="field-label" for="bEcoCul">Micro — Cultural 文化／宗教／語言</label>
                <input id="bEcoCul" class="text-input b-eco-input" data-field="cultural" value="${escHtml(eco.cultural)}" placeholder="e.g. P6 arrival, non-Cantonese" />
              </div>
            </div>
            <div style="margin-top:0.55rem">
              <label class="field-label" for="bEcoMez">Mezzo Systems（中觀：以逗號分隔，如 Parents, Teachers, Classmates, School SW）</label>
              <textarea id="bEcoMez" class="answer-textarea b-eco-input" data-field="mezzo" rows="2" placeholder="Parents, Teachers, Classmates, Stationed School SW...">${escHtml(eco.mezzo)}</textarea>
            </div>
            <div style="margin-top:0.55rem">
              <label class="field-label" for="bEcoMac">Macro Systems（宏觀：政策、法例、制度，如 Education Bureau, HA/DH, EOC）</label>
              <textarea id="bEcoMac" class="answer-textarea b-eco-input" data-field="macro" rows="2" placeholder="Education Bureau, Health Care Systems...">${escHtml(eco.macro)}</textarea>
            </div>
          </div>

          <div class="ecomap-svg-box">
            <div style="font-weight:800;font-size:var(--fs-sm);margin-bottom:0.4rem">🎯 即時同心圓 Ecomap 結構預覽</div>
            <div id="ecomapLiveSvgWrap">${renderEcomapSvg(eco)}</div>
            <div style="text-align:left;margin-top:0.5rem;font-size:var(--fs-xs)">
              <strong>📝 試場手繪 Ecomap Check-list：</strong>
              <label style="display:block"><input type="checkbox" class="b-hand-cb" data-ck="center" ${eco.handDrawnChecks.center ? 'checked' : ''} /> 內圈寫齊 Focal system 生理／心理／社會／文化</label>
              <label style="display:block"><input type="checkbox" class="b-hand-cb" data-ck="mezzo" ${eco.handDrawnChecks.mezzo ? 'checked' : ''} /> 中圈涵蓋家庭、學校／同工、朋輩、NGO</label>
              <label style="display:block"><input type="checkbox" class="b-hand-cb" data-ck="macro" ${eco.handDrawnChecks.macro ? 'checked' : ''} /> 外圈涵蓋政策、教育局／醫管局／法例</label>
              <label style="display:block"><input type="checkbox" class="b-hand-cb" data-ck="lines" ${eco.handDrawnChecks.lines ? 'checked' : ''} /> 清晰標示關係線／封閉系統缺乏交流方向</label>
            </div>
          </div>
        </div>

        <hr style="border:0;border-top:1.5px dashed var(--border-color);margin:1.15rem 0" />

        <h4 style="margin:0 0 0.55rem">2. Five-Point Schema 五點評估架構（Q3 強制分列「現況」與「資源」＋ 封閉系統檢查）</h4>
        <div class="two-col-grid">
          <div>
            <label class="field-label" for="bSchQ1">Q1: Who/What is the focal system? (Micro + Adaptive Fit 無責難)</label>
            <textarea id="bSchQ1" class="answer-textarea b-sch-input" data-sfield="q1Focal" rows="2" placeholder="Identify focal system without 'dysfunctional' blaming labels...">${escHtml(sch.q1Focal)}</textarea>
          </div>
          <div>
            <label class="field-label" for="bSchQ2">Q2: What's inside the system? (Biopsychosocial + Cultural + Strengths)</label>
            <textarea id="bSchQ2" class="answer-textarea b-sch-input" data-sfield="q2Inside" rows="2" placeholder="Summarize Bio, Psycho, Social, Cultural dimensions and existing strengths...">${escHtml(sch.q2Inside)}</textarea>
          </div>
        </div>

        <div style="margin-top:0.75rem">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.45rem">
            <span class="field-label" style="margin:0">Q3: What's outside the system?（每個外部系統必須分寫「1. 現況」與「2. 資源」）</span>
            <button type="button" class="secondary-btn" id="bAddExtSysBtn">➕ 新增外部系統</button>
          </div>
          ${sch.q3Systems
            .map(
              (sys, idx) => `
            <div class="external-system-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem">
                <input class="text-input b-ext-name" data-idx="${idx}" value="${escHtml(sys.name)}" placeholder="External System Name (e.g. Parents / Teachers / Classmates / School SW)" style="font-weight:700" />
                ${sch.q3Systems.length > 1 ? `<button type="button" class="mini-move-btn b-ext-del-btn" data-idx="${idx}">刪除</button>` : ''}
              </div>
              <div class="two-col-grid">
                <div>
                  <label class="field-label">1. Current situation (現況)</label>
                  <textarea class="t5-cell-input b-ext-sit" data-idx="${idx}" placeholder="Current gap / blind spot / problem...">${escHtml(sys.situation)}</textarea>
                </div>
                <div>
                  <label class="field-label">2. Resources (潛在資源／優勢)</label>
                  <textarea class="t5-cell-input b-ext-res" data-idx="${idx}" placeholder="Potential support / resources this system can mobilize...">${escHtml(sys.resources)}</textarea>
                </div>
              </div>
            </div>`
            )
            .join('')}

          <div class="hint-box" style="margin-top:0.55rem">
            <label style="display:flex;align-items:center;gap:0.5rem;font-weight:800;cursor:pointer">
              <input type="checkbox" id="bQ3ClosedCb" ${sch.q3ClosedCheck ? 'checked' : ''} style="width:19px;height:19px;accent-color:var(--primary)" />
              <span>必考得分點：明確點出以上系統屬「Closed systems（封閉系統）」，彼此缺乏互動與回饋（no mutual interaction &amp; feedback）</span>
            </label>
            <input id="bQ3ClosedNote" class="text-input b-sch-input" data-sfield="q3ClosedNote" style="margin-top:0.45rem" value="${escHtml(sch.q3ClosedNote)}" placeholder="Explain why they operate as closed systems in this case..." />
          </div>
        </div>

        <div class="two-col-grid" style="margin-top:0.75rem">
          <div>
            <label class="field-label" for="bSchQ4">Q4: Possible connections inside &amp; outside (改善方向與連結)</label>
            <textarea id="bSchQ4" class="answer-textarea b-sch-input" data-sfield="q4Connections" rows="2" placeholder="How to open communication loops & build responsive nurturing systems...">${escHtml(sch.q4Connections)}</textarea>
          </div>
          <div>
            <label class="field-label" for="bSchQ5">Q5: Changes &amp; evolution through time (隨時間推進檢視)</label>
            <textarea id="bSchQ5" class="answer-textarea b-sch-input" data-sfield="q5Time" rows="2" placeholder="How to monitor progress & review KPIs over weeks/terms...">${escHtml(sch.q5Time)}</textarea>
          </div>
        </div>

        <hr style="border:0;border-top:1.5px dashed var(--border-color);margin:1.15rem 0" />

        <div class="builder-header-bar" style="margin-bottom:0.55rem">
          <div>
            <h4 style="margin:0">3. 老師必背 T5 八欄多層面介入計劃表 + 空泛句式偵測器</h4>
            ${lc.defaultT5ExampleNote && !isTimed ? `<div style="font-size:var(--fs-xs);color:var(--text-muted)">${escHtml(lc.defaultT5ExampleNote)}</div>` : ''}
          </div>
          <div class="btn-row">
            ${!isTimed ? `<button type="button" class="secondary-btn" id="bToggleMarshaBtn">${uiState.long.showMarshaRef ? '🙈 收起 Marsha 範例' : '📋 睇 Slide 8 Marsha 範例'}</button>` : ''}
            <button type="button" class="secondary-btn" id="bAddT5RowBtn">➕ 新增一列計劃</button>
          </div>
        </div>

        ${
          uiState.long.showMarshaRef && !isTimed
            ? `<div class="table-scroll" style="margin-bottom:0.75rem">
                <table class="data-table">
                  <thead><tr>${T5_COLUMNS.map((c) => `<th>${escHtml(c)}</th>`).join('')}</tr></thead>
                  <tbody><tr>${MARSHA_SAMPLE_ROW.map((v) => `<td>${escHtml(v)}</td>`).join('')}</tr></tbody>
                </table>
              </div>`
            : ''
        }

        <div class="t5-table-wrap">
          <table class="t5-table">
            <thead>
              <tr>
                ${T5_COLUMNS.map((col) => `<th>${escHtml(col)}</th>`).join('')}
                <th style="width:62px">操作</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (row, rIdx) => `
                <tr>
                  ${row
                    .map(
                      (cell, cIdx) => `
                    <td>
                      <textarea class="t5-cell-input b-t5-cell" data-row="${rIdx}" data-col="${cIdx}" placeholder="${cIdx === 5 ? 'Write WHO + WHAT + HOW OFTEN...' : cIdx === 6 ? 'Measurable number / score...' : ''}">${escHtml(cell)}</textarea>
                    </td>`
                    )
                    .join('')}
                  <td>
                    ${rows.length > 1 ? `<button type="button" class="mini-move-btn b-t5-del-btn" data-row="${rIdx}">刪除</button>` : ''}
                  </td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div id="t5VagueWarningsArea">${renderT5WarningsHtml(rows)}</div>
      </div>
    `;
  }

  function renderT5WarningsHtml(rows) {
    const items = [];
    rows.forEach((row, idx) => {
      const w = detectVagueT5Row(row);
      w.forEach((msg) => items.push(`第 ${idx + 1} 列（${row[0] || '未填層面'}）：${msg}`));
    });
    if (!items.length) return '';
    return `
      <div class="vague-alert-box">
        <strong>🚫 空泛句式警示（Exam 必扣分提醒）：</strong>
        <ul style="margin:0.3rem 0 0;padding-left:1.25rem;font-size:var(--fs-sm)">
          ${items.map((x) => `<li>${escHtml(x)}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // ---- Builder C: L10 4 Stages Helping Process ----
  function renderBuilderC(lc, draft) {
    const applicantChoices = ['Voluntary applicant', 'Non-voluntary applicant', 'Involuntary applicant'];
    const criteriaChoices = ['Maximum feasibility', 'Availability of resources to carry out the plan', 'The intervention strategies'];
    const levelChoices = ['An individual', 'A family', 'A group', 'A community', 'Social policies'];
    const serviceChoices = ['Specialized knowledge or skills', 'Consultation', 'Referral', 'Inter-disciplinary teamwork'];
    const roleChoices = ['Social broker', 'Facilitator', 'Teacher', 'Mediator', 'Advocate'];

    const mkCheckboxes = (arr, selectedArr, cls) =>
      `<div class="btn-row" style="margin:0.35rem 0 0.65rem">
        ${arr
          .map((item) => {
            const chk = (selectedArr || []).includes(item);
            return `<label class="tag-chip ${chk ? 'active' : ''}" style="cursor:pointer">
              <input type="checkbox" class="${cls}" value="${escHtml(item)}" ${chk ? 'checked' : ''} style="margin-right:0.25rem" />
              ${escHtml(item)}
            </label>`;
          })
          .join('')}
      </div>`;

    return `
      <div class="card-alt" style="margin-top:0.85rem">
        <div class="hint-box" style="margin-top:0;margin-bottom:0.85rem">
          <strong>📌 L10 Slide 結構提示：</strong>Assessment 橫跨 <strong>Beginning</strong> 與 <strong>Contracting</strong>；Evaluation 貫穿 <strong>Working</strong> 與 <strong>Ending in transition</strong>！
        </div>

        <h4>Stage 1: Beginning (Engagement &amp; Assessment)</h4>
        <div class="field-label">Applicant Type（必選正確類型）：</div>
        <div class="btn-row" style="margin-bottom:0.6rem">
          ${applicantChoices
            .map(
              (ap) => `<label class="tag-chip ${draft.applicantType === ap ? 'active' : ''}" style="cursor:pointer">
                <input type="radio" name="cApplicantRadio" class="c-applicant-radio" value="${escHtml(ap)}" ${draft.applicantType === ap ? 'checked' : ''} style="margin-right:0.25rem" />
                ${escHtml(ap)}
              </label>`
            )
            .join('')}
        </div>
        <textarea id="cBeginningInput" class="answer-textarea" rows="3" placeholder="Explain Engagement + Biestek Principles + Beginning Roles + 3 Assessment Data Sources (service user, significant informants, records)...">${escHtml(draft.beginningText)}</textarea>

        <h4 style="margin-top:1rem">Stage 2: Contracting (Assessment + 3 Problems + Setting Goals + Selection of Alternative Methods + Contract)</h4>
        <div class="two-col-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
          <div>
            <label class="field-label" for="cProbImm">Immediate / Presenting Problem</label>
            <textarea id="cProbImm" class="t5-cell-input c-field-input" data-cfield="immediateProb" placeholder="Service user's primary concern / immediate referral issue...">${escHtml(draft.immediateProb)}</textarea>
          </div>
          <div>
            <label class="field-label" for="cProbUnd">Underlying Problem</label>
            <textarea id="cProbUnd" class="t5-cell-input c-field-input" data-cfield="underlyingProb" placeholder="Overall situation creating & perpetuating immediate problem...">${escHtml(draft.underlyingProb)}</textarea>
          </div>
          <div>
            <label class="field-label" for="cProbWork">Working Problems</label>
            <textarea id="cProbWork" class="t5-cell-input c-field-input" data-cfield="workingProb" placeholder="Contributing problems to work on to solve presenting/underlying issues...">${escHtml(draft.workingProb)}</textarea>
          </div>
        </div>

        <div style="margin-top:0.7rem">
          <div class="field-label">Selection of Alternative Methods — Criteria (3準則):</div>
          ${mkCheckboxes(criteriaChoices, draft.criteriaChecked, 'c-crit-cb')}
          <div class="field-label">5 Levels of Intervention (介入層面):</div>
          ${mkCheckboxes(levelChoices, draft.levelsChecked, 'c-lvl-cb')}
          <div class="field-label">4 Kinds of Social Work Services (服務類別):</div>
          ${mkCheckboxes(serviceChoices, draft.servicesChecked, 'c-srv-cb')}
        </div>

        <label class="field-label" for="cContractInput">Establishment of Contract (Reciprocal obligations, 3 uses, 6 items):</label>
        <textarea id="cContractInput" class="answer-textarea c-field-input" data-cfield="contractText" rows="2" placeholder="Explain shared goals, contract definition/uses & concrete items agreed...">${escHtml(draft.contractText)}</textarea>

        <h4 style="margin-top:1rem">Stage 3: Working (Action + Multi-Level Roles + Evaluation)</h4>
        <div class="field-label">5 Intervention Roles Applied（選取並於下方寫出案例具體行動 — 緊記 Working with ≠ Working for）:</div>
        ${mkCheckboxes(roleChoices, draft.rolesChecked, 'c-role-cb')}
        <textarea id="cWorkingInput" class="answer-textarea c-field-input" data-cfield="workingText" rows="3" placeholder="For each chosen role, explain concrete case action + Strengths/Empowerment ('working with') + continuous Evaluation...">${escHtml(draft.workingText)}</textarea>

        <h4 style="margin-top:1rem">Stage 4: Ending in transition (Continuous Evaluation + Application of Learned Strategies + 3 Termination Tasks)</h4>
        <textarea id="cEndingInput" class="answer-textarea c-field-input" data-cfield="endingText" rows="3" placeholder="Address application of learned strategies to future life situations + 3 tasks: (1) unfinished business, (2) feelings about termination, (3) direction for the future...">${escHtml(draft.endingText)}</textarea>
      </div>
    `;
  }

  function serializeDraftText(lc, draft) {
    if (lc.builderType === 'A') {
      return [
        `[Dilemma & NASW/SWRB Codes]\n${draft.dilemmaAndCodes || '(empty)'}`,
        `[Biestek Principles & Limitations]\n${draft.biestekLimits || '(empty)'}`,
        `[EPS Order Selected]\n${(draft.epsPicked || []).map((x, i) => `${i + 1}. ${x}`).join(' > ') || '(not selected)'}`,
        `[5-Step Ethical Decision-Making Model]\n${draft.steps.map((s) => `${s.step}\n- Considerations: ${s.consider || '-'}\n- Action/Principle: ${s.action || '-'}`).join('\n')}`
      ].join('\n\n');
    }
    if (lc.builderType === 'B') {
      const e = draft.ecomap;
      const sc = draft.schema;
      return [
        `[Concentric Ecomap]\nMicro (Bio: ${e.bio || '-'} | Psycho: ${e.psycho || '-'} | Social: ${e.social || '-'} | Cultural: ${e.cultural || '-'})\nMezzo: ${e.mezzo || '-'}\nMacro: ${e.macro || '-'}`,
        `[Five-Point Schema]\nQ1 Focal: ${sc.q1Focal || '-'}\nQ2 Inside: ${sc.q2Inside || '-'}\nQ3 Outside:\n${sc.q3Systems.map((s) => `  - ${s.name || 'System'} | 1. Current: ${s.situation || '-'} | 2. Resources: ${s.resources || '-'}`).join('\n')}\n  - Closed systems note (${sc.q3ClosedCheck ? 'Confirmed' : 'Unchecked'}): ${sc.q3ClosedNote || '-'}\nQ4 Connections: ${sc.q4Connections || '-'}\nQ5 Through Time: ${sc.q5Time || '-'}`,
        `[T5 8-Column Intervention Plan]\n${draft.t5Rows.map((r, i) => `Row ${i + 1}: Level=${r[0]} | Target=${r[1]} | Method=${r[2]} | Aim=${r[3]} | Strategy=${r[4]} | Action=${r[5]} | KPI=${r[6]} | Eval=${r[7]}`).join('\n')}`
      ].join('\n\n');
    }
    return [
      `[1. Beginning Stage]\nApplicant Type: ${draft.applicantType || '(not selected)'}\n${draft.beginningText || '(empty)'}`,
      `[2. Contracting Stage]\nImmediate Problem: ${draft.immediateProb || '-'}\nUnderlying Problem: ${draft.underlyingProb || '-'}\nWorking Problems: ${draft.workingProb || '-'}\nCriteria: ${(draft.criteriaChecked || []).join(', ') || '-'}\nLevels: ${(draft.levelsChecked || []).join(', ') || '-'}\nServices: ${(draft.servicesChecked || []).join(', ') || '-'}\nContract: ${draft.contractText || '-'}`,
      `[3. Working Stage]\nRoles: ${(draft.rolesChecked || []).join(', ') || '-'}\n${draft.workingText || '(empty)'}`,
      `[4. Ending in transition Stage]\n${draft.endingText || '(empty)'}`
    ].join('\n\n');
  }

  function renderLongGradingSuite(lc, draft) {
    const userFormatted = serializeDraftText(lc, draft);
    const totalMax = (lc.rubricChecklist || []).reduce((acc, r) => acc + r.maxMarks, 0);
    const totalGot = (lc.rubricChecklist || []).reduce((acc, r) => acc + (uiState.long.rubricChecked[r.id] ? r.maxMarks : 0), 0);
    const pct = totalMax ? Math.round((totalGot / totalMax) * 100) : 0;
    const mMode = uiState.long.modelMode;

    // Keyword match summary against modelAnswer.keywordsOnly
    const kwEval = evaluateKeywords(
      userFormatted,
      (lc.modelAnswer.keywordsOnly || []).map((k) => ({ word: k }))
    );

    return `
      <div class="model-answer-card" id="longGradingSuite">
        <div class="builder-header-bar">
          <div>
            <h3 style="margin:0">📊 實戰評分工作台（自評分：${totalGot} / ${totalMax} 分 · ${pct}%）</h3>
            <p class="section-sub" style="margin:0.15rem 0 0">剔選以下考官得分點自動計分，並於左右對比欄檢查遺漏概念或複製給 AI 批改！</p>
          </div>
          <button type="button" class="primary-btn" id="copyAiPromptBtn">🤖 一鍵複製給 AI 批改（含題目＋評分準則＋我的作答）</button>
        </div>

        <div class="progress-bar-track" style="margin-bottom:0.85rem"><div class="progress-bar-fill" style="width:${pct}%"></div></div>

        <div class="keyword-diff-wrap" style="margin-bottom:0.8rem">
          ${kwEval.matched.map((w) => `<span class="status-badge badge-correct">🟢 命中高分點：${escHtml(w)}</span>`).join('')}
          ${kwEval.missing.map((w) => `<span class="status-badge badge-missing">🟠 尚未寫到：${escHtml(w)}</span>`).join('')}
        </div>

        <div>
          <div class="field-label">Interactive Rubric Checklist（考官分數表勾選自評）：</div>
          ${(lc.rubricChecklist || [])
            .map((r) => {
              const chk = !!uiState.long.rubricChecked[r.id];
              return `<label class="rubric-row">
                <input type="checkbox" class="long-rubric-cb" data-rid="${r.id}" ${chk ? 'checked' : ''} />
                <div style="flex:1">
                  <div style="font-weight:700">${escHtml(r.labelEn)} <span class="tag-chip">${r.maxMarks} marks</span></div>
                  <div style="font-size:var(--fs-xs);color:var(--text-muted)">${escHtml(r.labelZh)}</div>
                </div>
              </label>`;
            })
            .join('')}
          <div style="margin-top:0.5rem">
            <button type="button" class="secondary-btn" id="longSaveRubricOutcomeBtn">💾 依目前勾選分數（${pct}%）更新記憶複習排程</button>
          </div>
        </div>

        <div class="compare-grid">
          <div class="card" style="margin:0">
            <h4 style="margin:0 0 0.5rem">✍️ My Answer 我的完整結構作答</h4>
            <pre style="white-space:pre-wrap;font-family:inherit;font-size:var(--fs-sm);margin:0">${escHtml(userFormatted)}</pre>
          </div>

          <div class="card" style="margin:0">
            <h4 style="margin:0 0 0.35rem">📚 Model Answer 標準示範答案</h4>
            <div class="mode-switch-bar">
              <button type="button" class="pill-btn long-model-mode-btn ${mMode === 'en' ? 'active' : ''}" data-mmode="en">English Only</button>
              <button type="button" class="pill-btn long-model-mode-btn ${mMode === 'bilingual' ? 'active' : ''}" data-mmode="bilingual">EN + 繁中對照</button>
              <button type="button" class="pill-btn long-model-mode-btn ${mMode === 'keywords' ? 'active' : ''}" data-mmode="keywords">Keywords Only</button>
              <button type="button" class="pill-btn long-model-mode-btn ${mMode === 'structure' ? 'active' : ''}" data-mmode="structure">Structure Only</button>
            </div>
            ${renderModelAnswerBody(lc.modelAnswer, mMode, true)}
          </div>
        </div>
      </div>
    `;
  }

  function startOrStopLongTimer(forceStop) {
    if (timerIntervalId) {
      clearInterval(timerIntervalId);
      timerIntervalId = null;
    }
    if (forceStop) {
      uiState.long.timerRunning = false;
      return;
    }
    if (uiState.long.timerRunning) {
      timerIntervalId = setInterval(() => {
        if (uiState.long.timerSeconds > 0) {
          uiState.long.timerSeconds -= 1;
          const el = document.getElementById('longTimerDisplay');
          if (el) el.textContent = `⏱️ ${formatSeconds(uiState.long.timerSeconds)}`;
        } else {
          startOrStopLongTimer(true);
          showToast('⏰ 45分鐘限時模擬時間到！請立即按提交檢查漏寫位置。');
        }
      }, 1000);
    }
  }

  function bindLongTabEvents(lc, draft) {
    document.querySelectorAll('.long-mode-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.long.mode = b.dataset.lmode;
        if (uiState.long.mode === 'timed') {
          uiState.long.zhOpened = false;
          uiState.long.showMarshaRef = false;
          updateCoach('⏱️ 限時無提示模式啟動', '全真模擬考場壓力：中文支援同範例對照已上鎖，按「▶️ 開始計時」即刻開寫！');
        }
        renderLongTab();
      })
    );

    document.getElementById('longTimerToggleBtn')?.addEventListener('click', () => {
      uiState.long.timerRunning = !uiState.long.timerRunning;
      startOrStopLongTimer(false);
      renderLongTab();
    });

    document.getElementById('longTimerResetBtn')?.addEventListener('click', () => {
      startOrStopLongTimer(true);
      uiState.long.timerSeconds = 2700;
      renderLongTab();
    });

    document.querySelectorAll('.long-case-pick-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.long.selectedId = b.dataset.cid;
        uiState.long.submitted = false;
        uiState.long.zhOpened = false;
        uiState.long.rubricChecked = {};
        renderLongTab();
      })
    );

    if (!lc || !draft) return;

    document.getElementById('longZhBtn')?.addEventListener('click', () => {
      uiState.long.zhOpened = !uiState.long.zhOpened;
      if (uiState.long.zhOpened) {
        updateCoach('長題中文支援已開啟', '睇明案情之後就要落手用全英文作答，系統會記錄本輪曾使用中文輔助並安排之後純英重寫一次！');
      }
      renderLongTab();
    });

    // Builder A bindings
    if (lc.builderType === 'A') {
      document.getElementById('aDilemmaInput')?.addEventListener('input', (e) => (draft.dilemmaAndCodes = e.target.value));
      document.getElementById('aBiestekInput')?.addEventListener('input', (e) => (draft.biestekLimits = e.target.value));
      document.querySelectorAll('.a-eps-pick-btn').forEach((b) =>
        b.addEventListener('click', () => {
          draft.epsPicked.push(b.dataset.item);
          draft.epsChecked = false;
          renderLongTab();
        })
      );
      document.querySelectorAll('.a-eps-rem-btn').forEach((b) =>
        b.addEventListener('click', () => {
          draft.epsPicked.splice(Number(b.dataset.idx), 1);
          draft.epsChecked = false;
          renderLongTab();
        })
      );
      document.getElementById('aEpsResetBtn')?.addEventListener('click', () => {
        draft.epsPicked = [];
        draft.epsChecked = false;
        uiState.long.epsPool = shuffleArray(EPS_STANDARD_ORDER);
        renderLongTab();
      });
      document.getElementById('aEpsCheckBtn')?.addEventListener('click', () => {
        draft.epsChecked = true;
        const expected = lc.expectedEPSOrder || EPS_STANDARD_ORDER;
        const allOk = draft.epsPicked.every((x, i) => x === expected[i]);
        updateCoach(
          'EPS 7 級順位核對',
          allOk
            ? `${getFreshCantonesePraise()}（EPS 1 到 7 級完全精準！記住 Rank 1 保護生命永遠壓倒 Rank 3 保密同 Rank 6 自主權！）`
            : '🟣 EPS 次序錯咗！記實口訣：「1生命 → 2公義 → 3保密 → 4誠實 → 5忠誠 → 6自主 → 7行善」，快修正紫色格仔！'
        );
        renderLongTab();
      });
      document.querySelectorAll('.a-step-consider').forEach((t) =>
        t.addEventListener('input', (e) => {
          draft.steps[Number(e.target.dataset.idx)].consider = e.target.value;
        })
      );
      document.querySelectorAll('.a-step-action').forEach((t) =>
        t.addEventListener('input', (e) => {
          draft.steps[Number(e.target.dataset.idx)].action = e.target.value;
        })
      );
    }

    // Builder B bindings
    if (lc.builderType === 'B') {
      document.getElementById('bLoadSampleEcomapBtn')?.addEventListener('click', () => {
        const def = lc.defaultEcomap || {};
        draft.ecomap.bio = def.micro ? def.micro.split('|')[0]?.replace('Biological:', '').trim() || '' : '';
        draft.ecomap.psycho = def.micro ? def.micro.split('|')[1]?.replace('Psychological:', '').trim() || '' : '';
        draft.ecomap.social = def.micro ? def.micro.split('|')[2]?.replace('Social:', '').trim() || '' : '';
        draft.ecomap.cultural = def.micro ? def.micro.split('|')[3]?.replace('Cultural:', '').trim() || '' : '';
        draft.ecomap.mezzo = def.mezzo || '';
        draft.ecomap.macro = def.macro || '';
        uiState.long.showMarshaRef = uiState.long.showMarshaRef;
        renderLongTab();
        showToast('✨ 已預載本題 Ecomap 參考架構，右邊同心圓已即時更新！');
      });

      document.querySelectorAll('.b-eco-input').forEach((el) =>
        el.addEventListener('input', (e) => {
          draft.ecomap[e.target.dataset.field] = e.target.value;
          const wrap = document.getElementById('ecomapLiveSvgWrap');
          if (wrap) wrap.innerHTML = renderEcomapSvg(draft.ecomap);
        })
      );

      document.querySelectorAll('.b-hand-cb').forEach((cb) =>
        cb.addEventListener('change', (e) => {
          draft.ecomap.handDrawnChecks[e.target.dataset.ck] = e.target.checked;
        })
      );

      document.querySelectorAll('.b-sch-input').forEach((el) =>
        el.addEventListener('input', (e) => {
          draft.schema[e.target.dataset.sfield] = e.target.value;
        })
      );

      document.getElementById('bAddExtSysBtn')?.addEventListener('click', () => {
        draft.schema.q3Systems.push({ name: '', situation: '', resources: '' });
        renderLongTab();
      });
      document.querySelectorAll('.b-ext-del-btn').forEach((b) =>
        b.addEventListener('click', () => {
          draft.schema.q3Systems.splice(Number(b.dataset.idx), 1);
          renderLongTab();
        })
      );
      document.querySelectorAll('.b-ext-name').forEach((inp) =>
        inp.addEventListener('input', (e) => {
          draft.schema.q3Systems[Number(e.target.dataset.idx)].name = e.target.value;
        })
      );
      document.querySelectorAll('.b-ext-sit').forEach((inp) =>
        inp.addEventListener('input', (e) => {
          draft.schema.q3Systems[Number(e.target.dataset.idx)].situation = e.target.value;
        })
      );
      document.querySelectorAll('.b-ext-res').forEach((inp) =>
        inp.addEventListener('input', (e) => {
          draft.schema.q3Systems[Number(e.target.dataset.idx)].resources = e.target.value;
        })
      );
      document.getElementById('bQ3ClosedCb')?.addEventListener('change', (e) => {
        draft.schema.q3ClosedCheck = e.target.checked;
      });

      document.getElementById('bToggleMarshaBtn')?.addEventListener('click', () => {
        uiState.long.showMarshaRef = !uiState.long.showMarshaRef;
        renderLongTab();
      });
      document.getElementById('bAddT5RowBtn')?.addEventListener('click', () => {
        draft.t5Rows.push(['', '', '', '', '', '', '', '']);
        renderLongTab();
      });
      document.querySelectorAll('.b-t5-del-btn').forEach((b) =>
        b.addEventListener('click', () => {
          draft.t5Rows.splice(Number(b.dataset.row), 1);
          renderLongTab();
        })
      );
      document.querySelectorAll('.b-t5-cell').forEach((ta) =>
        ta.addEventListener('input', (e) => {
          const r = Number(e.target.dataset.row);
          const c = Number(e.target.dataset.col);
          draft.t5Rows[r][c] = e.target.value;
          const warnBox = document.getElementById('t5VagueWarningsArea');
          if (warnBox) warnBox.innerHTML = renderT5WarningsHtml(draft.t5Rows);
        })
      );
    }

    // Builder C bindings
    if (lc.builderType === 'C') {
      document.querySelectorAll('.c-applicant-radio').forEach((r) =>
        r.addEventListener('change', (e) => {
          draft.applicantType = e.target.value;
          renderLongTab();
        })
      );
      document.getElementById('cBeginningInput')?.addEventListener('input', (e) => (draft.beginningText = e.target.value));
      document.querySelectorAll('.c-field-input').forEach((el) =>
        el.addEventListener('input', (e) => {
          draft[e.target.dataset.cfield] = e.target.value;
        })
      );
      const bindCbGroup = (cls, key) => {
        document.querySelectorAll(`.${cls}`).forEach((cb) =>
          cb.addEventListener('change', (e) => {
            const val = e.target.value;
            const list = draft[key] || [];
            if (e.target.checked && !list.includes(val)) list.push(val);
            else if (!e.target.checked) draft[key] = list.filter((x) => x !== val);
            renderLongTab();
          })
        );
      };
      bindCbGroup('c-crit-cb', 'criteriaChecked');
      bindCbGroup('c-lvl-cb', 'levelsChecked');
      bindCbGroup('c-srv-cb', 'servicesChecked');
      bindCbGroup('c-role-cb', 'rolesChecked');
    }

    // Submit & Clear
    document.getElementById('longClearDraftBtn')?.addEventListener('click', () => {
      delete uiState.long.drafts[lc.id];
      uiState.long.submitted = false;
      uiState.long.rubricChecked = {};
      if (persisted.records[lc.id]) {
        persisted.records[lc.id].lastUserDraft = null;
        savePersistedState();
      }
      renderLongTab();
      showToast('🗑️ 已清空本題草稿');
    });

    document.getElementById('longSubmitBtn')?.addEventListener('click', () => {
      uiState.long.submitted = true;
      startOrStopLongTimer(true);
      const formatted = serializeDraftText(lc, draft);
      const buckets = [];
      const kwEval = evaluateKeywords(
        formatted,
        (lc.modelAnswer.keywordsOnly || []).map((k) => ({ word: k }))
      );

      // Specific Builder checks
      if (lc.builderType === 'A') {
        const expected = lc.expectedEPSOrder || EPS_STANDARD_ORDER;
        if (draft.epsPicked.length < 7 || !draft.epsPicked.every((x, i) => x === expected[i])) {
          buckets.push('sequence_knowledge');
        }
      } else if (lc.builderType === 'B') {
        if (draft.t5Rows.some((r) => detectVagueT5Row(r).length > 0) || !draft.schema.q3ClosedCheck) {
          buckets.push('vague_no_evidence');
        }
      } else if (lc.builderType === 'C' && lc.expectedChoices) {
        if (draft.applicantType !== lc.expectedChoices.applicantType) {
          buckets.push('concept_confusion');
        }
      }

      if (kwEval.matched.length < Math.ceil((lc.modelAnswer.keywordsOnly || []).length * 0.5)) {
        buckets.push('sequence_knowledge');
      }

      saveDrillRecord({
        id: lc.id,
        kind: 'long',
        moduleId: lc.moduleId,
        title: lc.titleEn,
        passed: buckets.length === 0,
        zhUsed: uiState.long.zhOpened,
        hintUsed: uiState.long.showMarshaRef,
        buckets,
        draftSnapshot: JSON.parse(JSON.stringify(draft))
      });

      updateCoach(
        '長題批改工作台已開啟',
        `系統初步偵測你寫出 ${kwEval.matched.length}/${(lc.modelAnswer.keywordsOnly || []).length} 個核心英文關鍵點${
          buckets.includes('vague_no_evidence') ? '（⚠️ 注意 T5 仍有空泛句子或 Q3 未剔選 Closed Systems！）' : ''
        }。請即用下面 Rubric 自評表打分同對照 Model Answer！`
      );

      renderLongTab();
      document.getElementById('longGradingSuite')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Grading suite bindings
    document.querySelectorAll('.long-rubric-cb').forEach((cb) =>
      cb.addEventListener('change', (e) => {
        uiState.long.rubricChecked[e.target.dataset.rid] = e.target.checked;
        renderLongTab();
      })
    );

    document.getElementById('longSaveRubricOutcomeBtn')?.addEventListener('click', () => {
      const totalMax = (lc.rubricChecklist || []).reduce((a, r) => a + r.maxMarks, 0);
      const totalGot = (lc.rubricChecklist || []).reduce((a, r) => a + (uiState.long.rubricChecked[r.id] ? r.maxMarks : 0), 0);
      const passed = totalMax ? totalGot / totalMax >= 0.7 : false;
      saveDrillRecord({
        id: lc.id,
        kind: 'long',
        moduleId: lc.moduleId,
        title: lc.titleEn,
        passed,
        zhUsed: uiState.long.zhOpened,
        hintUsed: uiState.long.showMarshaRef,
        buckets: passed ? [] : ['sequence_knowledge'],
        draftSnapshot: JSON.parse(JSON.stringify(draft))
      });
      if (passed) {
        updateCoach('長題達標過關！', getFreshCantonesePraise());
      }
      showToast(passed ? '✅ 已依自評分數更新複習進度！' : '🔥 已安排本長題進入待重溫隊列！');
      renderLongTab();
    });

    document.querySelectorAll('.long-model-mode-btn').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.long.modelMode = b.dataset.mmode;
        renderLongTab();
      })
    );

    document.getElementById('copyAiPromptBtn')?.addEventListener('click', () => {
      const userAns = serializeDraftText(lc, draft);
      const promptPack = [
        'Please act as a strict Hong Kong social work professor grading DSS10149 Introduction to Social Work (Year 1 Final Exam).',
        'Grade ONLY according to the provided Case, Question, and Course Marking Rubric (do NOT invent outside theories or laws).',
        'Please identify: (1) Score breakdown by rubric item, (2) Strengths, (3) Missing keywords / vague statements (e.g. generic "give counselling" without concrete method/frequency/KPI), (4) Exact exam-ready English improvement sentences.',
        `\n=== CASE SCENARIO ===\n${lc.scenarioEn}`,
        `\n=== QUESTION ===\n${lc.questionPromptEn}`,
        `\n=== MARKING RUBRIC ===\n${lc.aiPromptRubric}`,
        `\n=== MY ANSWER ===\n${userAns}`
      ].join('\n');
      copyToClipboard(promptPack, '🤖 已複製題目＋Rubric＋你的作答！貼去 ChatGPT / Claude / Gemini 即可逐句批改！');
    });
  }

  // =========================================================================
  // TAB 4: ERROR LOG, SPACED SPRINT INTERVALS & DASHBOARD
  // =========================================================================
  function renderDashboardTab() {
    const container = document.getElementById('tab-dashboard');
    if (!container) return;

    const allShorts = getAllShortDrills();
    const allLongs = getAllLongCases();
    const totalItems = allShorts.length + allLongs.length;
    const allRecs = Object.values(persisted.records || {});

    const cleanReady = allRecs.filter((r) => r.lastStatus === 'exam_ready').length;
    const redo12h = allRecs.filter((r) => r.lastStatus === 'redo_12h_en').length;
    const immediateRedo = allRecs.filter((r) => r.lastStatus === 'immediate_redo').length;
    const totalAttempts = allRecs.reduce((s, r) => s + (r.attempts || 0), 0);
    const totalZhOpens = allRecs.reduce((s, r) => s + (r.zhUsedCount || 0), 0);
    const totalHints = allRecs.reduce((s, r) => s + (r.hintUsedCount || 0), 0);
    const masteryPct = totalItems ? Math.round((cleanReady / totalItems) * 100) : 0;

    // Recommended next item: priority immediate_redo -> redo_12h_en -> first untouched short/long
    const nextDueRec =
      allRecs.find((r) => r.lastStatus === 'immediate_redo') ||
      allRecs.find((r) => r.lastStatus === 'redo_12h_en') ||
      null;
    const untouchedShort = allShorts.find((d) => !persisted.records[d.id]);
    const recTarget = nextDueRec || (untouchedShort ? { id: untouchedShort.id, kind: 'short', title: `${untouchedShort.lecture}: ${untouchedShort.promptEn.slice(0, 56)}` } : null);

    // Module completion breakdown
    const modStats = getAllModules().map((mod) => {
      const ids = [...(mod.shortDrills || []).map((x) => x.id), ...(mod.longCases || []).map((x) => x.id)];
      const ready = ids.filter((id) => persisted.records[id] && persisted.records[id].lastStatus === 'exam_ready').length;
      const pct = ids.length ? Math.round((ready / ids.length) * 100) : 0;
      return { mod, total: ids.length, ready, pct };
    });

    // Bucket counts
    const bucketItemsMap = {};
    Object.keys(ERROR_BUCKETS).forEach((bKey) => {
      bucketItemsMap[bKey] = allRecs.filter((r) => (r.errorBuckets || []).includes(bKey));
    });

    const dueSorted = allRecs
      .filter((r) => r.lastStatus !== 'exam_ready')
      .sort((a, b) => (a.nextReviewAt || 0) - (b.nextReviewAt || 0));

    container.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">🌟 純英文獨立過關率</div>
          <div class="stat-value">${cleanReady} / ${totalItems} <small style="font-size:0.95rem">(${masteryPct}%)</small></div>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${masteryPct}%"></div></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">🔴 即時重做 / 🟠 12h純英重做</div>
          <div class="stat-value">${immediateRedo} / ${redo12h}</div>
          <div style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:0.35rem">任何開啟過「中文支援」或「提示」都需純英過關</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">🈶 中文支援 / 💡 提示使用次數</div>
          <div class="stat-value">${totalZhOpens} / ${totalHints}</div>
          <div style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:0.35rem">累計實戰作答次數：${totalAttempts} 次</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">🚀 下一步最優先衝刺</div>
          <div style="font-weight:800;font-size:var(--fs-sm);margin:0.3rem 0 0.5rem">
            ${recTarget ? escHtml(recTarget.title) : '🎉 全部題目已純英通關！可開 Timed Exam 模式總重溫'}
          </div>
          ${
            recTarget
              ? `<button type="button" class="primary-btn dash-jump-item-btn" data-id="${recTarget.id}" data-kind="${recTarget.kind}">⚡ 立即操練呢題 →</button>`
              : ''
          }
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 0.65rem">📊 三大板塊進度總覽（Exam Ready 純英過關佔比）</h3>
        <div class="two-col-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">
          ${modStats
            .map(
              (ms) => `
            <div class="card-alt">
              <div style="font-weight:800">${ms.mod.meta.badgeEmoji} ${escHtml(ms.mod.meta.titleZh)}</div>
              <div style="font-size:var(--fs-sm);margin:0.25rem 0">純英過關：<strong>${ms.ready} / ${ms.total}</strong> (${ms.pct}%)</div>
              <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${ms.pct}%"></div></div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 0.35rem">🎯 四大錯誤類型分類錯題本（點擊「立即重練」即轉至純英文實戰）</h3>
        <p class="section-sub">系統自動區分「次序／知識錯誤」、「易混淆概念」、「空泛缺證據」及「英文記憶不足（曾開中文或提示）」。</p>
        <div class="bucket-grid">
          ${Object.values(ERROR_BUCKETS)
            .map((bk) => {
              const items = bucketItemsMap[bk.id] || [];
              return `
                <div class="bucket-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem">
                    <span class="status-badge ${bk.badgeClass}">${bk.icon} ${escHtml(bk.titleZh)}</span>
                    <strong>${items.length} 題</strong>
                  </div>
                  <p style="font-size:var(--fs-xs);color:var(--text-muted);margin:0.45rem 0">${escHtml(bk.descZh)}</p>
                  ${
                    items.length === 0
                      ? '<div style="font-size:var(--fs-xs);font-weight:700;color:var(--correct-text)">✅ 呢個錯題桶暫時清零！</div>'
                      : items
                          .map(
                            (r) => `
                        <div class="error-item-row">
                          <div style="font-size:var(--fs-xs);font-weight:800">${r.kind === 'long' ? '🏛️ 長題' : '⚡ 短答'} · ${escHtml(r.title)}</div>
                          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.35rem;gap:0.4rem">
                            <span style="font-size:var(--fs-xs);color:var(--text-muted)">${formatDueLabel(r.nextReviewAt)}</span>
                            <button type="button" class="mini-toggle-btn dash-jump-item-btn" data-id="${r.id}" data-kind="${r.kind}">純英重做 →</button>
                          </div>
                        </div>`
                          )
                          .join('')
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 0.55rem">⏰ 5 日衝刺待複習隊列（${dueSorted.length} 項）</h3>
        ${
          dueSorted.length === 0
            ? '<p class="section-sub">目前未有待重溫項目。快去「短答精準背誦機」或「三大長題建構器」開始挑戰！</p>'
            : dueSorted
                .map(
                  (r) => `
              <div class="note-term-row" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.45rem">
                <div>
                  <div style="font-weight:800">${r.kind === 'long' ? '🏛️' : '⚡'} ${escHtml(r.title)}</div>
                  <div style="margin-top:0.25rem">${getRecordStatusBadgeHtml(r)} <span style="font-size:var(--fs-xs);margin-left:0.4rem">排程：${formatDueLabel(r.nextReviewAt)}</span></div>
                </div>
                <button type="button" class="primary-btn dash-jump-item-btn" data-id="${r.id}" data-kind="${r.kind}">立即重溫 →</button>
              </div>`
                )
                .join('')
        }
      </div>
    `;

    document.querySelectorAll('.dash-jump-item-btn').forEach((btn) =>
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const kind = btn.dataset.kind;
        if (kind === 'long') {
          uiState.long.selectedId = id;
          uiState.long.submitted = false;
          uiState.long.zhOpened = false;
          switchTab('long');
        } else {
          const d = getShortDrillById(id);
          initShortDrillSession(d, 3);
          uiState.short.zhOpened = false;
          switchTab('short');
        }
      })
    );
  }

  // =========================================================================
  // JSON EXPORT / IMPORT BACKUP MODAL
  // =========================================================================
  function bindGlobalModalsAndControls() {
    document.querySelectorAll('.theme-btn').forEach((b) =>
      b.addEventListener('click', () => applyTheme(b.dataset.theme))
    );
    document.querySelectorAll('.font-btn').forEach((b) =>
      b.addEventListener('click', () => applyFontSize(b.dataset.font))
    );
    document.querySelectorAll('.nav-tab').forEach((b) =>
      b.addEventListener('click', () => switchTab(b.dataset.tab))
    );

    const modal = document.getElementById('backupModal');
    const ta = document.getElementById('backupTextarea');
    const status = document.getElementById('backupStatusMsg');

    document.getElementById('openBackupBtn')?.addEventListener('click', () => {
      if (ta) ta.value = JSON.stringify(persisted, null, 2);
      if (status) status.classList.add('hidden');
      modal?.classList.remove('hidden');
    });

    document.getElementById('closeBackupBtn')?.addEventListener('click', () => modal?.classList.add('hidden'));
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });

    document.getElementById('exportJsonBtn')?.addEventListener('click', () => {
      const jsonStr = JSON.stringify(persisted, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `isw-dss10149-sprint-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('⬇️ JSON 備份檔已下載！');
    });

    document.getElementById('copyJsonBtn')?.addEventListener('click', () => {
      copyToClipboard(JSON.stringify(persisted, null, 2), '📋 JSON 備份已複製，可直接傳到平板／另一部機貼上！');
    });

    const applyImportedObject = (obj) => {
      if (!obj || typeof obj !== 'object') throw new Error('Invalid JSON');
      persisted = Object.assign(defaultPersistedState(), obj);
      savePersistedState();
      applyTheme(persisted.theme);
      applyFontSize(persisted.fontSize);
      renderActiveTab();
      if (status) {
        status.textContent = '✅ 匯入成功！所有進度、錯題與主題已同步恢復。';
        status.classList.remove('hidden');
      }
      showToast('✅ 紀錄匯入成功！');
    };

    document.getElementById('importJsonTextBtn')?.addEventListener('click', () => {
      try {
        applyImportedObject(JSON.parse(ta?.value || ''));
      } catch (_) {
        showToast('⚠️ JSON 格式不正確，請檢查有冇漏貼大括號。');
      }
    });

    document.getElementById('importJsonFile')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          if (ta) ta.value = String(reader.result || '');
          applyImportedObject(JSON.parse(String(reader.result || '')));
        } catch (_) {
          showToast('⚠️ 讀取 JSON 檔失敗，請確認係正確備份檔。');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetAllDataBtn')?.addEventListener('click', () => {
      if (confirm('確定要清空所有溫習進度、錯題紀錄同書籤嗎？建議先下載一次 JSON 備份。')) {
        persisted = defaultPersistedState();
        savePersistedState();
        applyTheme(persisted.theme);
        applyFontSize(persisted.fontSize);
        renderActiveTab();
        modal?.classList.add('hidden');
        showToast('🗑️ 本地溫習紀錄已重設');
      }
    });
  }

  // ----------------------- Bootstrap -----------------------
  function init() {
    DATA = window.ISW_DATA || {};
    applyTheme(persisted.theme);
    applyFontSize(persisted.fontSize);
    bindGlobalModalsAndControls();
    updateHeaderSummary();
    switchTab(persisted.activeTab || 'notes');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
