"use client";

import { motion, Variants } from "framer-motion";
import { FiExternalLink, FiBookmark, FiFolder, FiStar } from "react-icons/fi";
import { useState } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { bookmarkCategories, bookmarkData } from "@/data/modules/bookmarks";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 },
  },
};

export default function Bookmarks() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = bookmarkData.filter(
    item => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <div className="flex flex-col gap-12 mt-8 pb-20">
      {/* 头部标题 */}
      <div className="space-y-4">
        <h1 
          className="text-5xl md:text-6xl font-black tracking-tighter text-retro-text uppercase flex items-center gap-4"
          style={{ textShadow: "4px 4px 0px var(--retro-purple), 8px 8px 0px rgba(157,78,221,0.3)" }}
        >
          <FiBookmark className="text-retro-pink" /> Bookmarks.
        </h1>
        <p className="text-xl text-retro-text/80 font-bold border-l-4 border-retro-blue pl-4">
          My curated collection of useful tools, <br/>
          inspiring designs, and fascinating corners of the web.
        </p>
      </div>

      {/* 分类过滤器 */}
      <div className="flex flex-wrap gap-3">
        {bookmarkCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={twMerge(
              clsx(
                "px-4 py-2 rounded-full font-bold text-sm tracking-wider uppercase border-2 transition-all duration-300",
                activeCategory === category
                  ? "bg-retro-pink border-retro-pink text-retro-bg shadow-[4px_4px_0px_0px_var(--retro-purple)] translate-y-[-2px] translate-x-[-2px]"
                  : "bg-retro-bg border-retro-text text-retro-text hover:border-retro-blue hover:text-retro-blue"
              )
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 收藏卡片网格 */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={activeCategory} // 当分类改变时重新触发动画
      >
        {filteredItems.map((item) => (
          <motion.a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            className="group block bg-retro-bg border-4 border-retro-text rounded-xl p-6 shadow-[6px_6px_0px_0px_var(--retro-text)] hover:shadow-[10px_10px_0px_0px_var(--retro-blue)] hover:border-retro-blue hover:-translate-y-1 hover:-translate-x-1 transition-all duration-300 relative overflow-hidden"
          >
            {/* 悬停时的背景光晕 */}
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-retro-blue/10 rounded-full blur-3xl group-hover:bg-retro-blue/20 transition-colors" />

            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-xs font-bold text-retro-bg bg-retro-text px-2 py-1 rounded-sm uppercase tracking-widest">
                  <FiFolder /> {item.category}
                </span>
                {item.isFeatured && (
                  <span className="flex items-center gap-1 text-xs font-bold text-retro-bg bg-retro-pink px-2 py-1 rounded-sm uppercase tracking-widest animate-pulse">
                    <FiStar /> Featured
                  </span>
                )}
              </div>
              <FiExternalLink className="text-retro-text/40 group-hover:text-retro-pink text-2xl transition-colors" />
            </div>

            <div className="relative z-10">
              <h2 className="text-2xl font-black text-retro-blue group-hover:text-retro-pink transition-colors mb-2 line-clamp-1">
                {item.title}
              </h2>
              <p className="text-retro-text/70 line-clamp-2 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
            
            {/* 底部装饰条 */}
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-retro-pink group-hover:w-full transition-all duration-500 ease-out" />
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
}