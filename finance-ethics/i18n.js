/* 中／EN interface switch shared by the three study pages.
 * Only interface text is translated. Exam questions, options and study notes stay in Traditional Chinese,
 * because the exams themselves are in Chinese.
 * How it works: every text node (and placeholder / title / aria-label) is checked against the tables below.
 * A node is translated only when nothing Chinese is left after translation, so content is never half-translated.
 * Load it with a script tag (src="i18n.js") placed after the page's own script.
 */
(() => {
  const KEY = 'cert-study-lang';
  const CJK = /[㐀-鿿]/;
  let lang;
  try { lang = localStorage.getItem(KEY); } catch (e) {}
  if (lang !== 'en' && lang !== 'zh-Hant') lang = /^zh/i.test(navigator.language || '') ? 'zh-Hant' : 'en';

  const roc = y => String(+y + 1911);

  /* Whole-text matches (after trimming). Long sentences and page-specific text go here. */
  const EXACT = {
    // page titles
    '金融市場常識與職業道德': 'Financial Market Knowledge & Professional Ethics',
    '風險管理基本能力測驗': 'Basic Risk Management Test',
    '永續發展基礎能力測驗': 'Basic Sustainability Test',
    '風險管理考古題': 'Risk Management Past Papers',
    '永續發展考古題': 'Sustainability Past Papers',
    '金融常識道德題庫': 'Financial Knowledge & Ethics Bank',
    '金融市場常識與職業道德題庫': 'Financial Market Knowledge & Ethics Question Bank',
    '證照題庫學習網頁': 'Certification Study Pages',
    // finance page: categories
    '金融體系與監理': 'Financial system & supervision', '證券市場與股票': 'Securities market & stocks', '債券': 'Bonds',
    '期貨與選擇權': 'Futures & options', '基金與投資管理': 'Funds & investment management', '中央銀行、銀行與外匯': 'Central bank, banking & FX',
    '金融科技': 'Fintech', '信託與資產證券化': 'Trusts & securitization', '貨幣市場與票券': 'Money market & bills',
    '風險管理與保險原理': 'Risk management & insurance principles', '人身保險': 'Life & health insurance', '社會保險': 'Social insurance',
    '財產保險': 'Property insurance', '洗錢防制、舞弊與內線交易': 'AML, fraud & insider trading', '永續金融與 ESG': 'Sustainable finance & ESG',
    '普惠金融與消費者保護': 'Financial inclusion & consumer protection', '業務推廣與招攬': 'Marketing & solicitation', '受託執行業務': 'Acting on client instructions',
    '告知義務與通知': 'Disclosure & notification', '誠實信用原則': 'Honesty & good faith', '利益衝突': 'Conflicts of interest', '保密原則': 'Confidentiality',
    '遵守法律規範與自律': 'Legal compliance & self-regulation', '金融消費者保護': 'Financial consumer protection', '廉政倫理與檢舉': 'Integrity rules & whistleblowing',
    // risk & sustainability categories
    '銀行經營與資金移轉': 'Bank management & funds transfer pricing', '信用評等與財務分析': 'Credit rating & financial analysis',
    '授信與信用風險管理': 'Lending & credit risk', '資本適足與 Basel': 'Capital adequacy & Basel', '市場風險': 'Market risk',
    '流動性與利率風險': 'Liquidity & interest rate risk', '作業風險與內部控制': 'Operational risk & internal control', '風險管理法規與監理': 'Risk regulation & supervision',
    '永續與 ESG 基本概念': 'Sustainability & ESG basics', '國際氣候公約與科學': 'Climate treaties & science', '溫室氣體與碳管理': 'GHG & carbon management',
    '我國淨零與氣候法規': 'Taiwan net zero & climate law', '國際永續揭露準則': 'International disclosure standards', '我國永續資訊揭露': 'Taiwan sustainability disclosure',
    '歐盟與他國永續規範': 'EU & other jurisdictions', '永續風險管理與治理': 'Sustainability risk & governance', '永續金融政策': 'Sustainable finance policy',
    '永續金融商品與倡議': 'Sustainable finance products & initiatives',
    '風險管理制度與實務': 'Risk management practice', '永續發展基礎能力': 'Sustainability fundamentals',
    // risk & sustainability home text
    '重複率：': 'Repeat rate: ', '怎麼用：': 'How to use this: ',
    '考古題重複率很高，熟讀高頻考點就能過': 'Past papers repeat a lot: master the hot topics and you can pass',
    '官方公開的考古題只有兩次，請搭配官方用書': 'Only two official papers are public, so pair them with the official study guide',
    '最近三屆（第 21–23 屆）有 70–77% 的題目在收錄的前幾屆考過同一考點，其中 68–75% 幾乎一字不差。600 題合併後有 374 組不重複考點。':
      ' in the latest three rounds (21–23), 70–77% of questions test a topic from an earlier round included here, and 68–75% are almost word for word. The 600 questions merge into 374 unique topics.',
    '先把考過 3 次以上的高頻考點讀熟，再依分類補觀念。計算題（資金移轉定價、風險值、存續期間）要會算，不要只背答案。':
      ' learn the hot topics asked 3+ times first, then fill gaps by category. Practise the calculations (funds transfer pricing, VaR, duration) instead of memorising answers.',
    '建議順序：先看「高頻考點」把反覆出現的題目背熟，再依分類讀「觀念整理」與「關聯圖與比較」補上計算題和法規數字，最後用「模擬測驗」選一份完整考古題計時作答。':
      'Suggested order: learn the Hot topics first, then read each category\'s Notes and Maps & tables for calculations and regulatory numbers, and finish with a timed Mock exam on a full past paper.',
    '題目與答案取自台灣金融研訓院公告之風險管理基本能力測驗試題與正確答案：第 21–23 屆來自金研院網站（tabf.org.tw 歷屆試題），第 12–18 屆為金研院網站原檔的網頁封存（web.archive.org）。其他屆次沒有官方公開檔案，未收錄。部分法規已修正，作答以最新規定為準。練習紀錄只存在這台裝置的瀏覽器。':
      'Questions and answers are the official papers published by the Taiwan Academy of Banking and Finance (TABF): rounds 21–23 from tabf.org.tw, rounds 12–18 from web.archive.org copies of TABF\'s own files. Other rounds have no official public copy and are not included. Some regulations have changed since; current rules prevail. Your progress is saved only in this browser.',
    '115 年第 5 次有 9% 的題目在第 2 次考過同一考點。官方只公開這兩次試題，重複率無法代表整體。':
      ' 9% of the 2026 #5 paper repeats a topic from 2026 #2. Only these two papers are public, so this rate says little about the exam overall.',
    '新題大多來自證基會官方用書《永續發展相關規範與實務》的題庫和最新法規。先讀各分類的觀念整理與比較表（揭露準則 GRI、SASB、TCFD、ISSB 和我國政策），再用這兩份考古題計時模擬。':
      ' most new questions come from the question bank in SFI\'s official study guide and from the latest regulations. Read each category\'s Notes and comparison tables (GRI, SASB, TCFD, ISSB and Taiwan policy) first, then sit these two papers under time.',
    '建議順序：先依分類讀「觀念整理」與「關聯圖與比較」，尤其是揭露準則（GRI、SASB、TCFD、ISSB）和我國政策的比較表，再用「模擬測驗」選一份完整考古題計時作答。官方用書的題庫是大多數題目的來源，建議搭配。':
      'Suggested order: read each category\'s Notes and Maps & tables, especially the comparisons of disclosure standards (GRI, SASB, TCFD, ISSB) and Taiwan policy, then take a timed Mock exam on a full paper. Most questions come from the official study guide\'s bank, so use it alongside.',
    '題目與答案取自台灣金融研訓院網站公開之 115 年第 2 次、第 5 次永續發展基礎能力測驗試題與答案（tabf.org.tw 歷屆試題）。其他場次沒有官方公開檔案，未收錄。永續法規更新快，作答以最新規定為準。練習紀錄只存在這台裝置的瀏覽器。':
      'Questions and answers are the 2026 #2 and #5 papers published on the Taiwan Academy of Banking and Finance (TABF) website. Other sittings have no official public copy and are not included. Sustainability rules change fast; current rules prevail. Your progress is saved only in this browser.',
    '題 · 60 題／70 分及格': 'questions · 60 per exam · pass at 70', '題 · 80 題／70 分及格': 'questions · 80 per exam · pass at 70',
    '官方考古題': 'Official past papers', '第 12–18、21–23 屆': 'rounds 12–18, 21–23', '115 年第 2、5 次': '2026 #2 and #5',
    // finance page: header / footer / long text
    '官方題庫': 'Official bank, ROC year', '年版 ·': 'edition ·', '題 · 適用': 'questions · for exams from (ROC date)', '起': '',
    '題目與答案取自證基會公告之 116 年版題庫（金融市場常識 558 題、職業道德 616 題），已套用 115.12.10 題庫修訂表（常識第 522、543 題，道德第 279 題）。觀念整理依題庫答案歸納，實際規定以主管機關公告為準。練習紀錄只存在這台裝置的瀏覽器。':
      'Questions and answers come from the 2027 (ROC 116) question bank published by the Securities & Futures Institute (SFI): 558 market-knowledge and 616 ethics questions, with the 2026-12-10 corrections applied (knowledge Q522 and Q543, ethics Q279). Study notes are summarised from the bank\'s answers; official rules prevail. Your progress is saved only in this browser.',
    '考題全部出自這份公開題庫。建議順序：先讀每一類的「觀念整理」（底線字是關鍵字，滑鼠移上去會出現定義），再看「關聯圖與比較」把容易混淆的觀念對照清楚，接著到「題目」逐題作答確認，最後用模擬測驗（常識、道德各 50 題）檢查。標有「116 新考點」的重點是新題庫才有的內容。答錯的題目會自動收進錯題本。':
      'Every exam question comes from this public bank. Suggested order: read each category\'s Notes (underlined words are keywords; hover to see the definition), then Maps & tables to sort out easily confused ideas, then answer the Questions, and finish with a mock exam (50 knowledge + 50 ethics). Points tagged "New topic (2027)" are only in the new bank. Wrong answers go to Mistakes automatically.',
    '之前念的大多還有用：': 'Most earlier study still counts: ',
    '最省時間的念法：': 'Quickest way to catch up: ',
    '116 年版和 113 年版的重疊程度': 'How much the 2027 bank keeps from 2024',
    '116 年版新增與改寫的題目': 'New and rewritten questions in the 2027 bank',
    '這些題目和 113 年版不同，念過舊題庫的話先補這一頁最快。改寫和換題的題目可以按「對照 113 年版」看舊題。分類是依舊題或題目內容推定的。':
      'These differ from the 2024 bank. If you studied the old bank, start here. For rewritten or replaced questions, press "Compare with 2024" to see the old one. Categories are inferred from the old question or the content.',
    '沒有符合條件的 116 年新題。': 'No 2027 changes match these filters.',
    '113 年舊題，不會考': 'Old 2024 question, no longer asked',
    '只看 116 年新題': '2027 changes only',
    '只考 116 年新題與改寫題（50 題）': '2027 new and rewritten only, 50 questions',
    '把滑鼠移到內文的底線字上也能看到定義。可以用上方搜尋框找題目，或在下面篩選名詞。': 'You can also hover over underlined words to see definitions. Use the search box above for questions, or filter terms below.',
    // shared long text
    '把滑鼠移到內文的底線字上也能看到定義。': 'You can also hover over underlined words to see definitions.',
    '在觀念整理、關鍵字、要背的數字、易錯點、關聯圖、比較表和題目旁按 ☆ 就會收進這裡；再按一次 ★ 取消。標記只存在這台裝置的瀏覽器。':
      'Press ☆ next to a note, keyword, number, pitfall, map, table or question to collect it here; press ★ again to remove it. Stars are saved only in this browser.',
    '還沒有標記。到任一分類的「觀念整理」或「題目」按 ☆ 開始標記。': 'No stars yet. Press ☆ in any category\'s Notes or Questions to start.',
    '依答錯次數排序。重新答對不會自動移除，確定會了再按下方按鈕清空。': 'Sorted by number of mistakes. Answering correctly later does not remove a question; clear the list with the button below when you are ready.',
    '目前沒有錯題。在分類題目或模擬測驗答錯的題目會出現在這裡。': 'No mistakes yet. Questions you get wrong in practice or mock exams will appear here.',
    '這裡的題目都作答過了。取消「隱藏已作答」可以重看。': 'You have answered every question here. Untick "Hide answered" to see them again.',
    '這一類的觀念整理還沒完成，可以先看題目。': 'Notes for this category are not ready yet; try the questions first.',
    '這些題目在歷屆考試中反覆出現，最值得先背熟。點題目旁的「出現 N 次」可以看到各次的原題。': 'These questions keep coming back. Learn them first. Press "Seen N times" to compare every version.',
    '比對方式：每一題和「它之前」的所有考試比對題幹與選項文字。': 'Method: each question is compared with every earlier paper, using the stem and option text.',
    '依出現次數排序，同一考點只列最近一次的題目。': 'Sorted by frequency; each topic shows only its most recent version.',
    '題庫檔案沒有載入成功，請重新整理頁面。': 'The question file did not load. Please refresh the page.',
    '沒有符合的題目，換個關鍵字試試。': 'No matching questions. Try another keyword.',
    '116 年版題庫已刪除或改寫這一題': 'Removed or rewritten in the 2027 bank',
    '按 ☆ 可以把要複習的重點收進「我的標記」': 'Press ☆ to collect points to review in "Starred"',
    '依標記順序排列': 'In the order you starred them',
    '點選項作答，答錯會收進錯題本': 'Click an option to answer; wrong answers go to Mistakes',
    '搜尋題目或選項，例如：融資融券': 'Search questions or options (in Chinese)',
    '搜尋題目或選項': 'Search questions or options (in Chinese)',
  };

  /* Pattern rewrites, applied in order to the whole text node. */
  const RE = [
    [/^116 年版常識有 (\d+) 題新題，道德有 (\d+) 題，其餘多半沿用。你在 113 年版做過、這次沿用的題目，作答紀錄和 ☆ 都保留。$/, 'the 2027 bank has $1 new knowledge questions and $2 new ethics questions; most of the rest is kept. Answers and stars on kept questions carry over from the 2024 version.'],
    [/^先讀「116 年新題」頁的 (\d+) 題，再回分類學習補沒做過的。官方不公布每次考試的試卷，每次 100 題都直接從公開題庫抽出。$/, 'read the $1 questions on the "2027 changes" page first, then go back to Study by topic for anything you have not done. The organisers do not publish individual papers; each 100-question exam is drawn straight from the public bank.'],
    [/^116 年版常識 (\d+) 題（113 年版 (\d+) 題），道德 (\d+) 題。113 年版刪掉的舊題已移出學習清單與模擬測驗，只能從改寫題的「對照 113 年版」打開。$/, '2027 bank: $1 knowledge questions (2024 bank: $2) and $3 ethics questions. Questions dropped from the 2024 bank are no longer in the study lists or mock exams; open them only through "Compare with 2024".'],
    [/^在觀念整理、關鍵字、要背的數字、易錯點、關聯圖、比較表和題目旁按 ☆ 就會收進這裡；再按一次 ★ 取消。標記只存在這台裝置的瀏覽器。另有 (\d+) 題標記的是 113 年舊題，116 年不會考，已不列出。$/, 'Press ☆ next to a note, keyword, number, pitfall, map, table or question to collect it here; press ★ again to remove it. Stars are saved only in this browser. $1 starred question(s) from the 2024 bank are no longer asked and are not listed.'],
    [/116 新考點/g, 'New topic (2027)'], [/116 新題/g, 'New in 2027'],
    [/舊常(\d+)/g, '2024 K$1'], [/舊道(\d+)/g, '2024 E$1'],
    [/新常(\d+)/g, '2027 K$1'], [/新道(\d+)/g, '2027 E$1'],
    [/(\d{3}) ?年第(\d+)次補考/g, (m, y, n) => `${roc(y)} #${n} (make-up)`],
    [/(\d{3}) ?年第(\d+)次/g, (m, y, n) => `${roc(y)} #${n}`],
    [/(\d{3})–(\d{3}) 年共 (\d+) 次/g, (m, a, b, n) => `${roc(a)}–${roc(b)}, ${n} sittings`],
    [/第 ?(\d+)[–-](\d+) ?屆/g, 'rounds $1–$2'],
    [/第 ?(\d+) ?屆/g, 'Round $1'],
    [/116 年版題庫/g, '2027 bank'],
    [/116 年新題/g, '2027 changes'],
    [/對照 113 年版/g, 'Compare with 2024'],
    [/116 新增/g, 'New in 2027'],
    [/第 ?(\d+) ?題/g, 'Q$1'],
    [/(\d+) 次以上/g, '$1+ times'],
    [/常(\d+)/g, 'K$1'], [/道(\d+)/g, 'E$1'],
    [/(\d+) 分 (\d+) 秒/g, '$1 min $2 s'],
    [/官方公告這題 ?一律給分/g, 'Officially, every answer scores'],
  ];

  /* Fragments, longest first. A node is only changed if no Chinese is left afterwards. */
  const PHRASES = [
    ['觀念整理', 'Notes'], ['關聯圖與比較', 'Maps & tables'], ['分類學習', 'Study by topic'], ['模擬測驗', 'Mock exam'],
    ['名詞索引', 'Glossary'], ['我的標記', 'Starred'], ['錯題本', 'Mistakes'], ['高頻考點', 'Hot topics'], ['總覽', 'Overview'],
    ['考前總覽', 'Overview'], ['先看考試規則，再依分類念', 'Check the rules, then study by topic'],
    ['載入題庫中…', 'Loading questions…'], ['搜尋題目', 'Search questions'], ['選擇分類', 'Choose a category'], ['選擇考試', 'Choose a paper'],
    ['取消標記', 'Remove star'], ['標記為要複習', 'Star for review'],
    ['隱藏關鍵字標示', 'Hide keyword marks'], ['顯示關鍵字標示', 'Show keyword marks'], ['各類關鍵字一覽', 'Keywords by category'],
    ['篩選名詞或定義', 'Filter terms or definitions'], ['篩選名詞', 'Filter terms'], ['沒有符合的名詞。', 'No matching terms.'],
    ['這一類沒有關聯圖或比較表。', 'No maps or tables in this category.'], ['要背的數字', 'Numbers to memorise'],
    ['觀念重點', 'Key points'], ['易錯點', 'Pitfalls'], ['關聯圖', 'Maps'], ['比較表', 'Comparison tables'], ['關鍵字', 'Keywords'],
    ['直接顯示答案', 'Show answers'], ['隱藏已作答', 'Hide answered'], ['只看標記的題目', 'Starred only'], ['這裡沒有標記的題目。', 'No starred questions here.'],
    ['已作答・答對', 'Answered · correct'], ['已作答・答錯', 'Answered · wrong'], ['看答案', 'Show answer'], ['關閉', 'Close'],
    ['同題號換新題', 'Replaced'], ['小幅修字', 'Minor edit'], ['同一考點改寫', 'Same topic, rewritten'], ['答案不同', 'Answer changed'],
    ['完全相同', 'Identical'], ['改寫', 'Rewritten'], ['新題', 'New'], ['沿用', 'kept'], ['新增', 'new'], ['只換了', 'replaced only'], ['刪除', 'removed'],
    ['歷屆考題與題庫的重疊程度', 'How past exams overlap the bank'], ['每一次考試有多少題考過', 'How much of each paper was asked before'],
    ['幾乎一字不差', 'Almost word for word'], ['同一考點、題目改寫', 'Same topic, rewritten'],
    ['要再複習的重點與題目', 'Points and questions to review'], ['答錯過的題目', 'Questions you got wrong'], ['清空錯題本', 'Clear mistakes'],
    ['再按一次確認清空', 'Press again to confirm'], ['照正式考試出 100 題', 'Full exam, 100 questions'],
    ['正式比例：常識 50 題＋道德 50 題', 'Official split: 50 knowledge + 50 ethics'], ['只考常識 50 題', 'Knowledge only, 50 questions'],
    ['只考道德 50 題', 'Ethics only, 50 questions'], ['從錯題本出題', 'From Mistakes'], ['從標記的題目出題', 'From starred questions'],
    ['只出還沒作答過的題目', 'Only questions I have not answered'], ['開始作答', 'Start'], ['錯題本目前是空的。', 'Mistakes is empty.'],
    ['還沒有標記的題目。', 'No starred questions yet.'], ['沒有還沒作答過的題目了。', 'No unanswered questions left.'],
    ['測驗結果', 'Result'], ['作答中', 'In progress'], ['未達 70 分', 'Below 70'], ['再考一次', 'Try again'], ['只看答錯的', 'Wrong only'],
    ['交卷', 'Submit'], ['全部答對。', 'All correct.'], ['題沒答，再按一次交卷', 'unanswered; press again to submit'], ['還有', ''],
    ['用考古題模擬正式考試', 'Mock exam from past papers'], ['整份考古題：', 'A whole paper:'], ['從不重複考點隨機出', 'Random from unique topics:'],
    ['只考高頻考點（出現', 'Hot topics only (seen'], ['次以上）隨機', '+ times), random'], ['次以上的題目', '+ times'], ['考過', 'Asked'],
    ['（依正式配分計算）', ' (official weighting)'], ['以下選項都算對：', 'All of these count as correct: '],
    ['這個考點出現過', 'This topic appeared'], ['原題', 'Original question'], ['組考點 · 歷屆共出現', 'topics · asked'], ['組考點 · 共出現', 'topics · asked'],
    ['組考點', 'topics'], ['不重複考點', 'Unique topics'], ['你答對過', 'Answered correctly'], ['已作答', 'Answered'], ['用時', 'time'], ['分鐘', 'min'],
    ['題四選一', 'questions, 4 options'], ['分，不倒扣', 'points, no penalty'], ['分（前 40／後 20 題）', 'points (Q1–40 / Q41–60)'], ['分／題', 'points each'],
    ['題型', 'Format'], ['時間', 'Time'], ['及格', 'Pass'], ['配分', 'Points'], ['收錄', 'Included'], ['報考資格', 'Eligibility'], ['不限', 'Open to all'],
    ['常識／道德', 'Knowledge / Ethics'], ['PART I 金融市場常識', 'PART I Market knowledge'], ['PART II 職業道德', 'PART II Ethics'],
    ['金融市場常識', 'Market knowledge'], ['職業道德', 'Professional ethics'], ['常識', 'Knowledge'], ['道德', 'Ethics'],
    ['風險管理制度與實務', 'Risk management practice'], ['永續發展基礎能力', 'Sustainability fundamentals'], ['歷屆共出現', 'asked'],
    ['題目', 'Questions'], ['隨機', 'random'], ['的題目', ''], ['答對', 'Correct'], ['最多', 'up to'], ['項目', 'Item'], ['數值', 'Value'], ['題號', 'Questions'], ['全部', 'All'], ['搜尋', 'Search'], ['找到', 'found'], ['分類', 'Categories'], ['功能', 'Sections'],
    ['出現', 'Seen'], ['屆考古題', 'past rounds'], ['次考古題', 'past sittings'], ['題有變動', 'changed questions'], ['官方考古題', 'Official past papers'], ['考古題', 'Past papers'],
    ['次', 'times'], ['題', 'questions'], ['組', 'topics'], ['項', 'items'], ['個', ''], ['分', 'pts'], ['錯', 'Wrong'], ['適用至', 'valid until'], ['年版', 'edition'],
  ].sort((a, b) => b[0].length - a[0].length);

  const PUNCT = [['（', ' ('], ['）', ')'], ['：', ': '], ['，', ', '], ['、', ', '], ['。', '. '], ['「', '"'], ['」', '"'], ['／', ' / '], ['＋', ' + ']];

  function translate(s) {
    if (!CJK.test(s)) return null;
    const t = s.trim();
    let r = EXACT[t];
    const opt = t.match(/^(.+)（(\d+)）$/);
    if (r === undefined && opt && EXACT[opt[1]]) r = `${EXACT[opt[1]]} (${opt[2]})`;
    if (r === undefined) {
      r = t;
      for (const [re, f] of RE) r = r.replace(re, f);
      for (const [z, e] of PHRASES) if (r.includes(z)) r = r.split(z).join(e);
      if (CJK.test(r)) return null;
      for (const [z, e] of PUNCT) r = r.split(z).join(e);
      r = r.replace(/ {2,}/g, ' ').trim();
    }
    return s.replace(t, r);
  }

  const SKIP = 'script,style,.qstem,.opts,.kwi span,.kwi b,.point ul,.point p,.traps span,.tree li,.flow span,td,.fix,mark';
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const orig = new WeakMap();
  let busy = false;

  function doNode(n) {
    if (n.nodeType === 3) {
      const p = n.parentElement;
      if (!p || (p.closest(SKIP) && !p.matches('.tag'))) return;
      if (!orig.has(n)) { if (!CJK.test(n.nodeValue)) return; orig.set(n, n.nodeValue); }
      const zh = orig.get(n);
      const v = lang === 'en' ? (translate(zh) ?? zh) : zh;
      if (n.nodeValue !== v) n.nodeValue = v;
    } else if (n.nodeType === 1) {
      if (n.matches(SKIP)) { n.querySelectorAll('.tag').forEach(t => t.childNodes.forEach(doNode)); return; }
      for (const a of ATTRS) {
        const k = 'data-zh-' + a;
        if (!n.hasAttribute(a)) continue;
        if (!n.hasAttribute(k)) { if (!CJK.test(n.getAttribute(a))) continue; n.setAttribute(k, n.getAttribute(a)); }
        const zh = n.getAttribute(k);
        n.setAttribute(a, lang === 'en' ? (translate(zh) ?? zh) : zh);
      }
      for (const c of n.childNodes) doNode(c);
    }
  }

  function apply(root) {
    busy = true;
    doNode(root || document.body);
    document.documentElement.lang = lang;
    if (!document.documentElement.hasAttribute('data-zh-title')) document.documentElement.setAttribute('data-zh-title', document.title);
    const zt = document.documentElement.getAttribute('data-zh-title');
    document.title = lang === 'en' ? (translate(zt) ?? zt) : zt;
    btn.textContent = lang === 'en' ? '中文' : 'EN';
    btn.setAttribute('aria-label', lang === 'en' ? '切換成中文' : 'Switch to English');
    busy = false;
  }

  const css = document.createElement('style');
  css.textContent = '.langbtn{border:1px solid var(--line,#ccc);background:var(--paper,#fff);color:var(--ink,#222);border-radius:999px;padding:4px 12px;font-size:13px;min-height:32px;cursor:pointer;margin-left:auto}';
  document.head.appendChild(css);
  const btn = document.createElement('button');
  btn.className = 'langbtn'; btn.type = 'button';
  btn.onclick = () => { lang = lang === 'en' ? 'zh-Hant' : 'en'; try { localStorage.setItem(KEY, lang); } catch (e) {} apply(); };
  const host = document.querySelector('header .brand') || document.querySelector('header') || document.body;
  host.appendChild(btn);

  new MutationObserver(ms => {
    if (busy) return;
    busy = true;
    for (const m of ms) for (const n of m.addedNodes) doNode(n);
    busy = false;
  }).observe(document.body, { childList: true, subtree: true });
  apply();
})();
