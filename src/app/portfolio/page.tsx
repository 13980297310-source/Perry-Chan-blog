"use client";

import { motion, Variants } from "framer-motion";
import { FiPlay, FiImage, FiExternalLink } from "react-icons/fi";
import { portfolioData } from "@/data/modules/portfolio";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};

export default function Portfolio() {
  return (
    <div className="flex flex-col gap-12 mt-8 pb-20">
      <div className="space-y-4">
        <h1 
          className="text-5xl md:text-6xl font-black tracking-tighter text-retro-text uppercase"
          style={{ textShadow: "4px 4px 0px var(--retro-purple), 8px 8px 0px rgba(247,37,133,0.3)" }}
        >
          My Works.
        </h1>
        <p className="text-xl text-retro-text/80 font-bold border-l-4 border-retro-blue pl-4">
          A collection of my creative experiments, <br/>
          spanning photography, video, and digital design.
        </p>
      </div>

      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {portfolioData.map((item) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
            className={`group relative rounded-2xl border-4 border-retro-text bg-retro-bg overflow-hidden shadow-[8px_8px_0px_0px_var(--retro-text)] hover:shadow-[12px_12px_0px_0px_var(--retro-pink)] hover:border-retro-pink hover:-translate-y-1 hover:-translate-x-1 transition-all duration-300 ${item.colSpan} ${item.rowSpan}`}
          >
            {/* 背景图片，使用伪元素增加复古滤镜感 */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
              style={{ backgroundImage: `url(${item.imageUrl})` }}
            >
              {/* 默认紫粉色滤镜层，hover 时消失露出原色 */}
              <div className="absolute inset-0 bg-retro-purple/40 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-500" />
            </div>

            {/* 悬停时的遮罩和内容信息 */}
            <div className="absolute inset-0 bg-gradient-to-t from-retro-bg/90 via-retro-bg/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              
              <div className="flex items-center justify-between mb-2">
                <span className="bg-retro-blue text-retro-bg px-3 py-1 text-xs font-black uppercase tracking-widest rounded-full border-2 border-retro-bg">
                  {item.category}
                </span>
                {item.type === "video" ? (
                  <div className="w-10 h-10 bg-retro-pink rounded-full flex items-center justify-center border-2 border-retro-bg">
                    <FiPlay className="text-retro-bg text-xl ml-1" />
                  </div>
                ) : (
                  <div className="w-10 h-10 bg-retro-purple rounded-full flex items-center justify-center border-2 border-retro-bg">
                    <FiImage className="text-retro-text text-xl" />
                  </div>
                )}
              </div>

              <h2 className="text-2xl font-black text-retro-text tracking-wider uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                {item.title}
              </h2>
              
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-2 text-retro-pink font-bold hover:text-retro-blue transition-colors w-fit group/btn">
                <span>View Project</span>
                <FiExternalLink className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}