import { useNavigate } from "react-router";
import { GraduationCap, Building2 } from "lucide-react";
import { motion } from "motion/react";

export function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col bg-slate-50 px-6 pt-20 pb-12">
      <div className="mb-12">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">どちらで利用しますか？</h1>
        <p className="text-slate-500">あとで変更することはできません</p>
      </div>

      <div className="space-y-4 flex-1">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/student/setup")}
          className="w-full bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center space-y-4 relative overflow-hidden group"
        >
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition-colors">
            <GraduationCap className="w-10 h-10 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">学生として使う</h2>
            <p className="text-sm text-slate-500 mt-2">
              自分に合った企業を探して<br />応募前にすり合わせをしたい方
            </p>
          </div>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/company/setup")}
          className="w-full bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center space-y-4 relative overflow-hidden group"
        >
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
            <Building2 className="w-10 h-10 text-emerald-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">企業として使う</h2>
            <p className="text-sm text-slate-500 mt-2">
              自社に合った学生と<br />相性を確かめてから採用したい方
            </p>
          </div>
        </motion.button>
      </div>
    </div>
  );
}
