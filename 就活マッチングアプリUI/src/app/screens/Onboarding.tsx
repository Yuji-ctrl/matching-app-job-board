import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Users, BookOpen, MessageCircle } from "lucide-react";

const slides = [
  {
    icon: <Users className="w-16 h-16 text-blue-500" />,
    title: "応募前に出会える",
    description: "エントリーシートを出す前に、企業と学生が直接マッチング。相性を確かめてから応募できます。",
  },
  {
    icon: <BookOpen className="w-16 h-16 text-emerald-500" />,
    title: "最後まで読んで判断",
    description: "パッと見の印象だけでなく、良いところも大変なところも書かれたカードを最後まで読んで判断します。",
  },
  {
    icon: <MessageCircle className="w-16 h-16 text-amber-500" />,
    title: "まずはチャットで",
    description: "マッチしたら、まずはチャットや15分の短い面談で気楽にすり合わせ。納得してから選考へ進めます。",
  }
];

export function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const nextStep = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      navigate("/role-selection");
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col items-center text-center space-y-6"
          >
            <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              {slides[step].icon}
            </div>
            <h2 className="text-2xl font-bold text-slate-800">{slides[step].title}</h2>
            <p className="text-slate-600 leading-relaxed">
              {slides[step].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="p-8 pb-12 flex flex-col items-center space-y-8">
        <div className="flex space-x-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === step ? "w-8 bg-blue-600" : "w-2 bg-slate-200"
              }`}
            />
          ))}
        </div>
        
        <button
          onClick={nextStep}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 active:scale-95 transition-transform"
        >
          <span>{step === slides.length - 1 ? "はじめる" : "次へ"}</span>
          {step !== slides.length - 1 && <ChevronRight className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}
