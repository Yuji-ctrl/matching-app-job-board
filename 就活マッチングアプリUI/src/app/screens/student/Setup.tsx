import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft } from "lucide-react";

const Chip = ({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
      selected
        ? "bg-blue-600 text-white border-transparent"
        : "bg-white text-slate-600 border border-slate-200"
    }`}
  >
    {label}
  </button>
);

export function StudentSetup() {
  const navigate = useNavigate();
  
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);

  const toggleSelection = (setter: any, list: string[], item: string) => {
    setter(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50">
      <div className="bg-white px-4 py-4 flex items-center border-b border-slate-100 sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-slate-800 ml-2">プロフィール設定</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-24">
        <section>
          <h2 className="text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">基本情報</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">希望勤務地</label>
              <input type="text" placeholder="例: 東京、大阪、フルリモート" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">希望職種</label>
              <input type="text" placeholder="例: 企画、エンジニア、営業" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">重視すること（複数選択）</h2>
          <div className="flex flex-wrap gap-2">
            {["給与", "休日・休暇", "成長環境", "安定性", "社風・人間関係", "ワークライフバランス", "若手の裁量"].map(item => (
              <Chip
                key={item}
                label={item}
                selected={selectedValues.includes(item)}
                onClick={() => toggleSelection(setSelectedValues, selectedValues, item)}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">興味のある業界（複数選択）</h2>
          <div className="flex flex-wrap gap-2">
            {["IT・Web", "メーカー", "商社", "広告・マスコミ", "人材", "金融", "コンサルティング"].map(item => (
              <Chip
                key={item}
                label={item}
                selected={selectedIndustries.includes(item)}
                onClick={() => toggleSelection(setSelectedIndustries, selectedIndustries, item)}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">不安に思っていること</h2>
          <textarea
            rows={3}
            placeholder="例: 残業が多くないか不安、未経験でもついていけるか心配"
            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </section>

        <section>
          <h2 className="text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">どんな環境で力を出しやすいか</h2>
          <textarea
            rows={3}
            placeholder="例: チームで協力する環境、自分の裁量で進められる環境"
            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </section>
      </div>

      <div className="p-4 bg-white border-t border-slate-100 absolute bottom-0 w-full">
        <button
          onClick={() => navigate("/student/home")}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl active:scale-95 transition-transform"
        >
          保存して企業を見る
        </button>
      </div>
    </div>
  );
}
