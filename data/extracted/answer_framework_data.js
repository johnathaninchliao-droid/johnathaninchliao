// 核准後的詳解結構化資料，題庫 id 作為索引。
// 此檔位於 data/extracted/，可隨公開 repo 發布；原始圖留在 data/originals/詳解/。
window.EXPLANATION_ANSWERS = {
  "115年第4-1次初級AI應用規劃師_第二科_生成式AI應用與規劃_公告試題_20260410164328.pdf#q21": {
    "exam_info": {
      "code": "115.4-1.第二科.(21)",
      "level": "初級",
      "category": "生成式 AI 應用 / AI Agent 開發框架與 OpenAI AgentKit"
    },
    "diagram_layout": "four_step_feedback_loop",
    "question_scene": {
      "title": "階段 1：場景與需求（OpenAI AgentKit 定位）",
      "text": "關於 2025 年 OpenAI 提供的 AgentKit，何者最能描述其主要用途？",
      "keywords": [
        "OpenAI AgentKit",
        "2025 年 AI Agent 工具包",
        "自主 AI 代理 (AI Agents)",
        "Agent 構建與測試排錯",
        "SDK 與工作流編排"
      ],
      "scene_lines": [
        "場景：2025 年 OpenAI 推出的 AgentKit。",
        "核心目標：開發者需快速構建、測試、排錯與部署自主 AI（AI Agents）代理。"
      ],
      "pain_points": [
        "從零開發 Agent 需處理工具調用、記憶管理與狀態流轉。",
        "需一站式開發工具包（SDK）！"
      ]
    },
    "correct_answer": {
      "option": "D",
      "title": "提供開發者快速構建、測試、排錯與部署自主 AI 代理（AI Agents）的完整軟體開發工具包（SDK / Framework）",
      "image_text": "AgentKit 為 OpenAI 提供之 AI Agent 開發工具包，包含 Agent 工作流編排、Function Calling 封裝、測試與可視化排錯 SDK。",
      "explanation": "OpenAI AgentKit 為專門針對 AI Agent 開發者設計的一站式開發工具包，整合了 Agent 工作流編排、Function Calling 封裝、多輪記憶狀態管理以及可視化 Trace 排錯工具，大幅降低生產級 Agent 的建置與部署門檻。"
    },
    "incorrect_options_analysis": [
      {
        "option": "A",
        "description": "建立強化式學習（Reinforcement Learning）訓練所需的互動式模擬環境",
        "reason": "錯誤：混淆 OpenAI Gym / Gymnasium 強化學習模擬環境，非 AgentKit 之用途。"
      },
      {
        "option": "B",
        "description": "提供代理（Agent）模型的大規模預訓練與權重優化機制",
        "reason": "錯誤：預訓練 (Pre-training) 與權重優化屬於基礎模型 (Base Model) 訓練範疇，AgentKit 專注於上層應用開發與 Agent 工作流編排。"
      },
      {
        "option": "C",
        "description": "「Agent-to-Agent」的代理通訊協議",
        "reason": "錯誤：混淆 Anthropic MCP (Model Context Protocol) 或跨平台 Agent 代理通訊協定 (Agent-to-Agent Protocol)。"
      }
    ],
    "how_to_select_correct_answer": [
      "1. 認明工具包定位：AgentKit 名稱中的 'Kit' 代表軟體開發工具包 (Software Development Kit / Tooling)。",
      "2. 對齊核心功能：用於幫助開發者快速『構建、測試、排錯與部署 AI Agent』。",
      "3. 秒殺排除錯置項：排除 RL 模擬環境 (A)、模型預訓練 (B) 與跨平台通訊協議 (C)，鎖定正解 (D)！"
    ],
    "reasoning": {
      "title": "階段 3：推論與原理（AgentKit 核心架構）",
      "core_elements": [
        "感知與規劃（Planning）：LLM 推理決策與 ReAct 思考迴路（Loop）。",
        "工具調用（Tools）：自動化 Function Calling 與 Web/API 工具整合。",
        "記憶與狀態（Memory）：多輪對話狀態保持與 Context Window 寬度。"
      ],
      "developer_empowerment": "降低 Agent 開發門檻，實現生產級 Agent 部署。"
    },
    "delivery": {
      "title": "階段 4：營運與交付（企業落地效益）",
      "agile_items": [
        "開發週期縮短：由數月降至數天。",
        "可觀察性（Observability）：內建 Trace & Debugging，即時追蹤 Agent 思考鏈。",
        "生態整合：無縫串接 OpenAI API 與企業內部 API。"
      ],
      "conclusion": "AgentKit 為 Agent 開發全生命週期工具包！"
    },
    "exam_motive": "測試考生能否精準理解 AgentKit 為『Agent 開發工具包』（D），並精準排斥 RL 環境（A）、預訓練機制（B）與 Agent 通訊協定（C）等錯置項。",
    "exam_motive_keywords": [
      "#AgentKit",
      "#OpenAI",
      "#AIAgents",
      "#AgentFramework",
      "#初級第二科(21)"
    ],
    "difficulty_reason": "考查 2025 年知名 AI 廠商（OpenAI）AgentKit 框架之主要用途，屬科技新知與概念常識題，無須複雜代碼撰寫，符合初級範圍。",
    "source_notes": [
      {
        "source": "OpenAI 官方博客《Introducing AgentKit》",
        "url": "https://openai.com/index/introducing-agentkit",
        "published": "2025-10-06",
        "verified_on": "2026-11-22",
        "supports": "正解 D：AgentKit 為建置、部署、優化 AI Agent 的完整工具組（Agent Builder / ChatKit / Evals / Connector Registry）",
        "note": "官方 2026-06-03 更新：Agent Builder 與 Evals 將於 2026-11-30 起停止提供；不影響本題考試當時之正解。"
      },
      {
        "source": "TechCrunch：OpenAI launches AgentKit to help developers build and ship AI agents",
        "url": "https://techcrunch.com/2025/10/06/openai-launches-agentkit-to-help-developers-build-and-ship-ai-agents/",
        "published": "2025-10-06",
        "verified_on": "2026-11-22",
        "supports": "Sam Altman 於 DevDay 2025 發表 AgentKit；支持右下角發明者欄位的人名歸屬"
      }
    ],
    "historical_and_standards": {
      "inventors": [
        "Sam Altman / OpenAI Team (2024-2025 年 OpenAI Agent Infrastructure 標準與 AgentKit)"
      ],
      "design_purpose": "提供開發者快速構建、測試、排錯與部署自主 AI Agent 之全套工具包與 SDK，推動 AI Agent 生產級應用普及。"
    },
    "concept_matrix": [
      {
        "option": "A",
        "concept": "強化學習模擬環境",
        "verdict": "錯置"
      },
      {
        "option": "B",
        "concept": "模型預訓練與權重優化",
        "verdict": "錯置"
      },
      {
        "option": "C",
        "concept": "Agent 通訊協定",
        "verdict": "錯置"
      },
      {
        "option": "D",
        "concept": "AgentSDK 開發工具包",
        "verdict": "正解"
      }
    ],
    "priority_steps": [
      "建構自主 AI Agent",
      "整合 Agent 使用的工具",
      "開發任務流程與工作流",
      "測試、除錯並部署 Agent"
    ],
    "feedback_loop": {
      "from": 4,
      "to": 1,
      "label": "迭代回饋"
    }
  },
  "115年第4-2次初級AI應用規劃師_第一科_人工智慧基礎概論_公告試題_20260604212644.pdf#q1": {
    "exam_info": {
      "code": "115.4-2.第一科.(01)",
      "level": "初級",
      "category": "自然語言處理 (NLP) / 去識別化社群輿情分析與範式"
    },
    "question_scene": {
      "title": "階段 1：場景與需求（社群輿情分析痛點卡）",
      "text": "某地方政府委託資料科學團隊，針對選舉期間的社群媒體貼文進行大規模輿情分析，目標是了解選民對各政策議題的態度傾向。團隊規劃整合多種AI 技術以提升分析涵蓋率。下列哪一種技術組合最符合上述需求，且不涉及對特定個人的身份辨識？",
      "keywords": [
        "社群輿情分析",
        "公開貼文",
        "去識別化",
        "PII 隱私防護",
        "NLP 自然語言處理"
      ],
      "scene_lines": [
        "場景需求：地方政府委託資料科學團隊，針對選舉期間社群媒體貼文進行大規模輿情分析，目標是了解選民對各政策議題之態度傾向。",
        "核心約束：必須提升分析涵蓋率，且「不涉及對特定個人的身份辨識」（完全去識別化 / PII 隱私防護）。",
        "關鍵特徵：公開社群貼文、巨量非結構化文本、議題聲量與情緒極性聚類。"
      ],
      "pain_points": [
        "巨量非結構化文本難以人工逐篇分析，亟需自動化輿情主題與情緒提煉。",
        "涉及選舉公眾議題，必須嚴格遵守個人資料隱私防護規範（去識別化/PII Shielding）。"
      ]
    },
    "correct_answer": {
      "option": "A",
      "title": "情感分析結合關鍵詞提取，分析貼文內容的立場與高頻議題詞彙",
      "image_text": "概念：(A) 網路爬蟲 + NLP (情緒分析 / 主題建模)。理由：網路爬蟲自動批次擷取社群公開貼文；NLP 進行情緒極性與主題聚類，完全去識別化且不侵犯個人隱私。",
      "explanation": "情感分析結合關鍵詞提取能自動分析大量公開貼文的立場與高頻詞彙，完全聚焦於群體宏觀趨勢，既達成政策民意洞察，又完全不需蒐集或識別特定個人身分。"
    },
    "incorrect_options_analysis": [
      {
        "option": "B",
        "description": "文本分類結合人臉辨識，辨識發文者身份後再進行政治立場分類",
        "reason": "[錯置] 人臉辨識：人臉辨識精確識別個人生物特徵，嚴重違背「不辨識個人」前提與 PII。"
      },
      {
        "option": "C",
        "description": "語音辨識結合影像辨識，將選舉造勢影片轉換為可分析的文字資料，並進行內容整理與主題歸納",
        "reason": "[錯置] 語音與影像辨識：造勢影片非「社群貼文」，屬於線下影音整理，範疇錯置。"
      },
      {
        "option": "D",
        "description": "推薦系統結合社群圖譜分析，針對個別使用者預測其投票選擇",
        "reason": "[錯置] 推薦系統 + 社群圖譜：針對個體預測投票屬定向推播與監控，偏離總體議題趨勢分析。"
      }
    ],
    "reasoning": {
      "title": "階段 3：對抗與推論（NLP 輿情與主題建模原理）",
      "core_elements": [
        "自然語言處理 (NLP)：利用斷詞 (Segmentation) 與 TF-IDF/Embedding 將社群巨量非結構化文字轉為特徵向量。",
        "主題建模 (LDA)：Latent Dirichlet Allocation 無監督自動歸納選民關心的政策議題群組 (如交通、育兒、房價)。",
        "情緒極性計算：Sentiment Analysis 評估選民對各議題之正向、中立、負向態度百分比。"
      ],
      "developer_empowerment": "透過無監督與半監督 NLP 技術，在無需個資標註的情況下提煉群體共識與輿情動態。"
    },
    "delivery": {
      "title": "階段 4：營運與交付（去識別化與合規報告交付）",
      "agile_items": [
        "數據去識別化 (Anonymization)：採集時自動遮蔽 User ID、姓名、頭像與 IP 等個人敏感欄位 (PII Shielding)。",
        "聚合統計與民意畫像：僅呈現總體議題討論聲量、情緒分布與時間變化趨勢，保障個人隱私。",
        "政策決策輔助：提供公部門智慧施政依據，兼顧民意洞察與個人資料保護法規 (GDPR/個資法)。"
      ],
      "conclusion": "兼顧民意洞察深度與個人隱私合規之最佳技術架構！"
    },
    "priority_steps": [
      "批次擷取社群公開貼文",
      "去識別化處理與 PII 遮蔽",
      "文本斷詞與主題建模 LDA",
      "情緒分析極性計算",
      "產出政策議題趨勢報告"
    ],
    "feedback_loop": {
      "from": 5,
      "to": 2,
      "label": "去識別化與精準度監控"
    },
    "exam_motive": "測試考生能否識別『大規模社群輿情分析』需依賴『網路爬蟲 + NLP (情緒/主題)』，並精準排除人臉辨識 (B)、造勢影片 (C) 及投票預測 (D)。",
    "exam_motive_keywords": [
      "#社群輿情分析",
      "#NLP",
      "#主題建模",
      "#去識別化",
      "#初級第一科(01)"
    ],
    "difficulty_reason": "本題考查網路爬蟲與自然語言處理 (NLP) 在去識別化社群輿情分析之基礎應用。重點在於識別多源文字採集與主題/情緒分析技術選型，不涉及複雜深度學習模型矩陣或微調推導，觀念直觀，高度符合初級能力檢定範疇。",
    "historical_and_standards": {
      "inventors": [
        "Blei et al. (2003 年 LDA 主題建模創始理論)",
        "Pang & Lee (2008 年 Sentiment Analysis 輿情分析)",
        "GDPR / Taiwan PDPA (個人資料保護法匿名化規範)"
      ],
      "design_purpose": "在大規模公部門民意探詢與選民個人資安隱私保護之間，建立兼具效率與合規之最佳技術平衡。"
    }
  },
  "115年第4-2次初級AI應用規劃師_第一科_人工智慧基礎概論_公告試題_20260604212644.pdf#q2": {
    "exam_info": {
      "code": "115.4-2.第一科.(02)",
      "level": "初級",
      "category": "機器學習基礎 / 物流 AI 機器學習三大學習範式逆向選答剖析"
    },
    "question_scene": {
      "title": "階段 1：場景與任務（智慧物流 AI 多任務應用）",
      "text": "某物流公司正在規劃導入 AI系統以優化多項業務流程，包含異常包裹偵測、路線自動規劃與倉儲揀貨效率提升。技術團隊在評估過程中，針對不同任務的資料特性與學習目標，討論應採用哪種機器學習方式。請問下列對於各學習方式的敘述，何者有誤？",
      "keywords": [
        "智慧物流 AI",
        "監督式學習",
        "非監督式學習",
        "強化學習",
        "逆向選答"
      ],
      "scene_lines": [
        "【物流 AI 多任務場景】：某物流公司規劃導入 AI 優化業務：1. 異常包裹偵測 (二分類) 2. 倉儲揀貨動線 (分群) 3. 路線自動規劃 (試錯)。",
        "【題目核心問法】：針對三大學習範式敘述，請問『何者有誤？』"
      ],
      "pain_points": [
        "不同物流任務對標註資料的需求截然不同，混淆學習範式將導致模型開發失敗。",
        "逆向選答題（何者有誤），需一眼看出違反範式底層鐵律的選項。"
      ]
    },
    "correct_answer": {
      "option": "D",
      "title": "非監督式學習（Unsupervised Learning）可用於異常包裹偵測，並能在缺乏標註資料的情況下，準確判斷每筆資料是否屬於特定異常類別",
      "image_text": "【正解選定理由】：本題問『何者有誤』。選項 (D) 混淆了 ML 範式的資料需求或機制鐵律（如主張非監督帶標籤或強化學習免互動），背離原理，故為 100% 正確解答。",
      "explanation": "非監督式學習在缺乏標籤的情況下，僅能依特徵相似度進行資料分群或離群值偵測，無法直接「準確判斷每筆資料是否屬於特定異常類別」（若要分類特定類別必須仰賴監督式學習的標註資料）。故 (D) 敘述錯誤，為正解。"
    },
    "incorrect_options_analysis": [
      {
        "option": "A",
        "description": "監督式學習（Supervised Learning）適合用於異常包裹偵測，前提是須備有大量已標註為正常或異常的歷史資料",
        "reason": "正確敘述：包裹異常偵測需歷史已標註數據 (X, Y)，屬標準監督式二分類。"
      },
      {
        "option": "B",
        "description": "非監督式學習（Unsupervised Learning）可用於分析倉儲揀貨動線的潛在分群，但無法直接預測特定行為的對錯",
        "reason": "正確敘述：揀貨動線潛在分群，無標籤無法評估對錯，屬非監督分群特性。"
      },
      {
        "option": "C",
        "description": "強化學習（Reinforcement Learning）適合應用於路線規劃，模型透過反覆嘗試與環境回饋，逐步找出最佳配送策略",
        "reason": "正確敘述：路線規劃依算與環境試錯回饋尋找最佳策略，屬標準強化學習。"
      }
    ],
    "reasoning": {
      "title": "階段 3：推論與原理（ML 三大範式核心鐵律）",
      "core_elements": [
        "1. 監督式學習 (Supervised)：必備成對標籤 (X, Y)，適用分類與迴歸預測。",
        "2. 非監督式學習 (Unsupervised)：僅有特徵 X，零標籤，適用資料分群與降維。",
        "3. 強化學習 (Reinforcement)：狀態 S + 動作 A + 獎勵 R，適用動態序列決策試錯。"
      ],
      "developer_empowerment": "依業務任務屬性與數據標註成本，精準匹配對應的機器學習學習範式。"
    },
    "delivery": {
      "title": "階段 4：營運與交付（智慧物流 AI 對齊落地）",
      "agile_items": [
        "數據品質驗證：確定歷史數據是否含精準標籤，防止無標籤任務硬套監督式導致開發失敗。",
        "演算法選型匹配：高風險決策採監督式，路徑規劃採強化學習。",
        "實體部署與對齊：整合倉儲與車隊即時系統，發揮多智能體協同效益。"
      ],
      "conclusion": "三大學習範式精準分工，確保智慧物流系統穩健落地！"
    },
    "priority_steps": [
      "釐清業務任務與資料屬性",
      "檢視是否具備高質量歷史標籤",
      "匹配最佳 ML 學習範式",
      "模型訓練與指標評估驗收",
      "實體部署與動態監控"
    ],
    "feedback_loop": {
      "from": 5,
      "to": 3,
      "label": "範式評估與標註品質動態微調"
    },
    "exam_motive": "測試考生能否釐清物流 AI 各業務任務對應之機器學習範式，並精準指認混淆標籤需求與試錯機制之錯誤敘述。",
    "exam_motive_keywords": [
      "#機器學習範式",
      "#監督式學習",
      "#非監督式學習",
      "#強化學習",
      "#異常偵測",
      "#揀貨分群",
      "#路線規劃",
      "#逆向選答"
    ],
    "difficulty_reason": "本題考查機器學習三大學習範式 (Supervised, Unsupervised, Reinforcement Learning) 之資料需求與適用場景，屬基礎概念選型題，無須矩陣微分運算，高度符合初級能力檢定範疇。",
    "historical_and_standards": {
      "inventors": [
        "Arthur Samuel (1959 年開創 ML 概念)",
        "Tom Mitchell (1997 年定義 ML 範式)",
        "Richard Sutton (1998 年 Reinforcement 基礎理論)"
      ],
      "design_purpose": "確立機器學習任務分類依據，引導企業依據數據結構選擇最佳 AI 技術。"
    }
  },
  "115年第4-2次初級AI應用規劃師_第一科_人工智慧基礎概論_公告試題_20260604212644.pdf#q4": {
    "exam_info": {
      "code": "115.4-2.第一科.(04)",
      "level": "初級",
      "category": "金融科技 / 極速 AI 金融高頻交易與即時決策選型"
    },
    "question_scene": {
      "title": "階段 1：場景與需求（毫秒級高頻交易）",
      "text": "某金融科技公司的交易系統，在毫秒等級的時間內持續掃描跨市場價格差異、分析大量即時報價，並自動執行交易指令。系統架構師在技術選用評估時，需確認該系統於即時交易決策中最核心依賴的 AI技術能力。下列何者最符合上述需求？",
      "keywords": [
        "高頻交易",
        "跨市場套利",
        "即時串流分析",
        "毫秒級決策",
        "機器學習與強化學習"
      ],
      "scene_lines": [
        "【業務痛點與場景】：跨市場微秒/毫秒級價格差，海量即時行情報價串流分析，自動化執行高頻極速下單。",
        "【評估硬性指標】：高頻即時 Time-Series，延遲要求 < 1 毫秒 (Sub-ms)，線上極速自動對帳套利與高頻自動止損限額。"
      ],
      "pain_points": [
        "毫秒級高頻報價資料流龐大且轉瞬即逝，傳統批次處理無法即時捕捉套利空間。",
        "需要極低延遲的動態決策模型，能在極端市場波動下自動止損並執行最佳指令。"
      ]
    },
    "correct_answer": {
      "option": "B",
      "title": "串流資料分析與即時機器學習（Streaming Analytics & Real-Time ML）",
      "image_text": "正解：(B) 強化學習/即時 ML。關鍵：毫秒級極速串流分析，最佳跨市場套利指令，原理為即時 Reward 極大化，100% 契合高頻交易核心需求！",
      "explanation": "高頻交易需在毫秒內連續分析串流行情並決定買賣，核心仰賴串流資料分析與即時機器學習（或強化學習動態決策），以在極短時效內完成特徵運算與最佳化下單。"
    },
    "incorrect_options_analysis": [
      {
        "option": "A",
        "description": "自然語言處理（NLP）",
        "reason": "[錯置] 新聞 NLP：屬輔助情緒指標，處理延遲在秒~分級，對高頻交易太慢。"
      },
      {
        "option": "C",
        "description": "生成對抗網絡（GAN）",
        "reason": "[錯置] GAN 離線模擬：屬風控壓力測試，非即時線上執行引擎。"
      },
      {
        "option": "D",
        "description": "推薦系統（Recommender Systems）",
        "reason": "[錯置] 推薦系統：屬個人化商品或投資組合推薦，非毫秒級自動撮合套利。"
      }
    ],
    "reasoning": {
      "title": "階段 3：推論與原理（即時串流與強化學習）",
      "core_elements": [
        "時序特徵提取 (RNN/LSTM/TCN)：微秒級訂單簿 (L2/L3) 數據建模。",
        "強化學習 (RL) 策略網路 (Policy)：狀態 S 包含即時盤口，動作 A 為買進/賣出/撤單，獎勵 R 為扣除滑點之淨套利利潤。",
        "低延遲推論 (C++ / FPGA / GPU)：毫秒級自動特徵工程，抗市場噪訊與動態流動性評估。"
      ],
      "developer_empowerment": "結合串流管線與極低延遲推論引擎，實現高吞吐量生產級高頻交易系統。"
    },
    "delivery": {
      "title": "階段 4：營運與交付（高頻低延遲架構）",
      "agile_items": [
        "高頻交易架構落地：專屬極速 API / Direct Access，交易所主機託管 (Co-location) 機房。",
        "熔斷與自動風控開關 (Kill Switch)：極端黑天鵝防範 (Flash Crash)，人機協作 (HITL) 參數審查。",
        "合規監管日誌與審計軌跡：資本利得與套利合規報告交付。"
      ],
      "conclusion": "建立極速低延遲 AI 金融交易體系，實現跨市場高效套利！"
    },
    "priority_steps": [
      "擷取跨市場 L2/L3 即時報價串流",
      "即時特徵工程與微秒級時序預測",
      "強化學習策略引擎即時選擇動作",
      "極速觸發並自動發送交易指令",
      "結算套利利潤與即時風控監控"
    ],
    "feedback_loop": {
      "from": 5,
      "to": 2,
      "label": "執行滑點與策略模型動態校正微調"
    },
    "exam_motive": "測試考生能否識別「毫秒級高頻極速交易」核心依賴即時串流 ML 與強化學習，精準排除新聞 NLP (A)、GAN (C)、推薦系統 (D)。",
    "exam_motive_keywords": [
      "#毫秒級",
      "#跨市場價差",
      "#自動下單",
      "#即時串流",
      "#強化學習",
      "#初級第一科(04)"
    ],
    "difficulty_reason": "本題考查高頻交易中即時串流資料處理與 AI 核心能力之選型對齊，屬基礎技術觀念題，高度符合初級能力檢定範疇。",
    "historical_and_standards": {
      "inventors": [
        "Richard Sutton & Andrew Barto (1998 年 Reinforcement Learning)",
        "FIX Protocol Ltd. (Financial Information eXchange 協定標準)"
      ],
      "design_purpose": "建立極速低延遲 AI 金融交易體系，實現跨市場高效套利。"
    }
  },
  "115年第4-2次初級AI應用規劃師_第一科_人工智慧基礎概論_公告試題_20260604212644.pdf#q5": {
    "exam_info": {
      "code": "115.4-2.第一科.(05)",
      "level": "初級",
      "category": "AI 倫理與法規 / 低收入補助審核之演算法公平性"
    },
    "question_scene": {
      "title": "階段 1：場景與需求（地方政府 AI 審核）",
      "text": "某地方政府導入 AI系統審核低收入補助資格。系統已通過內部測試且準確率高，但民間團體指出不同族群核准率差異顯著。政府表示該系統由專業廠商開發，且未接獲大量申訴。依《人工智慧基本法》草案之政策方向與可信賴 AI原則，主管機關此時最應採取的措施為何？",
      "keywords": [
        "低收入補助",
        "演算法公平性",
        "族群核准率差異",
        "人工智慧基本法",
        "偏見審計 AIA"
      ],
      "scene_lines": [
        "【地方政府 AI 審核】：應用於低收入補助資格審核；現況內部測試準確率高，但民間團體指控弱勢族群核准率顯著偏低。",
        "【爭議與訴求】：政府以廠商開發且申訴少為由未處置，依《人工智慧基本法》與可信賴 AI，主管機關應如何應對？"
      ],
      "pain_points": [
        "高整體準確率可能掩蓋次族群的演算法歧視（辛普森悖論防護）。",
        "公共福利審核攸關人權與生計，不能以「申訴少」消極推託，必須主動進行公平性調查。"
      ]
    },
    "correct_answer": {
      "option": "C",
      "title": "要求廠商或委託第三方進行演算法影響評估（AIA）與偏見審計，檢視訓練資料與模型對不同族群的核准率差異",
      "image_text": "正解：進行公平性與演算法偏見審計 (AIA) 並檢視不同族群影響！原理：《人工智慧基本法》強調包容、公平與無歧視，優先從源頭調查群體差異，落實透明治理！",
      "explanation": "依我國《人工智慧基本法》草案與國際可信賴 AI 原則，高風險民生決策（如社會福利審核）若出現族群核准率差異，主管機關應主動要求進行演算法影響評估（AIA）與偏見審計，釐清並修正系統偏見。"
    },
    "incorrect_options_analysis": [
      {
        "option": "A",
        "description": "要求廠商簽署無歧視切結書並公告內部測試報告",
        "reason": "[錯置] 切結書：僅要求形式聲明，推卸實質責任，缺乏實質審查機制。"
      },
      {
        "option": "B",
        "description": "以提升整體審核準確率為主要目標進行模型重新訓練",
        "reason": "[錯置] 追求整體準確率：整體高準確率不等於群體公平，反而可能加劇少數族群偏差。"
      },
      {
        "option": "D",
        "description": "維持現行系統運作，待接獲正式申訴達一定門檻後再行檢視",
        "reason": "[錯置] 被動等待申訴：態度消極，背離公共部門主動防護與人權保障原則。"
      }
    ],
    "reasoning": {
      "title": "階段 3：推論與原理（演算法公平性原理）",
      "core_elements": [
        "均等化條件 (Fairness)：Equalized Odds 與 Demographic Parity 數學檢定。",
        "辛普森悖論防護：整體高準確率可能掩蓋次族群的演算法歧視。",
        "AIA 影響評估法：針對高風險公共領域 AI 進行演算法衝擊審計。"
      ],
      "developer_empowerment": "在福利審核模型中建立偏見過濾機制，確保不同社會經濟族群享有均等權益。"
    },
    "delivery": {
      "title": "階段 4：營運與交付（可信 AI 基本法治理）",
      "agile_items": [
        "核心精神：以人為本、公平透明、可解釋與防歧視。",
        "社會公信力建立：發起獨立偏見審查機制，建立族群權益補救通道。"
      ],
      "conclusion": "落實演算法影響評估，打造符合公平無歧視的可信政府 AI！"
    },
    "priority_steps": [
      "受理疑義與界定評估標的",
      "啟動演算法偏見審計 (AIA)",
      "交叉檢驗各族群核准率",
      "調校模型資料與去偏工程",
      "建立透明防護與公信機制"
    ],
    "feedback_loop": {
      "from": 5,
      "to": 2,
      "label": "公平性與演算法影響動態持續審計"
    },
    "exam_motive": "測試考生能否識別 AI 系統出現族群不平等時，應依 AI 基本法優先落實【演算法偏見與公平性評估 (C)】。",
    "exam_motive_keywords": [
      "#人工智慧基本法",
      "#公平性",
      "#演算法偏見",
      "#偏見審計",
      "#初級第一科(05)"
    ],
    "difficulty_reason": "本題考查《人工智慧基本法》精神、AI 倫理治理與演算法偏見審計 (AIA) 觀念，屬基本法規選型題，高度符合初級能力檢定範疇。",
    "historical_and_standards": {
      "inventors": [
        "國家科學及技術委員會 (2024 年《人工智慧基本法》草案)",
        "歐盟 EU AI Act (2024 高風險 AI 演算法影響評估 AIA)",
        "美國 NIST AI RMF 1.0 (可信 AI 公平與無歧視規範)"
      ],
      "design_purpose": "確立公部門與企業導入 AI 之倫理、公平與防歧視框架。"
    }
  },
  "115年第4-2次初級AI應用規劃師_第一科_人工智慧基礎概論_公告試題_20260604212644.pdf#q6": {
    "exam_info": {
      "code": "115.4-2.第一科.(06)",
      "level": "初級",
      "category": "AI 評測認證 / 我國 AI 產品與系統評測中心驗證範疇"
    },
    "question_scene": {
      "title": "階段 1：場景與需求（AI 系統認證與評測）",
      "text": "某AI新創公司申請 AI系統認證，並聲稱其產品已通過我國「AI 產品與系統評 測中心」之生成式 AI評測。下列何者不屬於該中心之評測項目？",
      "keywords": [
        "AI 評測中心",
        "生成式 AI 評測",
        "可信 AI",
        "逆向選答",
        "商業獲利性"
      ],
      "scene_lines": [
        "【業務場景與痛點】：AI 新創申請 AI 系統認證，聲稱通過我國「AI 產品與系統評測中心」生成式 AI 評測。",
        "【考點】：辨識何者『不屬於』評測中心之評測項目？"
      ],
      "pain_points": [
        "混淆「技術/安全性評測項目」與「市場/商業性運營指標」。",
        "逆向選答題，需辨識評測中心聚焦在可信 AI 指標（資安/公平/可靠/隱私），排除商業獲利指標。"
      ]
    },
    "correct_answer": {
      "option": "C",
      "title": "商業獲利性（Profitability）",
      "image_text": "正解：(C) 商業獲利性 (Profitability)。原理：評測中心聚焦可信 AI（資安/公平/可靠），商業獲利屬市場營運行為，非官方評測驗證維度！",
      "explanation": "我國「AI 產品與系統評測中心」主要針對安全性、可靠性、可解釋性、資料隱私、公平性等「可信 AI」指標進行驗證，產品之「商業獲利性」屬於商業市場運作範疇，不屬於評測認證項目。故 (C) 為正解。"
    },
    "incorrect_options_analysis": [
      {
        "option": "A",
        "description": "資安（Security）",
        "reason": "[正確指標] 屬評測中心核心防護指標。"
      },
      {
        "option": "B",
        "description": "公平性（Fairness）",
        "reason": "[正確指標] 屬演算法去偏與包容性評測指標。"
      },
      {
        "option": "D",
        "description": "可靠性（Reliability）",
        "reason": "[正確指標] 屬輸出精準與幻覺控制核心指標，均屬官方 10 大指標。"
      }
    ],
    "reasoning": {
      "title": "階段 3：推論與原理（可信 AI 評測鐵律）",
      "core_elements": [
        "官方評測宗旨在於：確保 AI 安全、公平與可靠。",
        "評測維度涵蓋：提示詞注入防護、資料隱私與去偏、幻覺與對抗性測試、系統穩健度。",
        "非技術干擾：商業獲利性無關可信度，屬企業自主營運風險。"
      ],
      "developer_empowerment": "依循官方 10 大可信評測指標，優化生成式 AI 模型安全性與合規度。"
    },
    "delivery": {
      "title": "階段 4：營運與交付（合規標章與報告）",
      "agile_items": [
        "評測交付與驗證：通過測試頒發合規報告，建立可信 AI 產品標章。",
        "輔導企業責任 AI 落地：排除非技術商業干擾，提升國產 AI 國際公信力。"
      ],
      "conclusion": "辨識官方可信驗證維度，排除非技術與非倫理之商業獲利指標！"
    },
    "priority_steps": [
      "確定 AI 產品業務定位與功能範疇",
      "對照我國評測中心 10 大可信評測維度",
      "執行資安、公平性與可靠性對抗測試",
      "排除商業獲利等非技術營運干擾指標",
      "取得官方評測報告與責任 AI 合規標章"
    ],
    "feedback_loop": {
      "from": 5,
      "to": 3,
      "label": "評測標準與指標動態校正"
    },
    "exam_motive": "測試考生能否釐清官方評測維度（可信 AI），並指認非技術與倫理之商業獲利選項 (C)。",
    "exam_motive_keywords": [
      "#AI評測中心",
      "#可信AI",
      "#安全性",
      "#可靠性",
      "#公平性",
      "#商業獲利性",
      "#初級第一科(06)"
    ],
    "difficulty_reason": "考查我國 AI 評測中心權威指標分類，屬基礎合規規範常識題，高度符合初級能力檢定範疇。",
    "historical_and_standards": {
      "inventors": [
        "數位發展部 / 工研院 (2023 AI EC 評測中心)",
        "NIST Trustworthy AI Framework (2023)"
      ],
      "design_purpose": "建立我國可信 AI 評測與驗證體系，保障科技發展與公眾安全。"
    }
  },
  "115年第4-2次初級AI應用規劃師_第一科_人工智慧基礎概論_公告試題_20260604212644.pdf#q7": {
    "exam_info": {
      "code": "115.4-2.第一科.(07)",
      "level": "初級",
      "category": "生成式 AI 治理 / 訓練資料治理與偏見過濾範式"
    },
    "question_scene": {
      "title": "階段 1：場景與需求（AI 摘要與評論風險）",
      "text": "某媒體集團計畫自行訓練一套生成式 AI系統，用於自動產出新聞摘要與評論內容。在專案啟動會議中，法務與技術團隊共同討論如何從訓練階段就降低模型產出有害或偏頗內容的風險，並兼顧內容之多元性與公平性。下列哪一項措施最應該在模型訓練階段優先落實？",
      "keywords": [
        "新聞摘要與評論",
        "訓練階段",
        "偏見過濾",
        "多元性與公平性",
        "資料清洗"
      ],
      "scene_lines": [
        "【情境描述】：某媒體集團計畫訓練生成式 AI 系統，用於自動產出新聞摘要與評論內容。",
        "【核心議題】：如何從「訓練階段」降低有害或偏頗內容風險，並兼顧「多元性」與「公平性」？"
      ],
      "pain_points": [
        "若在後端輸出時才用關鍵字攔截（治標），無法消除模型內部的偏見生成傾向。",
        "若僅封閉採集單一觀點，會強化同溫層偏見；必須從訓練語料源頭確保多元與清洗。"
      ]
    },
    "correct_answer": {
      "option": "A",
      "title": "確保訓練資料來源多元，並經過嚴格的內容清洗與偏見過濾，以減少模型學習到有害偏見",
      "image_text": "[正解] (A) 優先落實：在訓練資料收集與預處理階段進行多樣化資料源評估、偏見過濾與品質審查。從源頭消除歧視，兼顧公平性與代表性！",
      "explanation": "依據 Garbage In, Garbage Out 原理，LLM 的價值觀與偏見高度取決於預訓練語料。在訓練階段優先做好來源多元化採集、清洗與偏見過濾，是根除偏見風險最關鍵之源頭治理措施。"
    },
    "incorrect_options_analysis": [
      {
        "option": "B",
        "description": "完全避免使用外部公開資料，僅使用特定單一來源以確保可控性",
        "reason": "[錯] 完全避免外部資料：嚴重破壞語料多元性，導致模型過擬合狹隘。"
      },
      {
        "option": "C",
        "description": "僅使用公司內部公告作為訓練語料",
        "reason": "[錯] 僅用內部公告：形成同溫層偏見，缺乏客觀中立視角。"
      },
      {
        "option": "D",
        "description": "限制模型僅產出固定格式的簡短文字",
        "reason": "[錯] 限制輸出格式：僅為輸出端治標手段，無法消除內在偏見。"
      }
    ],
    "reasoning": {
      "title": "階段 3：推論與原理（訓練資料去偏原理）",
      "core_elements": [
        "Garbage In, Garbage Out：LLM 的價值觀與偏見高度取決於預訓練語料集。",
        "源頭去偏優勢：建立中立底層能力，防止結構偏見固化，為後續 SFT/RLHF 基石。",
        "治標 vs 治本：格式限制 (D) 無法改變模型內部邏輯偏頗；資料清洗 (A) 才是根本！"
      ],
      "developer_empowerment": "從資料源頭把控品質，確保媒體 AI 生成系統兼具公信力、多元性與客觀公平。"
    },
    "delivery": {
      "title": "階段 4：營運與交付（多元公平責任 AI）",
      "agile_items": [
        "責任 AI 落地：落實 Responsible AI 架構，提升新聞報導與評論之社會公信力。",
        "多元與公平防線：多元觀點平衡探勘、毒性與仇恨言論過濾、法務與技術共同審查。",
        "合規新聞自動化：確保生成內容符合新聞倫理規範與個資保護防線。"
      ],
      "conclusion": "從源頭預處理把關品質，確保媒體 AI 生成內容兼具公信力！"
    },
    "priority_steps": [
      "多元媒體語料採集與評估",
      "執行資料清洗與格式化",
      "進行偏見檢測與過濾審查",
      "執行 LLM 預訓練與 SFT",
      "內容毒性測試與合規交付"
    ],
    "feedback_loop": {
      "from": 5,
      "to": 3,
      "label": "偏見率與語料品質動態監控"
    },
    "exam_motive": "測試考生能否識別 LLM 降低偏見與有害內容最應在『訓練階段』優先落實訓練資料清洗、去偏審查與多樣性評估 (A)。",
    "exam_motive_keywords": [
      "#訓練階段",
      "#偏見過濾",
      "#資料清洗",
      "#多元性",
      "#初級第一科(07)"
    ],
    "difficulty_reason": "考查生成式 AI 訓練資料治理與偏見過濾之基礎概念，重點在於識別預處理層面之源頭防護，高度符合初級能力檢定範疇。",
    "historical_and_standards": {
      "inventors": [
        "Timnit Gebru et al. (2018 Datasheets for Datasets)",
        "UNESCO (2021 年 AI 倫理建議書)",
        "NIST (2023 年 AI RMF 1.0 責任 AI)"
      ],
      "design_purpose": "從資料源頭把控品質，確保媒體 AI 生成系統兼具公信力、多元性與客觀公平。"
    }
  },
  "115年第4-2次初級AI應用規劃師_第一科_人工智慧基礎概論_公告試題_20260604212644.pdf#q8": {
    "exam_info": {
      "code": "115.4-2.第一科.(08)",
      "level": "初級",
      "category": "金融科技法規 / 金融機構 AI 揭露義務與消費者權益保護"
    },
    "question_scene": {
      "title": "階段 1：場景與需求（金融 AI 自動化核保）",
      "text": "某保險公司規劃推出一套 AI核保輔助系統，針對線上投保申請進行初步風險評估並自動回覆審核結果。系統開發完成後，依據金融機構運用人工智慧技術作業規範，系統在正式與消費者互動前，必須落實必要之揭露義務。下列何者不屬於金融機構對消費者之必要揭露事項？",
      "keywords": [
        "金融機構 AI",
        "核保輔助系統",
        "揭露義務",
        "逆向選答",
        "原始碼與營業秘密"
      ],
      "scene_lines": [
        "【業務場景與合規背景】：某保險公司線上核保系統，依我國金管會《金融機構運用 AI 技術作業規範》，系統正式與消費者互動前需落實揭露義務。",
        "【核心考點】：指認「何者不屬於」金融機構之必要揭露事項！"
      ],
      "pain_points": [
        "混淆「消費者端之知情權揭露事項」與「企業端之商業秘密與智慧財產權豁免」。",
        "逆向選答，需識別保護企業資安與演算法營業秘密之豁免邊界。"
      ]
    },
    "correct_answer": {
      "option": "A",
      "title": "提供 AI 模型之原始碼與權重矩陣供消費者檢驗",
      "image_text": "[正解] (A) 揭露模型原始碼與機密。說明：要求提供 AI 模型的原始碼、權重矩陣或演算法營業秘密非必要揭露事項！背離消費者權益保護與資訊透明之本質，且侵害資安與智財權。",
      "explanation": "金管會規範旨在保障消費者「知情權」（知道與 AI 互動、功能限制與救濟途徑），絕不會要求金融機構公開涉及營業秘密與資安防護的模型原始碼與權重矩陣。故 (A) 不屬於揭露事項，為正解。"
    },
    "incorrect_options_analysis": [
      {
        "option": "B",
        "description": "說明服務適用對象與用途邊界",
        "reason": "[法定必要揭露] 明確告知系統功能限制與適用範圍。"
      },
      {
        "option": "C",
        "description": "說明異議申訴與人工覆核機制",
        "reason": "[法定必要揭露] 保障消費者真人介入與救濟途徑。"
      },
      {
        "option": "D",
        "description": "告知結果係由 AI 自動完成",
        "reason": "[法定必要揭露] 告知自動化本質，滿足知情權。"
      }
    ],
    "reasoning": {
      "title": "階段 3：推論與原理（消費者知情權與營業秘密）",
      "core_elements": [
        "① 對消費者端 (Consumer-facing)：揭露 AI 自動化審查事實 (D)、服務適用邊界 (B)、異議申訴與人工救濟 (C)。",
        "② 對企業/資安端 (Corporate/IP)：豁免揭露原始碼與權重 (A)、豁免揭露演算法營業秘密，目的為保護智慧財產權與系統資安。"
      ],
      "developer_empowerment": "精確劃定知情權邊界，兼顧消費者權益保護與金融機構資安營業秘密。"
    },
    "delivery": {
      "title": "階段 4：營運與交付（金融 AI 技術作業規範）",
      "agile_items": [
        "資訊揭露三要素 (Mandatory)：告知自動化互動本質、明確說明服務邊界、提供人工介入與申訴管道。",
        "揭露邊界控制 (Boundary)：兼顧消費者知情與企業資安，不得強制要求公開演算法核心機密。",
        "公信力建立 (Trustworthiness)：建立完善之 Human-in-the-loop 人工審核機制。"
      ],
      "conclusion": "落實消費者知情權，同時維護金融機構資訊安全與營業秘密！"
    },
    "priority_steps": [
      "辨識 AI 互動場景與對象",
      "落實自動化審查告知 (D)",
      "說明服務適用邊界 (B)",
      "建立人工覆核申訴管道 (C)",
      "保護演算法機密豁免 (A)"
    ],
    "feedback_loop": {
      "from": 5,
      "to": 3,
      "label": "揭露內容與邊界控管動態審計微調"
    },
    "exam_motive": "測試能否分辨消費者告知事項 (B/C/D) 與企業營業秘密豁免 (A)。唯一豁免/嚴禁強制揭露：【模型原始碼與演算法營業秘密 (A)】！",
    "exam_motive_keywords": [
      "#金融AI規範",
      "#資訊揭露",
      "#自動化告知",
      "#申訴管道",
      "#營業秘密豁免",
      "#初級第一科(08)"
    ],
    "difficulty_reason": "考查金融機構 AI 作業規範中消費者揭露義務，屬基礎法規與治理觀念題，符合初級能力檢定範疇。",
    "historical_and_standards": {
      "inventors": [
        "金融監督管理委員會 (金管會, 2024 年《金融機構運用 AI 技術作業規範》)",
        "歐盟 EU AI Act (2024 高風險 AI 透明性與消費者知情權規範)"
      ],
      "design_purpose": "保障消費者知情權，同時維護金融機構資訊安全與營業秘密。"
    }
  },
  "115年第4-2次初級AI應用規劃師_第一科_人工智慧基礎概論_公告試題_20260604212644.pdf#q9": {
    "exam_info": {
      "code": "115.4-2.第一科.(09)",
      "level": "初級",
      "category": "醫療 AI 倫理 / 醫療 AI 輔助診斷系統與倫理五大核心原則"
    },
    "question_scene": {
      "title": "階段 1：場景與需求（醫療 AI 輔助診斷）",
      "text": "某大型醫院導入 AI輔助診斷系統，用於分析病患的電子病歷與影像資料並提供疾病風險評分。系統上線後，院方陸續收到三類回饋：①放射科醫師反映無法理解系統判斷某病患為高風險的依據與理由；②研究團隊發現系統對特定少數族群病患的診斷誤差率顯著高於平均值；③部分病患質疑其病歷資料在未告知的情況下被用於模型再訓練。上述三類回饋分別對應到 AI倫理中的哪三項核心原則？",
      "keywords": [
        "醫療 AI",
        "無法理解依據",
        "族群誤差率偏高",
        "未告知訓練資料",
        "AI 倫理核心原則"
      ],
      "scene_lines": [
        "【醫療 AI 理賠/診斷】：大型醫院導入 AI 分析電子病歷/影像提供風險評分。",
        "【三類實務回饋】：① 放射科醫師無法理解診斷依據；② 特定族群誤差偏高；③ 未告知採個資再訓練。治理訴求：精準對應 AI 倫理核心原則！"
      ],
      "pain_points": [
        "黑盒子模型缺乏可解釋性，醫師不敢採用。",
        "訓練語料失衡造成次族群誤診率高，違背公平無偏見原則。",
        "未經病患知情同意使用病歷，侵犯隱私與資料自決權。"
      ]
    },
    "correct_answer": {
      "option": "D",
      "title": "①透明性與可解釋性；②公平性與非歧視；③隱私保護與資料治理",
      "image_text": "【正解選項 (D)】：① 違反透明性 (Transparency/XAI)、② 違反公平性 (Fairness/No-Bias)、③ 違反隱私性 (Privacy/Consent)。100% 精準 1-to-1 對應倫理三柱石！",
      "explanation": "①無法理解推論理由對應「透明性與可解釋性」；②特定少數族群誤差偏高對應「公平性與非歧視」；③未告知即取用病歷對應「隱私保護與資料治理」。故 (D) 為正解。"
    },
    "incorrect_options_analysis": [
      {
        "option": "A",
        "description": "①安全性；②問責；③透明",
        "reason": "[錯] 原則對應完全錯誤。"
      },
      {
        "option": "B",
        "description": "①隱私；②安全；③公平",
        "reason": "[錯] 概念混淆，非安全性。"
      },
      {
        "option": "C",
        "description": "①公平；②透明；③問責",
        "reason": "[錯] 順序前後倒置。均忽略精準定義！"
      }
    ],
    "reasoning": {
      "title": "階段 3：推論與原理（AI 倫理 5 大原則）",
      "core_elements": [
        "① 無法理解推論依據 -> 黑盒子 (Black-box) -> 違反【透明性 (Transparency)】-> 要求 XAI 可解釋性。",
        "② 特定族群誤診率高 -> 族群偏見 (Demographic) -> 違反【公平性 (Fairness)】-> 杜絕演算法差別性處置。",
        "③ 未告知授權使用個資 -> 缺乏知情同意 (Consent) -> 違反【隱私性 (Privacy)】-> 保障資料主體權利。"
      ],
      "developer_empowerment": "建立醫療 AI 可解釋熱力圖與隱私合規管線，促進臨床決策信任。"
    },
    "delivery": {
      "title": "階段 4：營運與交付（可信醫療 AI 落地）",
      "agile_items": [
        "可解釋診斷 (XAI)：輸出注意力熱力圖與臨床特徵重要度權重。",
        "演算法公平審計：進行次族群效能分析 (Subgroup Performance)。",
        "個資隱私防護：導入去識別化 (De-ID) 與聯邦學習 (FL)，建立醫療公信力！"
      ],
      "conclusion": "產出倫理審計與改善報告，對齊 OECD 與 EU AI Act 合規標準！"
    },
    "priority_steps": [
      "盤點三類醫療 AI 實務反饋（收集醫師/治理會/資安回饋）",
      "辨識問題①無法理解依據（連結【透明性】與 XAI 需求）",
      "辨識問題②特定族群誤診高（連結【公平性】與族群去偏審計）",
      "辨識問題③未告知採集個資（連結【隱私性】與知情同意防護）",
      "產出倫理審計與改善報告（對齊 OECD / EU AI Act 準則）"
    ],
    "feedback_loop": {
      "from": 5,
      "to": 2,
      "label": "倫理風險與防護動態持續審計校正"
    },
    "exam_motive": "測試能否將醫療 AI 實務爭議①無法理解依據、②特定族群誤診高、③未告知個資精準對應倫理原則。",
    "exam_motive_keywords": [
      "#醫療AI",
      "#透明性",
      "#XAI",
      "#公平性",
      "#資料隱私",
      "#知情同意",
      "#初級第一科(09)"
    ],
    "difficulty_reason": "考查醫療 AI 實務爭議與 AI 倫理 5 大原則（透明性/公平性/隱私性）對應識別，觀念直觀，符合初級範圍。",
    "historical_and_standards": {
      "inventors": [
        "OECD (2019 年 AI 倫理原則 Recommendation)",
        "UNESCO (2021 年 AI 倫理建議書)",
        "歐盟 EU AI Act (2024 高風險醫療 AI 規範)"
      ],
      "design_purpose": "保障透明、公平與個資隱私權益，建立負責任與可信賴之智慧醫療體系。"
    }
  },
  "115年第4-2次初級AI應用規劃師_第一科_人工智慧基礎概論_公告試題_20260604212644.pdf#q10": {
    "exam_info": {
      "code": "115.4-2.第一科.(10)",
      "level": "初級",
      "category": "大數據基礎 / 空氣品質監測與大數據 3V 特性選型"
    },
    "question_scene": {
      "title": "階段 1：場景與需求（5萬感測器即時監測）",
      "text": "某市政府環保局計畫建立空氣品質監測 AI系統，需整合全市 5萬個感測器的即時數據（每秒產生大量資料記錄），並持續接收氣象、交通與工廠排放等資料，且需即時處理持續產生的資料。就大數據的核心特徵而言，上述需求最主要體現了下列哪一組特徵？",
      "keywords": [
        "空氣品質監測",
        "5萬個感測器",
        "每秒即時串流",
        "大數據 3V",
        "Volume & Velocity"
      ],
      "scene_lines": [
        "【業務痛點與場景分析】：全市 5 萬感測器每秒持續產生巨量資料；需求整合氣象、交通與工廠排放等多源資料；目標即時預警與分析。"
      ],
      "pain_points": [
        "全市 5 萬感測器每秒吞吐量極大，形成資料海量規模 (Volume)。",
        "環境危害預警具高度時效性，必須極低延遲即時寫入處理 (Velocity)。"
      ]
    },
    "correct_answer": {
      "option": "A",
      "title": "資料量（Volume）與資料生成速度（Velocity）",
      "image_text": "正解：(A) Volume & Velocity。原因：5 萬感測器代表海量資料規模 (Volume)；每秒持續產生代表極高生成速度 (Velocity)，需低延遲即時串流處理。",
      "explanation": "「全市 5 萬個感測器」體現了資料規模龐大的 Volume（資料量）；「每秒產生大量資料記錄且需即時處理」體現了資料產生與處理極為迅速的 Velocity（速度）。故 (A) 最符合需求。"
    },
    "incorrect_options_analysis": [
      {
        "option": "B",
        "description": "資料多樣性（Variety）與資料真實性（Veracity）",
        "reason": "[錯] 多源非最核心雙重瓶頸。"
      },
      {
        "option": "C",
        "description": "資料生成速度（Velocity）與資料價值（Value）",
        "reason": "[錯] Value 屬商業價值非系統架構瓶頸。"
      },
      {
        "option": "D",
        "description": "資料量（Volume）與資料價值（Value）",
        "reason": "[錯] 忽略每秒即時串流速度 (Velocity)。"
      }
    ],
    "reasoning": {
      "title": "階段 3：推論與原理（大數據 3V 核心原理）",
      "core_elements": [
        "大數據 3V 模型 (Laney)：1. Volume：5 萬感測器累積 PB/TB 級數據量。2. Velocity：每秒串流需毫秒/秒級即時寫入。",
        "本案核心為 Vol + Vel 高吞吐量與超低延遲。"
      ],
      "developer_empowerment": "針對 Volume + Velocity 雙重挑戰，採用分散式串流計算架構，確保監測資料零堆積零延遲。"
    },
    "delivery": {
      "title": "階段 4：營運與交付（高吞吐即時流處理）",
      "agile_items": [
        "即時流處理架構落地：架構選型採 Kafka + Flink，Kafka 吞吐每秒數百萬筆承載 5 萬感測器 Volume，Flink 毫秒級流式計算滿足 Velocity 即時分析。",
        "實現即時空氣品質預警：保障公眾呼吸健康。"
      ],
      "conclusion": "選用 Kafka + Flink 即時串流架構，完美征服大數據 Volume 與 Velocity 挑戰！"
    },
    "priority_steps": [
      "盤點資料源與感測器規模",
      "評估資料生成頻率 (每秒)",
      "鎖定 Volume/Velocity 瓶頸",
      "選定即時串流處理架構",
      "上線吞吐延遲動態監控"
    ],
    "feedback_loop": {
      "from": 5,
      "to": 3,
      "label": "吞吐量與即時延遲動態監控與校正"
    },
    "exam_motive": "測試能否辨識 5 萬感測器 (Volume) 與每秒即時處理 (Velocity)。唯一選【Volume 與 Velocity (A)】！",
    "exam_motive_keywords": [
      "#空氣品質監測",
      "#感測器",
      "#大數據3V",
      "#Volume",
      "#Velocity",
      "#初級第一科(10)"
    ],
    "difficulty_reason": "考查大數據經典 3V 特性（Volume, Velocity, Variety）定義與應用場景判定，觀念直觀符合初級。",
    "historical_and_standards": {
      "inventors": [
        "Doug Laney (2001 年提出 3V Model)",
        "Gartner 大數據權威定義標準"
      ],
      "design_purpose": "規範巨量與即時資料架構指引。"
    }
  }
};
