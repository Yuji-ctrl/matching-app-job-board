import { useNavigate } from "react-router";
import { ChevronLeft, Scale } from "lucide-react";
import { companyData } from "../../data/dummyData";

export function StudentSaved() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col bg-slate-50">
      <div className="bg-white px-4 py-4 flex items-center border-b border-slate-100 sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-slate-800 ml-2">比較候補</h1>
        <button className="ml-auto text-sm text-blue-600 font-bold flex items-center bg-blue-50 px-3 py-1.5 rounded-full">
          <Scale className="w-4 h-4 mr-1" />
          比較する
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-slate-800 text-xl">
            {companyData.logo}
          </div>
          <div className="flex-1">
            <h2 className="text-base font-bold text-slate-800">{companyData.name}</h2>
            <p className="text-xs text-slate-500">{companyData.industry}</p>
            <div className="mt-2 flex items-center text-xs">
              <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded mr-2 font-medium">共通点 {companyData.matching.points}</span>
              <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-medium">確認点 {companyData.matching.warnings.length}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4 opacity-70">
          <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-slate-800 text-xl">
            S
          </div>
          <div className="flex-1">
            <h2 className="text-base font-bold text-slate-800">株式会社サンプル</h2>
            <p className="text-xs text-slate-500">メーカー</p>
            <div className="mt-2 flex items-center text-xs">
              <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded mr-2 font-medium">共通点 5</span>
              <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-medium">確認点 2</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
