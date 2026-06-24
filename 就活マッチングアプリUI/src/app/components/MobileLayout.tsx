import { Outlet } from "react-router";

export function MobileLayout() {
  return (
    <div className="min-h-screen bg-slate-100 flex justify-center w-full font-sans text-slate-800">
      <div className="w-full max-w-md bg-white min-h-[100dvh] shadow-xl relative overflow-hidden flex flex-col">
        <Outlet />
      </div>
    </div>
  );
}
