import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Lucide from "lucide-react";
import { worldData } from "./data/StoryData";
import KnowledgeModal from "./components/KnowledgeModal";
import StageScene from "./components/StageScene";

// --- COMPONENT: ẤN TÍN (HUD) ---
const SealHUD = ({ awareness }: { awareness: number }) => (
  <div className="absolute top-12 right-12 z-[250] flex flex-col items-center">
    <motion.div
      animate={{ rotate: awareness > 50 ? [0, -5, 0] : 0 }}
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

export default function GrandCinemaApp() {
  const [currentId, setCurrentId] = useState("start");
  const [awareness, setAwareness] = useState(20);
  const [showTheory, setShowTheory] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [pendingNextId, setPendingNextId] = useState<string | null>(null);

  const node = worldData[currentId];
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 1. TỰ ĐỘNG CHUYỂN CẢNH (Sau khi đọc xong dialogue)
  useEffect(() => {
    if (!isPlaying || showTheory) return;

    // Nếu cảnh chỉ có 1 lựa chọn (chuyển tiếp mặc định), tự nhảy sau 7s
    if (node.choices.length === 1) {
      const timer = setTimeout(() => {
        handleChoice(node.choices[0]);
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [currentId, isPlaying, showTheory]);

  // 2. ĐIỀU KHIỂN ÂM THANH THEO CẢNH
  useEffect(() => {
    if (!node || !audioRef.current || !isPlaying) return;
    if (audioRef.current && isPlaying) {
      const audio = audioRef.current;

      // Kiểm tra nếu đang chơi đúng bài này rồi thì không load lại từ đầu
      const expectedSrc = `/sounds/${node.bgm || "default.mp3"}`;
      if (!audio.src.includes(expectedSrc)) {
        audio.pause();
        audio.src = expectedSrc;
        audio.load();
        audio.play().catch((e) => console.log("Audio play blocked", e));
      }
      audio.volume = 1.0;
    }
  }, [node.bgm, isPlaying]);

  // const handleChoice = (choice: any) => {
  //   if (choice.isCorrect) {
  //     setAwareness((prev) => Math.min(prev + 15, 100));
  //     setShowTheory(true);
  //   } else {
  //     setCurrentId(choice.nextId);
  //   }
  // };

  const handleChoice = (choice: any) => {
    const currentNode = worldData[currentId];

    if (choice.isCorrect) {
      setAwareness((prev) => Math.min(prev + 15, 100));
    }

    // Logic điều khiển Popup
    let shouldShowPopup = false;
    const condition = currentNode.showKnowledgeOn || "never";

    if (currentNode.knowledge) {
      if (condition === "always") shouldShowPopup = true;
      else if (condition === "correct" && choice.isCorrect)
        shouldShowPopup = true;
      else if (condition === "incorrect" && !choice.isCorrect)
        shouldShowPopup = true;
    }

    // 3. Thực thi
    if (shouldShowPopup) {
      setPendingNextId(choice.nextId); // Lưu lại cảnh tiếp theo để chờ đóng modal
      setShowTheory(true);
    } else {
      setCurrentId(choice.nextId); // Chuyển cảnh ngay lập tức
    }
  };

  // Màn hình khởi đầu (Yêu cầu click để bật Audio)
  if (!isPlaying) {
    return (
      <div className="h-screen bg-[#1b4332] flex flex-col items-center justify-center space-y-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#f2e8cf] text-6xl font-serif italic tracking-tighter"
        >
          Hồi Ức Sơn Mài
        </motion.h1>
        <button
          onClick={() => setIsPlaying(true)}
          className="border border-[#f2e8cf]/40 text-[#f2e8cf] px-16 py-4 hover:bg-[#f2e8cf] hover:text-[#1b4332] transition-all duration-700 font-serif tracking-widest text-lg"
        >
          BẮT ĐẦU TRẢI NGHIỆM
        </button>
      </div>
    );
  }

  if (!node) {
    return (
      <div className="h-screen bg-black text-red-500 flex items-center justify-center">
        Lỗi: Không tìm thấy dữ liệu cho ID "{currentId}". Kiểm tra lại
        StoryData.ts
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen bg-[#f2e8cf] text-[#386641] font-serif overflow-hidden select-none">
      {/* Audio Engine (Hidden) */}
      <audio ref={audioRef} loop>
        <source src={`/sounds/${currentId}.mp3`} type="audio/mpeg" />
      </audio>

      {/* CINEMATIC OVERLAYS */}
      <div className="absolute top-0 w-full h-[12vh] bg-black z-[200] opacity-90" />
      <div className="absolute bottom-0 w-full h-[12vh] bg-black z-[200] opacity-90" />
      <div className="absolute inset-0 opacity-30 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] z-[210]" />

      {/* CẢNH NỀN & NHÂN VẬT */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentId}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          <StageScene characters={node.charactersInView} />

          {/* DẪN CHUYỆN (Phụ đề phim) */}
          <div className="absolute inset-x-0 bottom-[15vh] flex flex-col items-center z-[220] px-8">
            <div className="w-full max-w-4xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1.5 }}
                className="mb-8"
              >
                <span className="text-[10px] font-bold tracking-[0.5em] text-[#bc4749] uppercase mb-4 block">
                  {node.area} — {node.period}
                </span>
                {/* Tăng drop-shadow và giới hạn chiều cao để không bị tràn */}
                <h2 className="text-[#f2e8cf] text-2xl md:text-4xl font-light italic leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  "{node.dialogue}"
                </h2>
              </motion.div>

              {/* LỰA CHỌN */}
              {node.choices.length > 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  className="flex flex-wrap justify-center gap-4 md:gap-6"
                >
                  {node.choices.map((choice, i) => (
                    <button
                      key={i}
                      onClick={() => handleChoice(choice)}
                      className="group relative px-6 py-2 md:px-8 md:py-3 border border-[#f2e8cf]/30 bg-black/20 backdrop-blur-sm text-[#f2e8cf] text-xs md:text-sm uppercase tracking-widest hover:border-[#f2e8cf] hover:bg-black/40 transition-all"
                    >
                      {choice.label}
                      <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#f2e8cf] group-hover:w-full transition-all duration-500" />
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* THÔNG ĐIỆP TRI THỨC (Modal Lĩnh Hội) */}
      <AnimatePresence>
        {showTheory && (
          <KnowledgeModal
            knowledge={node.knowledge || ""}
            onComplete={() => {
              setShowTheory(false);
              if (pendingNextId) {
                setCurrentId(pendingNextId);
                setPendingNextId(null);
              }
            }}
          />
        )}
      </AnimatePresence>

      <SealHUD awareness={awareness} />

      <style>{`
        .animate-spin-slow { animation: spin 40s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .font-serif { font-family: 'Playfair Display', serif !important; }
        .font-sans { font-family: 'Quicksand', sans-serif !important; }
      `}</style>
    </div>
  );
}
