import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import { ChevronLeft, Calendar, Send, Info } from "lucide-react";
import { companyData } from "../../data/dummyData";

export function StudentChat() {
  const navigate = useNavigate();
  const { id } = useParams();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "me",
      text: "仕事内容に興味があります。特に1年目から裁量を持って働ける環境に魅力を感じました。\n質問：入社1年目の具体的な仕事はどのようなものですか？",
      time: "10:00",
      isInitialReason: true
    },
    {
      id: 2,
      sender: "them",
      text: "マッチングありがとうございます！\n1年目の仕事についてですが、まずは先輩社員のサポートにつきながら、小さな機能改修からお任せします。早い人だと半年で1つの機能をメインで担当してもらいます。\nまずはカジュアルにお話ししませんか？",
      time: "10:30",
      isInitialReason: false
    }
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, {
      id: Date.now(),
      sender: "me",
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isInitialReason: false
    }]);
    setInput("");
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 flex flex-col bg-slate-50 h-full max-h-[100dvh]">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-slate-100 z-10 shadow-sm shrink-0">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="ml-2 flex items-center space-x-2">
            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-sm text-slate-800">
              {companyData.logo}
            </div>
            <h1 className="text-base font-bold text-slate-800">{companyData.name}</h1>
          </div>
        </div>
        <button className="p-2 text-slate-600">
          <Info className="w-5 h-5" />
        </button>
      </div>

      {/* Sticky Action Bar */}
      <div className="bg-blue-50 px-4 py-3 border-b border-blue-100 flex items-center justify-between shrink-0">
        <span className="text-xs text-blue-800 font-medium">お互いを知るためのチャットです</span>
        <button className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-full flex items-center shadow-sm">
          <Calendar className="w-3.5 h-3.5 mr-1" />
          面談を予約
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 flex flex-col">
        {messages.map((msg) => {
          const isMe = msg.sender === "me";
          return (
            <div key={msg.id} className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
              {msg.isInitialReason && isMe && (
                <div className="text-[10px] font-bold text-slate-400 mb-1 ml-1">あなたが送った理由・質問</div>
              )}
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                isMe 
                  ? msg.isInitialReason ? "bg-slate-200 text-slate-800 rounded-tr-sm" : "bg-blue-600 text-white rounded-tr-sm"
                  : "bg-white text-slate-800 border border-slate-100 shadow-sm rounded-tl-sm"
              }`}>
                {msg.text}
              </div>
              <div className="text-[10px] text-slate-400 mt-1 mx-1">
                {msg.time}
              </div>
            </div>
          );
        })}
        
        <div className="flex justify-center my-4">
          <div className="bg-slate-200/50 text-slate-500 text-xs px-4 py-1.5 rounded-full">
            相互理解が深まったら「正式に応募する」へ進めます
          </div>
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white p-3 border-t border-slate-100 shrink-0 mb-safe">
        <div className="flex items-end bg-slate-100 rounded-2xl p-2 relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="メッセージを入力..."
            className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 max-h-32 min-h-[40px] px-3 py-2 text-sm resize-none"
            rows={1}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            className={`p-2 rounded-xl mb-1 mr-1 transition-colors ${
              input.trim() ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-400"
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
