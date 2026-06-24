import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { motion } from "motion/react";
import { MessageCircle, Calendar } from "lucide-react";
import { companyData } from "../../data/dummyData";

export function StudentMatch() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Normally fetch data based on ID, using dummy data for now
  const company = companyData;

  return (
    <div className="flex-1 flex flex-col bg-slate-50 items-center justify-center p-6 relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", damping: 15 }}
        className="flex flex-col items-center text-center w-full"
      >
        <div className="relative mb-8">
          <div className="w-24 h-24 bg-white rounded-2xl shadow-xl flex items-center justify-center text-3xl font-bold text-slate-800 z-10 relative">
            {company.logo}
          </div>
          <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center border-4 border-slate-50 z-20">
            <span className="text-white text-xl">🤝</span>
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-slate-800 mb-2">マッチしました！</h1>
        <p className="text-slate-600 font-medium mb-8">
          {company.name} も<br />あなたと「話してみたい」と思っています。
        </p>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 w-full mb-8 relative">
          <div className="absolute -top-3 left-6 bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-full">
            企業からのメッセージ
          </div>
          <p className="text-slate-700 text-sm leading-relaxed mt-2 text-left">
            「価値観が合いそうだと感じました。特に、チームで作り上げたいという思いに共感しました。まずはざっくばらんにお話ししませんか？」
          </p>
        </div>

        <div className="w-full space-y-4">
          <button
            onClick={() => navigate(`/student/chat/${id}`)}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 active:scale-95 transition-transform shadow-lg shadow-blue-200"
          >
            <MessageCircle className="w-5 h-5" />
            <span>チャットを始める</span>
          </button>
          
          <button
            className="w-full bg-white text-blue-600 font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 border-2 border-blue-100 active:scale-95 transition-transform"
          >
            <Calendar className="w-5 h-5" />
            <span>15分面談を予約する</span>
          </button>
        </div>
        
        <button
          onClick={() => navigate("/student/home")}
          className="mt-6 text-sm text-slate-500 font-medium py-2 px-4"
        >
          ホームに戻る
        </button>
      </motion.div>
    </div>
  );
}
