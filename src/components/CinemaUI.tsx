import { motion } from "framer-motion";
import React from "react";
import { usePresentation } from "../context/PresentationContext";
import * as Lucide from "lucide-react";

// --- TRANG TRÍ NHÂN VẬT ---
export const CharacterSprite = ({ type }: { type: string }) => {
  const { paused } = usePresentation();
  const isThanh = type === "thanh";

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="relative flex flex-col items-center group"
    >
      {/* Hiệu ứng hào quang khi trình chiếu */}
      {!paused && (
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
          className={`absolute -inset-8 blur-3xl rounded-full ${isThanh ? "bg-emerald-500/20" : "bg-red-500/20"}`}
        />
      )}

      <div
        className={`w-36 md:w-44 h-[48vh] rounded-t-full relative overflow-hidden border-b-0 border-4 border-[#f2e8cf] shadow-2xl
        ${isThanh ? "bg-[#386641]" : "bg-[#bc4749]"}`}
      >
        {/* Lớp texture giấy dó cũ */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/old-paper.png')]" />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/10 to-black/40" />
      </div>

      <div className="mt-4 px-6 py-1 bg-[#f2e8cf] border-2 border-[#1b4332] shadow-md transform -rotate-1">
        <span className="font-serif font-black tracking-[0.2em] text-[#1b4332] uppercase text-[12px]">
          {type}
        </span>
      </div>
    </motion.div>
  );
};

// --- SỬA LOGIC STAGE (DỪNG TOÀN BỘ KHI PAUSE) ---
export const StageScene: React.FC<{ characters: string[] }> = ({
  characters,
}) => {
  const { paused } = usePresentation();

  return (
    <motion.div
      // Nếu paused = true, animate sẽ giữ nguyên giá trị hiện tại
      animate={
        paused
          ? {}
          : {
              scale: [1, 1.02, 1],
              y: [0, -8, 0],
            }
      }
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full max-w-5xl h-[55vh] flex justify-around items-end border-b-4 border-[#386641]/30 pb-4"
    >
      {characters.map((char) => (
        <CharacterSprite key={char} type={char} />
      ))}
    </motion.div>
  );
};

// --- TRANG TRÍ NÚT PAUSE (DẠNG BẢNG ĐIỀU KHIỂN CỔ) ---
export const PauseControl: React.FC = () => {
  const { paused, togglePaused } = usePresentation();

  return (
    <div className="absolute top-8 left-8 z-600">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={togglePaused}
        className={`flex items-center gap-4 px-5 py-3 rounded-full border-2 transition-all shadow-2xl backdrop-blur-md
          ${
            paused
              ? "bg-red-950/90 border-red-500/50 text-red-200"
              : "bg-black/80 border-[#f2e8cf]/30 text-[#f2e8cf]"
          }`}
      >
        <div
          className={`p-2 rounded-full ${paused ? "bg-red-500" : "bg-[#6a994e]"}`}
        >
          {paused ? (
            <Lucide.Play size={16} fill="currentColor" />
          ) : (
            <Lucide.Pause size={16} fill="currentColor" />
          )}
        </div>
        <span className="text-[11px] font-black uppercase tracking-[0.3em]">
          {paused ? "Hành trình đang tạm dừng" : "Đang trình chiếu"}
        </span>
      </motion.button>
    </div>
  );
};
