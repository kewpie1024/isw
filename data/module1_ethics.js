window.ISW_DATA = window.ISW_DATA || {};

window.ISW_DATA.module1 = {
  meta: {
    id: 'module1',
    titleEn: 'Module 1: Values, Ethics & Ethical Decision-Making',
    titleZh: '板塊一：價值觀、倫理守則與倫理決策模型',
    lectures: ['L3', 'L4', 'L5', 'L6', 'Supp L6'],
    sprintDays: 'Day 1–2',
    badgeEmoji: '🧭',
    overviewZh:
      '佔分最重板塊（L3 價值與倫理 → L4 NASW/SWRB 守則 → L5 Biestek 七大原則與限制 → L6 反壓迫解放價值與 5-Step＋EPS 倫理決策）。'
  },

  notes: [
    {
      id: 'm1-n-l3-defs',
      lecture: 'L3',
      titleEn: 'Core Concepts: Belief, Values, Ethics, Principles & Personal vs. Professional Values',
      titleZh: 'L3 四大核心定義、個人與專業價值區分及八大重要性',
      tags: ['Must Memorize', 'Common Confusion'],
      crossLinks: [
        { label: 'Self-Determination (L3 → L5/L6/L10)', targetModule: 'module1', targetLecture: 'L5' },
        { label: 'NASW/SWRB Codes (L3 → L4)', targetModule: 'module1', targetLecture: 'L4' }
      ],
      items: [
        {
          termEn: 'Belief',
          termZh: '信念',
          en: 'Reflects the status that values have as stronger than mere opinions or preferences.',
          zh: '反映價值觀的地位比單純的意見或個人偏好更為強烈和穩固。'
        },
        {
          termEn: 'Values',
          termZh: '價值觀',
          en: '(1) Particular types of belief that people hold about what is worthy or valuable. (2) Used to encompass broad beliefs about the nature of the good society and the role of social work within this.',
          zh: '(1) 人們對何謂有價值或值得追求之事所持的特定信念；(2) 涵蓋對「良好社會」本質及社工在其中角色的廣泛信念。'
        },
        {
          termEn: 'Ethics',
          termZh: '倫理',
          en: 'Constructed norms of "internal consistency".',
          zh: '建構出來、具「內在一致性」的行為規範。'
        },
        {
          termEn: 'Principles',
          termZh: '原則',
          en: 'About actions that promote these values.',
          zh: '具體推動及實踐上述價值觀的行動指引。'
        },
        {
          termEn: 'Personal vs. Professional Values',
          termZh: '個人價值 vs. 專業價值',
          en: 'Personal values may not be shared by all members of an occupational group, whereas professional values are located within and influenced by broader societal values.',
          zh: '個人價值未必為整個專業群體所共有；專業價值則植根於並受更廣泛的社會價值影響。'
        }
      ],
      bulletsEn: [
        '8 Importance of Values & Ethics: (1) Set up the standards, (2) Provide a framework for decision-making, (3) Guidance in juggling ethical dilemmas, (4) Promote advocacy, (5) Ensure practice consistency, (6) Emphasize lifelong learning, (7) Encourage self-care, (8) Accountability.',
        'Ethical Dilemmas occur when different values and ethical principles "spin around in a single issue" (conflict with each other), e.g. client self-determination (Dignity & Worth) vs. protecting the client/others from harm (Dual responsibility to broader society).'
      ],
      bulletsZh: [
        '價值觀與倫理的八大重要性：(1) 建立專業標準、(2) 提供決策框架、(3) 處理倫理兩難時提供指引、(4) 推動倡導工作、(5) 確保實務一致性、(6) 強調終身學習、(7) 鼓勵自我關顧、(8) 建立問責性。',
        '倫理兩難：當單一事件中涉及多個不同的價值觀與倫理原則互相拉扯或衝突（spin around in a single issue）時便會出現。'
      ]
    },
    {
      id: 'm1-n-l3-nasw-swrb',
      lecture: 'L3',
      titleEn: 'NASW 6 Core Values & SWRB 7 Basic Values and Beliefs',
      titleZh: 'L3 NASW 六大核心價值與倫理原則 & SWRB 七項基本價值與信念',
      tags: ['Must Memorize', 'Teacher Emphasis', 'Long Q Core'],
      crossLinks: [
        { label: 'NASW & SWRB Code Standards (L4)', targetModule: 'module1', targetLecture: 'L4' },
        { label: 'Strengths & Dignity Link (L8)', targetModule: 'module2', targetLecture: 'L8' }
      ],
      table: {
        headers: ['NASW Core Value', 'Ethical Principle', 'Key Practice Focus (EN / 中文)'],
        rows: [
          ['1. Service', 'Primary goal is to help people in need and to address social problems.', 'Elevate service to others above self-interest; pro bono service (鼓勵無償專業義務服務).'],
          ['2. Social Justice', 'Social workers challenge social injustice.', 'Social change for vulnerable/oppressed groups (poverty, unemployment, discrimination); equal opportunity & participation.'],
          ['3. Dignity and Worth of the Person', 'Respect the inherent dignity and worth of the person.', 'Respect cultural/ethnic diversity; socially responsible self-determination; dual responsibility to clients and broader society.'],
          ['4. Importance of Human Relationships', 'Recognize the central importance of human relationships.', 'Relationships as a vehicle for change; engage people as partners in the helping process.'],
          ['5. Integrity', 'Behave in a trustworthy manner.', 'Act honestly and responsibly; promote ethical practices in agencies; professional and personal self-care.'],
          ['6. Competence', 'Practice within areas of competence and develop and enhance professional expertise.', 'Practice within scope of competence; continuous learning; contribute to knowledge base.']
        ]
      },
      bulletsEn: [
        'SWRB 7 Basic Values & Beliefs: (1) Primary mission: help people in need & strive to solve social problems; (2) Respect unique value & dignity regardless of race, colour, origin, nationality, culture, gender, age, language, belief, political opinion, SES, disability, education, social contribution, or sexual orientation; (3) Potential for development & self-actualization while considering others\' interests; (4) Responsibility to promote social justice & protect human rights; (5) Society should provide maximum benefit for its members; (6) Update professional knowledge/skills to empower people to act on their own behalves; (7) Purposefully strengthen human relationships to promote well-being and prevent/relieve hardship.'
      ],
      bulletsZh: [
        'SWRB 七項基本價值與信念：(1) 首要使命協助有需要人士與解決社會問題；(2) 不論背景、種族、年齡、殘疾、社經地位或性傾向等尊重獨特價值與尊嚴；(3) 相信潛能並顧及他人利益促進自我實現；(4) 推動社會公義與維護人權；(5) 社會應為成員提供最大利益；(6) 精進專業以盡可能充權民眾自行處事（empower people to act on their own behalves）；(7) 有目的地強化人際關係以促進福祉及減輕困苦。'
      ]
    },
    {
      id: 'm1-n-l4-codes',
      lecture: 'L4',
      titleEn: 'Code of Practice: NASW (6 Parties) vs. SWRB (Primary Objective, Purpose & 5 Parties)',
      titleZh: 'L4 倫理守則與香港 SWRB 實務守則（特別留意對機構不得私下招攬案主）',
      tags: ['Must Memorize', 'Long Q Core', 'Teacher Emphasis'],
      crossLinks: [
        { label: 'Confidentiality Limits (L5)', targetModule: 'module1', targetLecture: 'L5' },
        { label: 'Ethical Decision-Making Step 2 (Supp L6)', targetModule: 'module1', targetLecture: 'Supp L6' }
      ],
      items: [
        {
          termEn: 'Function & 6 Purposes of NASW Code of Ethics',
          termZh: 'NASW 倫理守則功能及六大目的',
          en: 'Function: Articulates basic values, ethical principles, and ethical standards. 6 Purposes: (1) Identify core values; (2) Guide practice, conduct & decision-making; (3) Identify relevant considerations when obligations conflict; (4) Be accountable; (5) Encourage self-care & lifelong learning; (6) Provide standards to assess unethical conduct.',
          zh: '功能：清晰闡述基本價值觀、倫理原則及標準。六大目的：識別核心價值、指導實務決策、識別衝突考量因素、建立問責、鼓勵自我關顧與終身學習、提供評估不道德行為標準。'
        },
        {
          termEn: 'Primary Objective & Purpose of SWRB Code of Practice (HK)',
          termZh: '香港 SWRB 實務守則的主要目標與目的',
          en: 'Primary Objectives: (1) Protection of clients and members of society at large; (2) Enhance public trust and confidence in the social work profession. Purpose: Used as a basis for adjudication when a social worker\'s conduct is alleged to have violated the standards.',
          zh: '主要目標：(1) 保障案主及廣大社會公眾；(2) 提升公眾對社工專業的信任與信心。目的：當社工被指違反專業標準時作為裁決依據（basis for adjudication）。'
        }
      ],
      table: {
        headers: ['Parties', 'NASW Ethical Standards (6 Parties)', 'SWRB Principles & Practices (5 Parties)'],
        rows: [
          ['1. Clients', '1.01 Commitment, 1.02 Self-determination, 1.03 Informed consent, 1.04 Competence, 1.05 Cultural competence, 1.06 Conflicts of interest, 1.07 Privacy & confidentiality, 1.08 Access to records, 1.09 Sexual relationships, 1.10 Physical contact, 1.11 Sexual harassment, 1.12 Derogatory language, 1.13 Payment, 1.14 Lacking capacity, 1.15–1.17 Interruption/Referral/Termination.', 'Responsibility, Cultural awareness, Informed decision & self-determination, Use of information & confidentiality, Conflicts of interest, Sexual relationship, Continuation of service, Billing practice.'],
          ['2. Colleagues', '2.01 Respect, 2.02 Confidentiality, 2.03 Interdisciplinary collaboration, 2.04 Disputes, 2.05 Consultation, 2.06 Sexual relationships, 2.07 Sexual harassment, 2.08 Impairment of colleagues, 2.09 Incompetence of colleagues, 2.10 Unethical conduct of colleagues.', 'Respect, Interdisciplinary collaboration, Supervision & training, Consultation, Client\'s right of choice, Communications between co-workers, Sexual relationship.'],
          ['3. Practice Settings / Agency', '3.01 Supervision & consultation, 3.02 Education/training, 3.03 Evaluation, 3.04 Client records, 3.05 Billing, 3.06 Client transfer, 3.07 Administration, 3.08 Staff development, 3.09 Commitments to employers, 3.10 Labor disputes.', 'Accountable to employing agency; constructively improve policies/procedures; clarify personal vs. agency stance in public statements; MUST NOT use institutional affiliation to recruit clients for private practice without consent of the institution!'],
          ['4. Professionals & Profession', 'As Professionals (4.01–4.08): Competence, Discrimination, Private conduct, Dishonesty/Fraud/Deception, Impairment, Misrepresentation, Solicitations, Acknowledging credit. To Profession (5.01–5.02): Integrity, Evaluation & research.', 'Professional responsibilities, Competence, Respect, Representation, Independent practice, Professional development, Call to duty.'],
          ['5. Broader Society', '6.01 Social welfare, 6.02 Public participation, 6.03 Public emergencies, 6.04 Social & political action.', 'Reflect policies creating/hindering hardship relief; advocate changes; prevent/eliminate discrimination; respect cultural diversity; encourage informed public participation.']
        ]
      }
    },
    {
      id: 'm1-n-l5-biestek',
      lecture: 'L5',
      titleEn: 'Biestek (1957): 7 Principles of the Casework Relationship & Critical Details',
      titleZh: 'L5 畢斯泰克（Biestek, 1957）個案工作七大原則、阻礙及限制（極高頻必考！）',
      tags: ['Must Memorize', 'Common Confusion', 'Long Q Core', 'Teacher Emphasis'],
      crossLinks: [
        { label: 'De-individualization (L6)', targetModule: 'module1', targetLecture: 'L6' },
        { label: 'Beginning Stage Application (L10)', targetModule: 'module3', targetLecture: 'L10' }
      ],
      items: [
        {
          termEn: '1. Individualization',
          termZh: '個別化',
          en: 'Each client is an individual, each problem is specific, and service must be based on the unusual circumstances surrounding a particular situation. Assessment, intervention, and treatment are on an individual case-by-case basis—seeing the person as an individual rather than as a case, type, or category. Caution: do not overemphasize uniqueness and ignore common human patterns. 6 abilities include "Move at the client\'s pace" (touchstone of individualization). Avoid unhealthy "doing for" (e.g., let capable clients fill out forms themselves).',
          zh: '每位案主都是獨特個體，按個別個案處境處理，視對方為「一個人」而非分類。六大能力包括「配合案主步伐（檢視個別化的試金石）」，並避免代辦（如讓有能力案主自行填表）。'
        },
        {
          termEn: '2. Purposeful Expression of Feelings',
          termZh: '有目的地表達感受',
          en: 'Recognition of the client\'s need to express feelings freely, especially negative feelings. Caseworker listens purposefully without discouraging or condemning, and sometimes stimulates expression when therapeutically useful ("Feelings are facts in assessment"; "feels with the client" ≠ "feels like the client"). 3 Blockers: (1) Unrealistic reassurances, (2) Too early interpretation, (3) Too much interpretation.',
          zh: '承認案主自由表達感受（尤其負面感受）的需要。「感受本身就是評估的事實」，要與案主同感而非像案主一樣感受。三大阻礙：不切實際的安慰、過早詮釋、過度詮釋。'
        },
        {
          termEn: '3. Controlled Emotional Involvement',
          termZh: '有控制的情緒投入',
          en: 'The caseworker\'s sensitivity to client\'s feelings, understanding of their meaning, and purposeful, appropriate response. 3 Interrelated Components: (1) Sensitivity (verbal & non-verbal cues), (2) Understanding (meaning & defense mechanisms, supervision, checking conjectures), (3) Response (most important & difficult; warm attitude "come from heart"). Controlled by overall professional purpose.',
          zh: '包含三大緊密相連元素：Sensitivity（敏感度）、Understanding（理解）、Response（回應）。受整體專業目的與持續評估所引導。'
        },
        {
          termEn: '4. Acceptance',
          termZh: '接納',
          en: 'Perceives and deals with the client as he really is—strengths and weaknesses, congenial and uncongenial qualities, positive and negative feelings, constructive and destructive behavior—maintaining innate dignity and personal worth. Acceptance ≠ Approval of deviancy/immoral/antisocial behavior. 8 Obstacles: (1) Insufficient knowledge of human behavior, (2) Nonacceptance of self, (3) Imputing own feelings to client, (4) Bias & prejudices, (5) Unwarranted reassurances, (6) Confusion between acceptance and approval, (7) Loss of respect, (8) Overidentification.',
          zh: '按案主真實面貌對待並維護其尊嚴價值。接納 ≠ 贊同偏差行為！八大障礙包括對人類行為認識不足、未能接納自己、投射感受、偏見、毫無根據保證、混淆接納與贊同、失去尊重、過度認同。'
        },
        {
          termEn: '5. Nonjudgemental Attitude',
          termZh: '非批判態度',
          en: 'Excludes assigning guilt or innocence, or degree of client responsibility for causation of problems/needs, BUT DOES include making evaluative judgements about the attitudes, standards, or actions of the client (for understanding and adaptation, no blaming).',
          zh: '職能不包括判定案主有罪無罪或追究問題責任，但包括對案主的態度、標準或行為作出客觀評估（evaluative judgements），旨在理解而非責備。'
        },
        {
          termEn: '6. Client Self-Determination',
          termZh: '案主自決',
          en: 'Practical recognition of the right and need of clients to freedom in making own choices/decisions. 4 Limitations: (1) Client\'s capacity for positive and constructive decision making, (2) Civil law, (3) Moral law, (4) Agency function. 4 Violations: doing for client (making client secondary), digging into private life regardless of service need, manipulate, persuade in a controlling way.',
          zh: '承認案主自由作選擇的權利與需要。四大限制：決策能力、民法、道德律、機構職能。違背自決四行為：包辦代勞、硬挖私生活、操縱、控制式說服。'
        },
        {
          termEn: '7. Confidentiality',
          termZh: '保密原則',
          en: 'Preservation of secret information disclosed in the professional relationship; basic right & ethical obligation, NOT absolute. Based on 2 natural rights: Right to life & Right to growth/development (good of body, fortune, soul). 3 Classes: (1) Natural secret (if revealed, defames/injures/unjustly saddens), (2) Promised secret (assurance given AFTER learning), (3) Entrusted secret (prior explicit/implicit agreement of non-disclosure — most common in SW). 5 Limitations/Conflicts: (1) Within client himself, (2) Rights of another individual, (3) Rights of social worker, (4) Rights of social agency (principle of preponderant right), (5) Rights of society as a whole.',
          zh: '保護專業關係中的機密資料，但非絕對。三類秘密：自然秘密、承諾秘密（得知後才承諾）、託付秘密（事前已有共識，社工最常見）。五大衝突限制：案主自身更高責任、他人權利、社工權利、機構權利（優勢權利原則）、整體社會權利。'
        }
      ]
    },
    {
      id: 'm1-n-l6-emancipatory',
      lecture: 'L6',
      titleEn: 'Oppression, Anti-Oppression, 7 Emancipatory Values & 6 Dimensions of Empowerment',
      titleZh: 'L6 壓迫與反壓迫（港例）、解放式實務七大價值觀與充權六大維度',
      tags: ['Must Memorize', 'Common Confusion', 'Long Q Core'],
      crossLinks: [
        { label: 'Prejudicial Attitudes & Empowerment (L8)', targetModule: 'module2', targetLecture: 'L8' }
      ],
      items: [
        {
          termEn: 'Oppression (with HK Example)',
          termZh: '壓迫及香港例子',
          en: 'Use of power to disempower, marginalize, silence, or subordinate one social group/category to further empower the oppressor; institutionalized power historically formed and perpetuated. HK Example: Marriage Ordinance (Cap. 181) only recognizes voluntary lifelong union between one man and one woman.',
          zh: '運用制度化權力削權、邊緣化或令特定群體失聲從屬。港例：香港《婚姻條例》（Cap. 181）只承認一男一女自願終身結合婚姻。'
        },
        {
          termEn: 'Anti-Oppression (with HK Example)',
          termZh: '反壓迫及香港例子',
          en: 'Strategies, actions, practices, and theories aiming at actively challenging and dismantling systems of oppression, mitigating effects, and equalizing power imbalances. HK Example: Equal Opportunities Commission (EOC) enforcing Sex, Disability, and Family Status Discrimination Ordinances.',
          zh: '主動挑戰及瓦解壓迫制度、減輕影響及拉平權力不均的策略與實務。港例：平機會（EOC）執行性別、殘疾及家庭崗位歧視條例。'
        },
        {
          termEn: 'Emancipatory Social Work Practice',
          termZh: '解放式社會工作實務',
          en: 'Works on anti-oppression aimed at identifying, challenging, and dismantling systemic inequalities and injustices that marginalize certain groups; recognizes structural inequalities causing oppression, marginalization, and alienation; focuses on liberation from constraints of one\'s own thinking.',
          zh: '建基於反壓迫工作，識別及瓦解系統性不平等，並著重從個人思維枷鎖中解放，理解個人與社會意識的關聯。'
        }
      ],
      bulletsEn: [
        '7 Emancipatory Values (supplement and bolster Biestek\'s individualistic values rather than replacing them): (1) De-individualization (seeing clients in wider sociopolitical/oppressed-group context beyond individualization); (2) Equality (Equality ≠ Uniformity: treating everyone identically reinforces inequalities; fairness requires differentiated treatment based on different needs); (3) Social justice; (4) Partnership (working with rather than doing for / user-involvement); (5) Citizenship (social inclusion, challenging exclusion); (6) Empowerment (psychological, social, and political control); (7) Authenticity (radical freedom: free to choose, must choose, and accept responsibility without blaming determinism).',
        '6 Dimensions of Empowerment: (1) Combating powerlessness and self-disempowerment; (2) Promoting awareness of power in everyday life (introspection & externalization); (3) Dealing with power → authenticity; (4) Using power constructively; (5) Advocacy for change → working partnership; (6) Self mastery.'
      ],
      bulletsZh: [
        '七大解放式價值觀（補充強化而非取代 Biestek 傳統價值）：(1) 去個別化（De-individualization）；(2) 平等（Equality ≠ Uniformity，一視同仁反而強化不平等）；(3) 社會公義；(4) 夥伴關係（working with 而非 doing for）；(5) 公民身份（社會共融）；(6) 充權；(7) 真確性（Authenticity／激進自由：必須選擇並對自己行為負責）。',
        '充權六大維度：(1) 對抗無力感與自我削權；(2) 提升日常權力覺察（內省與外化）；(3) 處理權力→真確性；(4) 建設性運用權力；(5) 倡導改變→夥伴協作；(6) 自我掌控（Self mastery）。'
      ]
    },
    {
      id: 'm1-n-suppl6-edm',
      lecture: 'Supp L6',
      titleEn: '5-Step Ethical Decision-Making Model & Exact EPS 7-Rank Hierarchy',
      titleZh: 'Supp L6 五步倫理決策模型（每步要做咩＋後果）與 EPS 7 級絕對優先次序',
      tags: ['Must Memorize', 'Exact Order', 'Long Q Core', 'Teacher Emphasis'],
      crossLinks: [
        { label: 'L6 Ethics Long Question Builder', targetModule: 'module1', targetLecture: 'Supp L6' }
      ],
      bulletsEn: [
        'Note: L6 introduces Corey & Corey (2016) 8-step model; Supplementary L6 integrates it into the 5-Step Model with Harrington & Dolgoff (2008) Ethical Principles Screen (EPS).',
        'Step 1: Identify dilemmas and potential issues — view from multiple angles, involve clients from start, document, evaluate rights/welfare of all affected parties, consider cultural context & least-harm principle.',
        'Step 2: Apply applicable laws and ethics codes — check updated legislation (especially disclosure/confidentiality), agency rules, ethical codes, and reflect on personal vs. professional value conflicts.',
        'Step 3: Apply Ethical Principles Screen (EPS) — EXACT Order (Rank 1 Highest to Rank 7 Lowest): 1. Protection of life → 2. Social justice → 3. Confidentiality → 4. Truthfulness → 5. Fidelity → 6. Autonomy → 7. Beneficence.',
        'Step 4: Consider possible actions and explore their consequences — brainstorm all options, eliminate harmful/ineffective ones, discuss impacts with client, check for new ethical dilemmas.',
        'Step 5: Decide the best action and follow up with assessment — synthesize information, implement, follow up/evaluate actual effects, reflect, and ensure clear Documentation.',
        'Important Remark Throughout ALL Steps: Always Obtain consultation and seek approval (supervisors, colleagues, experts) to prevent prejudices, biases, personal needs, or emotional investment from distorting judgement.'
      ],
      bulletsZh: [
        '整合五步倫理決策模型（L6 + Supp L6）：Step 1 識別兩難與潛在議題（多角度、案主由始參與、文化脈絡、最少傷害原則）→ Step 2 應用適用法例與倫理守則 → Step 3 應用 EPS 篩選表排優次（絕對次序：1. 保護生命 → 2. 社會公義 → 3. 保密 → 4. 誠實 → 5. 忠誠／守信 → 6. 自主權 → 7. 行善／利他）→ Step 4 構思可行方案並探討後果 → Step 5 決定最佳方案並跟進評估與文件紀錄（Documentation）。',
        '貫穿全程關鍵：隨時尋求諮詢與批准（Obtain consultation and seek approval），避免個人偏見、需要或情緒投入扭曲判斷！'
      ]
    }
  ],

  shortDrills: [
    {
      id: 'm1-sd-01',
      moduleId: 'module1',
      lecture: 'L3',
      category: 'Define',
      tags: ['Must Memorize', 'Common Confusion'],
      isOrderSensitive: false,
      promptEn: 'Define Belief, Values, Ethics, and Principles in social work, and state the difference between Personal and Professional values.',
      promptZh: '定義社工中的「信念（Belief）」、「價值觀（Values）」、「倫理（Ethics）」與「原則（Principles）」，並說明個人價值與專業價值的分別。',
      hints: [
        'Distinguish internal strength of belief vs. worthiness vs. constructed norms vs. promoting actions.',
        '4 definitions + 1 contrast (shared among group vs. broader societal values).',
        'B: s___ t___ m___ o___ | V: w___ / g___ s___ | E: c___ n___ of i___ c___ | P: a___ t___ p___'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Order the four conceptual levels from foundational belief to concrete action:',
        items: ['Ethics', 'Values', 'Belief', 'Principles'],
        correctOrder: ['Belief', 'Values', 'Ethics', 'Principles']
      },
      stage2: {
        promptEn: 'Type the essential English keywords for Values, Ethics, Principles, and Personal vs. Professional values:',
        requiredKeywords: [
          { word: 'worthy or valuable', aliases: ['worthy', 'valuable'], confusableWith: ['internal consistency'], confusionTip: '「worthy/valuable」屬於 Values，唔係 Ethics！' },
          { word: 'internal consistency', aliases: ['constructed norms'] },
          { word: 'actions that promote', aliases: ['actions'] },
          { word: 'broader societal values', aliases: ['societal values'] }
        ]
      },
      stage3: {
        promptEn: 'Write the full short-answer response defining Values, Ethics, Principles, and Personal vs. Professional values.',
        questionType: 'Define & Distinguish',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'Belief reflects the status that values have as stronger than mere opinions or preferences.',
          'Values are particular types of belief about what is worthy or valuable, and encompass broad beliefs about the good society and social work\'s role.',
          'Ethics are constructed norms of "internal consistency".',
          'Principles are about actions that promote these values.',
          'Personal values may not be shared by all members of an occupational group, whereas professional values are located within and influenced by broader societal values.'
        ],
        answerBilingualPairs: [
          { en: 'Belief reflects the status that values have as stronger than mere opinions or preferences.', zh: '信念（Belief）反映價值觀的地位比單純意見或個人偏好更為強烈穩固。' },
          { en: 'Values are particular types of belief about what is worthy or valuable, and encompass broad beliefs about the good society and social work\'s role.', zh: '價值觀（Values）指人們對何謂有價值之事的特定信念，亦涵蓋對良好社會及社工角色的廣泛信念。' },
          { en: 'Ethics are constructed norms of "internal consistency".', zh: '倫理（Ethics）是建構出來具「內在一致性」的行為規範。' },
          { en: 'Principles are about actions that promote these values.', zh: '原則（Principles）是具體推動及實踐這些價值的行動指引。' },
          { en: 'Personal values may not be shared by all members of an occupational group, whereas professional values are located within and influenced by broader societal values.', zh: '個人價值未必為整個群體共有；專業價值則植根於並受更廣泛社會價值影響。' }
        ],
        keywordsOnly: ['stronger than mere opinions', 'worthy or valuable', 'good society', 'internal consistency', 'actions that promote', 'broader societal values'],
        structureOnly: ['1. Define Belief', '2. Define Values (2 meanings)', '3. Define Ethics', '4. Define Principles', '5. Contrast Personal vs. Professional Values']
      }
    },
    {
      id: 'm1-sd-02',
      moduleId: 'module1',
      lecture: 'L3',
      category: 'List',
      tags: ['Must Memorize', 'Teacher Emphasis'],
      isOrderSensitive: false,
      promptEn: 'List the SIX core values of social work and their ethical principles according to NASW.',
      promptZh: '列出 NASW 的六大核心價值及其對應的倫理原則。',
      hints: [
        'Covers helping people, injustice, personhood, human connection, trustworthiness, and expertise.',
        '6 core values + 6 short ethical principle statements.',
        'S___, S___ J___, D___ & W___, I___ of H___ R___, I___, C___'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Arrange the 6 NASW Core Values in standard lecture order:',
        items: ['Competence', 'Social Justice', 'Integrity', 'Service', 'Importance of Human Relationships', 'Dignity and Worth of the Person'],
        correctOrder: ['Service', 'Social Justice', 'Dignity and Worth of the Person', 'Importance of Human Relationships', 'Integrity', 'Competence']
      },
      stage2: {
        promptEn: 'Type all SIX NASW core values and key principle concepts (e.g. dual responsibility, vehicle for change, pro bono):',
        requiredKeywords: [
          { word: 'Service' },
          { word: 'Social Justice', aliases: ['challenge social injustice'] },
          { word: 'Dignity and Worth', aliases: ['Dignity and Worth of the Person'] },
          { word: 'Human Relationships', aliases: ['Importance of Human Relationships'] },
          { word: 'Integrity', aliases: ['trustworthy'] },
          { word: 'Competence', aliases: ['areas of competence'] }
        ]
      },
      stage3: {
        promptEn: 'State all SIX NASW core values with their corresponding ethical principles.',
        questionType: 'List & Explain',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          '1. Service: Primary goal is to help people in need and to address social problems.',
          '2. Social Justice: Social workers challenge social injustice.',
          '3. Dignity and Worth of the Person: Respect the inherent dignity and worth of the person (promoting socially responsible self-determination & dual responsibility).',
          '4. Importance of Human Relationships: Recognize the central importance of human relationships (vehicle for change, partners).',
          '5. Integrity: Behave in a trustworthy manner.',
          '6. Competence: Practice within areas of competence and develop and enhance professional expertise.'
        ],
        answerBilingualPairs: [
          { en: '1. Service: Primary goal is to help people in need and to address social problems.', zh: '1. 服務：首要目標是幫助有需要人士及解決社會問題（含無償義務服務）。' },
          { en: '2. Social Justice: Social workers challenge social injustice.', zh: '2. 社會公義：社工挑戰社會不公，為弱勢及受壓迫群體爭取變革。' },
          { en: '3. Dignity and Worth of the Person: Respect the inherent dignity and worth of the person.', zh: '3. 人的尊嚴與價值：尊重人的內在尊嚴與價值（具社會責任的自決與雙重責任）。' },
          { en: '4. Importance of Human Relationships: Recognize the central importance of human relationships.', zh: '4. 人際關係的重要性：視人際關係為促進改變的重要媒介及夥伴關係。' },
          { en: '5. Integrity: Behave in a trustworthy manner.', zh: '5. 誠信：以值得信賴、誠實負責任方式行事並自我關顧。' },
          { en: '6. Competence: Practice within areas of competence and develop and enhance professional expertise.', zh: '6. 專業勝任能力：只在勝任範疇內執業並持續進修專業知識技巧。' }
        ],
        keywordsOnly: ['Service', 'Social Justice', 'Dignity and Worth of the Person', 'Importance of Human Relationships', 'Integrity', 'Competence'],
        structureOnly: ['List 1 to 6: Core Value Name -> Exact Ethical Principle statement']
      }
    },
    {
      id: 'm1-sd-03',
      moduleId: 'module1',
      lecture: 'L4',
      category: 'Define',
      tags: ['Must Memorize', 'Teacher Emphasis'],
      isOrderSensitive: false,
      promptEn: 'State the primary objectives and purpose of the Hong Kong SWRB Code of Practice, and state the key SWRB rule regarding an employing agency and private practice.',
      promptZh: '寫出香港 SWRB 實務守則的主要目標及目的，並指出守則中關於「對機構」不得私下招攬案主作私人執業的規定。',
      hints: [
        'Think about who SWRB protects, public confidence, adjudication, and recruiting clients.',
        '2 primary objectives + 1 purpose + 1 agency prohibition rule.',
        'P___ of c___; E___ p___ t___; B___ for a___; must not r___ c___ for p___ p___'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Order the key elements of SWRB Code of Practice (Objectives -> Purpose -> Agency Rule):',
        items: [
          'Basis for adjudication when conduct allegedly violates standards',
          'Do not use institutional affiliation to recruit clients for private practice without consent',
          'Protection of clients and members of society at large',
          'Enhance public trust and confidence in the social work profession'
        ],
        correctOrder: [
          'Protection of clients and members of society at large',
          'Enhance public trust and confidence in the social work profession',
          'Basis for adjudication when conduct allegedly violates standards',
          'Do not use institutional affiliation to recruit clients for private practice without consent'
        ]
      },
      stage2: {
        promptEn: 'Type the key English terms for SWRB Code objectives, purpose, and agency solicitation rule:',
        requiredKeywords: [
          { word: 'Protection of clients', aliases: ['clients and members of society'] },
          { word: 'public trust', aliases: ['trust and confidence'] },
          { word: 'adjudication', aliases: ['basis for adjudication'] },
          { word: 'private practice', aliases: ['recruit clients'] }
        ]
      },
      stage3: {
        promptEn: 'Write the full short answer covering SWRB primary objectives, purpose, and the agency rule.',
        questionType: 'State & Explain',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'Primary objectives: (1) Protection of clients and members of society at large; (2) Enhance public trust and confidence in the social work profession.',
          'Purpose: Used as a basis for adjudication when the conduct of a social worker is alleged to have violated the standards.',
          'Responsibility to Practice Settings / Agency: A social worker must be accountable to the employing agency and must NOT use institutional affiliation to recruit clients for private practice without the consent of the institution.'
        ],
        answerBilingualPairs: [
          { en: 'Primary objectives: (1) Protection of clients and members of society at large; (2) Enhance public trust and confidence in the social work profession.', zh: '主要目標：(1) 保障案主及廣大社會公眾；(2) 提升公眾對社工專業的信任與信心。' },
          { en: 'Purpose: Used as a basis for adjudication when the conduct of a social worker is alleged to have violated the standards.', zh: '目的：當社工行為被指違反標準時，作為裁決的依據（basis for adjudication）。' },
          { en: 'Responsibility to Agency: A social worker must NOT use institutional affiliation to recruit clients for private practice without consent of the institution.', zh: '對機構原則：未經機構同意，絕不得利用機構職員身份招攬案主作私人執業（private practice）。' }
        ],
        keywordsOnly: ['Protection of clients and members of society', 'Enhance public trust and confidence', 'basis for adjudication', 'not use institutional affiliation', 'recruit clients for private practice', 'without consent'],
        structureOnly: ['1. Two Primary Objectives', '2. Specific Purpose (adjudication)', '3. Agency Rule against private practice recruitment']
      }
    },
    {
      id: 'm1-sd-04',
      moduleId: 'module1',
      lecture: 'L5',
      category: 'Distinguish',
      tags: ['Must Memorize', 'Common Confusion', 'Teacher Emphasis'],
      isOrderSensitive: false,
      promptEn: 'Distinguish between "Acceptance" and "Approval" in Biestek\'s (1957) principles, and state any FOUR of the eight obstacles to Acceptance.',
      promptZh: '區分畢斯泰克原則中的「接納（Acceptance）」與「贊同（Approval）」，並寫出接納八大障礙中的任意四項。',
      hints: [
        'Acceptance concerns the client\'s real self and innate dignity, NOT endorsing harmful conduct.',
        'Definition of Acceptance + Acceptance ≠ Approval + 4 obstacles.',
        'A___ ≠ A___ of deviancy; obstacles: I___ knowledge, N___ of self, I___ own feelings, B___ & p___'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Arrange Biestek\'s 7 Principles in exact textbook sequence (1 to 7):',
        items: [
          'Client Self-Determination',
          'Acceptance',
          'Individualization',
          'Confidentiality',
          'Controlled Emotional Involvement',
          'Purposeful Expression of Feelings',
          'Nonjudgemental Attitude'
        ],
        correctOrder: [
          'Individualization',
          'Purposeful Expression of Feelings',
          'Controlled Emotional Involvement',
          'Acceptance',
          'Nonjudgemental Attitude',
          'Client Self-Determination',
          'Confidentiality'
        ]
      },
      stage2: {
        promptEn: 'Type key English terms distinguishing Acceptance from Approval and naming obstacles:',
        requiredKeywords: [
          { word: 'as he really is', aliases: ['real self'] },
          { word: 'innate dignity', aliases: ['personal worth', 'dignity'] },
          { word: 'deviancy', aliases: ['antisocial', 'immoral', 'not mean approving'] },
          { word: 'Bias and prejudices', aliases: ['Overidentification', 'Loss of respect', 'Nonacceptance of something in self', 'Unwarranted reassurances'] }
        ]
      },
      stage3: {
        promptEn: 'Write the complete answer distinguishing Acceptance vs. Approval and listing at least four obstacles.',
        questionType: 'Distinguish & List',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'Acceptance means perceiving and dealing with the client as he really is (strengths and weaknesses, congenial and uncongenial qualities, positive and negative feelings, constructive and destructive attitudes/behavior), maintaining a sense of the client\'s innate dignity and personal worth.',
          'Acceptance does NOT mean approval of deviancy, immoral, or antisocial behaviors; it emphasizes human dignity rather than personal achievement.',
          'Obstacles to Acceptance (any four of eight): (1) Insufficient knowledge of patterns of human behavior; (2) Nonacceptance of something in self; (3) Imputing to the client one\'s own feelings; (4) Bias and prejudices; (5) Unwarranted reassurances; (6) Confusion between acceptance and approval; (7) Loss of respect for the client; (8) Overidentification.'
        ],
        answerBilingualPairs: [
          { en: 'Acceptance means perceiving and dealing with the client as he really is, maintaining a sense of innate dignity and personal worth.', zh: '接納是指按案主真實面貌去認知及對待他（包括強弱項、友善與不友善特質），始終維護其與生俱來的尊嚴與價值。' },
          { en: 'Acceptance does NOT equal Approval of deviancy or immoral/antisocial behaviors.', zh: '接納不等於認同或贊成偏差、不道德或反社會行為；強調的是人的尊嚴而非個人成就。' },
          { en: 'Obstacles include insufficient knowledge, nonacceptance in self, imputing own feelings, bias/prejudices, unwarranted reassurances, confusion between acceptance and approval, loss of respect, and overidentification.', zh: '八大障礙：對人類行為認識不足、未能接納自己、投射感受、偏見成見、毫無根據保證、混淆接納與贊同、失去尊重、過度認同。' }
        ],
        keywordsOnly: ['as he really is', 'innate dignity and personal worth', 'Acceptance != Approval', 'deviancy', 'insufficient knowledge', 'bias and prejudices', 'overidentification'],
        structureOnly: ['1. Define Acceptance', '2. Contrast Acceptance vs. Approval', '3. List 4 to 8 Obstacles'],
        confusionCheckTip: '切勿把 Nonjudgemental Attitude 的「不判定有罪無罪＋客觀評估行為」同 Acceptance 的「接納真實面貌但不贊同偏差行為」混淆！'
      }
    },
    {
      id: 'm1-sd-05',
      moduleId: 'module1',
      lecture: 'L5',
      category: 'Define',
      tags: ['Must Memorize', 'Common Confusion'],
      isOrderSensitive: false,
      promptEn: 'State the three blockers to Purposeful Expression of Feelings and the three interrelated components of Controlled Emotional Involvement.',
      promptZh: '寫出「有目的地表達感受」的三大阻礙因素，以及「有控制的情緒投入」的三個緊密相連元素。',
      hints: [
        'Blockers cut off client expression; Controlled Emotional Involvement links noticing, meaning, and warm action.',
        '3 blockers + 3 components.',
        'Blockers: U___ r___, T___ e___ i___, T___ m___ i___ | Components: S___, U___, R___'
      ],
      stage1: {
        type: 'order',
        promptEn: 'Order the 3 interrelated components of Controlled Emotional Involvement from perception to action:',
        items: ['Response', 'Sensitivity', 'Understanding'],
        correctOrder: ['Sensitivity', 'Understanding', 'Response']
      },
      stage2: {
        promptEn: 'Type all 3 blockers and all 3 components in English:',
        requiredKeywords: [
          { word: 'unrealistic reassurances', aliases: ['reassurances'] },
          { word: 'too early interpretation', aliases: ['early interpretation'] },
          { word: 'too much interpretation', aliases: ['much interpretation'] },
          { word: 'Sensitivity' },
          { word: 'Understanding' },
          { word: 'Response' }
        ]
      },
      stage3: {
        promptEn: 'Write the full explanation of the three blockers and three components.',
        questionType: 'List & Explain',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'Three blockers to Purposeful Expression of Feelings: (1) Unrealistic reassurances, (2) Too early interpretation, and (3) Too much interpretation—these underestimate the client\'s capacity to bear anxiety and cut off emotional expression.',
          'Three interrelated components of Controlled Emotional Involvement: (1) Sensitivity (perceiving verbal and non-verbal cues), (2) Understanding (comprehending the meaning of feelings and defense mechanisms), and (3) Response (a purposeful, warm attitude "come from heart" guided by overall professional purpose).'
        ],
        answerBilingualPairs: [
          { en: 'Three blockers: (1) Unrealistic reassurances, (2) Too early interpretation, (3) Too much interpretation—which cut off expression and underestimate client capacity.', zh: '表達感受三大阻礙：不切實際的安慰、過早詮釋及過度詮釋，這會低估案主承受焦慮的能力並截斷表達。' },
          { en: 'Three components of Controlled Emotional Involvement: (1) Sensitivity (verbal/non-verbal cues), (2) Understanding (meaning/defenses), (3) Response (warm "come from heart" response guided by professional purpose).', zh: '有控制的情緒投入三元素：敏感度（察覺言語及非言語線索）、理解（明白背後意義及防衛機制）、回應（受專業目的引導、發自內心的溫暖回應）。' }
        ],
        keywordsOnly: ['unrealistic reassurances', 'too early interpretation', 'too much interpretation', 'Sensitivity', 'Understanding', 'Response'],
        structureOnly: ['1. List 3 Blockers + Why harmful', '2. List Sensitivity -> Understanding -> Response + Controlled by professional purpose']
      }
    },
    {
      id: 'm1-sd-06',
      moduleId: 'module1',
      lecture: 'L5',
      category: 'Limitations',
      tags: ['Must Memorize', 'Long Q Core'],
      isOrderSensitive: false,
      promptEn: 'State the FOUR limitations of Client Self-Determination, and distinguish the THREE classes of confidential information plus FIVE classes of confidentiality conflicts.',
      promptZh: '列出「案主自決」的四大限制，並區分保密原則中的「三類機密資料」及「五大衝突限制」。',
      hints: [
        'Think capacity/laws/agency for self-determination; natural/promised/entrusted for secrets.',
        '4 limitations + 3 secret classes + 5 conflict classes.',
        'SD: c___, c___ l___, m___ l___, a___ f___ | Secrets: n___, p___, e___'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Order the 3 Classes of Confidential Information from general human duty to specific social work contract:',
        items: ['The entrusted secret', 'The natural secret', 'The promised secret'],
        correctOrder: ['The natural secret', 'The promised secret', 'The entrusted secret']
      },
      stage2: {
        promptEn: 'Type the key English limitations of Self-Determination and classes of secrets:',
        requiredKeywords: [
          { word: 'capacity', aliases: ['positive and constructive decision making'] },
          { word: 'civil law', aliases: ['civil and moral law'] },
          { word: 'moral law' },
          { word: 'agency function', aliases: ['function of the agency'] },
          { word: 'entrusted secret', aliases: ['natural secret', 'promised secret'] },
          { word: 'preponderant right', aliases: ['rights of society', 'another individual'] }
        ]
      },
      stage3: {
        promptEn: 'Write the complete short answer detailing Self-Determination limitations, secret classes, and confidentiality conflicts.',
        questionType: 'List & Distinguish',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'Four limitations to Client Self-Determination: (1) Client\'s capacity for positive and constructive decision making, (2) Civil law, (3) Moral law, and (4) Function of the agency.',
          'Three classes of confidential information: (1) Natural secret (if revealed, would defame, injure, or unjustly sadden), (2) Promised secret (assurance of non-disclosure given AFTER learning the secret), and (3) Entrusted secret (communicated with prior explicit/implicit agreement of non-disclosure—most common in social work).',
          'Five classes of confidentiality conflicts: (1) Conflict within the client himself, (2) Conflict with rights of another individual, (3) Conflict with rights of the social worker, (4) Conflict with rights of the social agency (principle of preponderant right), and (5) Conflict with rights of society as a whole.'
        ],
        answerBilingualPairs: [
          { en: '4 Limitations of Self-Determination: client\'s capacity, civil law, moral law, agency function.', zh: '案主自決四大限制：案主作出正面建設性決策的能力、民法、道德律、機構職能。' },
          { en: '3 Classes of Secrets: Natural secret, Promised secret (promised AFTER learning), Entrusted secret (prior agreement—most common in SW).', zh: '三類機密：自然秘密、承諾秘密（得知後才承諾）、託付秘密（事前已有共識，社工最常見）。' },
          { en: '5 Conflicts: within client himself, another individual, social worker, social agency (principle of preponderant right), society as a whole.', zh: '五大保密衝突：案主自身更高責任、他人權利、社工權利、機構權利（優勢權利原則）、整體社會權利。' }
        ],
        keywordsOnly: ['capacity', 'civil law', 'moral law', 'agency function', 'natural secret', 'promised secret', 'entrusted secret', 'principle of preponderant right'],
        structureOnly: ['1. 4 Limitations of Self-Determination', '2. 3 Classes of Confidential Information', '3. 5 Classes of Conflicts']
      }
    },
    {
      id: 'm1-sd-07',
      moduleId: 'module1',
      lecture: 'L6',
      category: 'Distinguish',
      tags: ['Must Memorize', 'Common Confusion', 'Teacher Emphasis'],
      isOrderSensitive: false,
      promptEn: 'In emancipatory social work, explain "De-individualization", why "Equality" does NOT mean "Uniformity", and the difference between "Partnership" and "doing for".',
      promptZh: '在解放式實務中，解釋「去個別化（De-individualization）」、為何「平等不等於統一（Equality ≠ Uniformity）」，以及「夥伴關係」與「代勞」的區別。',
      hints: [
        'Emancipatory values supplement Biestek\'s individualistic approach with collective/structural context.',
        '3 emancipatory concepts explained cleanly.',
        'D___ (oppressed groups); E___ ≠ U___ (reinforces inequalities); P___ (working with vs doing for)'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Arrange the 7 Emancipatory Values in standard L6 order:',
        items: ['Equality', 'Authenticity', 'De-individualization', 'Partnership', 'Empowerment', 'Social justice', 'Citizenship'],
        correctOrder: ['De-individualization', 'Equality', 'Social justice', 'Partnership', 'Citizenship', 'Empowerment', 'Authenticity']
      },
      stage2: {
        promptEn: 'Type the key English concepts for De-individualization, Equality vs. Uniformity, and Partnership:',
        requiredKeywords: [
          { word: 'De-individualization', aliases: ['wider context', 'oppressed groups'], confusableWith: ['Individualization'], confusionTip: 'L5 Individualization 聚焦獨特個人；L6 De-individualization 係補充把案主放回宏觀受壓迫群體脈絡理解！' },
          { word: 'Uniformity', aliases: ['Equality does not mean uniformity', 'reinforces'] },
          { word: 'working with', aliases: ['Partnership', 'doing for'] }
        ]
      },
      stage3: {
        promptEn: 'Write the complete explanation of De-individualization, Equality vs. Uniformity, and Partnership.',
        questionType: 'Define & Distinguish',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          'De-individualization supplements individualization by seeing clients in their wider social and political context, especially as members of oppressed groups.',
          'Equality does NOT mean Uniformity because treating everybody identically reinforces existing large-scale inequalities (class, race, gender, disability). Treating people fairly means treating them differently based on different needs.',
          'Partnership means working WITH clients rather than doing FOR them, involving clients as active participants in service planning and policy development.'
        ],
        answerBilingualPairs: [
          { en: 'De-individualization supplements individualization by seeing clients in their wider sociopolitical context as members of oppressed groups.', zh: '去個別化在個別化以外，將案主置於更宏觀的社會政治及受壓迫群體脈絡中理解。' },
          { en: 'Equality does NOT mean Uniformity; treating everyone identically reinforces inequalities, whereas fairness means differentiated treatment for different needs.', zh: '平等不等於統一；「一視同仁」會強化結構不平等，真正公平須按不同需要作差異化對待。' },
          { en: 'Partnership means working WITH clients rather than doing FOR them, engaging them in planning and policy.', zh: '夥伴關係指「與案主同行（working with）」而非「代勞（doing for）」，讓案主參與服務規劃。' }
        ],
        keywordsOnly: ['De-individualization', 'wider context', 'oppressed groups', 'Equality != Uniformity', 'reinforces inequalities', 'working with', 'doing for'],
        structureOnly: ['1. De-individualization (supplement, not replace)', '2. Equality ≠ Uniformity', '3. Partnership (working with vs. doing for)'],
        confusionCheckTip: 'De-individualization 與 Individualization 並非對立取代，而是「supplement and bolster（補充與強化）」！'
      }
    },
    {
      id: 'm1-sd-08',
      moduleId: 'module1',
      lecture: 'Supp L6',
      category: 'List',
      tags: ['Must Memorize', 'Exact Order', 'Long Q Core', 'Teacher Emphasis'],
      isOrderSensitive: true,
      promptEn: 'List the 5 Steps of the integrated Ethical Decision-Making Model and rank the 7 principles of the Ethical Principles Screen (EPS) in EXACT hierarchical order from highest to lowest.',
      promptZh: '按準確次序寫出整合「五步倫理決策模型」及「倫理原則篩選表（EPS）」由高至低的 7 級優先次序。',
      hints: [
        'EPS starts with life safety and ends with doing good.',
        '5 Model Steps + 7 EPS Ranks in exact sequence + crucial reminder on supervision.',
        'EPS: 1. P___ of l___ → 2. S___ j___ → 3. C___ → 4. T___ → 5. F___ → 6. A___ → 7. B___'
      ],
      stage1: {
        type: 'order',
        promptEn: 'Click to rank the 7 Ethical Principles Screen (EPS) principles in EXACT hierarchical order (Rank 1 Highest → Rank 7 Lowest):',
        items: ['Autonomy', 'Confidentiality', 'Protection of life', 'Beneficence', 'Truthfulness', 'Social justice', 'Fidelity'],
        correctOrder: ['Protection of life', 'Social justice', 'Confidentiality', 'Truthfulness', 'Fidelity', 'Autonomy', 'Beneficence']
      },
      stage2: {
        promptEn: 'Type all 7 EPS ranks and the key supervision reminder in English:',
        requiredKeywords: [
          { word: 'Protection of life' },
          { word: 'Social justice' },
          { word: 'Confidentiality' },
          { word: 'Truthfulness' },
          { word: 'Fidelity' },
          { word: 'Autonomy' },
          { word: 'Beneficence' },
          { word: 'consultation', aliases: ['seek approval', 'supervision'] }
        ]
      },
      stage3: {
        promptEn: 'Write the complete 5-Step Ethical Decision-Making Model and the exact 7-rank EPS hierarchy.',
        questionType: 'Exact Order & Explain',
        mustIncludeEvidence: false,
        answerEnglishOnly: [
          '5-Step Ethical Decision-Making Model: Step 1: Identify dilemmas and potential issues (multi-angles, involve client, cultural context, least-harm); Step 2: Apply applicable laws and ethics codes; Step 3: Apply Ethical Principles Screen (EPS); Step 4: Consider possible actions and explore their consequences; Step 5: Decide the best action and follow up with assessment & documentation.',
          'EPS Exact Hierarchical Order (Highest to Lowest): Rank 1: Protection of life → Rank 2: Social justice → Rank 3: Confidentiality → Rank 4: Truthfulness → Rank 5: Fidelity → Rank 6: Autonomy → Rank 7: Beneficence.',
          'Crucial Reminder: Always obtain consultation and seek approval (from supervisors, colleagues, or experts) throughout the process.'
        ],
        answerBilingualPairs: [
          { en: 'Step 1: Identify dilemmas & potential issues; Step 2: Apply applicable laws & ethics codes; Step 3: Apply EPS; Step 4: Consider possible actions & consequences; Step 5: Decide best action, follow up & document.', zh: '五步模型：識別兩難與潛在議題 → 應用適用法例與倫理守則 → 應用 EPS 篩選表 → 構思可行方案及後果 → 決定最佳方案並跟進評估與紀錄。' },
          { en: 'EPS Exact Hierarchy: (1) Protection of life → (2) Social justice → (3) Confidentiality → (4) Truthfulness → (5) Fidelity → (6) Autonomy → (7) Beneficence.', zh: 'EPS 絕對優先次序：(1) 保護生命 → (2) 社會公義 → (3) 保密 → (4) 誠實 → (5) 忠誠／守信 → (6) 自主權 → (7) 行善／利他。' },
          { en: 'Always obtain consultation and seek approval throughout to avoid personal biases or emotional distortion.', zh: '貫穿全程必須隨時尋求諮詢及批准，避免個人偏見或情緒扭曲判斷。' }
        ],
        keywordsOnly: ['Identify dilemmas', 'laws and ethics codes', 'Protection of life', 'Social justice', 'Confidentiality', 'Truthfulness', 'Fidelity', 'Autonomy', 'Beneficence', 'consequences', 'follow up', 'consultation'],
        structureOnly: ['1. Five Steps in sequence', '2. EPS Ranks 1 to 7 exact order', '3. Consultation/Supervision + Documentation'],
        confusionCheckTip: '注意！Rank 3 係 Confidentiality，Rank 4 係 Truthfulness，Rank 5 係 Fidelity，Rank 6 先係 Autonomy！好多人會記錯 Confidentiality 同 Autonomy 位置！'
      }
    },
    {
      id: 'm1-sd-09',
      moduleId: 'module1',
      lecture: 'L5',
      category: 'Short Case',
      tags: ['Long Q Core', 'Common Confusion'],
      isOrderSensitive: false,
      promptEn: 'Short Case Identification: Identify the TWO specific Biestek violations/concepts and give exact case evidence.',
      promptZh: '短案例辨認：指出個案中涉及的兩個 Biestek 原則／違反點，並寫出案例證據。',
      caseSnippetEn: 'When 19-year-old Ah Kit cries and says he hates his life, worker Peter immediately interrupts: "Don\'t worry, everything will get better soon!" Later, Ah Kit reveals a secret, and only AFTER hearing it does Peter promise not to tell anyone.',
      caseSnippetZh: '19歲阿傑大哭說討厭人生時，社工 Peter 立刻打斷：「唔使擔心，好快咩都會好返！」後來阿傑講出一個秘密，Peter 在聽完之後才承諾不告訴任何人。',
      hints: [
        'One blocker to Purposeful Expression of Feelings + one of the 3 classes of confidential information.',
        'Concept 1 + Evidence 1; Concept 2 + Evidence 2.',
        'U___ r___ + T___ p___ s___'
      ],
      stage1: {
        type: 'count_names',
        promptEn: 'Select and order the 2 concepts matching (1) Peter\'s interruption and (2) Peter\'s after-hearing promise:',
        items: ['The promised secret', 'Unrealistic reassurances'],
        correctOrder: ['Unrealistic reassurances', 'The promised secret']
      },
      stage2: {
        promptEn: 'Type both concepts AND exact evidence keywords from the case:',
        requiredKeywords: [
          { word: 'unrealistic reassurances', aliases: ['reassurances'] },
          { word: 'everything will get better', aliases: ['Don\'t worry'] },
          { word: 'promised secret', aliases: ['The promised secret'], confusableWith: ['entrusted secret'], confusionTip: '事前明示或暗示不外洩先係 Entrusted secret；「聽完之後」先承諾不外洩係 Promised secret！' },
          { word: 'after hearing', aliases: ['after'] }
        ]
      },
      stage3: {
        promptEn: 'Write the full short case answer stating both Concepts and Case Evidence.',
        questionType: 'Short Case (Concept + Evidence)',
        mustIncludeEvidence: true,
        answerEnglishOnly: [
          '1. Concept: Unrealistic reassurances (a blocker to Purposeful Expression of Feelings). Case Evidence: Peter immediately interrupts Ah Kit crying by saying "Don\'t worry, everything will get better soon!", which cuts off expression and underestimates Ah Kit\'s anxiety.',
          '2. Concept: The promised secret (class of confidential information). Case Evidence: Only AFTER hearing Ah Kit\'s secret does Peter promise not to tell anyone, rather than a prior explicit/implicit non-disclosure agreement (entrusted secret).'
        ],
        answerBilingualPairs: [
          { en: '1. Unrealistic reassurances (blocker to Purposeful Expression of Feelings) — Evidence: saying "Don\'t worry, everything will get better soon!" while Ah Kit cries.', zh: '1. 不切實際的安慰（阻礙有目的地表達感受）— 證據：打斷阿傑哭泣並說「唔使擔心，好快咩都會好返！」。' },
          { en: '2. The promised secret — Evidence: promising not to tell only AFTER hearing Ah Kit\'s secret.', zh: '2. 承諾秘密 — 證據：Peter 在聽完秘密「之後」才承諾不外洩。' }
        ],
        keywordsOnly: ['Unrealistic reassurances', 'Purposeful Expression of Feelings', 'The promised secret', 'after hearing'],
        structureOnly: ['Point 1: Concept + Evidence + Impact', 'Point 2: Secret Class + Why Promised rather than Entrusted']
      }
    }
  ],

  longCases: [
    {
      id: 'm1-lc-elder-abuse',
      builderType: 'A',
      titleEn: 'Case A1: Mrs. Cheung (Mild Dementia & Elder Abuse) — Ethics, Biestek & 5-Step + EPS',
      titleZh: '長題 A1：患輕度認知障礙的張婆婆遭虐老與疏忽照顧（L3–L6 / Supp L6 倫理決策建構）',
      lectures: 'L3, L4, L5, L6 & Supp L6',
      scenarioEn:
        'Mrs. Cheung, an elderly woman living with mild dementia in Hong Kong, confides in her community social worker, Sarah, during a counseling session (with an implicit understanding of trust) that her son frequently locks her in her room without food when he goes to work and sometimes pushes her when she cries. Mrs. Cheung begs Sarah not to report this to the police or Social Welfare Department because she does not want her son to go to jail and fears being sent to an elderly home. Sarah feels torn between respecting Mrs. Cheung\'s wish and ensuring her safety.',
      scenarioZh:
        '患有輕度認知障礙症的張婆婆在輔導面談中向社區社工 Sarah 透露，兒子上班時經常將她反鎖房內且不留食物，她哭泣時兒子有時更會推撞她。張婆婆懇求 Sarah 不要報警或通報社署，因為她不想兒子坐牢，亦害怕被送入安老院。Sarah 在尊重張婆婆意願與保障其安全之間陷入掙扎。',
      questionPromptEn:
        'Analyze the ethical dilemma using NASW/SWRB codes and Biestek\'s principles (limitations of Self-Determination & Confidentiality), and apply the 5-Step Ethical Decision-Making Model integrated with the Ethical Principles Screen (EPS) to guide Sarah.',
      questionPromptZh:
        '運用 NASW／SWRB 守則及畢斯泰克原則（案主自決與保密原則之限制）分析倫理兩難，並運用整合 EPS 優先次序的五步倫理決策模型指導 Sarah 處理。',
      expectedEPSOrder: ['Protection of life', 'Social justice', 'Confidentiality', 'Truthfulness', 'Fidelity', 'Autonomy', 'Beneficence'],
      rubricChecklist: [
        { id: 'r1', labelEn: 'Identified core ethical dilemma (Self-Determination & Confidentiality vs. Protection of life/safety)', labelZh: '明確指出核心倫理兩難（案主自決與保密 vs. 保護生命安全）', maxMarks: 3 },
        { id: 'r2', labelEn: 'Cited NASW (Dignity & Worth / dual responsibility; 1.07 Confidentiality; 1.14 Lacking capacity) & SWRB (Protection of clients/society; Responsibility)', labelZh: '準確引用 NASW 及 SWRB 具體條文與雙重責任', maxMarks: 4 },
        { id: 'r3', labelEn: 'Applied Biestek\'s Self-Determination 4 limitations (capacity due to mild dementia, civil/moral law) & Entrusted Secret + Confidentiality conflicts (within client / rights of society)', labelZh: '運用 Biestek 自決限制（決策能力、民法道德律）及託付秘密與衝突限制', maxMarks: 4 },
        { id: 'r4', labelEn: 'Completed all 5 Steps (Identify, Laws/Codes, EPS, Possible Actions & Consequences, Decide/Follow-up/Documentation)', labelZh: '完整寫齊 5 步模型每一步的內容與方案後果比較', maxMarks: 6 },
        { id: 'r5', labelEn: 'Applied EPS hierarchy accurately (Rank 1 Protection of life > Rank 3 Confidentiality > Rank 4 Truthfulness > Rank 6 Autonomy) + Consultation/Supervision', labelZh: '正確運用 EPS 排名（生命 > 保密 > 誠實 > 自主）並強調諮詢督導與紀錄', maxMarks: 3 }
      ],
      aiPromptRubric:
        'Marking Criteria (20 marks): (1) Dilemma identification [3]; (2) NASW Core Values/Standards (1.02, 1.07, 1.14, dual responsibility) & SWRB Code (primary objective: protection of clients & society, public trust) [4]; (3) Biestek Self-Determination limitations (capacity, civil/moral law) & Confidentiality (entrusted secret, conflict within client himself & civil law) [4]; (4) 5-Step Model (Identify w/ cultural context & least-harm, Laws/Codes, EPS, Options & Consequences comparing keeping secret vs secret report vs transparent supportive intervention, Decide/Follow-up/Documentation) [6]; (5) EPS Exact Order (Rank 1 Protection of life overrides Rank 3 Confidentiality & Rank 6 Autonomy; Rank 4 Truthfulness) + Obtain consultation and seek approval [3].',
      modelAnswer: {
        englishOnly: [
          'Dilemma & Values/Codes: Core ethical dilemma between Mrs. Cheung\'s Autonomy & Confidentiality versus protecting her life/safety from physical abuse and starvation. Under NASW (Dignity & Worth—dual responsibility; 1.07 Privacy & Confidentiality limits; 1.14 Clients lacking decision-making capacity) and SWRB Code (Primary Objective: protection of clients & society at large; Responsibility & Confidentiality), Sarah must protect vulnerable clients.',
          'Biestek Limitations: (1) Client Self-Determination is limited by Mrs. Cheung\'s capacity for constructive decision-making (mild dementia) and civil/moral law; (2) Confidentiality (entrusted secret) is NOT absolute and ceases due to conflict within the client herself (right to life) and rights of society.',
          'Step 1 (Identify dilemmas & potential issues): Identify safety vs. secrecy, assess Mrs. Cheung\'s capacity (mild dementia), consider Chinese cultural values (fear of family breakdown and institutionalization), apply least-harm principle, and involve Mrs. Cheung from the start.',
          'Step 2 (Apply applicable laws & ethics codes): Review agency elder abuse protocols, relevant laws on abuse/disclosure, and SWRB/NASW guidelines on limited capacity and confidentiality exceptions.',
          'Step 3 (Apply EPS): Rank 1 Protection of life takes absolute precedence over Rank 3 Confidentiality and Rank 6 Autonomy. Rank 4 Truthfulness also requires honest communication with Mrs. Cheung.',
          'Step 4 (Consider actions & consequences): Option A (Keep strictly secret) → Eliminated (grave ongoing harm/starvation). Option B (Secretly report without telling her) → Violates Truthfulness and destroys trust. Option C (Transparently explain duty to protect, consult supervisor, convene multidisciplinary case conference, arrange daycare/respite/caregiver support or temporary shelter alongside protective reporting) → Minimizes harm.',
          'Step 5 (Decide, follow up & document): After obtaining consultation and approval from supervisor, implement Option C, follow up continuously on physical safety and emotional state, reflect, and thoroughly document all decisions and actions.'
        ],
        bilingualPairs: [
          {
            headingEn: 'Dilemma, Codes & Biestek Limitations',
            headingZh: '倫理兩難、守則及畢斯泰克原則限制',
            points: [
              { en: 'Dilemma: Respecting Mrs. Cheung\'s autonomy and confidentiality vs. protecting her life and safety from physical pushing and starvation.', zh: '核心兩難：尊重張婆婆自主與保密意願，與保障其人身安全及生命免受虐待飢餓之間的衝突。' },
              { en: 'Biestek: Self-determination is limited by client\'s capacity (mild dementia) and civil/moral law; Confidentiality (entrusted secret) is overridden by conflict within the client herself (right to life).', zh: '畢斯泰克限制：張婆婆因輕度認知障礙令決策能力受限，且自決受民法道德律限制；託付秘密亦因保障其生命權的衝突而終止。' },
              { en: 'NASW/SWRB: Fulfill dual responsibility (NASW 1.07, 1.14) and SWRB primary objective (protect clients and society).', zh: '守則：恪守雙重責任及 SWRB 保障案主與社會公眾之首要目標。' }
            ]
          },
          {
            headingEn: '5-Step Model + EPS & Supervision',
            headingZh: '五步倫理決策模型、EPS 與諮詢督導',
            points: [
              { en: 'Step 1 (Identify): Evaluate all rights/welfare, cultural context (Chinese family values & fear of elderly home), mild dementia capacity, least-harm principle, involve Mrs. Cheung from start.', zh: 'Step 1（識別）：評估各方權益、文化脈絡（華人重視家庭及抗拒院舍）、認知能力、「最少傷害」原則並讓案主參與。' },
              { en: 'Step 2 (Laws & Codes): Check elder abuse laws, agency guidelines, SWRB & NASW codes.', zh: 'Step 2（法例守則）：查閱虐老法例、機構程序及 SWRB/NASW 守則。' },
              { en: 'Step 3 (EPS): Rank 1 Protection of life > Rank 3 Confidentiality > Rank 4 Truthfulness > Rank 6 Autonomy.', zh: 'Step 3（EPS 篩選）：第一級「保護生命」絕對凌駕於第三級「保密」及第六級「自主權」，並兼顧第四級「誠實」。' },
              { en: 'Step 4 (Actions & Consequences): Reject Option A (secret → fatal risk) and Option B (secret report → violates Truthfulness); choose Option C (transparent explanation + multidisciplinary case conference + caregiver/daycare/safe shelter support).', zh: 'Step 4（方案與後果）：剔除絕對保密及暗中通報（違誠實毀信任），揀選坦誠解釋、召開跨專業會議並配合護老支援與暫託／庇護。' },
              { en: 'Step 5 (Decide & Follow-up): Obtain supervisor consultation/approval, execute Option C, continuously follow up safety, reflect, and document.', zh: 'Step 5（決定與跟進）：隨時諮詢督導獲批後執行、持續評估安全及做好文件紀錄（Documentation）。' }
            ]
          }
        ],
        keywordsOnly: ['Protection of life (Rank 1)', 'Confidentiality (Rank 3)', 'Truthfulness (Rank 4)', 'Autonomy (Rank 6)', 'Entrusted secret', 'Capacity', 'Least-harm', 'Obtain consultation and seek approval', 'Documentation'],
        structureOnly: ['1. Identify Dilemma + Cultural Context', '2. NASW/SWRB + Biestek Limitations', '3. 5-Step Model Step 1 to Step 5', '4. EPS Rank Comparison', '5. Supervision + Documentation']
      }
    },
    {
      id: 'm1-lc-colleague-private',
      builderType: 'A',
      titleEn: 'Case A2: Private Practice Recruitment, Colleague Impairment & Client Harm (L3, L4, L5, Supp L6)',
      titleZh: '長題 A2：同工帶醉上班、私下招攬案主作私人執業與青少年自傷秘密（L3–L6 綜合倫理個案）',
      lectures: 'L3, L4, L5, L6 & Supp L6',
      scenarioEn:
        'Yan (16) tells youth social worker Alan during a session (with prior understanding of non-disclosure) that she plans to harm herself tonight and begs him not to tell anyone. Meanwhile, Alan discovers his senior colleague, Ken, frequently comes to work intoxicated, misses appointments, and privately hands out business cards offering discounted weekend private therapy to agency clients without the agency\'s consent. Alan hesitates to report Ken to preserve workplace harmony.',
      scenarioZh:
        '16歲的阿欣在事先已有不外洩共識的面談中，告訴青年社工 Alan 她計劃今晚嚴重自傷並懇求保密。同時，Alan 發現資深同工阿健經常帶醉上班、遺忘預約，並未經機構同意私下向機構案主派發折扣私人輔導卡片招攬生意。Alan 為維持辦公室和諧而猶豫是否處理阿健的問題。',
      questionPromptEn:
        'Identify all ethical violations by Ken and Alan under NASW and SWRB codes, explain confidentiality limits in Yan\'s case, and apply the 5-Step Model with EPS (plus supervision) to guide Alan\'s actions on both issues.',
      questionPromptZh:
        '指出阿健及 Alan 在 NASW 與 SWRB 守則下的違規行為，說明阿欣個案的保密限制，並運用整合 EPS 的五步倫理決策模型指導 Alan 處理。',
      expectedEPSOrder: ['Protection of life', 'Social justice', 'Confidentiality', 'Truthfulness', 'Fidelity', 'Autonomy', 'Beneficence'],
      rubricChecklist: [
        { id: 'c1', labelEn: 'Cited SWRB Agency principle (must NOT recruit agency clients for private practice without consent) & NASW 1.06 Conflicts of Interest / 4.07 Solicitations', labelZh: '指出阿健違反 SWRB 對機構原則（私下招攬案主）及 NASW 1.06/4.07', maxMarks: 4 },
        { id: 'c2', labelEn: 'Cited NASW 4.05 Impairment & 1.04/4.01 Competence (Ken intoxicated) + NASW 2.08 & 2.10 (Alan ignoring colleague impairment/unethical conduct)', labelZh: '指出阿健 4.05 功能受損／勝任能力及 Alan 違反 2.08/2.10 對同工責任', maxMarks: 4 },
        { id: 'c3', labelEn: 'Applied Biestek Entrusted Secret & Conflict within client / Self-Determination limits (capacity & civil/moral law) in Yan\'s case', labelZh: '運用 Biestek 託付秘密及案主自身生命衝突／自決限制分析阿欣個案', maxMarks: 4 },
        { id: 'c4', labelEn: 'Applied 5-Step Model (Identify, Codes, EPS Rank 1 Protection of life > Rank 3 Confidentiality > Rank 4 Truthfulness > Rank 6 Autonomy, Actions/Consequences, Decide/Follow-up)', labelZh: '完整套用五步倫理決策模型及 EPS 排名比較方案後果', maxMarks: 5 },
        { id: 'c5', labelEn: 'Emphasized immediate consultation/supervision (NASW 2.05 / Supp L6) and clear documentation', labelZh: '強調諮詢督導（Consultation/Supervision）及妥善紀錄', maxMarks: 3 }
      ],
      aiPromptRubric:
        'Marking Criteria (20 marks): (1) Ken\'s violations: SWRB Agency rule against recruiting clients for private practice without consent, NASW 1.06 Conflicts of Interest, 4.07 Solicitations, 4.05 Impairment, 1.04/4.01 Competence [4]; (2) Alan\'s duty to colleagues: NASW 2.08 Impairment of Colleagues & 2.10 Unethical Conduct of Colleagues & 2.05 Consultation + SWRB Primary Objective (protection of clients/society, public trust) [4]; (3) Biestek principles: Entrusted secret overridden by conflict within client herself; Self-Determination limited by capacity/civil/moral law [4]; (4) 5-Step Model + EPS Rank 1 Protection of life > Rank 3 Confidentiality > Rank 4 Truthfulness > Rank 6 Autonomy [5]; (5) Supervision consultation, transparent communication with Yan, addressing Ken constructively/reporting, and documentation [3].',
      modelAnswer: {
        englishOnly: [
          'Code Violations (Ken & Alan): Ken violates SWRB Agency principle (must NOT use institutional affiliation to recruit clients for private practice without consent), NASW 1.06 Conflicts of Interest, 4.07 Solicitations, 4.05 Impairment (intoxicated at work), and 1.04/4.01 Competence. Ignoring this violates Alan\'s duties under NASW 2.08 Impairment of Colleagues and 2.10 Unethical Conduct of Colleagues, undermining SWRB\'s primary objectives (protecting clients and public trust).',
          'Yan\'s Case & Biestek: Yan\'s disclosure is an entrusted secret, and Alan values her self-determination, yet both are limited by her capacity/crisis distress and a conflict within Yan herself (her right to life).',
          '5-Step Model + EPS: Step 1 Identify dual dilemmas (Yan\'s acute self-harm vs. secrecy; Ken\'s impairment/solicitation vs. workplace harmony), involve Yan, apply least-harm. Step 2 Apply SWRB & NASW codes and agency crisis/disciplinary policies. Step 3 EPS: Rank 1 Protection of life overrides Rank 3 Confidentiality, Rank 5 Fidelity, and Rank 6 Autonomy (for both Yan\'s crisis and protecting clients harmed by Ken\'s intoxication). Rank 4 Truthfulness requires being honest with Yan. Step 4 Evaluate options (silence/hiding causes grave harm; secret reporting harms trust; transparent crisis intervention + confronting/reporting Ken protects clients). Step 5 Obtain supervisor consultation & approval immediately, execute safety plan for Yan, address Ken through direct/supervisory channels, follow up, and document everything.'
        ],
        bilingualPairs: [
          {
            headingEn: 'Ethical Code Violations (Ken & Alan)',
            headingZh: '阿健與 Alan 的守則違規分析',
            points: [
              { en: 'Ken violates SWRB Agency rule (no private practice client recruitment without agency consent), NASW 1.06 Conflicts of Interest, 4.07 Solicitations, 4.05 Impairment, and 1.04/4.01 Competence.', zh: '阿健違反 SWRB 對機構守則（未經同意不得招攬案主作私人執業）、NASW 1.06 利益衝突、4.07 招攬、4.05 功能受損及勝任能力。' },
              { en: 'Alan violates NASW 2.08 Impairment of Colleagues & 2.10 Unethical Conduct of Colleagues if he stays silent to keep harmony.', zh: 'Alan 若為維持關係而置之不理，則違反 NASW 2.08 及 2.10 對同工的倫理責任。' }
            ]
          },
          {
            headingEn: '5-Step Model + EPS & Biestek Application',
            headingZh: '五步模型、EPS 與畢斯泰克原則運用',
            points: [
              { en: 'Step 1 & Biestek: Yan\'s entrusted secret & self-determination are limited by crisis capacity and conflict within herself (saving her life).', zh: 'Step 1 及 Biestek：阿欣的託付秘密及自決權因自身生命危機而受限。' },
              { en: 'Step 2 & 3 (EPS): Apply SWRB/NASW codes; EPS Rank 1 Protection of life > Rank 3 Confidentiality > Rank 4 Truthfulness > Rank 6 Autonomy.', zh: 'Step 2 & 3 (EPS)：按 EPS 次序，保護生命（第1級）凌駕保密（第3級）與自主（第6級），並堅守誠實（第4級）。' },
              { en: 'Step 4 & 5: Reject staying silent; transparently explain breaking confidentiality to Yan with crisis intervention, address/report Ken via consultation/supervision (NASW 2.05), follow up and document.', zh: 'Step 4 & 5：向阿欣坦誠交代並保護安全，透過督導諮詢及報告機制處理阿健行為，跟進及妥善紀錄。' }
            ]
          }
        ],
        keywordsOnly: ['SWRB Agency private practice rule', 'NASW 1.06', 'NASW 4.05', 'NASW 2.08', 'NASW 2.10', 'Entrusted secret', 'Rank 1 Protection of life', 'Rank 4 Truthfulness', 'Consultation & Documentation'],
        structureOnly: ['1. Ken\'s Violations (Agency/Client/Professional)', '2. Alan\'s Duty to Colleagues & Public Trust', '3. Yan\'s Biestek Limitations', '4. 5-Step Model + EPS + Supervision']
      }
    }
  ]
};
