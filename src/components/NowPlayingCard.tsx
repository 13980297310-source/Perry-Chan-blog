"use client";

import Image from "next/image";
import { FiMusic } from "react-icons/fi";
import { useAudio } from "@/components/AudioContext";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function NowPlayingCard({ info }: { info: any }) {
  const { isPlaying, togglePlay } = useAudio();

  return (
    <div className="p-5 transition-all duration-300 relative overflow-hidden group">
      <div className="absolute -right-12 -top-12 w-48 h-48 bg-retro-pink/10 rounded-full blur-3xl group-hover:bg-retro-pink/20 transition-colors" />
      
      {/* 垂直装饰文本 */}
      <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[10px] font-mono text-retro-text/20 tracking-[0.4em] whitespace-nowrap pointer-events-none">
        AUDIO_SYS_ACTIVE
      </div>

      <div className="flex items-center gap-5 relative z-10 h-full pl-6">
        {/* 专辑封面 (可点击，带有赛博故障艺术特效) */}
        <div 
          onClick={togglePlay}
          className={`w-28 h-28 md:w-32 md:h-32 border-2 border-retro-text flex-shrink-0 relative overflow-hidden cursor-pointer transition-all duration-300 group/cover cyber-clip-alt ${isPlaying ? 'shadow-[0_0_20px_rgba(247,37,133,0.5)] scale-105' : 'hover:-translate-y-1 hover:border-retro-blue glitch-hover-effect'}`}
          style={{ backgroundImage: info.albumCover ? `url(${info.albumCover})` : 'none' }}
        >
            {info.albumCover ? (
              <>
                <Image 
                  src={info.albumCover} 
                  alt="Album Cover" 
                  fill 
                  className={`object-cover transition-all duration-700 ${isPlaying ? 'scale-110 brightness-110' : 'grayscale-[20%] group-hover/cover:grayscale-0'}`} 
                />
                {/* 播放时的呼吸遮罩光效 */}
                {isPlaying && (
                  <div className="absolute inset-0 bg-gradient-to-tr from-retro-purple/40 to-transparent mix-blend-overlay animate-pulse pointer-events-none" />
                )}
                
                {/* 悬停时的扫描线效果 */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover/cover:opacity-100 transition-opacity duration-300">
                  <div className="w-full h-full bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] absolute inset-0" />
                  <div className="w-full h-4 bg-white/30 absolute top-0 left-0 blur-[2px] animate-[scanline_3s_linear_infinite]" />
                </div>
              </>
            ) : (
              <div className="w-full h-full bg-retro-purple/20 flex items-center justify-center">
                <FiMusic className="text-4xl text-retro-pink" />
              </div>
            )}
        </div>

        {/* 歌曲信息 */}
        <div className="flex-1 min-w-0 flex flex-col justify-center py-2">
          <div className="flex items-center gap-2 mb-2">
            <FiMusic className={`text-retro-pink ${isPlaying ? 'animate-bounce' : ''}`} />
            <span className="text-[10px] font-bold tracking-widest uppercase text-retro-text/60">Now Playing Globally</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-black text-retro-blue truncate drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]" title={info.song}>
            {info.song}
          </h3>
          <p className="text-sm md:text-base text-retro-text/80 font-bold mt-1 truncate" title={info.artist}>
            {info.artist}
          </p>
        </div>
      </div>
    </div>
  );
}