"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const navItems = [
  { path: "/", label: "HOME" },
  { path: "/portfolio", label: "PORTFOLIO" },
  { path: "/essays", label: "ESSAYS" },
  { path: "/bookmarks", label: "BOOKMARKS" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4 pointer-events-none">
      <nav className="max-w-4xl mx-auto flex items-center justify-between pointer-events-auto">
        <Link 
          href="/" 
          className="text-2xl font-black tracking-tighter text-retro-text hover:text-retro-pink transition-colors duration-300 uppercase"
          style={{ textShadow: "2px 2px 0px var(--retro-purple)" }}
        >
          Perry.
        </Link>
        
        <ul className="flex items-center gap-2 bg-retro-bg/80 backdrop-blur-md border-2 border-retro-purple p-1 rounded-xl shadow-[4px_4px_0px_0px_rgba(157,78,221,1)]">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={twMerge(
                    clsx(
                      "relative px-4 py-2 text-sm font-bold tracking-widest transition-colors block",
                      isActive ? "text-retro-bg" : "text-retro-text hover:text-retro-pink"
                    )
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-retro-blue rounded-md -z-10"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}