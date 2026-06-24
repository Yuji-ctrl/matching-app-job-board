import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, useAnimation, PanInfo, AnimatePresence } from "motion/react";
import { ChevronRight, Lock, Unlock, Check, MessageSquare, Save, X, ThumbsUp, HelpCircle } from "lucide-react";
import { Drawer } from "vaul";
import { companyData } from "../../data/dummyData";

// Components for cards
const CardImpression = ({ data }: { data: any }) => (
  <div className="flex flex-col h-full">
    <div className="relative h-64 w-full flex-shrink-0">
      <img src={data.impression.imageUrl} alt="Company vibe" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-4 left-4 right-4 text-white">
        <h2 className="text-2xl font-bold mb-1">{data.impression.catchphrase}</h2>
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col justify-center">
      <h3 className="text-sm font-bold text-slate-500 mb-2 uppercase tracking-wider">こんな人に向いています</h3>
      <p className="text-lg text-slate-800 font-medium leading-relaxed">{data.impression.target}</p>
    </div>
  </div>
);

const CardMatching = ({ data }: { data: any }) => (
  <div className="p-6 h-full overflow-y-auto bg-blue-50/50">
    <div className="flex items-center space-x-2 mb-6">
      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
        <span className="text-white font-bold text-sm">AI</span>
      </div>
      <h2 className="text-xl font-bold text-slate-800">あなたとの共通点 <span className="text-blue-600">{data.matching.points}</span></h2>
    </div>
    
    <div className="flex flex-wrap gap-2 mb-8">
      {data.matching.common.map((c: string, i: number) => (
        <span key={i} className="px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
          {c}
        </span>
      ))}
    </div>

    <div className="bg-amber-50 rounded-2xl p-5 mb-6 border border-amber-100">
      <h3 className="text-sm font-bold text-amber-800 mb-3 flex items-center">
        <Check className="w-4 h-4 mr-1" /> 確認した方がいい点
      </h3>
      <ul className="space-y-2">
        {data.matching.warnings.map((w: string, i: number) => (
          <li key={i} className="text-amber-900 text-sm flex items-start">
            <span className="mr-2 opacity-50">•</span>
            {w}
          </li>
        ))}
      </ul>
    </div>

    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
      <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center">
        <MessageSquare className="w-4 h-4 mr-1 text-slate-400" /> 質問してみるとよいこと
      </h3>
      <ul className="space-y-2">
        {data.matching.questions.map((q: string, i: number) => (
          <li key={i} className="text-slate-600 text-sm flex items-start">
            <span className="mr-2 opacity-50">•</span>
            {q}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const CardJob = ({ data }: { data: any }) => (
  <div className="p-6 h-full overflow-y-auto">
    <h2 className="text-2xl font-bold text-slate-800 mb-6">仕事内容</h2>
    
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-bold text-blue-600 mb-2">主な業務内容</h3>
        <p className="text-slate-700 leading-relaxed">{data.job.description}</p>
      </section>
      
      <section>
        <h3 className="text-sm font-bold text-blue-600 mb-2">1年目の仕事内容</h3>
        <p className="text-slate-700 leading-relaxed">{data.job.firstYear}</p>
      </section>

      <section>
        <h3 className="text-sm font-bold text-blue-600 mb-2">1日の流れ</h3>
        <div className="bg-slate-50 p-4 rounded-xl text-slate-700 whitespace-pre-line text-sm">
          {data.job.dailyFlow}
        </div>
      </section>
    </div>
  </div>
);

const CardConditions = ({ data }: { data: any }) => (
  <div className="p-6 h-full overflow-y-auto">
    <h2 className="text-2xl font-bold text-slate-800 mb-6">条件</h2>
    
    <div className="space-y-4">
      {[
        { label: "給与", value: data.conditions.salary },
        { label: "勤務時間", value: data.conditions.hours },
        { label: "休日・休暇", value: data.conditions.holidays },
        { label: "福利厚生", value: data.conditions.benefits },
        { label: "試用期間", value: data.conditions.trial },
      ].map((item, i) => (
        <div key={i} className="border-b border-slate-100 pb-4">
          <h3 className="text-xs font-bold text-slate-500 mb-1">{item.label}</h3>
          <p className="text-slate-800 font-medium">{item.value}</p>
        </div>
      ))}
    </div>
  </div>
);

const CardCulture = ({ data }: { data: any }) => (
  <div className="p-6 h-full overflow-y-auto">
    <h2 className="text-2xl font-bold text-slate-800 mb-6">社風・環境</h2>
    
    <div className="space-y-6">
      {[
        { label: "雰囲気", value: data.culture.atmosphere },
        { label: "チーム文化", value: data.culture.team },
        { label: "若手の裁量", value: data.culture.autonomy },
        { label: "コミュニケーション", value: data.culture.communication },
      ].map((item, i) => (
        <section key={i}>
          <h3 className="text-sm font-bold text-emerald-600 mb-2">{item.label}</h3>
          <p className="text-slate-700 leading-relaxed">{item.value}</p>
        </section>
      ))}
    </div>
  </div>
);

const CardHonesty = ({ data }: { data: any }) => (
  <div className="p-6 h-full overflow-y-auto bg-slate-900 text-white">
    <div className="mb-8">
      <span className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-xs font-bold tracking-wider">
        正直カード
      </span>
    </div>
    <h2 className="text-2xl font-bold mb-8 leading-snug">応募前に、<br />正直に伝えたいこと。</h2>
    
    <div className="space-y-8">
      <section>
        <h3 className="text-sm font-bold text-rose-400 mb-2">仕事の大変なところ</h3>
        <p className="text-slate-200 leading-relaxed">{data.honesty.hardships}</p>
      </section>
      
      <section>
        <h3 className="text-sm font-bold text-amber-400 mb-2">ギャップになりやすい点</h3>
        <p className="text-slate-200 leading-relaxed">{data.honesty.gap}</p>
      </section>

      <section>
        <h3 className="text-sm font-bold text-emerald-400 mb-2">その代わり得られるもの</h3>
        <p className="text-slate-200 leading-relaxed">{data.honesty.gains}</p>
      </section>
    </div>
  </div>
);

export function StudentHome() {
  const navigate = useNavigate();
  const [currentCard, setCurrentCard] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);
  
  const [showRightDrawer, setShowRightDrawer] = useState(false);
  const [showDownDrawer, setShowDownDrawer] = useState(false);

  const controls = useAnimation();

  const handleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    // If not unlocked, tap right side to go next
    if (currentCard < 5) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      if (x > rect.width / 2) {
        setCurrentCard(prev => prev + 1);
        if (currentCard + 1 === 5) {
          setIsUnlocked(true);
        }
      } else {
        if (currentCard > 0) setCurrentCard(prev => prev - 1);
      }
    }
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!isUnlocked) {
      controls.start({ x: 0, y: 0 });
      return;
    }

    const swipeThreshold = 100;
    const { offset } = info;

    if (offset.x > swipeThreshold) {
      // Right - Want to talk
      controls.start({ x: 500, transition: { duration: 0.3 } });
      setTimeout(() => setShowRightDrawer(true), 300);
    } else if (offset.x < -swipeThreshold) {
      // Left - Skip
      controls.start({ x: -500, transition: { duration: 0.3 } });
      // In prototype, just reset
      setTimeout(() => resetCard(), 300);
    } else if (offset.y < -swipeThreshold) {
      // Up - Save
      controls.start({ y: -500, transition: { duration: 0.3 } });
      setTimeout(() => navigate("/student/saved"), 300);
    } else if (offset.y > swipeThreshold) {
      // Down - Ask question
      controls.start({ y: 500, transition: { duration: 0.3 } });
      setTimeout(() => setShowDownDrawer(true), 300);
    } else {
      controls.start({ x: 0, y: 0 });
    }
  };

  const resetCard = () => {
    setCurrentCard(0);
    setIsUnlocked(false);
    controls.set({ x: 0, y: 0 });
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-100 overflow-hidden relative">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 bg-transparent z-10 flex flex-col">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-slate-800">
            {companyData.logo}
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800 leading-tight">{companyData.name}</h1>
            <p className="text-xs text-slate-500">{companyData.industry} • {companyData.location}</p>
          </div>
        </div>

        {/* Progress Dots */}
        <div className="flex space-x-1 w-full mt-2">
          {[0,1,2,3,4,5].map((idx) => (
            <div key={idx} className="h-1.5 flex-1 rounded-full bg-slate-200 overflow-hidden">
              {idx <= currentCard && (
                <motion.div
                  layoutId={`progress-${idx}`}
                  className="h-full bg-blue-600"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Card Deck Area */}
      <div className="flex-1 px-4 pb-6 flex flex-col relative">
        <motion.div
          className="flex-1 bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col relative z-20"
          drag={isUnlocked ? true : false}
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          onDragEnd={handleDragEnd}
          animate={controls}
          onClick={handleTap}
          style={{ touchAction: "none" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCard}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {currentCard === 0 && <CardImpression data={companyData} />}
              {currentCard === 1 && <CardMatching data={companyData} />}
              {currentCard === 2 && <CardJob data={companyData} />}
              {currentCard === 3 && <CardConditions data={companyData} />}
              {currentCard === 4 && <CardCulture data={companyData} />}
              {currentCard === 5 && <CardHonesty data={companyData} />}
            </motion.div>
          </AnimatePresence>

          {/* Unlock Overlay */}
          <AnimatePresence>
            {isUnlocked && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-black/60 z-30 pointer-events-none flex flex-col items-center justify-center p-8 text-white"
              >
                <div className="bg-white/20 p-4 rounded-full backdrop-blur-md mb-6">
                  <Unlock className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-8">カードを読み終えました</h3>
                
                <div className="relative w-full aspect-square max-w-[240px]">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 text-center flex flex-col items-center">
                    <span className="text-xs mb-1 font-bold">上にスワイプ</span>
                    <div className="bg-amber-500/20 p-3 rounded-full"><Save className="w-6 h-6 text-amber-400" /></div>
                    <span className="text-sm mt-1">比較候補</span>
                  </div>
                  
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center flex flex-col items-center">
                    <span className="text-sm mb-1">質問する</span>
                    <div className="bg-slate-500/20 p-3 rounded-full"><HelpCircle className="w-6 h-6 text-slate-300" /></div>
                    <span className="text-xs mt-1 font-bold">下にスワイプ</span>
                  </div>
                  
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 text-center flex flex-col items-center">
                    <span className="text-xs mb-1 font-bold">左にスワイプ</span>
                    <div className="bg-rose-500/20 p-3 rounded-full"><X className="w-6 h-6 text-rose-400" /></div>
                    <span className="text-sm mt-1">見送る</span>
                  </div>
                  
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 text-center flex flex-col items-center">
                    <span className="text-xs mb-1 font-bold">右にスワイプ</span>
                    <div className="bg-blue-500/20 p-3 rounded-full"><ThumbsUp className="w-6 h-6 text-blue-400" /></div>
                    <span className="text-sm mt-1">話したい</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Lock Status */}
        <div className="h-16 flex items-center justify-center mt-2">
          {!isUnlocked ? (
            <div className="flex items-center text-slate-400 text-sm font-medium">
              <Lock className="w-4 h-4 mr-2" />
              <span>すべてのカードを読むと判断できます</span>
            </div>
          ) : (
            <div className="flex items-center text-blue-600 text-sm font-bold animate-pulse">
              <Unlock className="w-4 h-4 mr-2" />
              <span>スワイプで判断してください</span>
            </div>
          )}
        </div>
      </div>

      {/* Drawers */}
      <Drawer.Root open={showRightDrawer} onOpenChange={(o) => { setShowRightDrawer(o); if(!o) resetCard(); }}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
          <Drawer.Content className="bg-white flex flex-col rounded-t-[32px] h-[85vh] mt-24 fixed bottom-0 left-0 right-0 z-50 shadow-2xl mx-auto max-w-md">
            <div className="p-4 bg-white rounded-t-[32px] flex-1 flex flex-col">
              <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-slate-300 mb-6" />
              
              <Drawer.Title className="text-xl font-bold text-slate-800 mb-2 px-2">興味を持った理由を教えてください</Drawer.Title>
              <Drawer.Description className="text-sm text-slate-500 mb-6 px-2">企業に送信され、マッチングの参考にされます。</Drawer.Description>
              
              <div className="flex-1 overflow-y-auto px-2 space-y-6">
                <div className="flex flex-wrap gap-2">
                  {["仕事内容に興味がある", "働き方が合いそう", "社風がよさそう", "若手の裁量に魅力を感じた", "条件が希望に近い", "共通点が多かった"].map((item, i) => (
                    <button key={i} className="px-4 py-2 border border-slate-200 rounded-full text-sm font-medium text-slate-700 active:bg-blue-50 active:border-blue-200 focus:bg-blue-600 focus:text-white transition-colors">
                      {item}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">企業に聞いてみたいこと（任意）</label>
                  <textarea
                    rows={4}
                    placeholder="面談で聞いてみたいことや、カードを見て気になったことを書いてみましょう"
                    className="w-full border border-slate-200 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="pt-4 pb-8 px-2 mt-auto">
                <button
                  onClick={() => navigate("/student/match/c1")}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl active:scale-95 transition-transform flex items-center justify-center"
                >
                  <ThumbsUp className="w-5 h-5 mr-2" /> 送信する
                </button>
              </div>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      {/* Down Drawer - Ask Question */}
      <Drawer.Root open={showDownDrawer} onOpenChange={(o) => { setShowDownDrawer(o); if(!o) resetCard(); }}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
          <Drawer.Content className="bg-white flex flex-col rounded-t-[32px] h-[70vh] mt-24 fixed bottom-0 left-0 right-0 z-50 shadow-2xl mx-auto max-w-md">
            <div className="p-4 bg-white rounded-t-[32px] flex-1 flex flex-col">
              <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-slate-300 mb-6" />
              
              <Drawer.Title className="text-xl font-bold text-slate-800 mb-2 px-2">質問してから判断する</Drawer.Title>
              <Drawer.Description className="text-sm text-slate-500 mb-6 px-2">気になることを企業に直接質問できます。返信が来てから応募の判断が可能です。</Drawer.Description>
              
              <div className="flex-1 overflow-y-auto px-2 space-y-4">
                <textarea
                  rows={4}
                  placeholder="例：配属先の決定方法について教えてください。"
                  className="w-full border border-slate-200 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                
                <div className="bg-slate-50 p-4 rounded-xl">
                  <h4 className="text-xs font-bold text-slate-500 mb-2">よくある質問のテンプレ</h4>
                  <div className="space-y-2">
                    {["配属について", "残業について", "研修体制について", "評価制度について"].map((q, i) => (
                      <button key={i} className="text-sm text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg mr-2 mb-2 font-medium">
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 pb-8 px-2 mt-auto">
                <button
                  onClick={() => {
                    setShowDownDrawer(false);
                    // navigate to some waiting state or show toast
                  }}
                  className="w-full bg-slate-800 text-white font-bold py-4 rounded-2xl active:scale-95 transition-transform flex items-center justify-center"
                >
                  <MessageSquare className="w-5 h-5 mr-2" /> 質問を送信する
                </button>
              </div>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
}
