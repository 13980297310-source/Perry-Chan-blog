"use client";

import { motion, Variants } from "framer-motion";
import { FiMessageSquare, FiImage, FiVideo, FiLink2, FiHeart, FiShare2, FiExternalLink } from "react-icons/fi";
import { essayData } from "@/data/modules/essays";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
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

// 渲染不同类型的图标
const getTypeIcon = (type: string) => {
  switch (type) {
    case "image": return <FiImage className="text-retro-pink" />;
    case "video": return <FiVideo className="text-retro-blue" />;
    case "link": return <FiLink2 className="text-retro-purple" />;
    default: return <FiMessageSquare className="text-retro-text" />;
  }
};

export default function Essays() {
  return (
    <div className="flex flex-col gap-12 mt-8 pb-20 max-w-3xl mx-auto">
      {/* 头部标题 */}
      <div className="space-y-4">
        <h1 
          className="text-5xl md:text-6xl font-black tracking-tighter text-retro-text uppercase"
          style={{ textShadow: "4px 4px 0px var(--retro-blue), 8px 8px 0px rgba(76,201,240,0.3)" }}
        >
          Essays.
        </h1>
        <p className="text-xl text-retro-text/80 font-bold border-l-4 border-retro-pink pl-4">
          A digital diary of thoughts, fragments, <br/>
          and everyday inspirations.
        </p>
      </div>

      {/* 随笔时间线流 */}
      <motion.div 
        className="space-y-6 md:space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {essayData.map((item) => (
          <motion.article
            key={item.id}
            variants={itemVariants}
            className="group relative bg-retro-bg border-4 border-retro-text rounded-2xl p-6 md:p-8 shadow-[8px_8px_0px_0px_var(--retro-text)] hover:shadow-[12px_12px_0px_0px_var(--retro-purple)] hover:border-retro-purple transition-all duration-300"
          >
            {/* 卡片右上角装饰线 */}
            <div className="absolute top-4 right-4 flex gap-1 opacity-50">
              <div className="w-2 h-2 rounded-full bg-retro-pink" />
              <div className="w-2 h-2 rounded-full bg-retro-blue" />
              <div className="w-2 h-2 rounded-full bg-retro-purple" />
            </div>

            {/* 日期与类型栏 */}
            <div className="flex items-center gap-3 mb-4 text-retro-text/60 font-bold font-mono text-sm">
              <span className="flex items-center gap-2 bg-retro-text/10 px-3 py-1 rounded-full border border-retro-text/20">
                {getTypeIcon(item.type)}
                <span className="uppercase tracking-widest">{item.type}</span>
              </span>
              <span>// {item.date}</span>
            </div>

            {/* 文字内容 */}
            <p className="text-lg leading-relaxed text-retro-text/90 mb-6">
              {item.content}
            </p>

            {/* 多媒体内容区 (根据类型动态渲染) */}
            {item.type === "image" && item.imageUrl && (
              <div className="mb-6 rounded-xl border-4 border-retro-bg shadow-[4px_4px_0px_0px_var(--retro-pink)] overflow-hidden relative h-64 md:h-96 w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={item.imageUrl} 
                  alt="Essay attachment" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            )}

            {item.type === "video" && item.videoUrl && (
              <div className="mb-6 rounded-xl border-4 border-retro-bg shadow-[4px_4px_0px_0px_var(--retro-blue)] overflow-hidden relative bg-black">
                <video 
                  controls 
                  className="w-full max-h-96 object-contain"
                  poster="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop"
                >
                  <source src={item.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            )}

            {item.type === "link" && item.linkInfo && (
              <a 
                href={item.linkInfo.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block mb-6 bg-retro-text/5 border-2 border-retro-text/20 rounded-xl p-4 hover:bg-retro-purple/10 hover:border-retro-purple transition-colors group/link"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-retro-blue group-hover/link:text-retro-pink transition-colors line-clamp-1">
                      {item.linkInfo.title}
                    </h3>
                    <p className="text-sm text-retro-text/60 mt-1 flex items-center gap-1">
                      <FiLink2 /> {item.linkInfo.domain}
                    </p>
                  </div>
                  <FiExternalLink className="text-retro-text/40 group-hover/link:text-retro-pink text-xl" />
                </div>
              </a>
            )}

            {/* 底部互动区 */}
            <div className="flex items-center justify-between border-t-2 border-dashed border-retro-text/20 pt-4 mt-2">
              <button className="flex items-center gap-2 text-retro-text/60 hover:text-retro-pink transition-colors font-bold group/btn">
                <FiHeart className="group-hover/btn:fill-retro-pink" />
                <span>{item.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-retro-text/60 hover:text-retro-blue transition-colors font-bold">
                <FiShare2 />
                <span className="hidden md:inline">Share</span>
              </button>
            </div>

          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}