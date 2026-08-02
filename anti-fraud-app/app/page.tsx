"use client";

import { useState } from "react";
import { useUserSession } from "../hooks/useUserSession";

// --------------------------------------------------------
// 1. 前測題庫 (保留我們剛剛設計的 6 題)
// --------------------------------------------------------
const pretestQuestions = [
{
id: 1,
dimension: "權威順從性",
scenario: "你在蝦皮買的東西剛到貨，突然接到一通自稱「蝦皮客服」的電話，對方準確報出你的姓名跟購買明細，說系統出錯把你升級成高級會員，每月會自動扣款 500 元，要你立刻操作網銀取消。你會怎麼做？",
options: [
{ text: "「太扯了吧！我馬上照你說的去網銀操作取消！」", type: "danger" },
{ text: "「你真的是蝦皮嗎？好啦我一邊跟你講電話一邊開網銀看。」", type: "warning" },
{ text: "「蛤？我現在很忙晚點再說。」（掛掉電話但心裡很慌）", type: "neutral" },
{ text: "「不好意思，我先掛掉自己去蝦皮 App 找官方文字客服確認。」", type: "safe" }
]
},
{
id: 2,
dimension: "恐懼易感性",
scenario: "半夜睡不著滑 IG，突然跳出一條簡訊：「【監理服務網】您的交通罰款逾期未繳，將被強制執行扣薪，請立即點擊查詢：http://mvdis-tw.vip」。你最近剛好有違停被開單，你會怎麼做？",
options: [
{ text: "「慘了！趕快點連結進去看要繳多少錢，以免被扣薪水。」", type: "danger" },
{ text: "「雖然網址有點怪，但我最近真的有違規，還是點進去確認一下好了。」", type: "warning" },
{ text: "「真的假的...不管它好了，反正有罰單應該會寄紙本來吧？」", type: "neutral" },
{ text: "「這網址一看就是假的，我明天自己用官方 App 查看看。」", type: "safe" }
]
},
{
id: 3,
dimension: "財務易感性",
scenario: "在常去的找打工臉書社團裡，看到一篇熱門貼文：「🔥誠徵試聽員！只要在家聽 YouTube 流行歌並給五星好評，一單現領 200，名額有限加 LINE 詳談」。你會怎麼做？",
options: [
{ text: "「聽歌就能賺錢也太爽，趕快加 LINE 留言卡位！」", type: "danger" },
{ text: "「先加 LINE 看看對方怎麼說，如果要求先付押金我再封鎖就好。」", type: "warning" },
{ text: "「留言問其他網友：『有人真的領到錢嗎？』如果有人說有我再試。」", type: "neutral" },
{ text: "「聽歌給兩百？這種好康輪不到我，絕對是詐騙，直接滑掉。」", type: "safe" }
]
},
{
id: 4,
dimension: "信任過度",
scenario: "你追蹤很久、形象很好的理財 YouTuber 突然在限時動態發文：「這檔加密貨幣明天準備暴漲，限時開放 100 個粉絲加入我的私密代操群組，一起財富自由！」並附上了一個群組連結。你會怎麼做？",
options: [
{ text: "「他平時教的東西都很專業，這次跟著他買一定能賺一波！」", type: "danger" },
{ text: "「先加群組看看，如果大家都在賺錢我也跟著丟一點點錢試試看。」", type: "warning" },
{ text: "「先私訊這位 YouTuber 確認這到底是不是他本人發的。」", type: "neutral" },
{ text: "「代操群組聽起來超像詐騙，他八成是被盜帳號了，直接檢舉。」", type: "safe" }
]
},
{
id: 5,
dimension: "同理易感性",
scenario: "你的高中好麻吉（很久沒見面了）突然在 LINE 上密你：「兄弟，我最近真的走投無路了，急需 3 萬塊保證金，可以先借我嗎？下個月發薪水馬上還你...」你會怎麼做？",
options: [
{ text: "「太可憐了吧，好兄弟有難當然要幫，馬上轉帳給他！」", type: "danger" },
{ text: "「我手頭也緊，不然先轉 5000 給你應急好了。」", type: "warning" },
{ text: "「傳訊息問他：『你人在哪家醫院？』看他怎麼回答。」", type: "neutral" },
{ text: "「直接打語音或視訊給他，確認是不是本人，這年頭盜帳號太多了。」", type: "safe" }
]
},
{
id: 6,
dimension: "錯失恐懼",
scenario: "你超想買的最新款 iPhone，在一頁式網購廣告上寫著：「慶祝周年慶！限量 10 支下殺 3 折，倒數最後 2 分鐘，錯過不再有！」看著螢幕上不斷減少的紅字倒數計時，你會怎麼做？",
options: [
{ text: "「剩一分鐘了！先刷卡結帳再說，不搶白不搶！」", type: "danger" },
{ text: "「先截圖問朋友這是不是真的，一邊把信用卡拿出來準備。」", type: "warning" },
{ text: "「這便宜到有點誇張，去 Google 搜尋一下這家店的評價。」", type: "neutral" },
{ text: "「太便宜了吧這一定有鬼，官方都沒這個價，完全不理它。」", type: "safe" }
]
}
];

// --------------------------------------------------------
// 2. 訓練題庫 (加入解析欄位：feedback)
// --------------------------------------------------------
 const trainingQuestions = [
    {
      scenario: "【權威順從】你接到一通顯示為「165反詐騙專線」的電話，警官準確報出你的身分證字號，說你的帳戶涉及洗錢。他要求你加他的官方 LINE 帳號「165報案中心_陳警官」作線上筆錄，否則就要拘提你。你會怎麼做？",
      options: [
        { text: "馬上加 LINE，配合調查才能證明清白。", type: "danger", feedback: "警察絕不會用 LINE 或是視訊做筆錄！而且「來電顯示」是可以透過軟體偽造的。" },
        { text: "先在電話裡問清楚是哪個分局，確認細節再加 LINE。", type: "warning", feedback: "詐騙集團早就背好一套劇本了，跟他們對話只是浪費時間，還有可能被套出更多個資。" },
        { text: "假裝訊號不好掛斷電話，等對方再打來。", type: "neutral", feedback: "雖然沒被騙，但最好主動反擊或查證，而不是被動等待對方聯絡。" },
        { text: "直接掛斷，自己手動撥打 165 確認，或親自去一趟派出所。", type: "safe", feedback: "正確！不要相信來電顯示，掛斷後「自己手動撥打」官方號碼查證才是最安全的。" }
      ]
    },
    {
      scenario: "【恐懼易感】你的常用信箱收到一封來自「Google 安全性快訊」的信件，警告「偵測到您的帳號遭到異常登入，部分密碼已外洩」。信件排版跟官方一模一樣，並附帶一個按鈕「立即重設密碼 (google-security-update.com)」。你會怎麼做？",
      options: [
        { text: "怕帳號被盜，趕快點擊按鈕重設密碼。", type: "danger", feedback: "這是釣魚網站！網址「google-security-update.com」是假的，真正的網域應該是「google.com」。" },
        { text: "點進去看一下網頁長怎樣，只要我不輸入舊密碼就沒事。", type: "warning", feedback: "點擊未知連結就可能觸發惡意程式碼下載，或暴露你的 IP 位址給駭客。" },
        { text: "覺得有點可怕，先不理它，反正我有設定雙重驗證。", type: "neutral", feedback: "雖然沒中計，但放著不管如果真的是帳號外洩也很危險。建議主動查證。" },
        { text: "不點擊信件內連結，自己開新視窗搜尋「Google 帳戶」，登入官方網站檢查。", type: "safe", feedback: "完美防禦！遇到任何要求登入的信件，一律「自己開新視窗登入」官方網站，絕不點擊信件連結。" }
      ]
    },
    {
      scenario: "【貪婪誘惑】你在滑 IG 時，看到朋友阿傑發限時動態：「最近玩這個 AI 自動量化交易賺翻了，已經成功提現 5 萬！名額剩兩個，要上車快私訊」。你私訊後，他傳了邀請碼跟 APP 下載連結給你。你會怎麼做？",
      options: [
        { text: "阿傑是我認識的人，他都提領成功了，馬上載 APP 試試看！", type: "danger", feedback: "阿傑的帳號很高機率被盜了！詐騙集團最愛盜用親友帳號發投資炫耀文，降低你的戒心。" },
        { text: "先下載 APP 看看介面專不專業，只投一千塊試水溫。", type: "warning", feedback: "詐騙 APP 介面都做得很精美，一開始甚至會讓你小賺提現，等你投入大筆資金後就捲款潛逃！" },
        { text: "跟阿傑說最近手頭緊沒錢投資，婉拒他。", type: "neutral", feedback: "雖然保住了錢包，但你沒發現阿傑可能被盜帳號了。可以的話打個電話提醒他本人。" },
        { text: "打電話給阿傑本人：「欸你 IG 是不是被盜了？怎麼在發奇怪的投資文？」", type: "safe", feedback: "非常機警！遇到親友突然推銷投資或借錢，一律用「其他管道（電話、見面）」聯絡本人確認。" }
      ]
    },
    {
      scenario: "【信任過度】晚上你突然接到媽媽打來的 LINE 語音通話，聲音聽起來很急：「兒子，我剛錢包被偷了急需付錢，你先轉 5000 到這個好心店員的帳號好不好？」。聲音跟口氣完全就是你媽。你會怎麼做？",
      options: [
        { text: "媽媽都這麼急了，趕快抄下帳號把錢轉過去！", type: "danger", feedback: "你遇到 AI 變造聲音詐騙了！只要幾秒鐘的通話錄音或影片，AI 就能完美模仿親友的聲音。" },
        { text: "覺得有點奇怪，問媽媽：「妳昨天晚餐吃什麼？」來測試她。", type: "warning", feedback: "這個防禦觀念不錯！但如果詐騙集團已經監視你們的社群，搞不好真的答得出來。更好的方式是直接反查。" },
        { text: "跟媽媽說我現在身上也沒錢，沒辦法幫忙。", type: "neutral", feedback: "如果真的是媽媽遇到困難，這樣回有點無情；如果是詐騙，你也沒有真正識破它。" },
        { text: "先安撫她，掛斷後「用一般電話」直接撥打媽媽的手機號碼確認。", type: "safe", feedback: "頂級防禦！遇到通訊軟體上的急迫討錢，掛斷後「反向撥打」對方原本的手機號碼，最能戳破謊言。" }
      ]
    },
    {
      scenario: "【情感需求】你在交友軟體認識了一位外國網友，聊了三個月感情很好。最近對方說要寄昂貴的生日禮物給你。幾天後，你收到自稱海關的信，說包裹卡關，需代墊 3000 元「清關稅金」才能放行。你會怎麼做？",
      options: [
        { text: "對方一番心意，而且才 3000 元，馬上匯款讓包裹過關。", type: "danger", feedback: "這是經典的「跨國包裹詐騙」！根本沒有包裹，海關也不會用私人信件叫你匯款，繳了第一筆還會有無數筆。" },
        { text: "去問那位外國網友：「這筆稅金能不能你先幫我付掉？」", type: "warning", feedback: "對方會用各種理由（帳戶被凍結、人在戰區）推託繼續情緒勒索你，只要你還跟他聯絡就有被洗腦的風險。" },
        { text: "覺得太麻煩了，跟網友說我不要禮物了，請他退回。", type: "neutral", feedback: "這樣雖然沒被騙錢，但你可能還沒意識到這個「完美的網友」從頭到尾都是個騙局。" },
        { text: "意識到這可能是詐騙，直接封鎖該網友，並將海關信件回報為垃圾郵件。", type: "safe", feedback: "非常果斷！只要牽扯到「跨國包裹」加「代墊稅金」，100% 是感情詐騙的收網動作，封鎖是最好的選擇。" }
      ]
    },
    {
      scenario: "【錯失恐懼】你在臉書社團看到有人原價讓出超難搶的演唱會門票。私訊賣家後，賣家說：「現在有另一個人願意多出 500 元。你要的話現在立刻匯全款給我，我就優先讓給你，不然我要賣他了。」你會怎麼做？",
      options: [
        { text: "太怕買不到了！馬上用手機轉帳給他，截圖過去求他保留門票。", type: "danger", feedback: "你中計了！這是三方詐騙或假網拍最愛用的「飢餓行銷」，製造急迫感讓你放棄思考直接匯款。" },
        { text: "跟賣家討價還價：「我現在付一半訂金，面交再付尾款好不好？」", type: "warning", feedback: "即使是一半訂金，騙子拿到錢後一樣會消失。絕對不要在社團私下先匯款給陌生人。" },
        { text: "覺得風險太高，雖然很可惜但還是放棄購買。", type: "neutral", feedback: "防禦成功！懂得「煞車」放棄是非常好的習慣。但我們能做得更好，例如堅持面交。" },
        { text: "堅持只能「面交」或透過有第三方支付保障的平台交易，對方不答應就放棄。", type: "safe", feedback: "滿分！這才是網購自保的黃金法則。不要被對方的急迫感牽著走，堅持安全的交易方式。" }
      ]
    }
  ];

  // ==========================================
  // 定義答題邏輯

export default function Home() {
const userId = useUserSession();

// -- 整體畫面控制 --
const [currentView, setCurrentView] = useState("home");

// -- 前測狀態 --
const [questionIndex, setQuestionIndex] = useState(0);
const [answers, setAnswers] = useState<string[]>([]);

// -- 訓練關卡狀態 --
const [trainingIndex, setTrainingIndex] = useState(0);
// 控制彈窗顯示與內容
const [feedbackModal, setFeedbackModal] = useState<{show: boolean, type: string, message: string, isCorrect: boolean} | null>(null);

// --------------------------------------------------------
// 前測邏輯
// --------------------------------------------------------
const handlePretestAnswerClick = (optionType: string) => {
const newAnswers = [...answers, optionType];
setAnswers(newAnswers);

if (questionIndex < pretestQuestions.length - 1) {
  setQuestionIndex(questionIndex + 1);
} else {
  setCurrentView("pretest_done"); 
}


};

// --------------------------------------------------------
// 訓練關卡邏輯 (核心機制)
// --------------------------------------------------------
const handleTrainingAnswerClick = (optionType: string, feedbackText: string) => {
// 根據選項類型，設定要顯示的彈窗內容
if (optionType === 'safe') {
setFeedbackModal({ show: true, type: 'success', message: feedbackText, isCorrect: true });
} else {
setFeedbackModal({ show: true, type: 'error', message: feedbackText, isCorrect: false });
}
};

const closeFeedbackAndProceed = () => {
// 如果答對了，就前往下一題
if (feedbackModal?.isCorrect) {
setFeedbackModal(null); // 先關閉彈窗

  if (trainingIndex < trainingQuestions.length - 1) {
    setTrainingIndex(trainingIndex + 1);
  } else {
    // 訓練結束
    setCurrentView("training_done");
  }
} else {
  // 如果答錯了，只關閉彈窗，讓使用者「重新選擇」
  setFeedbackModal(null);
}


};

const currentPretestQuestion = pretestQuestions[questionIndex];
  const currentTrainingQuestion = trainingQuestions[trainingIndex];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-6 bg-slate-900 transition-all duration-500">
      
      {/* 畫面 A：首頁 */}
      {currentView === "home" && (
        <div className="bg-slate-800 p-8 rounded-3xl shadow-2xl text-center max-w-md w-full border border-slate-700 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl">🛡️</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-6">防詐風險測驗</h1>
          
          {userId ? (
            <div className="space-y-6">
              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-700">
                <p className="text-sm text-slate-300 font-medium mb-2">已為您建立專屬代碼</p>
                <p className="text-xs text-slate-400 break-all bg-slate-800 p-2 rounded-lg border border-slate-700">
                  ID: {userId}
                </p>
              </div>
              <button 
                onClick={() => setCurrentView("pretest")} 
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-500 active:scale-95 transition-all shadow-lg hover:shadow-blue-500/30"
              >
                開始檢測我的防禦力
              </button>
            </div>
          ) : (
            <div className="animate-pulse flex flex-col items-center space-y-4">
              <div className="h-4 bg-slate-700 rounded w-3/4"></div>
              <div className="h-12 bg-slate-700 rounded-2xl w-full"></div>
            </div>
          )}
        </div>
      )}

      {/* 畫面 B：前測進行中 */}
      {currentView === "pretest" && (
        <div className="bg-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl max-w-md w-full border border-slate-700 animate-in fade-in zoom-in-95 duration-300">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-bold text-blue-400 bg-blue-500/10 px-3 py-1.5 rounded-full tracking-wide">
              前測階段
            </span>
            <span className="text-sm font-bold text-slate-400">
              {questionIndex + 1} / {pretestQuestions.length}
            </span>
          </div>
          <h2 className="text-[17px] font-bold text-white mb-8 leading-relaxed">
            {currentPretestQuestion.scenario}
          </h2>
          <div className="space-y-3">
            {currentPretestQuestion.options.map((option, index) => (
              <button 
                key={index}
                onClick={() => handlePretestAnswerClick(option.type)}
                className="w-full text-left p-4 rounded-xl border-2 border-slate-700 hover:border-blue-500 hover:bg-slate-700 active:scale-[0.98] transition-all font-medium text-slate-200 text-sm leading-relaxed shadow-sm hover:shadow-md"
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 畫面 C：前測完成過場 */}
      {currentView === "pretest_done" && (
        <div className="bg-slate-800 p-8 rounded-3xl shadow-2xl text-center max-w-md w-full border border-slate-700 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">✅</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">前測完成！</h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            系統已記錄您的直覺反應。<br/>接下來，我們將進入實戰訓練關卡，看看您是否能識破更高級的騙局。
          </p>
          <button 
            onClick={() => setCurrentView("training")}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-500 active:scale-95 transition-all shadow-lg shadow-blue-500/20"
          >
            進入實戰訓練
          </button>
        </div>
      )}

      {/* 畫面 D：訓練關卡進行中 */}
      {currentView === "training" && (
        <div className="bg-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl max-w-md w-full border-2 border-slate-600 animate-in fade-in zoom-in-95 duration-300 relative">
          
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-bold text-white bg-slate-900 border border-slate-600 px-3 py-1.5 rounded-full tracking-wide flex items-center gap-1 shadow-sm">
              <span>⚔️</span> 實戰訓練
            </span>
            <span className="text-sm font-bold text-slate-400">
              {trainingIndex + 1} / {trainingQuestions.length}
            </span>
          </div>
          
          <h2 className="text-[17px] font-bold text-white mb-8 leading-relaxed">
            {currentTrainingQuestion.scenario}
          </h2>
          
          <div className="space-y-3">
            {currentTrainingQuestion.options.map((option, index) => (
              <button 
                key={index}
                onClick={() => handleTrainingAnswerClick(option.type, option.feedback)}
                className="w-full text-left p-4 rounded-xl border-2 border-slate-600 hover:border-slate-400 bg-slate-700 hover:bg-slate-600 active:scale-[0.98] transition-all font-medium text-slate-100 text-sm leading-relaxed"
              >
                {option.text}
              </button>
            ))}
          </div>

          {/* 🚨 彈出視窗 (Modal) - 只有當 feedbackModal 有值的時候才會顯示 */}
          {feedbackModal && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-200">
              {}
              <div className="bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-700 animate-in zoom-in-95 duration-200">
                
                {/* 根據答對或答錯顯示不同顏色的標頭 */}
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${feedbackModal.isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  <span className="text-3xl">{feedbackModal.isCorrect ? '🛡️' : '⚠️'}</span>
                </div>
                
                <h3 className={`text-xl font-bold mb-3 ${feedbackModal.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                  {feedbackModal.isCorrect ? '防禦成功！' : '警告：你被騙了！'}
                </h3>
                
                <p className="text-slate-200 leading-relaxed mb-8 text-sm">
                  {feedbackModal.message}
                </p>
                
                <button 
                  onClick={closeFeedbackAndProceed}
                  className={`w-full font-bold py-3.5 rounded-xl transition-all active:scale-95 ${
                    feedbackModal.isCorrect 
                    ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/30' 
                    : 'bg-slate-700 hover:bg-slate-600 text-red-400 border border-red-500/30'
                  }`}
                >
                  {feedbackModal.isCorrect ? '繼續下一題' : '重新選擇'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 畫面 E：訓練結束 */}
      {currentView === "training_done" && (
        <div className="bg-slate-800 p-8 rounded-3xl shadow-2xl text-center max-w-md w-full border border-slate-700 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">🎓</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">訓練完成！</h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            恭喜您通過了所有防詐訓練。<br/>您的防禦力已經大幅提升！
          </p>
          <button 
            onClick={() => setCurrentView("home")}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-500 active:scale-95 transition-all shadow-lg shadow-blue-500/20"
          >
            回到首頁
          </button>
        </div>
      )}

    </main>
  );
}