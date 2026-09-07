import type { Layer } from "./trace-types";

export const PRODUCT = {
  mark: "LUCID",
  name: "澄鏡",
  full: "澄鏡 Lucid",
  tagline: "把代理的思考打開來看",
  oneLiner: "一套把 AI 代理從輸入、理解、推理、規劃、工具、記憶、協作到輸出，做成可視、可互動、可教學的研究系統。",
};

export const POSITIONING = {
  not: [
    {
      title: "不是聊天產品",
      body: "對話只是其中一種輸入與輸出。澄鏡不把代理藏在訊息泡泡後面，也不用「再問一句」當成理解過程的方式。",
    },
    {
      title: "不是白板或腦力激盪工具",
      body: "節點可以拖，不代表你看見了推理。澄鏡的圖是執行軌跡，不是便利貼牆。",
    },
    {
      title: "不是資料儀表板",
      body: "Token 數、延遲、成功率只是專業層的註腳。外行夥伴要看的是：它現在在想什麼、為什麼、卡在哪、人該不該插手。",
    },
    {
      title: "不是模型評測排行榜",
      body: "我們評的是一次代理執行怎麼走完，不是哪個模型比較會考試。",
    },
  ],
  is: [
    {
      title: "一次執行的解剖台",
      body: "把黑盒拆成可暫停的時間軸：輸入如何被理解、計畫如何展開、工具如何被呼叫、記憶如何被讀寫。",
    },
    {
      title: "三層可切換的解讀器",
      body: "同一件事，入門層講人話，半專業層講結構，專業層講協定與代價。資訊預設按層折疊，而不是一次倒出來。",
    },
    {
      title: "可教學的透明盒",
      body: "每個關鍵步驟都能停下來問：這是什麼、為什麼出現、若它錯了會怎樣。適合帶完全不懂 AI 的夥伴走一遍。",
    },
    {
      title: "可重播、可分叉、可比較的實驗場",
      body: "同一份任務，人類選了不同介入，後續路徑可以並排。研究的是過程，不是最終那一段漂亮文字。",
    },
  ],
  audience: [
    {
      who: "產品與研究團隊",
      why: "看見代理真正走了哪條路，而不是事後聽模型「解釋自己」。",
    },
    {
      who: "還沒碰過 AI 的業務、法務、營運夥伴",
      why: "用一句話看懂現在發生什麼，不必先學會 prompt、token、MCP。",
    },
    {
      who: "教學者與內部培訓",
      why: "把一次真實執行變成教案，而不是投影片上的架構圖。",
    },
    {
      who: "需要對齊的跨職能小組",
      why: "同一個畫面可以一起指：「卡在這裡」「這裡不該自動」「這裡記憶讀錯了」。",
    },
  ],
  whyNonExpert: [
    "AI 失敗通常不是最後一句話寫得不好，而是中間某一步理解錯、工具叫錯、或該問人卻沒問。",
    "看不懂過程，就只能選擇盲目信任或全面拒絕。澄鏡讓外行夥伴有第三條路：看、停、問、決定。",
    "會議裡不必再聽工程師翻譯。畫面自己說：現在誰在做、用了什麼、記得什麼、等你什麼。",
  ],
};

export const VALUES = [
  {
    id: "research",
    kicker: "研究價值",
    title: "把過程變成可檢驗的對象",
    body: "代理研究缺的不是更多對話紀錄，而是可對齊的執行軌跡。輸入如何被編碼、計畫如何分支、工具結果如何被吸收、記憶如何被更新——每一段都能重播、標註、對照。研究者比較的是路徑，不是感覺。",
    points: [
      "單次執行的完整因果鏈，而不是最後答案",
      "工具、記憶、人類介入都是一等公民，不是 log 附錄",
      "分叉與對照讓假設可以被證偽",
    ],
  },
  {
    id: "teach",
    kicker: "教學價值",
    title: "讓不懂的人走完一次，而不是聽完一堂課",
    body: "教學不從術語開始，從「它現在在做什麼」開始。入門層只留人話與後果；想看結構再往下開。同一條執行可以當示範、當習題、當反例。",
    points: [
      "三層解讀對應三種聽眾，不必準備三份教材",
      "關鍵步驟可凍結，講師與學員指同一個畫面",
      "錯的路徑與對的路徑可以並排，比口頭糾正有效",
    ],
  },
  {
    id: "team",
    kicker: "團隊溝通價值",
    title: "給會議一張共同的地圖",
    body: "產品、法務、工程對「代理在幹嘛」各說各話時，澄鏡提供同一條時間軸。誰該負責哪一段、哪裡必須人類簽名、哪段可以自動化，變成可以指認的位置，而不是氣氛。",
    points: [
      "人類介入點是產品決策，不是工程細節",
      "記憶讀寫錯誤可以被非技術夥伴指出",
      "評測結果綁在過程上，避免只吵模型好不好",
    ],
  },
];

export const FEATURE_MAP = [
  {
    id: "exec",
    title: "代理執行視覺化",
    body: "時間軸 × 代理泳道 × 步驟膠囊。播放、暫停、點選、看這一刻的人話解釋。",
    mvp: true,
  },
  {
    id: "mm",
    title: "多模態視覺化",
    body: "PDF、圖、表、語音不是附件圖示，而是代理正在看的那一頁、那一格、那一句。",
    mvp: false,
  },
  {
    id: "mem",
    title: "記憶視覺化",
    body: "七種櫃子：會話、工作、情節、語意、偏好、檔案、任務狀態。讀、寫、檢索、污染都能指認。",
    mvp: true,
  },
  {
    id: "mcp",
    title: "MCP / 工具視覺化",
    body: "工具是港口，呼叫是進出的貨物。協定、參數、回傳預設按層折疊。",
    mvp: true,
  },
  {
    id: "a2a",
    title: "多代理協作視覺化",
    body: "交接、衝突、匯流畫在圖譜上。誰把什麼交給誰，為什麼不能自己做完。",
    mvp: false,
  },
  {
    id: "hitl",
    title: "人類介入視覺化",
    body: "需要人的時刻，時間軸會停。問題用入門層語言提出，決定會改變後續路徑。",
    mvp: true,
  },
  {
    id: "replay",
    title: "重播 / 分叉視覺化",
    body: "同一前綴、不同人類決定，兩條結局並排。過程差異比答案差異更重要。",
    mvp: true,
  },
  {
    id: "eval",
    title: "評測 / 比較視覺化",
    body: "覆蓋率、合規、幻覺標記、人類等待時間——綁在步驟上，而不是一張總分。",
    mvp: false,
  },
];

export const LAYER_GUIDE: Record<
  Layer,
  {
    label: string;
    audience: string;
    show: string[];
    fold: string[];
  }
> = {
  beginner: {
    label: "入門層",
    audience: "完全不懂 AI 的夥伴",
    show: [
      "現在誰在做、做什麼（一句話）",
      "為什麼這一步重要（後果）",
      "要不要等人、等什麼",
      "最後交出來的是什麼",
    ],
    fold: [
      "Token、延遲、模型名",
      "工具參數與原始回傳",
      "記憶鍵、嵌入、相似度",
      "MCP / A2A 協定細節",
      "評測公式與分數權重",
    ],
  },
  semi: {
    label: "半專業層",
    audience: "產品、教學、會看流程的人",
    show: [
      "輸入 → 輸出的結構",
      "工具名稱與用途",
      "記憶讀了什麼、寫了什麼",
      "代理之間為什麼交接",
      "人類決策如何改變後續",
    ],
    fold: [
      "原始 JSON 與 schema",
      "精確 token 與費用",
      "embedding / ranking 細節",
      "重試、超時、fallback 堆疊",
    ],
  },
  pro: {
    label: "專業層",
    audience: "研究、工程、評測",
    show: [
      "完整事件、延遲、token",
      "工具 schema、參數、回傳",
      "記憶鍵、store、寫入衝突",
      "MCP 連線與 A2A 訊息",
      "評測增量與分叉差分",
    ],
    fold: ["超長 payload 的原始全文（仍可手動展開）"],
  },
};

export const PAGES = [
  {
    to: "/",
    id: "home",
    label: "首頁",
    purpose: "定位、不是什麼、是什麼、給誰、三層價值。不賣聊天。",
  },
  {
    to: "/run",
    id: "run",
    label: "執行畫面",
    purpose: "一次真實任務的時間軸解剖。產品的心臟。",
  },
  {
    to: "/flow",
    id: "flow",
    label: "執行模擬",
    purpose: "九站標準流程：逐步播放、三種視圖、Live / Replay。",
  },
  {
    to: "/logic",
    id: "logic",
    label: "底層邏輯",
    purpose: "從任務到完成的八層拆解：邏輯樹、流程圖、狀態機、白話教學。",
  },
  {
    to: "/bus",
    id: "bus",
    label: "事件總線",
    purpose: "統一事件信封 lucid.events/1：實體、型別、適配器、前端怎麼消費。",
  },
  {
    to: "/graph",
    id: "graph",
    label: "代理圖譜",
    purpose: "七種角色與 A2A 交接：網路、泳道、任務樹、對話流。不是白板。",
  },
  {
    to: "/memory",
    id: "memory",
    label: "記憶腦",
    purpose: "七種記憶如何被讀、寫、檢索、誤用。來源鏈可回溯。",
  },
  {
    to: "/multimodal",
    id: "multimodal",
    label: "多模態研究室",
    purpose: "語音、圖像、影片、文件、畫面與工具同一時鐘；點媒體反查決策。",
  },
  {
    to: "/observatory",
    id: "observatory",
    label: "MCP / A2A 觀測台",
    purpose: "工具是手腳、MCP 是插座。目錄、選擇、呼叫、權限、失敗都看得見。",
  },
  {
    to: "/hitl",
    id: "hitl",
    label: "人類閘門",
    purpose: "何時該停、為什麼、不確認會怎樣。同意 / 拒絕 / 修改後再執行。",
  },
  {
    to: "/replay",
    id: "replay",
    label: "重播比較",
    purpose: "重播失敗、定位錯誤、從那一步分叉重跑成功。不是再聊一次。",
  },
  {
    to: "/teach",
    id: "teach",
    label: "教學模式",
    purpose: "超入門走課：下一步、點工具、點記憶、點錯誤。三天培養共同語言。",
  },
  {
    to: "/blueprint",
    id: "blueprint",
    label: "總藍圖",
    purpose: "定位、技術架構、五個階段、MVP 邊界與不該先做的事。",
  },
];

export const TREE = {
  name: "澄鏡 Lucid",
  children: [
    {
      name: "執行核心",
      mvp: true,
      children: [
        { name: "時間軸播放 / 暫停 / 變速", mvp: true },
        { name: "代理泳道與步驟膠囊", mvp: true },
        { name: "三層解讀器 + 預設折疊", mvp: true },
        { name: "九站流程模擬（新手 / 研究 / 工程）", mvp: true },
        { name: "Live / Replay 與逐步節拍", mvp: true },
        { name: "步驟檢查器（輸入 / 輸出 / 後果）", mvp: true },
        { name: "統一事件信封 lucid.events/1", mvp: true },
        { name: "示範執行 → 總線適配器", mvp: true },
      ],
    },
    {
      name: "工具與協定",
      mvp: true,
      children: [
        { name: "MCP 伺服器港口與工具目錄", mvp: true },
        { name: "呼叫路徑：檔案 / 搜尋 / 瀏覽器", mvp: true },
        { name: "選擇理由、結果如何改下一步", mvp: true },
        { name: "權限批准、空箱、超時、重試", mvp: true },
      ],
    },
    {
      name: "多代理協作",
      mvp: true,
      children: [
        { name: "七種角色與 Agent Card", mvp: true },
        { name: "A2A：分派 / 交接 / 回傳 / 仲裁 / 重分配", mvp: true },
        { name: "網路、泳道、任務樹、對話流、時間軸", mvp: true },
        { name: "拖慢與易錯觀測", mvp: true },
      ],
    },
    {
      name: "記憶",
      mvp: true,
      children: [
        { name: "七種記憶（會話 / 工作 / 情節 / 語意 / 偏好 / 檔案 / 任務）", mvp: true },
        { name: "事務所地圖、關聯線、來源鏈", mvp: true },
        { name: "讀寫點亮與影響標記", mvp: true },
        { name: "檢索六步：查詢→候選→排序→選中→注入→使用", mvp: true },
        { name: "過期 / 空箱 / 污染標註", mvp: true },
        { name: "長期記憶治理儀表", mvp: false },
      ],
    },
    {
      name: "人類",
      mvp: true,
      children: [
        { name: "介入閘門（時間軸強制暫停）", mvp: true },
        { name: "風險徽章、置信度、被擋動作", mvp: true },
        { name: "同意 / 拒絕 / 修改後再執行", mvp: true },
        { name: "若不確認：無產物、無分叉", mvp: true },
      ],
    },
    {
      name: "實驗",
      mvp: true,
      children: [
        { name: "逐步重播與跳到 turn", mvp: true },
        { name: "失敗軌：自動綜合 / 記憶污染", mvp: true },
        { name: "從衝突分叉：換策略重跑成功", mvp: true },
        { name: "錯誤定位、瓶頸、成本、工具誤用", mvp: true },
      ],
    },
    {
      name: "多模態",
      mvp: true,
      children: [
        { name: "七段感知管線", mvp: true },
        { name: "七軌同步時間軸", mvp: true },
        { name: "語音波形 / 圖像框 / 影片關鍵幀 / 文件頁 / 畫面狀態", mvp: true },
        { name: "點媒體反查決策與工具來源", mvp: true },
      ],
    },
    {
      name: "教學",
      mvp: true,
      children: [
        { name: "超入門 / 一般 / 進階走課", mvp: true },
        { name: "點工具、記憶、錯誤的白話卡", mvp: true },
        { name: "三份教案與三天培訓路徑", mvp: true },
        { name: "給外行的七頁簡報架構", mvp: true },
      ],
    },
  ],
};

export const BUILD_ORDER = [
  {
    phase: "0",
    title: "定位鎖定",
    status: "now" as const,
    items: ["不是聊天 / 白板 / 儀表板", "三層價值與三層解讀", "頁面地圖與 MVP 邊界"],
  },
  {
    phase: "1",
    title: "單代理執行可視化",
    status: "mvp" as const,
    items: ["時間軸 + 泳道", "步驟檢查器", "入門層人話字幕", "三層折疊原則落地"],
  },
  {
    phase: "2",
    title: "工具觀測",
    status: "mvp" as const,
    items: ["MCP 港口", "一次真實工具呼叫的進與出", "失敗態至少一種"],
  },
  {
    phase: "3",
    title: "記憶讀寫",
    status: "mvp" as const,
    items: ["七種記憶腦", "與時間軸同步點亮", "檢索六步可重播", "寫入後可在後續步驟被讀到"],
  },
  {
    phase: "4",
    title: "人類介入",
    status: "mvp" as const,
    items: ["強制暫停", "三種決策", "決策改變結局"],
  },
  {
    phase: "5",
    title: "重播與分叉",
    status: "mvp" as const,
    items: ["重播同一前綴", "並排兩條結局", "過程差異清單"],
  },
  {
    phase: "6",
    title: "教學走讀",
    status: "next" as const,
    items: ["八步教案綁同一條執行", "講師可凍結", "外行詞彙表"],
  },
  {
    phase: "7",
    title: "多代理 / A2A",
    status: "next" as const,
    items: ["交接、衝突、匯流", "責任邊界", "圖譜與時間軸雙向跳轉"],
  },
  {
    phase: "8",
    title: "多模態研究室",
    status: "next" as const,
    items: ["PDF 真頁對齊", "圖表焦點", "語音時間戳"],
  },
  {
    phase: "9",
    title: "評測比較",
    status: "later" as const,
    items: ["步驟級指標", "回歸集", "跨模型同一任務對照"],
  },
  {
    phase: "10",
    title: "真實接入",
    status: "later" as const,
    items: ["接入真實代理執行事件", "MCP 實況", "團隊註釋與分享"],
  },
];

export const BRIEFING = [
  {
    title: "我們在做什麼",
    body: "做一個能讓人看見 AI 代理怎麼工作的研究室。重點是過程，不是聊天。",
  },
  {
    title: "為什麼現在做",
    body: "代理開始會叫工具、會記事情、會分工，也開始會在中間出錯。看不見過程，就無法研究、無法教、無法一起做產品決策。",
  },
  {
    title: "成功長什麼樣",
    body: "一個完全不懂 AI 的夥伴，看完一次執行，能指出「這裡不該自動」或「這裡記錯了」。工程師不必翻譯。",
  },
  {
    title: "我們刻意不做",
    body: "不做更好的聊天視窗、不做通用白板、不做營運儀表板。任何讓人開始「問模型問題」而忘記看過程的功能，都算走偏。",
  },
  {
    title: "MVP 只做一件事",
    body: "讓一條有工具、有記憶、有人類閘門的執行，被三種人用三種深度看懂，並且能因人類決定而分叉。",
  },
  {
    title: "下一步",
    body: "先把執行畫面做到能帶人開會。圖譜、記憶腦、觀測台都服務這條時間軸，而不是各自長成新產品。",
  },
];
