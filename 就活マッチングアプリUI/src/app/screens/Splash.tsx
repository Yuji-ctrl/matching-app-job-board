import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";

export function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/onboarding");
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-sky-50 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center text-center space-y-6"
      >
        <div className="w-24 h-24 bg-blue-600 rounded-3xl flex items-center justify-center shadow-lg shadow-blue-200">
          <span className="text-4xl text-white font-bold">す</span>
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">すり合わせ就活</h1>
          <p className="text-lg text-slate-500 font-medium mt-1">Suriawase</p>
        </div>
        <div className="pt-8 w-64">
          <p className="text-sm text-slate-600 leading-relaxed font-medium">
            応募してから知る就活ではなく、<br />
            <span className="text-blue-600 font-bold">応募する前に話してすり合わせる</span><br />
            就活へ。
          </p>
        </div>
      </motion.div>
    </div>
  );
}
