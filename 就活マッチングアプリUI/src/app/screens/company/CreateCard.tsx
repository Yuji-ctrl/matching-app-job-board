import { useNavigate } from "react-router";
import { ChevronLeft, Info } from "lucide-react";

export function CompanyCreateCard() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col bg-slate-50">
      <div className="bg-white px-4 py-4 flex items-center border-b border-slate-100 sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-slate-800 ml-2">求人カード作成</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-24">
        <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm flex items-start">
          <Info className="w-5 h-5 mr-2 shrink-0 mt-0.5" />
          <p>
            学生はこのカードを最後まで読まないとスワイプ判断できません。
            包み隠さず、正直な情報を記載してください。
            ※「あなたとのマッチングカード」はシステムが自動生成します。
          </p>
        </div>

        {/* Form Sections (Simplified for prototype) */}
        <section className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">1枚目：企業の第一印象</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">キャッチコピー</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="例: エンジニアが主役になれる会社" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">こんな人に向いています</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="短く一言で" />
            </div>
          </div>
        </section>

        <section className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">3枚目：仕事内容</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">主な業務内容</label>
              <textarea rows={2} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">1年目の仕事内容</label>
              <textarea rows={2} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm" />
            </div>
          </div>
        </section>

        <section className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">4枚目：条件</h2>
          <p className="text-xs text-slate-400 mb-3">給与・勤務時間・休日などを入力してください。</p>
          <button className="text-emerald-600 text-sm font-bold w-full py-2 bg-emerald-50 rounded-lg">条件を編集する</button>
        </section>

        <section className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">5枚目：社風</h2>
          <p className="text-xs text-slate-400 mb-3">チーム文化やコミュニケーションの取り方など。</p>
          <button className="text-emerald-600 text-sm font-bold w-full py-2 bg-emerald-50 rounded-lg">社風を編集する</button>
        </section>

        <section className="bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-800 text-white">
          <h2 className="font-bold mb-4 border-b border-slate-700 pb-2 flex items-center justify-between">
            <span>6枚目：正直カード</span>
            <span className="bg-rose-500 text-xs px-2 py-1 rounded">必須</span>
          </h2>
          <p className="text-xs text-slate-300 mb-4">入社後のギャップを防ぐため、大変なところも正直に書いてください。</p>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-rose-300 mb-1">仕事の大変なところ</label>
              <textarea rows={2} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white" />
            </div>
            <div>
              <label className="block text-xs font-medium text-amber-300 mb-1">ギャップになりやすい点</label>
              <textarea rows={2} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white" />
            </div>
          </div>
        </section>
      </div>

      <div className="p-4 bg-white border-t border-slate-100 absolute bottom-0 w-full flex space-x-3">
        <button className="flex-1 bg-white border-2 border-emerald-600 text-emerald-600 font-bold py-4 rounded-2xl active:scale-95 transition-transform">
          プレビュー
        </button>
        <button
          onClick={() => navigate("/company/home")}
          className="flex-1 bg-emerald-600 text-white font-bold py-4 rounded-2xl active:scale-95 transition-transform"
        >
          公開して学生を探す
        </button>
      </div>
    </div>
  );
}
