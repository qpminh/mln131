import React from "react";
import { motion } from "framer-motion";
import { usePresentation } from "../context/PresentationContext";

// Tách riêng Sprite nhân vật vào đây hoặc file riêng nếu muốn
const CharacterSprite = ({ type }: { type: string }) => {
  const isThanh = type === "thanh";
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -50, opacity: 0 }}
      className="relative flex flex-col items-center"
    >
      <div
        className={`w-32 md:w-40 h-[45vh] rounded-t-full shadow-2xl border-t-8 border-x-4 border-[#1b4332]/20 
        ${isThanh ? "bg-[#386641]" : "bg-[#bc4749]"}`}
      >
        <div className="w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/fabric-of-the-nation.png')]" />
      </div>
      <div className="mt-4 font-bold tracking-[0.4em] text-[#a7c957] uppercase text-[10px]">
        {type}
      </div>
    </motion.div>
  );
};

interface StageSceneProps {
  characters: string[];
}

const StageScene: React.FC<StageSceneProps> = ({ characters }) => {
  const { paused } = (() => {
    try {
      return usePresentation();
    } catch (e) {
      return { paused: false } as { paused: boolean };
    }
  })();

  return (
    <motion.div
      animate={
        paused ? { scale: 1, y: 0 } : { scale: [1, 1.03], y: [0, -5, 0] }
      }
      transition={
        paused ? undefined : { duration: 15, repeat: Infinity, ease: "linear" }
      }
      className="relative w-full max-w-5xl h-[50vh] flex justify-around items-end border-b border-[#386641]/10 pb-4"
    >
      {characters.map((char) => (
        <CharacterSprite key={char} type={char} />
      ))}
    </motion.div>
  );
};

export default StageScene;
