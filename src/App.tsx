import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { worldData } from "./data/StoryData";
import KnowledgeModal from "./components/KnowledgeModal";
import StageScene from "./components/StageScene";
import { usePresentation } from "./context/PresentationContext";
import { PauseControl } from "./components/CinemaUI";

// --- COMPONENT: ẤN TÍN (HUD) ---
const SealHUD = ({ awareness }: { awareness: number }) => {
  const { paused } = usePresentation();
  return (
    <div className="absolute top-12 right-12 z-250 flex flex-col items-center">
      <motion.div
        animate={{ rotate: !paused && awareness > 50 ? [0, -5, 0] : 0 }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="bg-[#bc4749] p-4 shadow-2xl border-4 border-[#386641]/20"
      >
        <div className="border border-white/30 p-2 flex flex-col items-center">
          <span className="text-[10px] text-white/80 font-bold tracking-[0.3em] uppercase mb-2">
            Ấn Tín
          </span>
          <span
            className="text-3xl font-black text-white italic leading-none"
            style={{ writingMode: "vertical-rl" }}
          >
            {awareness < 60 ? "THỨC" : "NGỘ"}
          </span>
        </div>
      </motion.div>
      <div className="mt-4 w-1 bg-[#386641]/20 h-24 rounded-full overflow-hidden">
        <motion.div
          className="w-full bg-[#6a994e]"
          initial={{ height: 0 }}
          animate={{ height: `${awareness}%` }}
        />
      </div>
    </div>
  );
};

// --- COMPONENT CHÍNH CHỨA LOGIC (Để sử dụng được Context) ---
function CinemaScreen() {
  const [currentId, setCurrentId] = useState("start");
  const [awareness, setAwareness] = useState(20);
  const [showTheory, setShowTheory] = useState(false);
  const [pendingNextId, setPendingNextId] = useState<string | null>(null);

  const { paused } = usePresentation(); // Bây giờ hook này đã hoạt động!
  const node = worldData[currentId];
  const audioRef = useRef<HTMLAudioElement | null>(null);

  type Choice = { isCorrect?: boolean; nextId: string };

  const handleChoice = useCallback(
    (choice: Choice) => {
      if (choice.isCorrect) setAwareness((prev) => Math.min(prev + 15, 100));

      const condition = node.showKnowledgeOn || "never";
      let shouldShowPopup = false;
      if (node.knowledge) {
        if (condition === "always") shouldShowPopup = true;
        else if (condition === "correct" && choice.isCorrect)
          shouldShowPopup = true;
        else if (condition === "incorrect" && !choice.isCorrect)
          shouldShowPopup = true;
      }

      if (shouldShowPopup) {
        setPendingNextId(choice.nextId);
        setShowTheory(true);
      } else {
        setCurrentId(choice.nextId);
      }
    },
    [node, setAwareness, setShowTheory, setPendingNextId, setCurrentId],
  );

  // 1. TỰ ĐỘNG CHUYỂN CẢNH (Dừng nếu Paused hoặc đang hiện Theory)
  useEffect(() => {
    if (showTheory || paused) return;

    if (node.choices.length === 1) {
      const timer = setTimeout(() => {
        handleChoice(node.choices[0] as Choice);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [currentId, showTheory, paused, handleChoice, node.choices]);

  // 2. ĐIỀU KHIỂN ÂM THANH
  useEffect(() => {
    if (!node || !audioRef.current) return;
    const audio = audioRef.current;
    const expectedSrc = `/sounds/${node.bgm || "The Climb.mp3"}`;

    if (!audio.src.includes(expectedSrc)) {
      audio.pause();
      audio.src = expectedSrc;
      audio.load();
    }
    // Dừng nhạc nếu paused
    if (paused) audio.pause();
    else audio.play().catch(() => {});
  }, [node, paused]);

  // 3. HÀM LÀM ĐẸP DIALOGUE (Fix lỗi 'num' và ẩn [cite])
  const renderedDialogue = useMemo(() => {
    if (!node || !node.dialogue) return "";
    // strip citation tokens like [cite: 1,2] for cleaner display in the banner
    return node.dialogue.replace(/\[cite:[^\]]+\]/gi, "").trim();
  }, [node]);

  return (
    <div className="relative w-full h-screen bg-[#f2e8cf] text-[#1b4332] font-serif overflow-hidden select-none">
      <audio ref={audioRef} loop />

      {/* HIỆU ỨNG LỚP PHỦ ĐIỆN ẢNH */}
      <div className="absolute inset-0 pointer-events-none z-400 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      <div className="absolute inset-0 pointer-events-none z-400 shadow-[inset_0_0_200px_rgba(0,0,0,0.4)]" />
      <div className="absolute top-0 w-full h-[10vh] bg-black z-200 opacity-95 border-b border-white/5" />
      <div className="absolute bottom-0 w-full h-[10vh] bg-black z-200 opacity-95 border-t border-white/5" />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentId}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 flex flex-col items-center justify-center pb-[10vh]"
        >
          <StageScene characters={node.charactersInView} />

          <div className="absolute inset-x-0 bottom-[18vh] flex flex-col items-center z-220 px-12">
            <div className="w-full max-w-5xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span className="text-[11px] font-black tracking-[0.6em] text-[#bc4749] uppercase mb-6 block opacity-80">
                  {node.area} — {node.period}
                </span>
                <h2 className="text-[#1b4332] text-3xl md:text-5xl font-serif italic leading-snug drop-shadow-sm">
                  "{renderedDialogue}"
                </h2>
              </motion.div>

              {node.choices.length > 1 && (
                <div className="flex flex-wrap justify-center gap-6 mt-12">
                  {node.choices.map((choice, i) => (
                    <button
                      key={i}
                      onClick={() => handleChoice(choice)}
                      className="px-10 py-3.5 border border-[#1b4332]/20 bg-black/70 backdrop-blur-md text-[#f2e8cf] text-xs font-bold uppercase tracking-[0.2em] hover:bg-black transition-all"
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showTheory && (
          <KnowledgeModal
            knowledge={node.knowledge || ""}
            onComplete={() => {
              setShowTheory(false);
              if (pendingNextId) setCurrentId(pendingNextId);
            }}
          />
        )}
      </AnimatePresence>

      <SealHUD awareness={awareness} />
      <PauseControl />
    </div>
  );
}

// --- ENTRY POINT: BỌC PROVIDER TẠI ĐÂY ---
export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!isPlaying) {
    return (
      <div className="h-screen bg-[#1b4332] flex flex-col items-center justify-center space-y-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center z-10"
        >
          <h1 className="text-[#f2e8cf] text-7xl md:text-9xl font-serif italic mb-4">
            Hồi Ức Sơn Mài
          </h1>
          <p className="text-[#f2e8cf]/60 tracking-[0.5em] uppercase text-xs">
            Hành trình xây dựng gia đình văn hóa
          </p>
        </motion.div>
        <button
          onClick={() => setIsPlaying(true)}
          className="z-10 border border-[#f2e8cf]/30 text-[#f2e8cf] px-20 py-5 hover:bg-[#f2e8cf] hover:text-[#1b4332] transition-all font-serif text-xl italic"
        >
          BẮT ĐẦU TRẢI NGHIỆM
        </button>
      </div>
    );
  }

  return <CinemaScreen />;
}
