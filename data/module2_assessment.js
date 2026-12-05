window.ISW_DATA = window.ISW_DATA || {};

window.ISW_DATA.module2 = {
  meta: {
    id: 'module2',
    titleEn: 'Module 2: Assessment, Systems & Multi-Level Intervention',
    titleZh: '板塊二：系統與生態評估、全才實務、優勢充權及 T5 介入表',
    lectures: ['L7', 'L8'],
    sprintDays: 'Day 3–4',
    badgeEmoji: '🌱',
    overviewZh:
      '理論與實務轉換核心（L7 社會系統結構觀／互動觀／生態系統適應配對 → L8 微中宏三層面、同心圓 Ecomap、五點評估架構、優勢為本、充權、Table 4.1 偏見態度及必背 T5 八欄介入表）。'
  },

  notes: [
    {
      id: 'm2-n-l7-systems',
      lecture: 'L7',
      titleEn: 'Theory, Social Systems Theory (Structural, Interactional & Biopsychosocial Views)',
      titleZh: 'L7 理論、人在環境中、社會系統與次系統、結構觀／互動觀／生理心理社會觀',
      tags: ['Must Memorize', 'Common Confusion', 'Long Q Core'],
      crossLinks: [
        { label: 'Five-Point Schema (L8)', targetModule: 'module2', targetLecture: 'L8' },
        { label: 'Assessment Data Sources (L10)', targetModule: 'module3', targetLecture: 'L10' }
      ],
      items: [
        {
          termEn: 'Theory',
          termZh: '理論',
          en: 'An organized set of ideas that seek to explain a particular phenomenon. Formulated when there is no empirical evidence, developed by social scientists to explain social phenomena, and must be satisfied with evidence to support the conclusion.',
          zh: '一組有系統組織的概念，用以解釋特定現象；在缺乏實證時提出，由社會科學家建構以解釋社會現象，並必須獲得證據支持其結論。'
        },
        {
          termEn: 'Ecosystems Theory / Person-in-Environment Perspective',
          termZh: '生態系統理論／人在環境中視角',
          en: 'An integration of ecological and systems theories. The person-in-environment perspective holds that an individual\'s problem can best be explained when looking at the difficulty in the environment.',
          zh: '結合生態理論與系統理論的框架；認為唯有把個人困難放在其身處的環境中檢視，才能最準確地解釋個人問題。'
        },
        {
          termEn: 'Social System & Subsystems Relativity',
          termZh: '社會系統與次系統相對性',
          en: 'Social System: A structure in which interdependent people interact in some definable way or are associated because of shared attributes, often to accomplish a common purpose (e.g., families, communities, organizations). Subsystems: All systems have subsystems and environments, and systems themselves are also subsystems or environments; whether something is a system, subsystem, or environment is relative depending on the change of focus.',
          zh: '社會系統由相互依存的人構成互動結構；所有系統皆包含次系統與外在環境，三者屬相對概念，視乎分析焦點而定。'
        }
      ],
      bulletsEn: [
        '1. Structural View (Environment → System → Subsystem → Boundaries → Hierarchy): Boundaries distinguish the interior of the system from its environment (reflecting closeness); Hierarchy distributes power within the system.',
        '2. Interactional View: Equilibrium (interacting to maintain balance, status quo or new balance); Feedback (continuous flow of information maintaining existing equilibrium or inducing change toward new equilibrium); Circular causality (mutual influence between humans and environments); Wholeness (a change in one part activates changes in other parts of the system).',
        '3. Biopsychosocial View (5 Human Qualities across all social systems): Biological, Psychological, Social, Cultural, and Spiritual—all crucial to the change process.'
      ],
      bulletsZh: [
        '1. 結構觀（Structural View）：Boundaries（界線：區分系統內部與外在環境，反映親疏程度）、Hierarchy（階級／權力架構：分配系統內的權力）。',
        '2. 互動觀（Interactional View）：Equilibrium（平衡狀態）、Feedback（回饋：持續資訊流動以維持現有平衡或促成邁向新平衡）、Circular causality（循環因果：人與環境互相影響）、Wholeness（整體性：系統中任何一部分改變都會引發其他部分連鎖改變）。',
        '3. 生理心理社會觀（Biopsychosocial View）：涵蓋五大特質——生理（biological）、心理（psychological）、社會（social）、文化（cultural）及靈性（spiritual）。'
      ]
    },
    {
      id: 'm2-n-l7-ecosystems',
      lecture: 'L7',
      titleEn: '7 Key Concepts of Ecosystems Perspective & Adaptive Fit (Why NO "Dysfunctional" Label)',
      titleZh: 'L7 生態系統視角七大核心概念（特別記熟 Adaptive Fit 消除責難）',
      tags: ['Must Memorize', 'Teacher Emphasis', 'Long Q Core'],
      crossLinks: [
        { label: 'Strengths-Based Externalization (L8)', targetModule: 'module2', targetLecture: 'L8' }
      ],
      items: [
        {
          termEn: 'Adaptive Fit / Goodness-of-Fit',
          termZh: '適應配對／適切度',
          en: 'All individuals and social systems evolve to fit the resources and demands of their worlds. Goodness-of-fit is an adaptive balance between persons and environments. It removes "blame" by describing problems as transactional—a "fit" in a problem-producing environment—so labels like "dysfunctional" or "maladaptive" do NOT apply.',
          zh: '個人與社會系統均會演變以配合世界的資源與要求；「適切度」指人與環境之間的適應平衡。它把問題視為互動結果而非個人缺陷，從而消除責難（blame），不採用「失功能（dysfunctional）」或「適應不良（maladaptive）」等標籤。'
        }
      ],
      bulletsEn: [
        '7 Key Concepts: (1) Human in context (multidimensional; both initiators and responders; workers change/maintain both client and environment systems); (2) Multiple possibilities for change (selecting targets most amenable to change initiates a positive cycle of changes); (3) Development as evolutionary change; (4) Development in context (neither inner nor outer world alone bears sole blame); (5) Adaptive fit (reciprocal responsibility of environment, removes blame); (6) Focus on strengths; (7) Focus on environment (nurturing/responsive environment achieves goodness-of-fit; "dysfunctional" behavior is only transitory and changeable).'
      ],
      bulletsZh: [
        '生態視角七大概念：(1) 脈絡中的人（既是發起者 initiators 亦是回應者 responders）；(2) 多元改變可能（挑選最易切入的目標促成良性循環 cycle of changes）；(3) 演進式發展；(4) 脈絡中的發展；(5) 適應配對（強調環境互惠責任，消除責難）；(6) 聚焦優勢；(7) 聚焦環境（具滋養及回應性環境達致 goodness of fit；失功能行為只是暫時且可改變）。'
      ]
    },
    {
      id: 'm2-n-l8-generalist',
      lecture: 'L8',
      titleEn: 'Generalist Practice, 4 Premises, Micro/Mezzo/Macro Levels, Concentric Ecomap & Five-Point Schema',
      titleZh: 'L8 全才實務、微中宏層面、同心圓 Ecomap 與五點評估架構（Slide 必考！）',
      tags: ['Must Memorize', 'Long Q Core', 'Teacher Emphasis', 'Common Confusion'],
      crossLinks: [
        { label: 'Selection of Alternative Methods (L10)', targetModule: 'module3', targetLecture: 'L10' }
      ],
      items: [
        {
          termEn: 'Generalist Social Work Practice & 4 Major Premises',
          termZh: '全才社會工作實務定義與四大前提',
          en: 'Definition: Being able to respond to human need through micro, mezzo, or macro practice methods, addressing needs expressed by systems of all sizes (individuals, families, groups, organizations, communities). 4 Premises: (1) Human behavior is inextricably connected to social & physical environment; (2) Enhancing functioning includes changing the system itself, modifying system-environment interactions, and changing other environmental systems; (3) Work at any level from individual to society; (4) Extend beyond direct practice to social policy and applied research.',
          zh: '定義：能夠運用微觀、中觀或宏觀實務方法回應不同規模系統所表達的人類需要。四大前提：人與社會物理環境密不可分；提升功能包括改變系統本身、調整互動及改變環境系統；可在任何層面工作；超越直接實務投入政策與研究。'
        },
        {
          termEn: 'Concentric Ecomap Structure (S1 Student Case from Slide)',
          termZh: '同心圓生態圖結構（對照講義 L8p17 / Slide 例題）',
          en: 'Inner Circle — Focal system (client) as micro level: Biopsychosocial dimension & Cultural influence. Middle Circle — Mezzo level: Family (Parents and siblings), Secondary School (Teachers and classmates), NGO and Stationed School Social Worker, Neighbors. Outer Circle — Macro level: Health Care Systems (Hospital Authority, Department of Health), Education Bureau.',
          zh: '內圈（焦點系統／微觀層面）：個人生理心理社會維度＋文化影響；中圈（中觀層面）：家庭（父母兄弟姊妹）、中學（老師與同學）、NGO 與駐校社工、鄰居；外圈（宏觀層面）：醫療系統（醫管局、衛生署）、教育局。'
        }
      ],
      bulletsEn: [
        'Levels of Practice: Micro (direct practice, not limited to face-to-face: individuals, couples, families, small groups); Mezzo ("interpersonal relations" with intimacy less than family but more than organizations—interface meeting immediate systems: family, peer groups, classrooms, formal groups, organizations); Macro (social planning & community organization across communities/societies); plus Miley et al.\'s 4th level: Social Work Profession Interventions.',
        'Five-Point Schema (Miley et al., 2016 / O\'Melia, 1991): (1) What\'s the focal system? (2) What\'s inside the system? (Biopsychosocial + cultural) (3) What\'s outside the system? (MUST state BOTH 1. Current situation AND 2. Resources for each external system, and identify closed systems without mutual interaction/feedback!) (4) How do the inside and outside connect? (5) How does the system move through time? (Remark: any system can be identified as focal system depending on assessment.)'
      ],
      bulletsZh: [
        '三大實務層面：Micro（個人、伴侶、家庭、小組直接實務）；Mezzo（親密程度介乎家庭與組織之間的人際及直接互動系統，如朋輩、課室、正式群體與機構）；Macro（社會規劃與社區組織）；另加第四層面（社工專業介入）。',
        '五點評估架構（Five-Point Schema）：1. 焦點系統是什麼？ 2. 系統內部發生什麼？（生理/心理/社會/文化） 3. 系統外部有什麼？（必寫兩項：① 現況 Current situation ② 可用資源 Resources，並點出封閉系統 closed systems 缺乏互動回饋！） 4. 內外如何連結？ 5. 系統如何隨時間演變？'
      ]
    },
    {
      id: 'm2-n-l8-strengths-emp',
      lecture: 'L8',
      titleEn: 'Strengths-Based Practice, Empowerment (3 Dimensions / Thinking-Doing-Being), Table 4.1 & T5 8-Column Plan',
      titleZh: 'L8 優勢為本、充權實務、Table 4.1 八種偏見態度 & 必背 T5 八欄介入表',
      tags: ['Must Memorize', 'Long Q Core', 'Teacher Emphasis', 'Common Confusion'],
      crossLinks: [
        { label: 'Oppression & Anti-Oppression (L6)', targetModule: 'module1', targetLecture: 'L6' },
        { label: 'Working Stage Empowerment Roles (L10)', targetModule: 'module3', targetLecture: 'L10' }
      ],
      bulletsEn: [
        'Strengths-Based Practice 7 Built-in Beliefs: (1) Inner strengths; (2) Capacity for growth and change; (3) Externalization of problems (anti-oppression); (4) Building new resources from existing strengths; (5) Client self-determination; (6) Positive vision of the future; (7) Self-mastery rather than fixing deficits. Shifts from problem-focused → strengths-focused, past → future, and expert treatment language → strength-promoting language.',
        'Empowerment 3 Dimensions: Personal (competence, mastery, strength, control), Interpersonal (ability to influence others, interdependence, support, respected status), Sociopolitical (relationships with social/political structures, increasing resource access & reallocating power).',
        'Blocks to Sociopolitical Power: Power blocks (deny access to resources, weaken education, deny valued roles); Powerlessness (depletion of resources causing self-blame, distrust, alienation, vulnerability, disenfranchisement); Victim Blaming (labeling victims inferior/defective; victims assimilate stigma into self-image → low self-esteem, despair).',
        'Table 4.1 (8 Prejudicial Attitudes): Racism (race), Sexism (sex superiority), Classism (SES/class), Heterosexism (non-heterosexual), Ableism (physical/mental disability), Ageism (age), Regionalism (geographic region of origin/residence), Ethnocentrism (belief own ethnic group/culture/nation is superior).',
        'Empowerment (Miley, 2011): Way of thinking (concept: ecosystems + strengths, linking personal with political, intersectionality); Way of doing (process: partnership, avoiding paternalism/maternalism, praxis [reflection-action-reflection], conscientization); Way of being (outcome across personal, interpersonal/family, and sociopolitical/agency domains).'
      ],
      bulletsZh: [
        '優勢為本七大信念：內在優勢、成長改變能力、問題外化（反壓迫）、以現有優勢建立新資源、案主自決、正面願景、自我掌控而非修正缺陷；實務語言由「專家治療語言」轉為「促進優勢的專業語言」。',
        '充權三大維度：Personal（個人掌控與勝任感）、Interpersonal（人際互助、影響力與受尊重地位）、Sociopolitical（改變社會政治結構、資源獲取與權力重分配）。三大權力障礙：Power blocks、Powerlessness（無力感）、Victim Blaming（責怪受害者）。',
        'Table 4.1 八種偏見態度：Racism、Sexism、Classism、Heterosexism、Ableism、Ageism、Regionalism（地域主義）、Ethnocentrism（民族中心主義）。',
        'Miley (2011) 充權三面向：Way of thinking（思維方式：將個人困擾連結公共議題、關注交織性）、Way of doing（實踐方式：夥伴協作避免父權/母權式包辦、實踐循環 praxis、意識覺醒 conscientization）、Way of being（存在狀態／成果）。'
      ],
      table: {
        headers: ['1. Intervention level', '2. Target', '3. Intervention method', '4. Aim', '5. Intervention strategy', '6. Action plan', '7. KPI', '8. Evaluation method'],
        rows: [
          ['For example, Micro', 'Marsha', 'Case, group and program', 'Biological - weight deduction; Psychological - self-understanding and emotional management', 'Strength-based by increasing self-understanding & developing strengths in sports; empowerment approach by training on nutrient & recipe design', 'Individual counseling once a week; Pilates or Yoga every night; Balanced diet without McDonald; Nutrient & cooking class', 'Self-acceptance increase; Weight from 65 kg to 60 kg in 3 months; Know how to cook balanced diet meal & do yoga', 'Weight measurement; Pre- and post-test; Focus group']
        ]
      }
    }
  ],

  shortDrills: [
    {
      id: 'm2-sd-01',
      moduleId: 'module2',
      lecture: 'L7',
      category: 'Distinguish',
      tags: ['Must Memorize', 'Common Confusion'],
      isOrderSensitive: false,
      promptEn: 'Distinguish between "Boundaries" and "Hierarchy" (Structural View), and between "Feedback" and "Circular Causality" (Interactional View) in Social Systems Theory.',
      promptZh: '在社會系統理論中，區分結構觀下的「界線（Boundaries）」與「階級（Hierarchy）」，以及互動觀下的「回饋（Feedback）」與「循環因果（Circular Causality）」。',
      hints: [
        'Structural View separates inside/outside vs. power distribution; Interactional View tracks information flow vs. mutual loops.',
        '2 structural terms + 2 interactional terms.',
        'B: i___ vs e___ (closeness) | H: d___ p___ | F: c___ f___ of i___ | CC: m___ i___'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Order the 4 Structural/Interactional concepts matching: (1) inside vs outside, (2) power distribution, (3) information flow for balance/change, (4) mutual influence:',
        items: ['Circular causality', 'Hierarchy', 'Boundaries', 'Feedback'],
        correctOrder: ['Boundaries', 'Hierarchy', 'Feedback', 'Circular causality']
      },
      stage2: {
        promptEn: 'Type the key English defining keywords for Boundaries, Hierarchy, Feedback, and Circular Causality:',
        requiredKeywords: [
          { word: 'distinguish the interior', aliases: ['interior', 'closeness'] },
          { word: 'distributes power', aliases: ['power within the system'] },
          { word: 'continuous flow of information', aliases: ['existing equilibrium', 'new equilibrium'], confusableWith: ['Circular causality'], confusionTip: 'Feedback 強調資訊流動維持或改變平衡；Circular causality 先係人與環境互相影響的循環！' },
          { word: 'mutual influence', aliases: ['humans and environments'] }
        ]
      },
      stage3: {
        promptEn: 'Write the complete definitions distinguishing all four Social Systems Theory terms.',
        questionType: 'Define & Distinguish',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'Under the Structural View: Boundaries distinguish the interior of the system from its environment (reflecting closeness). Hierarchy distributes power within the system.',
          'Under the Interactional View: Feedback provides a continuous flow of information to maintain the existing equilibrium or induce changes towards a new equilibrium. Circular causality refers to the mutual influence between humans and environments.'
        ],
        answerBilingualPairs: [
          { en: 'Boundaries distinguish the interior of the system from its environment (reflecting closeness).', zh: '界線（Boundaries）區分系統內部與外在環境，反映親疏程度。' },
          { en: 'Hierarchy distributes power within the system.', zh: '階級（Hierarchy）分配系統內的權力架構。' },
          { en: 'Feedback provides a continuous flow of information to maintain the existing equilibrium or induce changes towards a new equilibrium.', zh: '回饋（Feedback）提供持續的資訊流動，以維持現有平衡或促成邁向新平衡的改變。' },
          { en: 'Circular causality refers to mutual influence between humans and environments.', zh: '循環因果（Circular causality）指人與環境之間的互相影響。' }
        ],
        keywordsOnly: ['interior from environment', 'closeness', 'distributes power', 'continuous flow of information', 'existing or new equilibrium', 'mutual influence'],
        structureOnly: ['1. Structural: Boundaries vs. Hierarchy', '2. Interactional: Feedback vs. Circular Causality']
      }
    },
    {
      id: 'm2-sd-02',
      moduleId: 'module2',
      lecture: 'L7',
      category: 'Define',
      tags: ['Must Memorize', 'Teacher Emphasis'],
      isOrderSensitive: false,
      promptEn: 'Define "Adaptive Fit (Goodness-of-Fit)" in the Ecosystems Perspective and explain why labels like "dysfunctional" and "maladaptive" do NOT apply.',
      promptZh: '定義生態系統視角中的「適應配對／適切度（Adaptive Fit / Goodness-of-Fit）」，並解釋為何不採用「失功能（dysfunctional）」與「適應不良（maladaptive）」標籤。',
      hints: [
        'Focus on how people and environments evolve together, transactional problems, and removing blame.',
        'Adaptive fit definition + Transactional view + Removing blame.',
        'e___ to f___ resources & demands; r___ b___; t___ in a p___-p___ environment'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Order the logical sequence of Adaptive Fit:',
        items: [
          'Labels like "dysfunctional" or "maladaptive" do not apply',
          'Individuals and systems evolve to fit resources and demands',
          'Problems are viewed as transactional rather than individual deficits (removing blame)'
        ],
        correctOrder: [
          'Individuals and systems evolve to fit resources and demands',
          'Problems are viewed as transactional rather than individual deficits (removing blame)',
          'Labels like "dysfunctional" or "maladaptive" do not apply'
        ]
      },
      stage2: {
        promptEn: 'Type the essential English keywords for Adaptive Fit and why "dysfunctional" is rejected:',
        requiredKeywords: [
          { word: 'fit the resources and demands', aliases: ['resources and demands', 'evolve'] },
          { word: 'removes blame', aliases: ['removes "blame"', 'blame'] },
          { word: 'transactional', aliases: ['problem-producing environment'] },
          { word: 'dysfunctional', aliases: ['maladaptive'] }
        ]
      },
      stage3: {
        promptEn: 'Write the full short-answer explanation of Adaptive Fit and the rejection of "dysfunctional" labels.',
        questionType: 'Define & Explain Why',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'Under Adaptive Fit (Goodness-of-Fit), all individuals and social systems evolve to fit the resources and demands of their worlds. Goodness-of-fit is an adaptive balance between persons and environments.',
          'It removes "blame" by describing problems as transactional—a "fit" in a problem-producing environment—and views so-called dysfunctional behavior as transitory, changeable, and dependent on environmental responsiveness, so labels like "dysfunctional" or "maladaptive" do not apply.'
        ],
        answerBilingualPairs: [
          { en: 'All individuals and social systems evolve to fit the resources and demands of their worlds; goodness-of-fit is an adaptive balance between persons and environments.', zh: '個人與社會系統均會演變以配合世界的資源與要求；適切度指人與環境之間的適應平衡。' },
          { en: 'It removes "blame" by describing problems as transactional—a "fit" in a problem-producing environment—and treats such behavior as transitory and changeable, so "dysfunctional" or "maladaptive" do not apply.', zh: '它把問題視為互動結果（在製造問題的環境中之適應反應）而非個人缺陷，從而消除責難，亦認為所謂失功能行為只是暫時且可改變，故不採用「失功能」或「適應不良」標籤。' }
        ],
        keywordsOnly: ['evolve to fit resources and demands', 'adaptive balance', 'removes blame', 'transactional', 'problem-producing environment', 'transitory and changeable'],
        structureOnly: ['1. Define Adaptive Fit / Goodness-of-Fit', '2. Explain transactional nature & removing blame', '3. Conclude why "dysfunctional/maladaptive" do not apply']
      }
    },
    {
      id: 'm2-sd-03',
      moduleId: 'module2',
      lecture: 'L7',
      category: 'List',
      tags: ['Must Memorize'],
      isOrderSensitive: false,
      promptEn: 'State the FIVE dimensions of the Biopsychosocial View in Social Systems Theory and briefly define "Wholeness" and "Equilibrium".',
      promptZh: '寫出社會系統理論生理心理社會觀的「五大維度」，並簡述「整體性（Wholeness）」與「平衡狀態（Equilibrium）」。',
      hints: [
        'Don\'t forget the 4th and 5th dimensions beyond bio-psycho-social!',
        '5 dimensions + Wholeness + Equilibrium.',
        'B___, P___, S___, C___, S___ | Wholeness: a___ c___ in o___ p___'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Arrange the 5 Biopsychosocial View human qualities in standard order:',
        items: ['Cultural', 'Psychological', 'Spiritual', 'Biological', 'Social'],
        correctOrder: ['Biological', 'Psychological', 'Social', 'Cultural', 'Spiritual']
      },
      stage2: {
        promptEn: 'Type all 5 dimensions plus Wholeness and Equilibrium keywords:',
        requiredKeywords: [
          { word: 'Biological' },
          { word: 'Psychological' },
          { word: 'Social' },
          { word: 'Cultural' },
          { word: 'Spiritual' },
          { word: 'other parts of the system', aliases: ['Wholeness'] },
          { word: 'maintain balance', aliases: ['Equilibrium', 'status quo'] }
        ]
      },
      stage3: {
        promptEn: 'Write the full answer listing the 5 dimensions and defining Wholeness & Equilibrium.',
        questionType: 'List & Define',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'The five human qualities across all social systems under the Biopsychosocial View are: (1) Biological, (2) Psychological, (3) Social, (4) Cultural, and (5) Spiritual.',
          'Wholeness means a change in one part will activate changes in other parts of the system.',
          'Equilibrium means interacting to maintain balance, either preserving the status quo or establishing a new balance.'
        ],
        answerBilingualPairs: [
          { en: 'Five qualities: Biological, Psychological, Social, Cultural, and Spiritual.', zh: '五大特質：生理（Biological）、心理（Psychological）、社會（Social）、文化（Cultural）及靈性（Spiritual）。' },
          { en: 'Wholeness: A change in one part activates changes in other parts of the system.', zh: '整體性：系統任何一部分的改變都會引發其他部分的連鎖改變。' },
          { en: 'Equilibrium: Interacting to maintain balance (either status quo or a new balance).', zh: '平衡狀態：透過互動維持現狀或建立新平衡。' }
        ],
        keywordsOnly: ['Biological', 'Psychological', 'Social', 'Cultural', 'Spiritual', 'activate changes in other parts', 'maintain balance'],
        structureOnly: ['1. List 5 Biopsychosocial dimensions', '2. Define Wholeness', '3. Define Equilibrium']
      }
    },
    {
      id: 'm2-sd-04',
      moduleId: 'module2',
      lecture: 'L8',
      category: 'Distinguish',
      tags: ['Must Memorize', 'Common Confusion', 'Long Q Core'],
      isOrderSensitive: false,
      promptEn: 'Define Generalist Social Work Practice and distinguish among Micro, Mezzo, and Macro levels of practice.',
      promptZh: '定義「全才社會工作實務（Generalist Practice）」，並區分微觀（Micro）、中觀（Mezzo）及宏觀（Macro）三個實務層面。',
      hints: [
        'Pay special attention to how Mezzo is defined in terms of intimacy and immediate interface.',
        'Definition + Micro vs. Mezzo vs. Macro.',
        'Micro: d___ p___ | Mezzo: i___ r___, i___ s___ | Macro: s___ p___ & c___ o___'
      ],
      stage1: {
        type: 'order',
        promptEn: 'Order the practice levels from smallest focal unit to broadest social system (plus profession):',
        items: ['Macro level', 'Micro level', 'Social Work Profession Interventions', 'Mezzo level'],
        correctOrder: ['Micro level', 'Mezzo level', 'Macro level', 'Social Work Profession Interventions']
      },
      stage2: {
        promptEn: 'Type key English terms for Generalist Practice and Micro/Mezzo/Macro levels:',
        requiredKeywords: [
          { word: 'systems of all sizes', aliases: ['micro, mezzo, or macro'] },
          { word: 'individuals, couples, families', aliases: ['small groups', 'Direct practice'] },
          { word: 'immediate systems', aliases: ['peer groups', 'classrooms', 'Interpersonal relations'], confusableWith: ['Micro'], confusionTip: 'Micro 聚焦個人／伴侶／家庭直接實務；Mezzo 聚焦親密程度介乎家庭與組織之間的直接互動系統（如朋輩、課室、機構）！' },
          { word: 'social planning', aliases: ['community organization', 'change agents'] }
        ]
      },
      stage3: {
        promptEn: 'Write the full definition of Generalist Practice and distinguish Micro, Mezzo, and Macro levels.',
        questionType: 'Define & Distinguish',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'Generalist Practice means being able to respond to human need through micro, mezzo, or macro practice methods, addressing needs expressed by systems of all sizes (individuals, families, groups, organizations, and communities).',
          'Micro level is direct practice (not limited to face-to-face) focusing on individuals, couples, families, and small groups.',
          'Mezzo level focuses on interpersonal relations (with intimacy less than family but more than organizations) and the interface where individuals meet immediate systems—such as peer groups, classrooms, formal groups, and organizations.',
          'Macro level involves social planning and community organization, where social workers act as change agents developing community action systems, program planning, administration, and evaluation.'
        ],
        answerBilingualPairs: [
          { en: 'Generalist Practice responds to human need through micro, mezzo, or macro methods across systems of all sizes.', zh: '全才實務能運用微觀、中觀或宏觀方法回應不同規模系統所表達的人類需要。' },
          { en: 'Micro level: Direct practice focusing on individuals, couples, families, and small groups.', zh: '微觀層面：聚焦個人、伴侶、家庭及小組的直接實務。' },
          { en: 'Mezzo level: Interpersonal relations (intimacy between family and organizations) and immediate systems like peer groups, classrooms, formal groups, and organizations.', zh: '中觀層面：聚焦親密程度介乎家庭與組織之間的人際關係及直接影響案主的系統（朋輩、課室、正式群體及機構）。' },
          { en: 'Macro level: Social planning, community organization, program planning, and acting as change agents across communities and societies.', zh: '宏觀層面：社會規劃、社區組織、計劃推展及擔任社區與社會層面的變革推動者。' }
        ],
        keywordsOnly: ['systems of all sizes', 'Direct practice', 'interpersonal relations', 'immediate systems', 'social planning', 'community organization', 'change agents'],
        structureOnly: ['1. Define Generalist Practice', '2. Define Micro', '3. Define Mezzo', '4. Define Macro']
      }
    },
    {
      id: 'm2-sd-05',
      moduleId: 'module2',
      lecture: 'L8',
      category: 'List',
      tags: ['Must Memorize', 'Exact Order', 'Long Q Core', 'Teacher Emphasis'],
      isOrderSensitive: true,
      promptEn: 'List the FIVE questions of the Five-Point Schema (Miley et al., 2016 / O\'Melia, 1991) in exact order, and explain the two required elements when answering Question 3.',
      promptZh: '按準確次序寫出「五點評估架構（Five-Point Schema）」的五條問題，並說明回答第 3 題時必須拆分的兩個部分。',
      hints: [
        'Focal → Inside → Outside → Connect → Time!',
        '5 exact questions + 2 parts of Q3 (Current situation & Resources + closed systems).',
        '1. f___ s___? 2. i___? 3. o___? (1. c___ s___ 2. r___) 4. c___? 5. t___?'
      ],
      stage1: {
        type: 'order',
        promptEn: 'Click to order the Five-Point Schema questions in EXACT sequence (1 to 5):',
        items: [
          'How does the system move through time?',
          'What\'s outside the system?',
          'What\'s the focal system?',
          'How do the inside and outside connect?',
          'What\'s inside the system?'
        ],
        correctOrder: [
          'What\'s the focal system?',
          'What\'s inside the system?',
          'What\'s outside the system?',
          'How do the inside and outside connect?',
          'How does the system move through time?'
        ]
      },
      stage2: {
        promptEn: 'Type all 5 questions (or core words) plus Current situation, Resources, and closed systems:',
        requiredKeywords: [
          { word: 'focal system' },
          { word: 'inside the system' },
          { word: 'outside the system' },
          { word: 'connect', aliases: ['inside and outside connect'] },
          { word: 'through time', aliases: ['move through time'] },
          { word: 'Current situation', aliases: ['situation'] },
          { word: 'Resources', aliases: ['resource'] },
          { word: 'closed systems', aliases: ['closed system'] }
        ]
      },
      stage3: {
        promptEn: 'Write the full Five-Point Schema (1 to 5) and explain how to answer Question 3 in an exam.',
        questionType: 'Exact Order & Exam Rule',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'Five-Point Schema: (1) What\'s the focal system? (2) What\'s inside the system? (3) What\'s outside the system? (4) How do the inside and outside connect? (5) How does the system move through time? (Remark: any system can be identified as focal system depending on assessment.)',
          'When answering Question 3 ("What\'s outside the system?"), each external system must be analyzed across TWO parts: (1) Current situation (what is happening now) and (2) Resources (available resources it can offer), while noting whether networks among systems are closed systems lacking mutual interaction and feedback.'
        ],
        answerBilingualPairs: [
          { en: '(1) What\'s the focal system? (2) What\'s inside the system? (3) What\'s outside the system? (4) How do the inside and outside connect? (5) How does the system move through time?', zh: '(1) 焦點系統是什麼？(2) 系統內部發生什麼？(3) 系統外部有什麼？(4) 內外如何連結？(5) 系統如何隨時間演變？' },
          { en: 'For Question 3, analyze each external system under (1) Current situation and (2) Resources, and note closed systems lacking mutual interaction and feedback.', zh: '回答第 3 題必須分「1. 現況（Current situation）」與「2. 可用資源（Resources）」列寫，並點出缺乏互動回饋的封閉系統（closed systems）。' }
        ],
        keywordsOnly: ['focal system', 'inside the system', 'outside the system', 'Current situation', 'Resources', 'closed systems', 'connect', 'move through time'],
        structureOnly: ['1. List Questions 1 to 5 in exact order', '2. Explain Question 3 split (Current situation + Resources + closed systems)']
      }
    },
    {
      id: 'm2-sd-06',
      moduleId: 'module2',
      lecture: 'L8',
      category: 'Define',
      tags: ['Must Memorize', 'Long Q Core'],
      isOrderSensitive: false,
      promptEn: 'State the THREE dimensions of Empowerment, define "Power blocks", "Powerlessness", and "Victim Blaming", and explain Miley\'s (2011) three aspects of Empowerment-Based Practice.',
      promptZh: '寫出充權的「三大維度」，定義「權力障礙」、「無力感」與「責怪受害者」，並說明 Miley (2011) 充權實務的三個面向（Thinking / Doing / Being）。',
      hints: [
        'Three levels of power + three barriers + Way of thinking / doing / being.',
        '3 dimensions + 3 blocks + 3 ways.',
        'P___, I___, S___ | P___ b___, P___, V___ B___ | W___ of t___, d___, b___'
      ],
      stage1: {
        type: 'order',
        promptEn: 'Order the 3 Empowerment Dimensions from self to structural level:',
        items: ['Sociopolitical dimension', 'Personal dimension', 'Interpersonal dimension'],
        correctOrder: ['Personal dimension', 'Interpersonal dimension', 'Sociopolitical dimension']
      },
      stage2: {
        promptEn: 'Type the key English terms for Empowerment dimensions, power blocks, and Miley\'s 3 ways:',
        requiredKeywords: [
          { word: 'Personal', aliases: ['Personal dimension'] },
          { word: 'Interpersonal', aliases: ['Interpersonal dimension'] },
          { word: 'Sociopolitical', aliases: ['Sociopolitical dimension'] },
          { word: 'Power blocks' },
          { word: 'Powerlessness' },
          { word: 'Victim Blaming', aliases: ['Victim blaming'] },
          { word: 'Way of thinking', aliases: ['as a concept', 'linking personal with political'] },
          { word: 'Way of doing', aliases: ['as a process', 'praxis', 'conscientization'] },
          { word: 'Way of being', aliases: ['as an outcome'] }
        ]
      },
      stage3: {
        promptEn: 'Write the complete explanation of Empowerment dimensions, blocks, and Miley\'s (2011) three aspects.',
        questionType: 'Define & List',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'Three Dimensions of Empowerment: (1) Personal dimension (subjective sense of competence, mastery, strength, control); (2) Interpersonal dimension (ability to influence others, interdependence, support, respected status); (3) Sociopolitical dimension (relationships with social/political structures, increasing access to/control of resources and reallocating power).',
          'Blocks to Sociopolitical Power: Power blocks deny access to resources, weaken education, and deny valued social roles. Powerlessness is multidimensional depletion of resources suppressing less powerful groups\' beliefs in their capacities (causing self-blame, distrust, alienation, vulnerability, disenfranchisement). Victim Blaming labels victims as inferior/defective/unfit, causing internalized stigma, low self-esteem, and despair.',
          'Miley (2011) Empowerment-Based Practice: (1) As a concept (Way of thinking): combines ecosystems & strengths, links personal with political, addresses intersectionality; (2) As a process (Way of doing): partnership avoiding paternalism/maternalism, uses praxis (reflection-action-reflection) and conscientization; (3) As an outcome (Way of being): transformation across personal, interpersonal/family, and sociopolitical/agency domains.'
        ],
        answerBilingualPairs: [
          { en: '3 Dimensions: Personal (competence, mastery, control), Interpersonal (interdependence, support, influencing others), Sociopolitical (access/control of resources & power reallocation).', zh: '三大維度：個人（勝任感與掌控感）、人際（相互依存與影響力）、社會政治（改變結構與重分配權力）。' },
          { en: 'Blocks: Power blocks deny resources/roles; Powerlessness suppresses confidence causing alienation; Victim blaming labels victims inferior so they internalize shame.', zh: '三大障礙：權力障礙剝奪資源角色；無力感壓抑能力信念；責怪受害者令當事人內化羞愧與絕望。' },
          { en: 'Miley (2011): Way of thinking (concept: linking personal with political, intersectionality); Way of doing (process: partnership, praxis, conscientization); Way of being (outcome across 3 domains).', zh: 'Miley (2011)：思維方式（個人連結公共議題與交織性）、實踐方式（夥伴關係、實踐循環 praxis 與意識覺醒）、存在狀態（三大領域轉變）。' }
        ],
        keywordsOnly: ['Personal', 'Interpersonal', 'Sociopolitical', 'Power blocks', 'Powerlessness', 'Victim Blaming', 'linking personal with political', 'praxis', 'conscientization', 'Way of thinking/doing/being'],
        structureOnly: ['1. 3 Dimensions', '2. 3 Blocks (Power blocks, Powerlessness, Victim Blaming)', '3. Miley (2011) Thinking / Doing / Being']
      }
    },
    {
      id: 'm2-sd-07',
      moduleId: 'module2',
      lecture: 'L8',
      category: 'Short Case',
      tags: ['Long Q Core', 'Common Confusion'],
      isOrderSensitive: false,
      promptEn: 'Short Case Identification: Identify the TWO Table 4.1 prejudicial attitudes AND the TWO system/empowerment concepts illustrated below, citing exact case evidence.',
      promptZh: '短案例辨認：指出案例中的兩個 Table 4.1 偏見態度及兩個系統／充權概念，並寫出案例證據。',
      caseSnippetEn: 'Uncle Man (68) and his wheelchair-using daughter Amy are rejected by employers who say older staff are "slow" and offices are "inconvenient for disabled staff." Around them, neighbors mock them as "lazy and unfit," making Amy feel ashamed. Whenever her father yells at her for failing interviews, Amy locks herself in her room, which makes her father even angrier.',
      caseSnippetZh: '68歲的文叔及其坐輪椅的女兒 Amy 求職時，僱主嫌長者「慢」及稱辦公室「對殘疾員工不便」。鄰居嘲笑他們「懶惰、不勝任」，令 Amy 內化羞愧。每當父親因見工失敗怒罵她時，Amy 便反鎖房門，令父親更加憤怒。',
      hints: [
        'Look at the two Table 4.1 attitudes (age + disability) + internalized blame + mutual loop.',
        '2 Prejudicial attitudes + Victim Blaming + Circular Causality (all with evidence).',
        'A___, A___, V___ B___, C___ C___'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Select and order the 4 concepts demonstrated in the scenario:',
        items: ['Circular causality', 'Ableism', 'Victim blaming', 'Ageism'],
        correctOrder: ['Ageism', 'Ableism', 'Victim blaming', 'Circular causality']
      },
      stage2: {
        promptEn: 'Type all 4 concepts AND case evidence keywords:',
        requiredKeywords: [
          { word: 'Ageism', aliases: ['age', 'slow'] },
          { word: 'Ableism', aliases: ['disability', 'wheelchair', 'inconvenient'] },
          { word: 'Victim blaming', aliases: ['lazy and unfit', 'ashamed'] },
          { word: 'Circular causality', aliases: ['yells', 'locks herself', 'mutual'] }
        ]
      },
      stage3: {
        promptEn: 'Write the complete short-case answer identifying all 4 concepts with explicit case evidence.',
        questionType: 'Short Case (Concept + Evidence)',
        mustIncludeEvidence: true,
        answerEnglishOnly: [
          '1. Ageism (Table 4.1): Negative stereotyping based on age — Evidence: employers rejecting Uncle Man (68) as "slow."',
          '2. Ableism (Table 4.1): Unequal regard for persons with physical/mental disability — Evidence: employers rejecting Amy (wheelchair user) claiming offices are "inconvenient for disabled staff."',
          '3. Victim Blaming (Block to Sociopolitical Power): Labeling victims as inferior/unfit so they assimilate stigma — Evidence: neighbors mocking them as "lazy and unfit," causing Amy to feel ashamed.',
          '4. Circular Causality (Interactional View): Mutual influence loop — Evidence: father yelling makes Amy lock herself in her room, which makes father even angrier.'
        ],
        answerBilingualPairs: [
          { en: '1. Ageism — Evidence: employers rejecting Uncle Man (68) as "slow".', zh: '1. 年齡歧視（Ageism）— 證據：僱主因年齡嫌 68 歲文叔「慢」。' },
          { en: '2. Ableism — Evidence: rejecting Amy (wheelchair user) due to "inconvenient" office.', zh: '2. 能力歧視（Ableism）— 證據：因輪椅設施不便拒聘 Amy。' },
          { en: '3. Victim Blaming — Evidence: neighbors labeling them "lazy and unfit" causing Amy to internalize shame.', zh: '3. 責怪受害者（Victim Blaming）— 證據：鄰居嘲笑「懶惰、不勝任」令 Amy 感到羞愧。' },
          { en: '4. Circular Causality — Evidence: yelling → locking in room → angrier father loop.', zh: '4. 循環因果（Circular Causality）— 證據：父親怒罵與 Amy 反鎖房門互相強化。' }
        ],
        keywordsOnly: ['Ageism', 'Ableism', 'Victim Blaming', 'Circular Causality', 'Evidence quoted'],
        structureOnly: ['Point 1–2: Table 4.1 Attitudes + Evidence', 'Point 3: Victim Blaming + Evidence', 'Point 4: Circular Causality + Evidence']
      }
    }
  ],

  longCases: [
    {
      id: 'm2-lc-s1-student',
      builderType: 'B',
      titleEn: 'Case B1: S1 Mainland New Arrival Student (Slide Case) — Ecomap, Five-Point Schema & T5 Plan',
      titleZh: '長題 B1：中一內地新來港適應困難學生（講義與 Slide 原題：同心圓 Ecomap＋五點評估＋T5 八欄介入表）',
      lectures: 'L7 & L8',
      scenarioEn:
        'A Secondary 1 (S1) student who arrived in Hong Kong from Mainland China in Primary 6 experiences great difficulty coping with secondary school. Entering adolescence, he lacks problem-solving skills, feels worried and scared of the new school environment, cannot make friends or cope with study requirements, and does not speak Cantonese. Outside him: his parents overlook his coping needs (though they can show care and physical support); teachers overlook his difficulties and do not communicate with his parents (though teachers can mobilize class cohesion and offer study help); classmates do not notice him in class (though they can befriend him and help with study); and the school social worker has received no referral and carries many cases (though able to provide counseling and programs). The networks among these systems are closed systems that do not interact or provide mutual feedback.',
      scenarioZh:
        '一名小六才從內地來港的中一男生在升中後出現嚴重適應困難。他正值青春期，缺乏解難能力，對新校園感到擔憂害怕，未能結交朋友及應付學業，且不懂廣東話。外部系統方面：父母忽略兒子的適應需要（資源：可給予關懷與物質支援）；老師未察覺其困難亦無與家長溝通（資源：可凝聚班級建立支援網及提供學習協助）；同學在課堂上未有留意他（資源：可交友及協助學習）；駐校社工尚未收到老師轉介且個案繁重（資源：可提供個案輔導及活動）。各系統間屬封閉系統（closed systems），缺乏互動與回饋。',
      questionPromptEn:
        'Construct a three-layer concentric Ecomap, complete the Five-Point Schema assessment (splitting "What\'s outside the system?" into 1. Current situation and 2. Resources, noting closed systems), and design a multi-level T5 8-column intervention plan.',
      questionPromptZh:
        '建立三層同心圓生態圖（Ecomap），完成「五點評估架構」（第 3 題必須分列「現況」與「資源」並指出封閉系統），並設計完整 T5 八欄多層面介入計劃表。',
      defaultEcomap: {
        micro: 'Biological: Adolescence | Psychological: Lacks problem-solving skills, worried/scared | Social: Cannot make friends, struggles with study | Cultural: Mainland arrival since P6, non-Cantonese speaking',
        mezzo: 'Parents (overlook coping needs), Secondary school teachers (no communication with parents), Classmates (do not notice him), Stationed school social worker (no referral, high caseload)',
        macro: 'Education Bureau (curriculum/bilingual integration policy), Health Care Systems (Hospital Authority / Department of Health)'
      },
      defaultT5ExampleNote: '提示：可參照 Slide 8 Marsha 範例結構，設計 Micro（個人優勢／解難與情緒）、Mezzo（親子溝通／班級朋輩與師生溝通）及 Macro（全校兩文三語共融文化）各列計劃！',
      rubricChecklist: [
        { id: 'b1-1', labelEn: 'Concentric Ecomap clearly shows Focal system/Micro (Biopsychosocial + Cultural) → Mezzo (Parents, School/Teachers/Classmates, NGO/School SW) → Macro (Education Bureau, Health Care Systems)', labelZh: '同心圓 Ecomap 準確標示焦點系統（生理心理社會文化）→ 中觀 → 宏觀三層系統', maxMarks: 5 },
        { id: 'b1-2', labelEn: 'Five-Point Schema Q1–Q2 clearly analyze S1 student & all Biopsychosocial + Cultural dimensions without blaming ("Adaptive Fit")', labelZh: '五點評估 Q1–Q2 準確拆解焦點系統與生理/心理/社會/文化維度（並體現無責難）', maxMarks: 4 },
        { id: 'b1-3', labelEn: 'Five-Point Schema Q3 explicitly splits EACH external system into (1) Current situation and (2) Resources, and points out closed systems lacking mutual feedback', labelZh: 'Q3 明確分列每個外在系統嘅「1. 現況」與「2. 資源」，並點出封閉系統缺乏互動回饋', maxMarks: 5 },
        { id: 'b1-4', labelEn: 'Five-Point Schema Q4–Q5 explain inside-outside connection strategies & KPI tracking across time', labelZh: 'Q4–Q5 說明內外連結方案與隨時間推移的 KPI 追蹤檢討', maxMarks: 3 },
        { id: 'b1-5', labelEn: 'T5 8-Column Intervention Plan includes all 8 columns (Level, Target, Method, Aim [Bio/Psycho/Social], Strategy, Concrete Action Plan, Measurable KPI, Evaluation Method)', labelZh: 'T5 八欄介入表欄目完整，Action Plan 具體（有次數/對象/方式）且 KPI 可量度', maxMarks: 8 }
      ],
      aiPromptRubric:
        'Marking Criteria (25 marks): (1) Concentric Ecomap (Micro Biopsychosocial+Cultural -> Mezzo Family/School/SW -> Macro EDB/Health Care Systems) [5]; (2) Five-Point Schema Q1-Q2 + Adaptive Fit non-blaming [4]; (3) Q3 External Systems MUST separate Current Situation vs Resources for Parents, Teachers, Classmates, School SW + note closed systems lacking mutual interaction/feedback [5]; (4) Q4-Q5 Connections & Time evolution [3]; (5) T5 8-Column Table (Intervention level, Target, Intervention method, Aim by Bio/Psycho/Social, Intervention strategy [Strengths/Empowerment/Ecosystems], Specific Action Plan with frequency/scope, Measurable KPI, Evaluation method) [8].',
      modelAnswer: {
        englishOnly: [
          '1. Concentric Ecomap: Inner (Focal system / Micro): S1 client — Biological (adolescence), Psychological (lacks problem-solving, worried/scared), Social (no friends, study stress), Cultural (P6 arrival, no Cantonese). Middle (Mezzo): Family (parents/siblings), Secondary school (teachers/classmates), NGO & stationed school social worker, neighbors. Outer (Macro): Education Bureau, Health Care Systems (HA, DH).',
          '2. Five-Point Schema: Q1 Focal system = S1 student (individual, micro). Q2 Inside = Bio (adolescence), Psycho (lacks problem-solving, worried), Social (isolated, study difficulty), Cultural (no Cantonese). Q3 Outside = Parents [Current: overlook coping needs; Resources: care & physical support]; Teachers [Current: overlook difficulties & no parent contact; Resources: mobilize class cohesion, study help]; Classmates [Current: overlook client; Resources: friendship, study help]; School SW [Current: no referral & high caseload; Resources: counseling & programs] — all operate as closed systems lacking mutual interaction and feedback. Q4 Connections = Strengthen parent-child communication, teacher cultural sensitivity training, school-wide bilingual/trilingual inclusion, proactive SW outreach. Q5 Through time = Track KPIs on emotional coping, parent-child bond, teacher strategies, and peer inclusion.',
          '3. T5 8-Column Plan: (Row 1 Micro) Target: S1 student | Method: Case & group | Aim: Psycho/Social — build problem-solving & Cantonese confidence | Strategy: Strengths-based (build on past P6 resilience) & Empowerment | Action: Weekly 45-min individual counseling for 6 weeks + bilingual buddy workshop twice a week | KPI: Student initiates 2+ peer interactions/week & anxiety score drops | Evaluation: Pre/post coping scale & counseling log. (Row 2 Mezzo) Target: Parents, teachers & classmates | Method: Family conference, peer group & teacher consultation | Aim: Social/Cultural — open closed systems | Strategy: Ecosystems perspective (responsive environment) | Action: Monthly parent-teacher meeting + 4-session class inclusion program | KPI: Bi-weekly teacher-parent feedback loop established & student joins 1 study group | Evaluation: Attendance log & focus group. (Row 3 Macro) Target: School system | Method: School-wide program & policy advocacy | Aim: Cultural/Social — institutional inclusion | Strategy: Anti-oppression & Empowerment (de-individualization) | Action: Propose school-wide peer mentor & Cantonese/Putonghua inclusion policy to EDB/school management | KPI: Formal newcomer integration protocol adopted next term | Evaluation: Policy review & survey.'
        ],
        bilingualPairs: [
          {
            headingEn: '1. Concentric Ecomap & Five-Point Schema (Q1–Q5)',
            headingZh: '同心圓生態圖及五點評估架構（Q1–Q5）',
            points: [
              { en: 'Ecomap Concentric Layers: Micro/Focal (Bio/Psycho/Social/Cultural) → Mezzo (Parents, Teachers/Classmates, NGO/School SW, Neighbors) → Macro (Education Bureau, Health Care Systems HA/DH).', zh: '同心圓三層：微觀焦點（生理心理社會文化）→ 中觀（父母、師生同學、NGO／駐校社工、鄰居）→ 宏觀（教育局、醫管局／衛生署醫療系統）。' },
              { en: 'Q1–Q2 (Focal & Inside): S1 student; Bio (adolescence), Psycho (lacks problem-solving, scared), Social (isolated, study stress), Cultural (P6 arrival, non-Cantonese).', zh: 'Q1–Q2：中一新生；生理（青春期）、心理（欠解難能力與恐懼）、社會（交友與學業困難）、文化（不懂廣東話）。' },
              { en: 'Q3 (Outside — 1. Current Situation & 2. Resources): Parents (overlook needs / care & physical support); Teachers (no parent contact / class cohesion & study help); Classmates (do not notice him / friendship & study help); School SW (no referral, heavy caseload / counseling & programs) — closed systems lacking mutual feedback.', zh: 'Q3（外部系統必分現況與資源）：父母、老師、同學、駐校社工各自存在現況盲點與潛在資源，且彼此屬缺乏回饋的「封閉系統（closed systems）」。' },
              { en: 'Q4–Q5 (Connections & Time): Open communication channels, teacher cultural training, bilingual inclusion, proactive SW outreach; track KPIs over time.', zh: 'Q4–Q5：打通親子與家校溝通、培訓教師文化敏感度、全校語言共融，並訂立 KPI 隨時間追蹤演變。' }
            ]
          },
          {
            headingEn: '2. T5 8-Column Intervention Plan (Micro / Mezzo / Macro)',
            headingZh: 'T5 八欄多層面介入計劃表',
            points: [
              { en: 'Micro (S1 Student — Case & Group): Aim (Psycho/Social: confidence & coping); Strategy (Strengths-based + Empowerment); Action (Weekly 45-min counseling + twice-weekly Cantonese buddy group); KPI (Anxiety score drops & 2+ peer talks/week); Eval (Pre/post scale).', zh: '微觀層面（個案＋小組）：建立解難與廣東話信心；運用優勢為本與充權；每週 45 分鐘個別輔導加每週兩次共融小組；以焦慮量表前後測評估。' },
              { en: 'Mezzo (Parents/Teachers/Class — Family/Group/Consultation): Aim (Social/Cultural: open closed systems); Strategy (Ecosystems nurturing environment); Action (Monthly parent-teacher conference + 4-week class cohesion workshops); KPI (Parent-teacher feedback loop & student joins study group); Eval (Logs & focus group).', zh: '中觀層面（家庭／班級／諮詢）：打破封閉系統建立家校聯絡網及班級共融小組，透過記錄表及焦點小組評估。' },
              { en: 'Macro (School Policy / System — Program & Advocacy): Aim (Cultural: school-wide inclusive policy); Strategy (Anti-oppression & Equality ≠ Uniformity); Action: Submit newcomer orientation & bilingual support proposal to school board/EDB resources; KPI (Protocol adopted next semester); Eval (Document review & newcomer survey).', zh: '宏觀層面（全校與教育資源）：倡導兩文三語共融機制與新生適應指引，檢視政策採納及新生問卷回饋。' }
            ]
          }
        ],
        keywordsOnly: ['Concentric Ecomap', 'Biopsychosocial + Cultural', 'Current situation vs. Resources', 'Closed systems', 'Adaptive fit', 'Micro/Mezzo/Macro', 'T5 8 Columns', 'Measurable KPIs', 'Pre- and post-test'],
        structureOnly: ['1. Draw/Outline 3-Layer Concentric Ecomap', '2. Five-Point Schema Q1–Q5 (split Q3 Situation/Resources + closed systems)', '3. T5 8-Column Intervention Plan (Micro, Mezzo, Macro rows)']
      }
    },
    {
      id: 'm2-lc-priya',
      builderType: 'B',
      titleEn: 'Case B2: Priya (South Asian Single Mother) — Discrimination, Power Blocks & T5 Multi-Level Plan',
      titleZh: '長題 B2：南亞裔單親媽媽 Priya 遭租屋歧視與失業（L6 反壓迫＋L7–L8 生態評估與 T5 介入表）',
      lectures: 'L6, L7 & L8',
      scenarioEn:
        'Priya, a South Asian single mother in Hong Kong raising a 6-year-old child alone while speaking multiple South Asian languages and basic English, recently lost her cleaning job and faces repeated rejection when renting an apartment because landlords reject her once they hear her accent. Neighbors and acquaintances hint ethnic minorities are "unreliable," leaving Priya feeling ashamed, believing she is "not good enough," and withdrawing from job-seeking. She knows little about anti-discrimination complaint mechanisms or ethnic minority support centers.',
      scenarioZh:
        '在港獨力照顧6歲子女、懂得多種南亞語言及基本英語的南亞裔單親媽媽 Priya 最近失去清潔工作，並在租屋時屢次因口音被業主拒絕。身邊有人暗示少數族裔「不可靠」，令 Priya 深感羞愧、自覺「不夠好」並停止求職。她對香港反歧視申訴途徑及少數族裔支援中心所知甚少。',
      questionPromptEn:
        'Construct Priya\'s Ecomap, complete the Five-Point Schema analyzing Oppression, Table 4.1 prejudicial attitudes, Power Blocks, Victim Blaming, and Adaptive Fit, and build a T5 8-column Generalist Intervention Plan across Micro, Mezzo, and Macro levels.',
      questionPromptZh:
        '建構 Priya 的同心圓 Ecomap，運用五點評估架構整合壓迫、Table 4.1 偏見態度、權力障礙、責怪受害者及適應配對進行評估，並設計涵蓋微、中、宏三層面的 T5 八欄介入計劃表。',
      defaultEcomap: {
        micro: 'Biological: Adult mother | Psychological: Internalized shame, powerlessness | Social: Single mother, isolated, unemployed | Cultural: South Asian heritage, multilingual, accent barriers',
        mezzo: '6-year-old child, landlords (rejecting accent), neighbors, local NGO / ethnic minority women\'s mutual-aid group',
        macro: 'Equal Opportunities Commission (EOC), Racial Discrimination Ordinances / housing & labor market policies, vocational retraining schemes'
      },
      defaultT5ExampleNote: '記得 Micro 要寫問題外化與肯定多語言／育兒優勢；Mezzo 要寫少數族裔婦女互助小組（Conscientization）；Macro 要寫平機會 EOC 申訴及反種族歧視倡議！',
      rubricChecklist: [
        { id: 'b2-1', labelEn: 'Ecomap maps Micro (multilingual strength, shame) → Mezzo (child, landlords, NGO/mutual-aid group) → Macro (EOC, anti-discrimination & housing policies)', labelZh: 'Ecomap 準確涵蓋微觀、中觀及宏觀系統', maxMarks: 5 },
        { id: 'b2-2', labelEn: 'Identified Table 4.1 racism & ethnocentrism as power blocks + internalized victim blaming & powerlessness (NOT personal deficit — Adaptive Fit)', labelZh: '指出 Table 4.1 種族歧視／民族中心主義權力障礙，及責怪受害者與無力感（不責難案主）', maxMarks: 6 },
        { id: 'b2-3', labelEn: 'Five-Point Schema Q3 explicitly separates Current situation vs. Resources + closed systems', labelZh: '五點評估 Q3 分列外在系統現況與資源，並指出封閉系統', maxMarks: 5 },
        { id: 'b2-4', labelEn: 'T5 8-Column Plan covers Micro (externalization, strengths, retraining), Mezzo (mutual-aid group, conscientization), and Macro (EOC complaint, policy advocacy) with specific Actions, KPIs & Evaluation', labelZh: 'T5 八欄表涵蓋微中宏介入（外化／互助覺醒／平機會倡議），行動與指標具體可量度', maxMarks: 9 }
      ],
      aiPromptRubric:
        'Marking Criteria (25 marks): (1) Concentric Ecomap [5]; (2) Assessment integrating Racism & Ethnocentrism (Table 4.1), Power blocks, Powerlessness, Victim Blaming, Adaptive Fit [6]; (3) Five-Point Schema Q1-Q5 with Q3 Current situation vs Resources + closed systems [5]; (4) T5 8-Column Plan across Micro (externalization, strength-promoting language, multilingual & single-parent resilience, vocational/transitional housing), Mezzo (partnership avoiding paternalism/maternalism, ethnic minority mothers mutual-aid group, conscientization), Macro (social justice, EOC complaint support, housing market anti-racism advocacy) with concrete Actions, KPIs & Evaluation methods [9].',
      modelAnswer: {
        englishOnly: [
          '1. Assessment (Ecosystems, Five-Point Schema & Anti-Oppression): Focal system = Priya (Micro: Bio adult mother; Psycho internalized shame/powerlessness; Social isolated unemployed single parent; Cultural South Asian multilingual, accent discrimination). Outside (Current situation vs. Resources): Landlords [Current: reject due to accent — Racism & Ethnocentrism power blocks; Resources: fair rental compliance]; Neighbors [Current: label minorities unreliable — Victim Blaming; Resources: community solidarity]; NGOs/Ethnic Minority Centres [Current: unlinked closed system; Resources: retraining, housing & peer groups]; EOC [Current: unused; Resources: statutory anti-discrimination enforcement]. Under Adaptive Fit & De-individualization, Priya\'s job-search withdrawal is a response to a discriminatory environment, not personal inadequacy.',
          '2. T5 8-Column Multi-Level Plan: (Micro — Case) Aim: Psycho/Social — externalize blame & rebuild self-mastery | Strategy: Strengths-Based & Personal Empowerment (affirming single-mother resilience & multilingualism) | Action: Bi-weekly strengths counseling for 8 weeks + assist application to transitional housing & vocational retraining | KPI: Priya identifies 3 personal strengths & completes retraining enrollment within 2 months | Eval: Self-esteem pre/post-test & intake records. (Mezzo — Group) Aim: Social — reduce isolation & gain interpersonal power | Strategy: Partnership (working with, avoiding paternalism/maternalism) & Conscientization | Action: Link Priya to weekly 90-min ethnic minority mothers\' mutual-aid group | KPI: Attends 6+ sessions & links personal housing hurdle to structural issues | Eval: Group attendance & focus group. (Macro — Community/Policy) Aim: Sociopolitical — remove power blocks | Strategy: Anti-oppression & Sociopolitical Empowerment | Action: Support Priya (if willing) to file EOC complaint + co-organize multicultural rental fairness campaign | KPI: Formal complaint submitted / 2 policy dialogues held within 6 months | Eval: Action documentation & community survey.'
        ],
        bilingualPairs: [
          {
            headingEn: '1. Ecological & Anti-Oppression Assessment',
            headingZh: '生態系統與反壓迫評估',
            points: [
              { en: 'Power Blocks & Table 4.1: Landlords\' accent rejections reflect Racism and Ethnocentrism acting as power blocks denying housing and employment.', zh: '權力障礙與 Table 4.1：業主因口音拒租反映種族歧視（Racism）及民族中心主義（Ethnocentrism）。' },
              { en: 'Victim Blaming & Adaptive Fit: "Not good enough" reflects internalized victim blaming and powerlessness; stopping job search is a transactional reaction to a hostile environment, not personal failure.', zh: '責怪受害者與適應配對：自覺「不夠好」是內化無力感與責怪受害者，並非個人無能。' },
              { en: 'Q3 Outside Systems: Separate Current situation vs. Resources for Landlords, Neighbors, NGOs, and EOC, noting unlinked closed systems.', zh: '五點架構 Q3：逐一列明業主、鄰居、NGO 與 EOC 的現況與可用資源，指出系統之間缺乏連結。' }
            ]
          },
          {
            headingEn: '2. T5 8-Column Multi-Level Plan',
            headingZh: 'T5 八欄微、中、宏介入計劃',
            points: [
              { en: 'Micro (Case): Use strength-promoting language to externalize blame, affirm parenting resilience & multilingual skills, link vocational retraining & transitional housing.', zh: '微觀：運用促進優勢語言將問題外化，肯定育兒抗逆力與多語才能，連繫職業再培訓與過渡房屋。' },
              { en: 'Mezzo (Group): Collaborative partnership (no paternalism) in an ethnic minority mothers\' mutual-aid group using conscientization.', zh: '中觀：以夥伴關係連結少數族裔婦女互助小組，透過意識覺醒將個人困擾連結結構議題。' },
              { en: 'Macro (Policy/Community): Support EOC complaint if desired & advocate anti-racism rental enforcement to remove power blocks.', zh: '宏觀：在案主同意下協助向平機會申訴，並聯同社區推動租務市場反歧視倡議以重分配權力。' }
            ]
          }
        ],
        keywordsOnly: ['Racism & Ethnocentrism', 'Power blocks', 'Victim Blaming & Powerlessness', 'Adaptive Fit', 'Externalization of problems', 'Conscientization', 'Avoiding paternalism/maternalism', 'EOC', 'T5 8 Columns'],
        structureOnly: ['1. Ecomap (Micro/Mezzo/Macro)', '2. Five-Point Schema + Table 4.1 + Victim Blaming', '3. T5 8-Column Plan (Micro/Mezzo/Macro rows)']
      }
    }
  ]
};
