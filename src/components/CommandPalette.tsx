"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiX, FiArrowRight } from "react-icons/fi";
import { useRouter } from "next/navigation";

// 模拟搜索数据 (实际项目中可以从 API 或静态 JSON 获取)
const searchData = [
  { id: "1", title: "Home", type: "Page", url: "/" },
  { id: "2", title: "Portfolio: Neon Nights", type: "Project", url: "/portfolio" },
  { id: "3", title: "Portfolio: Cyber City VLOG", type: "Project", url: "/portfolio" },
  { id: "4", title: "Essay: 今天把博客的基础框架搭好了", type: "Essay", url: "/essays" },
  { id: "5", title: "Essay: 赛博朋克主题的艺术展", type: "Essay", url: "/essays" },
  { id: "6", title: "Bookmark: Godly Website", type: "Bookmark", url: "/bookmarks" },
  { id: "7", title: "Bookmark: Vaporwave Text Generator", type: "Bookmark", url: "/bookmarks" },
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  // 监听 Ctrl+K 或 Cmd+K 快捷键
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // 过滤搜索结果
  const filteredResults = query === "" 
    ? [] 
    : searchData.filter((item) => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.type.toLowerCase().includes(query.toLowerCase())
      );

  const handleSelect = (url: string) => {
    setIsOpen(false);
    setQuery("");
    router.push(url);
  };

  return (
    <>
      {/* 搜索入口按钮 (放在 Navbar 右侧或角落) */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-retro-purple text-retro-bg p-4 rounded-full border-2 border-retro-bg shadow-[4px_4px_0px_0px_var(--retro-pink)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_var(--retro-pink)] transition-all duration-300"
        aria-label="Search (Ctrl+K)"
      >
        <FiSearch className="text-2xl" />
      </button>

      {/* 搜索面板 Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
            {/* 遮罩层 */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-retro-bg/80 backdrop-blur-sm"
            />
            
            {/* 面板主体 */}
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative w-full max-w-2xl bg-retro-bg border-4 border-retro-purple rounded-2xl shadow-[12px_12px_0px_0px_rgba(157,78,221,1)] overflow-hidden flex flex-col max-h-[70vh]"
            >
              {/* 搜索输入框 */}
              <div className="flex items-center px-6 py-4 border-b-4 border-retro-purple bg-retro-bg/50">
                <FiSearch className="text-retro-blue text-2xl mr-4" />
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Search essays, projects, bookmarks..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-xl text-retro-text placeholder-retro-text/40 font-bold"
                />
                <button 
                  onClick={() => setIsOpen(false)}
                  className="bg-retro-pink/20 p-2 rounded-lg text-retro-pink hover:bg-retro-pink hover:text-retro-bg transition-colors"
                >
                  <FiX className="text-xl" />
                </button>
              </div>

              {/* 搜索结果列表 */}
              <div className="overflow-y-auto p-4 flex-1 custom-scrollbar">
                {query === "" ? (
                  <div className="text-center py-12 text-retro-text/50 font-bold">
                    <p className="text-lg">Type something to search...</p>
                    <p className="text-sm mt-2">Pro tip: Use <kbd className="bg-retro-text/10 px-2 py-1 rounded border border-retro-text/20">Ctrl+K</kbd> to open this menu anywhere.</p>
                  </div>
                ) : filteredResults.length === 0 ? (
                  <div className="text-center py-12 text-retro-pink font-bold text-lg">
                    No results found for "{query}"
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {filteredResults.map((item) => (
                      <li key={item.id}>
                        <button 
                          onClick={() => handleSelect(item.url)}
                          className="w-full flex items-center justify-between p-4 rounded-xl border-2 border-transparent hover:border-retro-blue hover:bg-retro-blue/10 transition-all text-left group"
                        >
                          <div>
                            <h3 className="text-lg font-bold text-retro-text group-hover:text-retro-blue transition-colors">
                              {item.title}
                            </h3>
                            <span className="text-xs font-bold uppercase tracking-widest text-retro-pink bg-retro-pink/10 px-2 py-1 rounded mt-1 inline-block">
                              {item.type}
                            </span>
                          </div>
                          <FiArrowRight className="text-retro-blue opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              
              {/* 底部装饰 */}
              <div className="bg-retro-purple p-2 text-center text-xs font-bold text-retro-bg tracking-widest uppercase">
                Perry's Terminal V1.0
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}