import { useNavigate } from "react-router";
import { ChevronLeft } from "lucide-react";

export function CompanySetup() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col bg-slate-50">
      <div className="bg-white px-4 py-4 flex items-center border-b border-slate-100 sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-slate-800 ml-2">企業情報登録</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-24">
        <div className="bg-blue-50 text-blue-800 p-4 rounded-xl text-sm mb-4">
          すり合わせ就活では、1社につき1求人のみを掲載し、すべての企業が同じ条件で学生と出会えます。上位表示広告などはありません。
        </div>

        <section className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">会社名</label>
            <input type="text" placeholder="例: 株式会社サンプル" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">業界</label>
            <input type="text" placeholder="例: IT・Web" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">勤務地</label>
            <input type="text" placeholder="例: 東京" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">採用したい職種</label>
            <input type="text" placeholder="例: Webエンジニア" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">企業紹介（概要）</label>
            <textarea rows={3} placeholder="事業内容などを簡単に" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-slate-200">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">ロゴ画像</label>
            <div className="w-24 h-24 bg-slate-200 rounded-2xl flex items-center justify-center text-slate-400 font-bold border-2 border-dashed border-slate-300">
              タップして追加
            </div>
          </div>
        </section>
      </div>

      <div className="p-4 bg-white border-t border-slate-100 absolute bottom-0 w-full">
        <button
          onClick={() => navigate("/company/create-card")}
          className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl active:scale-95 transition-transform"
        >
          求人カードの作成へ進む
        </button>
      </div>
    </div>
  );
}
