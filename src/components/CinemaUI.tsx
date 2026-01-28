import { motion } from "framer-motion";

export const CharacterSprite = ({ type }: { type: string }) => (
  <motion.div
    initial={{ y: 50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    exit={{ y: -50, opacity: 0 }}
    className="relative flex flex-col items-center"
  >
    <div
      className={`w-40 h-[45vh] rounded-t-full shadow-2xl border-t-8 border-x-4 border-[#1b4332]/20 
      ${type === "thanh" ? "bg-[#386641]" : "bg-[#bc4749]"}`}
    >
      <div className="w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/fabric-of-the-nation.png')]" />
    </div>
    <div className="mt-4 font-bold tracking-[0.4em] text-[#a7c957] uppercase text-[10px]">
      {type}
    </div>
  </motion.div>
);

export const SealHUD = ({ awareness }: { awareness: number }) => (
  <div className="absolute top-12 right-12 z-[250] flex flex-col items-center">
    <motion.div
      animate={{ rotate: awareness > 50 ? [0, -5, 0] : 0 }}
      className="bg-[#bc4749] p-4 shadow-2xl border-4 border-[#386641]/20"
    >
      <div className="border border-white/30 p-2 flex flex-col items-center text-white">
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
          Ấn Tín
        </span>
        <span
          className="text-3xl font-black italic leading-none"
          style={{ writingMode: "vertical-rl" }}
        >
          {awareness < 60 ? "THỨC" : "NGỘ"}
        </span>
      </div>
    </motion.div>
    <div className="mt-4 w-1 bg-[#386641]/20 h-24 rounded-full overflow-hidden">
      <motion.div
        className="w-full bg-[#6a994e]"
        animate={{ height: `${awareness}%` }}
      />
    </div>
  </div>
);
