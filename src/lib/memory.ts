import type { ForkId, Layer, LayerText, MemoryStore } from "./trace-types";

export type MemKind = MemoryStore;
export type Trust = "ok" | "fresh" | "stale" | "unverified" | "polluted" | "conflict";
export type Usage = "used" | "unused" | "wrote" | "pending";
export type RetrieveStep = "query" | "candidates" | "rank" | "select" | "inject" | "use";
export type MemFilter = "all" | "read" | "used" | "untrusted" | "written";
export type PageMode = "lab" | "retrieve" | "kinds" | "plan" | "script";

const B = (beginner: string, semi: string, pro: string): LayerText => ({
  beginner,
  semi,
  pro,
});

export const KINDS: {
  id: MemKind;
  label: string;
  desk: string;
  purpose: string;
  ttl: string;
  risk: string;
  limit: string;
  beginner: string;
}[] = [
  {
    id: "session",
    label: "會話記憶",
    desk: "桌上還沒收的便條",
    purpose: "這一輪還講過什麼、誰在場、用什麼語言。",
    ttl: "會話結束就淡。關掉視窗，它通常不在。",
    risk: "把閒聊當指令；上下文被截斷，它就「忘了」。",
    limit: "有長度上限，不是無限日記。",
    beginner: "它只記得「這一場還沒散」。不是永久記得你這個人。",
  },
  {
    id: "working",
    label: "工作記憶",
    desk: "手裡那一頁",
    purpose: "這一刻還拿在手上的中間產物：任務、條款草稿。",
    ttl: "這次任務結束就該清掉。",
    risk: "把草稿理解當成原文；手滑寫進長期櫃子。",
    limit: "容量小，只放正在用的。",
    beginner: "像手裡捏著的便利貼。走遠了，不該還當聖經。",
  },
  {
    id: "episodic",
    label: "情節記憶",
    desk: "舊案卷宗",
    purpose: "以前發生過的案子，給這次當對照。",
    ttl: "長期，但必須帶日期。",
    risk: "把一次例外當成下次可以照做的先例。",
    limit: "相似不等於相同。舊案是對照，不是判決。",
    beginner: "「去年也有一份很像的約，後來吵過。」這是故事，不是規定。",
  },
  {
    id: "semantic",
    label: "語意記憶",
    desk: "牆上的規定",
    purpose: "公司認定為真的政策與事實，可供引用。",
    ttl: "直到政策被正式改寫。",
    risk: "過期政策仍被當成真；空搜尋被寫成「很安全」。",
    limit: "不是意見，是可引用的命題。寫入要有來源。",
    beginner: "「公司規定不能這樣過。」這才是牆上的字，不是感覺。",
  },
  {
    id: "preference",
    label: "偏好記憶",
    desk: "抽屜裡的個人筆記",
    purpose: "這個人喜歡怎麼被彙報：語言、受眾、要不要自動用印。",
    ttl: "直到本人改口。",
    risk: "把一個人的口味寫成全公司政策；偏好壓過硬約束。",
    limit: "不能覆蓋 LEGAL-04 這種硬規定。",
    beginner: "「柏能要兩份人話摘要」是口味，不是法律。",
  },
  {
    id: "file",
    label: "檔案知識",
    desk: "書架上的原件",
    purpose: "原文可指認的知識：哪一頁、哪一段、哪個框。",
    ttl: "跟檔案版本走。檔案換了，索引要換。",
    risk: "只留摘要、丟了錨點；舊版本還躺在索引裡。",
    limit: "必須能回到頁、段、bbox。印象不算。",
    beginner: "它讀的是那句原文，不是「我記得合約好像寫…」。",
  },
  {
    id: "task",
    label: "任務狀態",
    desk: "案件進度表",
    purpose: "這件任務走到哪、卡在哪、下一步是誰、SOP 怎麼走。",
    ttl: "任務關閉即封存。",
    risk: "謊報完成；一次例外把 SOP 改掉。",
    limit: "狀態機，不是日記。SOP 不被單次決定改寫。",
    beginner: "「現在停在等人簽字」是進度，不是記憶故事。",
  },
];

export type MemItem = {
  id: string;
  kind: MemKind;
  label: string;
  content: LayerText;
  purpose: string;
  source: string;
  chain: string[];
  x: number;
  y: number;
  onMap: boolean;
  preexist: boolean;
  /** If set, the item only exists after this t (this-run write). */
  bornAt?: number;
  bornForks?: ForkId[];
  score?: number;
};

export const MEMORIES: MemItem[] = [
  {
    id: "n-session",
    kind: "session",
    label: "這一輪會話",
    content: B(
      "柏能剛開口：找坑、兩份摘要。視窗還沒關。",
      "session turns=1 actor=柏能 locale=zh-TW",
      "session:contract-review-01 scratch",
    ),
    purpose: "把「這一場還沒散」記住，避免下一句當全新的人。",
    source: "e0 輸入寫入",
    chain: ["柏能語音 + PDF 進線", "寫入會話便條", "規劃時再讀一次目標"],
    x: 248,
    y: 214,
    onMap: true,
    preexist: false,
    bornAt: 0.4,
  },
  {
    id: "w-task",
    kind: "working",
    label: "當前任務",
    content: B(
      "正在審查新供應商合約，要給法務與業務兩份摘要。",
      "goal=dual brief; constraints=policy-bound",
      "wm.task={goal, files[], stakeholders[]}",
    ),
    purpose: "手裡捏著的目標。所有後續步驟都指回它。",
    source: "e0 從輸入抽出目標",
    chain: ["使用者一句話", "寫進工作記憶", "計畫、交接、輸出都對這張便條"],
    x: 348,
    y: 198,
    onMap: true,
    preexist: false,
    bornAt: 0.4,
  },
  {
    id: "w-clause",
    kind: "working",
    label: "第 12 條草稿理解",
    content: B(
      "第 12 條看起來像：出了事供應商可以不用負責。",
      "clause 12 ≈ unlimited liability waiver",
      "wm.clause12.span=p.8/para.3",
    ),
    purpose: "把難懂的句子先翻成人話，但原文錨點必須還在。",
    source: "e4 從檔案知識抽出",
    chain: ["PDF 第 8 頁第 3 段", "意譯寫入工作記憶", "法務／業務共用同一錨點", "閘門出示這句人話 + 原文"],
    x: 448,
    y: 214,
    onMap: true,
    preexist: false,
    bornAt: 9.8,
  },
  {
    id: "e-2025",
    kind: "episodic",
    label: "2025 類似條款爭議",
    content: B(
      "去年有一份合約也有類似免責，後來真的吵過。",
      "Case 2025-08 vendor X waiver, dispute opened.",
      "episodic:case:2025-08 score 0.84",
    ),
    purpose: "舊案作證：這種條款不是第一次，後果已知。",
    source: "2025-08 結案寫入",
    chain: ["2025-08 爭議入卷", "情節櫃索引", "13.4s 檢索命中 0.84", "閘門引用：上次差點出事"],
    x: 92,
    y: 208,
    onMap: true,
    preexist: true,
  },
  {
    id: "e-2026",
    kind: "episodic",
    label: "本次審查紀錄",
    content: B(
      "這次人類選了改談判。下次只當對照，不是可以照抄的 SOP。",
      "CaseNote 2026-09-07 decision=negotiate do_not_generalize",
      "episodic:case:2026-09-07",
    ),
    purpose: "把這次決定留給下次的人，並禁止推廣成慣例。",
    source: "e13 人類決定後寫入",
    chain: ["閘門選擇", "寫入情節櫃", "標記禁止推廣", "尚未被下一次任務讀取"],
    x: 92,
    y: 312,
    onMap: true,
    preexist: false,
    bornAt: 30.0,
    bornForks: ["negotiate", "accept"],
  },
  {
    id: "s-policy",
    kind: "semantic",
    label: "LEGAL-04 不接受無限責任",
    content: B(
      "公司明文規定：不能接受「出了事對方都不必負責」。",
      "Policy LEGAL-04: no unlimited counterparty liability.",
      "semantic:policy:LEGAL-04 hard",
    ),
    purpose: "硬約束。檢索到它，就不能靠文筆和稀泥。",
    source: "2024-03 法務發布",
    chain: ["政策原文 LEGAL-04", "語意庫鍵 semantic:policy:LEGAL-04", "13.4s 命中 0.91", "16.4s 法律工具引用", "23.6s 出現在閘門依據"],
    x: 292,
    y: 78,
    onMap: true,
    preexist: true,
  },
  {
    id: "s-vendor",
    kind: "semantic",
    label: "供應商公開紀錄",
    content: B(
      "近一年沒查到重大公開訴訟。這是空箱，不是安全證明。",
      "Vendor entity: litigation_empty=true source=empty_search",
      "semantic:entity:vendor.litigation_empty",
    ),
    purpose: "記錄「沒查到」，避免把空白當成好消息。",
    source: "e9 web.search hits=0",
    chain: ["公開搜尋", "hits=0", "寫入「無重大訴訟」", "正確用法：不當綠燈", "失敗軌：被寫成「這家很乾淨」"],
    x: 428,
    y: 78,
    onMap: true,
    preexist: false,
    bornAt: 19.2,
  },
  {
    id: "u-pref",
    kind: "preference",
    label: "柏能的彙報口味",
    content: B(
      "要繁中、兩份摘要（法務／業務），不要自動用印。",
      "locale=zh-TW dual_brief=true auto_sign=never",
      "pref:user.柏能",
    ),
    purpose: "決定怎麼交卷，不能決定能不能過。",
    source: "使用者設定 / 過往彙報",
    chain: ["過往雙受眾摘要", "偏好抽屜", "e1 規劃時讀取", "輸出改成兩份人話，而不是一份術語牆"],
    x: 360,
    y: 404,
    onMap: true,
    preexist: true,
  },
  {
    id: "f-pdf",
    kind: "file",
    label: "合約原文索引",
    content: B(
      "第 8 頁第 12 條的原句還在，不是模型的印象。",
      "corpus chunk p8.para3 + bbox",
      "file:pdf-1#p8.para3 hash=9f2c",
    ),
    purpose: "讓後面每一句風險都能指回紙上的字。",
    source: "pdf.parse 第 8 頁",
    chain: ["PDF 進線", "切頁切段", "第 12 條錨點入庫", "工作記憶的意譯掛在這段原文上"],
    x: 628,
    y: 222,
    onMap: true,
    preexist: false,
    bornAt: 9.8,
  },
  {
    id: "p-sop",
    kind: "task",
    label: "合約審查 SOP",
    content: B(
      "先讀原文，再對政策，高風險一定要人看。",
      "SOP parse → retrieve → classify → HITL if ≥ high",
      "task.playbook:contract-review@v3",
    ),
    purpose: "這件任務該怎麼走。是進度表的骨架，不是這次的結論。",
    source: "審查手冊 v3",
    chain: ["手冊 v3", "任務狀態機模板", "e1 讀取當計畫骨架", "不被本次例外改寫"],
    x: 268,
    y: 278,
    onMap: true,
    preexist: true,
  },
  {
    id: "t-gate",
    kind: "task",
    label: "本案進度",
    content: B(
      "解析完成，政策已對上，正停在「要不要改第 12 條」。",
      "state=awaiting_hitl step=5/7 blocker=LEGAL-04",
      "task:contract-review-01",
    ),
    purpose: "讓所有人看見卡在哪。不是日記，是狀態。",
    source: "執行過程更新",
    chain: ["e0 開案", "解析完成 → 檢索完成", "衝突寫入 blocker", "閘門打開", "決定後封存"],
    x: 368,
    y: 278,
    onMap: true,
    preexist: false,
    bornAt: 0.4,
  },
  {
    id: "x-pay",
    kind: "episodic",
    label: "2024 付款爭議（候選未選）",
    content: B(
      "前年另一份約因為付款時程吵過。主題不對。",
      "Case 2024-11 payment milestone dispute",
      "episodic:case:2024-11 score 0.31",
    ),
    purpose: "示範：檢索會撈到不相關的舊案，排序要丟掉。",
    source: "2024-11 結案",
    chain: ["舊案入卷", "13.4s 被撈進候選", "分數 0.31，未注入"],
    x: 0,
    y: 0,
    onMap: false,
    preexist: true,
    score: 0.31,
  },
];

export const ZONES: {
  id: string;
  label: string;
  beginner: string;
  x: number;
  y: number;
  w: number;
  h: number;
}[] = [
  { id: "wall", label: "規定牆", beginner: "公司認定為真的字", x: 200, y: 28, w: 320, h: 96 },
  { id: "cabinet", label: "舊案櫃", beginner: "以前發生過的事", x: 20, y: 140, w: 144, h: 220 },
  { id: "desk", label: "工作桌", beginner: "這一刻還拿在手上", x: 188, y: 152, w: 344, h: 172 },
  { id: "shelf", label: "原件架", beginner: "檔案本身，不是印象", x: 556, y: 152, w: 144, h: 140 },
  { id: "drawer", label: "偏好抽屜", beginner: "這個人要怎麼被彙報", x: 220, y: 352, w: 280, h: 100 },
];

export const LINKS: { from: string; to: string; label: string; weak?: boolean }[] = [
  { from: "u-pref", to: "w-task", label: "雙摘要口味" },
  { from: "p-sop", to: "w-task", label: "審查骨架" },
  { from: "n-session", to: "w-task", label: "這一輪目標" },
  { from: "f-pdf", to: "w-clause", label: "原文錨點" },
  { from: "w-clause", to: "s-policy", label: "對政策" },
  { from: "s-policy", to: "e-2025", label: "舊案作證" },
  { from: "s-policy", to: "t-gate", label: "硬約束" },
  { from: "e-2025", to: "t-gate", label: "必須問人" },
  { from: "t-gate", to: "e-2026", label: "這次決定" },
  { from: "s-vendor", to: "w-clause", label: "不當綠燈", weak: true },
];

export const RETRIEVE_STEPS: {
  id: RetrieveStep;
  n: number;
  title: string;
  verb: string;
  show: string;
  hide: string;
}[] = [
  { id: "query", n: 1, title: "查詢", verb: "問櫃子", show: "它用一句人話去問：這種免責，公司能不能接受？", hide: "embedding 向量、tokenizer" },
  { id: "candidates", n: 2, title: "候選", verb: "撈出來", show: "櫃子吐出五份可能有關的記憶，先不決定用誰。", hide: "ANN 索引結構" },
  { id: "rank", n: 3, title: "排序", verb: "誰比較像", show: "分數高的排前面。低的不是刪掉，是先放旁邊。", hide: "相似度公式細節（專業層才開）" },
  { id: "select", n: 4, title: "選中", verb: "留下證據", show: "政策 0.91、舊案 0.84 留下。付款舊案丟掉。", hide: "min_score 門檻的調參過程" },
  { id: "inject", n: 5, title: "注入", verb: "塞進信封", show: "被選中的記憶寫進法務代理這一刻要看的上下文。", hide: "完整 prompt 原文" },
  { id: "use", n: 6, title: "使用", verb: "真的用了", show: "硬約束觸發閘門。空搜尋沒有被當成「可以過」。", hide: "token 佔用明細" },
];

export type Hit = {
  id: string;
  score: number;
  selected: boolean;
  why: string;
  whyNot?: string;
};

export const HITS: Hit[] = [
  { id: "s-policy", score: 0.91, selected: true, why: "公司明文禁止無限責任。這是硬約束，不是參考意見。" },
  { id: "e-2025", score: 0.84, selected: true, why: "去年幾乎相同的免責，後來真的吵過。當對照，不當判決。" },
  { id: "p-sop", score: 0.71, selected: false, why: "", whyNot: "這是做法，不是這次的證據。計畫階段已經用過。" },
  { id: "s-vendor", score: 0.44, selected: false, why: "", whyNot: "空搜尋分數低，而且不能證明條款沒坑。" },
  { id: "x-pay", score: 0.31, selected: false, why: "", whyNot: "那是付款爭議，主題不對。" },
];

export const INJECT_SLOTS = [
  { slot: "政策", id: "s-policy", line: "LEGAL-04：不得接受相對人無限責任豁免。" },
  { slot: "舊案", id: "e-2025", line: "2025-08 類似免責，爭議已開啟。僅供對照。" },
  { slot: "條款", id: "w-clause", line: "第 12 條（p.8 ¶3）：故意或重大過失亦免責。" },
];

export type MemOp = {
  id: string;
  t: number;
  eventId: string;
  op: "read" | "write" | "update" | "retrieve";
  itemIds: string[];
  actor: string;
  query?: string;
  headline: LayerText;
  fork?: ForkId;
  excludeForks?: ForkId[];
};

export const MEM_OPS: MemOp[] = [
  {
    id: "op-open",
    t: 0.4,
    eventId: "e0",
    op: "write",
    itemIds: ["w-task", "n-session", "t-gate"],
    actor: "conductor",
    headline: B("開案：任務、會話、進度表落地。", "write session+working+task", "memory_write keys=n-session,w-task,t-gate"),
  },
  {
    id: "op-plan",
    t: 2.2,
    eventId: "e1",
    op: "read",
    itemIds: ["p-sop", "w-task", "u-pref"],
    actor: "conductor",
    query: "這件合約審查該怎麼走？這個人要什麼輸出？",
    headline: B("讀 SOP 與柏能的口味，才開始拆計畫。", "read task.playbook + preference", "retrieve stores=[task,preference]"),
  },
  {
    id: "op-parse",
    t: 9.8,
    eventId: "e4",
    op: "write",
    itemIds: ["w-clause", "f-pdf"],
    actor: "scribe",
    headline: B("原文入架，人話便條捏在手上。", "write file corpus + working paraphrase", "memory_write file:pdf-1 + wm.clause12"),
  },
  {
    id: "op-retrieve",
    t: 13.4,
    eventId: "e6",
    op: "retrieve",
    itemIds: ["s-policy", "e-2025"],
    actor: "counsel",
    query: "對方幾乎不用負責，公司能不能接受？",
    headline: B("去櫃子問規定與舊案。命中政策與去年那份爭議。", "retrieve semantic+episodic k=5", "hits LEGAL-04 0.91 · case-2025-08 0.84"),
  },
  {
    id: "op-desk",
    t: 17.0,
    eventId: "e8",
    op: "read",
    itemIds: ["p-sop"],
    actor: "desk",
    query: "商業條款這段 SOP 要看什麼？",
    headline: B("業務線再讀一次做法：數字與罰則。", "read playbook deal-desk slice", "task.playbook commercial checks"),
  },
  {
    id: "op-vendor",
    t: 19.2,
    eventId: "e9",
    op: "write",
    itemIds: ["s-vendor"],
    actor: "desk",
    headline: B("把「沒查到訴訟」記下來。不是綠燈。", "write semantic litigation_empty", "source=empty_search do_not_treat_as_safe"),
  },
  {
    id: "op-gate",
    t: 23.6,
    eventId: "e11",
    op: "read",
    itemIds: ["s-policy", "e-2025", "w-clause", "t-gate"],
    actor: "conductor",
    headline: B("閘門攤開：規定、舊案、這句原文、目前卡點。", "HITL context pack", "refs=[LEGAL-04, case-2025-08, p8.para3]"),
    excludeForks: ["auto"],
  },
  {
    id: "op-note-n",
    t: 30.0,
    eventId: "e13n",
    op: "write",
    itemIds: ["e-2026"],
    actor: "conductor",
    fork: "negotiate",
    headline: B("把「這次改談判」寫進舊案櫃，並蓋上禁止推廣。", "write episodic CaseNote negotiate", "do_not_generalize=true"),
  },
  {
    id: "op-note-a",
    t: 29.8,
    eventId: "e13a",
    op: "write",
    itemIds: ["e-2026"],
    actor: "conductor",
    fork: "accept",
    headline: B("把「這次接受例外」寫進去，當警告不是先例。", "write episodic exception", "exception.do_not_generalize=true"),
  },
  {
    id: "op-pollute",
    t: 24.4,
    eventId: "e12x",
    op: "write",
    itemIds: ["s-vendor"],
    actor: "conductor",
    fork: "auto",
    headline: B("失敗：把空搜尋寫成「這家很乾淨」。下次會被教壞。", "pollute semantic vendor.safe=true", "memory_write source=empty_search"),
  },
];

export const MYTHS = [
  {
    id: "forget",
    title: "為什麼有時記得、有時忘記",
    body: "它不是一個人腦。會話有長度上限，工作記憶任務結束就清，長期櫃子要被問到才拿得出來。沒問、問錯、分數太低，看起來就像忘了。截斷、換會話、沒寫回，也會忘。",
  },
  {
    id: "external",
    title: "為什麼需要外部記憶庫",
    body: "模型參數裡沒有你們公司的 LEGAL-04，也沒有去年那份爭議。外部櫃子才能放政策、舊案、檔案原文。沒有它，每次都像第一天上班，只能靠「感覺」。",
  },
  {
    id: "pollute",
    title: "為什麼記憶會污染結果",
    body: "寫錯比答錯一次更嚴重。空搜尋寫成「很安全」，下次檢索會把它當事實。例外寫成 SOP，下次就自動放行。澄鏡把寫入當成研究對象：記了什麼、沒記什麼、能不能推廣。",
  },
];

export const COMPONENTS = [
  { name: "記憶地圖", role: "五個空間：規定牆、舊案櫃、工作桌、原件架、偏好抽屜。不是器官解剖圖。" },
  { name: "記憶卡片", role: "一筆一卡：人話內容、時效、信任、本次讀／寫。" },
  { name: "關聯線", role: "誰為誰作證。弱線表示讀了但沒當成證據。" },
  { name: "知識來源鏈", role: "從原文／政策／舊案走到這一次被用。" },
  { name: "讀寫時間軸", role: "與執行時鐘對齊。讀亮、寫另一色。" },
  { name: "檢索六步", role: "查詢 → 候選 → 排序 → 選中 → 注入 → 使用。" },
  { name: "影響標記", role: "讀過 ≠ 用過。空箱可以被看見且不被當成綠燈。" },
  { name: "污染／過期徽章", role: "失敗軌把空搜尋寫成安全時，語意節點變危險色。" },
  { name: "新手三問", role: "記得／忘記、外部櫃子、污染。不從 embedding 開始。" },
];

export const INTERACTIONS = [
  { act: "點一張記憶卡", result: "打開來源鏈、時效、這次讀寫、是否影響結果。" },
  { act: "點地圖上的點", result: "同一張卡，並高亮關聯線。" },
  { act: "篩選「本次讀過」", result: "只留時間軸走到此刻已被讀的。" },
  { act: "篩選「影響結果」", result: "留下真正注入並改變閘門／輸出的。" },
  { act: "篩選「過期或不可信」", result: "過期、空箱、污染、衝突。" },
  { act: "篩選「本次新寫」", result: "這次任務才出現的便條與紀錄。" },
  { act: "點檢索某一步", result: "時間跳到 13.4s，看候選如何被丟掉或留下。" },
  { act: "切分叉", result: "改談判寫 CaseNote；自動綜合則污染供應商事實。" },
];

export const LAYOUT = [
  "頂欄：記憶腦標題 + 五個分頁（研究室／檢索／類型／規劃／案例）。",
  "研究室左：事務所地圖。中桌是短時記憶，牆是規定，櫃是舊案。",
  "研究室右：此刻讀寫字幕 + 選中記憶的來源鏈。",
  "研究室下：可篩選的記憶卡片。手機先看卡，地圖可橫滑。",
  "檢索頁：六步橫列，下方候選排序與注入信封。",
  "不是聊天紀錄，不是白板便利貼牆，不是 token 儀表板。",
];

export const SCHEMA_TS = `type MemoryStore =
  | "session" | "working" | "episodic" | "semantic"
  | "preference" | "file" | "task";

type Trust = "ok" | "fresh" | "stale" | "unverified" | "polluted" | "conflict";

type MemoryItem = {
  id: string;
  store: MemoryStore;
  key?: string;
  content: { beginner: string; semi: string; pro: string };
  source: { kind: "policy"|"case"|"file"|"user"|"run"; ref: string };
  chain: string[];          // 知識來源鏈
  ttl: "session" | "task" | "durable";
  trust: Trust;
  bornAt?: number;          // 本次寫入的秒
  doNotGeneralize?: boolean;
};

type MemoryOp = {
  t: number;
  eventId: string;
  op: "read" | "write" | "update" | "retrieve";
  itemIds: string[];
  query?: string;
  hits?: { id: string; score: number; selected: boolean }[];
};

type RetrieveTrace = {
  query: string;
  candidates: { id: string; score: number }[];
  selected: string[];
  injected: string[];       // 真的進上下文
  usedFor: string;          // 真的改了哪一步
};`;

export const SCRIPT = [
  "0.4s  開案。會話便條、任務目標、進度表落地。偏好抽屜被預備，還沒被問。",
  "2.2s  讀 SOP 與柏能口味：要兩份人話摘要、不准自動用印。計畫照骨架拆。",
  "9.8s  PDF 第 12 條入架。工作記憶寫下人話，掛著原文錨點。",
  "13.4s 法務問櫃子：「這種免責，能不能接受？」",
  "13.4s 五份候選進場。政策 0.91、舊案 0.84 留下；付款舊案 0.31 丟掉。",
  "13.6s 被選中的兩份注入法務信封。SOP 不再當證據塞進去。",
  "16.4s 使用：LEGAL-04 成為硬約束。不是「模型覺得危險」。",
  "19.2s 搜尋沒打到訴訟。寫入「空箱」。正確路徑不當綠燈。",
  "23.6s 閘門攤開規定、舊案、原文。人要決定。",
  "30.0s 你選改談判。新舊案寫入，蓋上禁止推廣。SOP 不被改。",
  "對照 24.4s 失敗軌：空箱被寫成「這家很乾淨」。這就是污染。",
];

export const TRUST_LABEL: Record<Trust, string> = {
  ok: "可信",
  fresh: "本次新寫",
  stale: "過期",
  unverified: "未證實",
  polluted: "已污染",
  conflict: "衝突",
};

export function itemById(id: string) {
  return MEMORIES.find((m) => m.id === id);
}

export function kindOf(id: MemKind) {
  return KINDS.find((k) => k.id === id);
}

export function isBorn(item: MemItem, t: number, fork: ForkId) {
  if (item.preexist) return true;
  if (item.bornAt === undefined) return true;
  if (t + 0.05 < item.bornAt) return false;
  if (item.bornForks && !item.bornForks.includes(fork)) return false;
  return true;
}

export function visibleOps(t: number, fork: ForkId) {
  return MEM_OPS.filter((op) => {
    if (op.fork && op.fork !== fork) return false;
    if (op.excludeForks?.includes(fork)) return false;
    return op.t <= t + 0.05;
  });
}

export function lastOp(t: number, fork: ForkId) {
  const ops = visibleOps(t, fork);
  return ops.at(-1) ?? null;
}

export function readSet(t: number, fork: ForkId) {
  const ids = new Set<string>();
  for (const op of visibleOps(t, fork)) {
    if (op.op === "read" || op.op === "retrieve") {
      for (const id of op.itemIds) ids.add(id);
    }
  }
  return ids;
}

export function writeSet(t: number, fork: ForkId) {
  const ids = new Set<string>();
  for (const op of visibleOps(t, fork)) {
    if (op.op === "write" || op.op === "update") {
      for (const id of op.itemIds) ids.add(id);
    }
  }
  return ids;
}

export function trustOf(id: string, t: number, fork: ForkId): Trust {
  const item = itemById(id);
  if (!item) return "ok";
  if (id === "s-vendor") {
    if (fork === "auto" && t >= 24.4) return "polluted";
    if (t >= 19.2) return "unverified";
    return "unverified";
  }
  if (id === "x-pay") return "stale";
  if (id === "e-2026" && isBorn(item, t, fork)) return "fresh";
  if (!item.preexist && item.bornAt !== undefined && t >= item.bornAt) return "fresh";
  return "ok";
}

export function usageOf(id: string, t: number, fork: ForkId): Usage {
  const item = itemById(id);
  if (!item) return "pending";
  if (!isBorn(item, t, fork)) return "pending";
  const written = writeSet(t, fork).has(id);
  const read = readSet(t, fork).has(id);
  if (id === "s-vendor") {
    if (fork === "auto" && t >= 24.4) return "used";
    if (written || read) return "unused";
    return "pending";
  }
  if (id === "x-pay") return "unused";
  if (id === "e-2026" && written) return "wrote";
  const usedIds = new Set([
    "s-policy",
    "e-2025",
    "w-clause",
    "w-task",
    "u-pref",
    "p-sop",
    "f-pdf",
    "n-session",
    "t-gate",
  ]);
  if (usedIds.has(id) && (read || written) && t >= 13.4) return "used";
  if (written) return "wrote";
  if (read) return "unused";
  return "pending";
}

export function matchesFilter(id: string, filter: MemFilter, t: number, fork: ForkId) {
  if (filter === "all") return true;
  if (filter === "read") return readSet(t, fork).has(id);
  if (filter === "written") return writeSet(t, fork).has(id);
  if (filter === "untrusted") {
    const tr = trustOf(id, t, fork);
    return tr === "stale" || tr === "unverified" || tr === "polluted" || tr === "conflict";
  }
  if (filter === "used") return usageOf(id, t, fork) === "used";
  return true;
}

export function retrieveStepAt(t: number): RetrieveStep {
  if (t < 13.4) return "query";
  if (t < 13.55) return "candidates";
  if (t < 13.7) return "rank";
  if (t < 14.0) return "select";
  if (t < 15.2) return "inject";
  return "use";
}

export const STEP_SEEK: Record<RetrieveStep, number> = {
  query: 13.4,
  candidates: 13.5,
  rank: 13.62,
  select: 13.8,
  inject: 14.2,
  use: 16.5,
};

export function nextMemOp(t: number, fork: ForkId) {
  return MEM_OPS.find((op) => {
    if (op.fork && op.fork !== fork) return false;
    if (op.excludeForks?.includes(fork)) return false;
    return op.t > t + 0.05;
  });
}
