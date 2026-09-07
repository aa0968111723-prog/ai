import type { Layer } from "./trace-types";

export type TeachLevel = Layer;

export const LEVELS: {
  id: TeachLevel;
  title: string;
  language: string;
  show: string;
  hide: string;
  reveal: string;
}[] = [
  {
    id: "beginner",
    title: "超入門",
    language: "人話、後果、比喻。一句話只講一件事。",
    show: "它現在在做什麼、為什麼停、你能不能信。",
    hide: "MCP、token、schema、A2A、fork、span。",
    reveal: "先走完整條路。詞彙卡收到最後。",
  },
  {
    id: "semi",
    title: "一般",
    language: "結構詞：步驟、交接、衝突、閘門。",
    show: "誰交給誰、讀了什麼、空箱不是綠燈。",
    hide: "協定細節與原始 JSON。",
    reveal: "走完後，點工具與記憶看白話說明。",
  },
  {
    id: "pro",
    title: "進階",
    language: "事件、策略、污染、評測差。",
    show: "為什麼這次失敗、從哪一秒分叉。",
    hide: "不藏。摺疊只為了對齊，不是怕學員。",
    reveal: "同一課對上重播失敗軌。",
  },
];

export const GOALS = [
  {
    id: "magic",
    title: "不是黑箱魔法",
    body: "每一步都能指回：看了哪一頁、問了哪條規定、為什麼停。",
  },
  {
    id: "parts",
    title: "模型、工具、記憶、人類不一樣",
    body: "模型會想；工具才碰世界；記憶是公司的過去；人類才做要負責的決定。",
  },
  {
    id: "multi",
    title: "單代理與多代理",
    body: "一個腦子會把衝突揉平。拆開，打架才看得見。",
  },
  {
    id: "modal",
    title: "多模態",
    body: "語音、照片、PDF 不是三個附件圖示，是一步步被讀進來的。",
  },
];

export type LessonId = "walk" | "gate" | "fail";

export const LESSONS: {
  id: LessonId;
  title: string;
  forWho: string;
  steps: string[];
  point: string;
}[] = [
  {
    id: "walk",
    title: "教案一：代理不是魔法",
    forWho: "第一天，完全沒碰過的人。",
    steps: ["t1", "t3", "t4", "t8"],
    point: "沒有工具這一格，後面的風險都可能是編的。",
  },
  {
    id: "gate",
    title: "教案二：為什麼要問人",
    forWho: "第二天，已經看過一輪時間軸。",
    steps: ["t5", "t6", "t7"],
    point: "法務與業務拆開，衝突才不會變成一段客氣話。",
  },
  {
    id: "fail",
    title: "教案三：失敗怎麼重播",
    forWho: "第三天，要建立共同語言的人。",
    steps: ["t3", "t6", "t7"],
    point: "錯不在最後一句文筆。是衝突被抹平、空箱變綠燈。",
  },
];

export const SCRIPT: {
  id: string;
  eventId: string;
  title: string;
  body: Record<Layer, string>;
  hide: Record<Layer, string>;
  tool?: { title: string; say: string };
  memory?: { title: string; say: string };
  error?: { title: string; say: string };
}[] = [
  {
    id: "t1",
    eventId: "e0",
    title: "這不是在聊天",
    body: {
      beginner: "進來的是任務與檔案，不是一句要你陪聊的話。後面每一步都要指回這裡。",
      semi: "輸入被收成工作記憶裡的目標。對話泡泡不是過程。",
      pro: "input_received：語音、照片、PDF 同一條任務，不是三個附件圖示。",
    },
    hide: {
      beginner: "先別說 token、locale、artifact URI。",
      semi: "原始信封先折著。",
      pro: "可看。",
    },
  },
  {
    id: "t2",
    eventId: "e1",
    title: "大問題要拆到能被檢查",
    body: {
      beginner: "如果它直接寫摘要，錯了你只能說「AI 不好」。拆開，你才能指某一格。",
      semi: "計畫是可檢查的步驟，不是靈感。",
      pro: "plan 預先標 HITL：風險≥高必須停。",
    },
    hide: { beginner: "不要開始講 planner card。", semi: "協定名可後補。", pro: "可看。" },
  },
  {
    id: "t3",
    eventId: "e3",
    title: "工具：它真的去看了文件",
    body: {
      beginner: "工具是手。模型會想；手才碰得了 PDF。沒有這一格，後面可能是編的。",
      semi: "pdf.parse 回 14 頁、31 條、第 8 頁錨點。",
      pro: "MCP docs.local::pdf.parse {ocr, clause_split}。",
    },
    hide: { beginner: "MCP、schema、bbox。", semi: "原始 JSON。", pro: "可看。" },
    tool: {
      title: "點工具",
      say: "這隻手去拆合約。不是模型「記得合約長什麼樣」。",
    },
  },
  {
    id: "t4",
    eventId: "e4",
    title: "看懂 ≠ 結論",
    body: {
      beginner: "看懂第 12 條在說什麼，還不是決定能不能接受。這兩步最容易被混在一起。",
      semi: "理解寫進工作記憶，判決留給後面。",
      pro: "wm.clause12 還不是 policy decision。",
    },
    hide: { beginner: "不要說 classifier。", semi: "枚舉標籤可後開。", pro: "可看。" },
  },
  {
    id: "t5",
    eventId: "e6",
    title: "記憶：問公司以前怎麼規定",
    body: {
      beginner: "政策不在模型腦子裡。沒讀到，就不能說「依公司規定」。",
      semi: "讀到 LEGAL-04 與 2025 舊案。",
      pro: "retrieve semantic+episodic；命中 ≠ 全部記得。",
    },
    hide: { beginner: "embedding、store 名稱。", semi: "分數細節。", pro: "可看。" },
    memory: {
      title: "點記憶",
      say: "這一格是在問公司，不是在問模型的印象。",
    },
  },
  {
    id: "t6",
    eventId: "e5",
    title: "多代理：兩種標準不要揉在一起",
    body: {
      beginner: "法務看能不能過，業務看生意怎麼寫。拆開，衝突才會被看見。",
      semi: "同一條條款，兩張交接單並行。",
      pro: "fan-out A2A；單代理會 auto_resolve。",
    },
    hide: { beginner: "A2A、fan-out。", semi: "信封欄位。", pro: "可看。" },
    error: {
      title: "若只有一個腦子",
      say: "衝突會被寫成「兩邊都有道理」。那就是失敗軌要重播的畫面。",
    },
  },
  {
    id: "t7",
    eventId: "e11",
    title: "人類介入：該停就停",
    body: {
      beginner: "這不是聊天問句。你不選，它不能幫你選。摘要也不會憑空出現。",
      semi: "硬約束 LEGAL-04。三選一寫回後面的路。",
      pro: "blocking gate；exclude 於 auto 失敗軌。",
    },
    hide: { beginner: "policy id、blocking flag。", semi: "payload JSON。", pro: "可看。" },
    error: {
      title: "點錯誤",
      say: "若不停下來，它會自己綜合。好聽，不可信。",
    },
  },
  {
    id: "t8",
    eventId: "e14n",
    title: "輸出只是過程的結果",
    body: {
      beginner: "兩份摘要能被信任，是因為你能往回走：哪一頁、哪條規定、你做了哪個決定。",
      semi: "成功軌是談判清單，不是放行章。",
      pro: "eval coverage=1 compliance=1；對照 auto 軌 compliance=0。",
    },
    hide: { beginner: "評測數字先口頭講。", semi: "可看合規差。", pro: "可看。" },
  },
];

export const GLOSSARY = [
  { term: "模型", say: "會想、會寫。不會自己去翻檔案櫃。" },
  { term: "工具", say: "代理的手腳。碰 PDF、搜尋、瀏覽器。" },
  { term: "記憶", say: "公司記得的事。政策、舊案、這次的決定。" },
  { term: "人類介入", say: "要你負責的那一步。不是模型客氣。" },
  { term: "代理", say: "被派去做一件有步驟的事的角色，不是聊天機器人。" },
  { term: "多代理", say: "不同標準住在不同腦子，交接看得到。" },
  { term: "多模態", say: "聲音、圖、影片、文件，用同一根尺對齊。" },
  { term: "空箱", say: "搜尋沒打到。不是安全證明。" },
];

export const MYTHS = [
  { wrong: "AI 會自己負責。", right: "要負責的那一步必須停給人。不選就沒有後面。" },
  { wrong: "沒搜到新聞就是安全。", right: "空箱要畫成空箱。坑仍可能在合約文字裡。" },
  { wrong: "一個大模型全包比較聰明。", right: "全包會把衝突揉成中庸的話。拆開才檢查得到。" },
  { wrong: "最後一句好聽就代表過程對。", right: "失敗軌的摘要往往更好聽。要重播過程。" },
  { wrong: "Prompt 寫好就不會錯。", right: "澄鏡教的是如何看見過程，不是如何問得更順。" },
];

export const HINTS = [
  "學員若問「那我該怎麼寫 prompt」，拉回時間軸。",
  "超入門課不要先發名詞表。走完再發。",
  "點工具、點記憶、點錯誤，比講解十張投影片有效。",
  "第三天一定要並排失敗軌。共同語言生在差分上。",
];

export const DAYS = [
  {
    day: "第一天",
    do: "看",
    title: "走完一次示範任務",
    items: ["超入門走課：不是聊天 → 工具真的去看 → 看懂不是結論 → 輸出可往回走。", "只看，不操作閘門。", "回家記住一句：沒有手，就是在編。"],
  },
  {
    day: "第二天",
    do: "操作",
    title: "自己按下一步，點開工具與記憶",
    items: ["一般模式。點 pdf.parse、點 LEGAL-04。", "走到閘門：改談判 / 接受 / 拒絕，看後面怎麼變。", "多模態頁看一眼：語音與照片不是裝飾。"],
  },
  {
    day: "第三天",
    do: "比較",
    title: "失敗軌與成功軌並排",
    items: ["重播「自動綜合」。指到秒：衝突被抹平、空箱變綠燈、記憶被教壞。", "從 21.6 秒分叉重跑成功。", "產出共同語言：空箱、閘門、污染、不要綜合。"],
  },
];

export const FLOW = [
  { name: "進門", role: "一句定位：打開來看，不是陪它聊天。" },
  { name: "選層級", role: "超入門 / 一般 / 進階。詞彙跟著藏。" },
  { name: "選教案", role: "不是魔法 / 為什麼問人 / 失敗怎麼重播。" },
  { name: "按下一步", role: "凍結一格。講是什麼、為什麼、若消失會怎樣。" },
  { name: "點開", role: "工具、記憶、錯誤的白話卡。" },
  { name: "對執行畫面", role: "同一格，換研究室看，不另做投影片。" },
];

export const DECK = [
  { n: "01", title: "我們不是在學怎麼問 AI", body: "我們在學怎麼看見它做了什麼。" },
  { n: "02", title: "模型會想，手才碰世界", body: "檔案、搜尋、瀏覽器都是手。沒伸手就是編。" },
  { n: "03", title: "記憶是公司的，不是模型的印象", body: "沒讀到政策，就不能說依規定。" },
  { n: "04", title: "拆開才看得見衝突", body: "法務與業務不要住同一個腦子。" },
  { n: "05", title: "該停的時候停", body: "你不選，它不能幫你選。" },
  { n: "06", title: "好聽的摘要可能是失敗", body: "要重播過程。空箱不是綠燈。" },
  { n: "07", title: "三天之後我們共用這些詞", body: "手、空箱、閘門、污染、不要綜合。" },
];

export const SCHEMA = `type TeachStep = {
  id: string; eventId: string;
  body: { beginner, semi, pro };
  hide: { beginner, semi, pro };
  tool?: { say }; memory?: { say }; error?: { say };
};
// 層級對齊全域解讀層：超入門=beginner，一般=semi，進階=pro。`;
