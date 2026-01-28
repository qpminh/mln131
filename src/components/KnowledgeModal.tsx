import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Lucide from "lucide-react";

interface KnowledgeItem {
  text: string;
  image?: string;
}

interface KnowledgeModalProps {
  knowledge: string | string[] | KnowledgeItem[];
  onComplete: () => void;
}

const KnowledgeModal: React.FC<KnowledgeModalProps> = ({
  knowledge,
  onComplete,
}) => {
  const [currentPage, setCurrentPage] = useState(0);

  const pages: KnowledgeItem[] = useMemo(() => {
    const rawArray = Array.isArray(knowledge) ? knowledge : [knowledge];
    return rawArray.map((item) => {
      if (typeof item === "string") {
        return { text: item };
      }
      return item as KnowledgeItem;
    });
  }, [knowledge]);

  const page = pages[currentPage];
  const isLastPage = currentPage === pages.length - 1;

  if (!page) return null;

  const handleNext = () => {
    if (isLastPage) onComplete();
    else setCurrentPage((prev) => prev + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-[500] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
    >
      <motion.div
        initial={{ scale: 0.95, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-[#f2e8cf] w-full max-w-6xl h-[90vh] md:h-[75vh] border-t-[12px] border-[#bc4749] shadow-2xl flex flex-col md:flex-row overflow-hidden"
      >
        {/* PHẦN HÌNH ẢNH */}
        <AnimatePresence mode="wait">
          {page.image && (
            <motion.div
              key={page.image}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5 }}
              className="w-full md:w-1/2 h-56 md:h-full bg-stone-900 relative"
            >
              <img
                src={page.image}
                alt="Minh họa kiến thức"
                className="w-full h-full object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#f2e8cf] via-transparent to-transparent md:hidden" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* PHẦN NỘI DUNG VĂN BẢN */}
        <div
          className={`flex-1 p-8 md:p-14 flex flex-col justify-between h-full bg-[#f2e8cf] ${
            !page.image ? "max-w-3xl mx-auto" : ""
          }`}
        >
          <div className="overflow-y-auto pr-4 custom-scrollbar flex-1">
            <div className="flex items-center gap-3 text-[#bc4749] mb-8 font-bold tracking-[0.4em] uppercase text-xs">
              <Lucide.Library size={20} />
              <span>Lĩnh hội tri thức</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-[#1b4332] font-serif italic text-xl md:text-2xl leading-relaxed whitespace-pre-line">
                  {page.text}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ĐIỀU HƯỚNG VÀ TIẾN TRÌNH */}
          <div className="mt-8 pt-8 border-t border-[#1b4332]/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Dots thanh tiến trình */}
            <div className="flex gap-2">
              {pages.length > 1 &&
                pages.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === currentPage
                        ? "w-10 bg-[#bc4749]"
                        : "w-2 bg-[#bc4749]/20"
                    }`}
                  />
                ))}
            </div>

            <button
              onClick={handleNext}
              className="w-full sm:w-auto bg-[#1b4332] text-white px-10 py-4 font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-4 hover:bg-[#2d6a4f] active:scale-95 transition-all group shadow-xl"
            >
              {isLastPage ? "Hoàn thành nhận thức" : "Trang tiếp theo"}
              <Lucide.ArrowRight
                size={20}
                className="group-hover:translate-x-2 transition-transform"
              />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default KnowledgeModal;
