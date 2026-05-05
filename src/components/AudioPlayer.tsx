"use client";

import { useState, useRef, useEffect } from "react";
import { FiPlay, FiPause, FiVolume2, FiVolumeX } from "react-icons/fi";

export default function AudioPlayer({ audioUrl }: { audioUrl: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3; // 默认音量 30%
      // 尝试自动播放 (由于浏览器策略，可能需要用户交互后才能播放)
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 md:bottom-8 md:left-8 z-50 flex items-center gap-3 md:gap-4 bg-retro-bg/80 backdrop-blur-md border-2 border-retro-text px-3 md:px-4 py-2 rounded-full shadow-[4px_4px_0px_0px_var(--retro-text)] hover:shadow-[4px_4px_0px_0px_var(--retro-pink)] hover:border-retro-pink hover:scale-105 transition-all group">
      <audio 
        ref={audioRef} 
        src={audioUrl}
        onEnded={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
      />
      
      {/* 控制按钮 */}
      <button onClick={togglePlay} className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-retro-pink text-retro-bg flex items-center justify-center hover:bg-retro-text transition-colors flex-shrink-0" title={isPlaying ? "Pause" : "Play"}>
        {isPlaying ? <FiPause className="text-lg md:text-xl" /> : <FiPlay className="text-lg md:text-xl ml-1" />}
      </button>

      {/* 极简状态显示区 (取代进度条) */}
      <div className="flex flex-col min-w-[80px] md:min-w-[100px] cursor-pointer" onClick={togglePlay} title="Click to Play / Pause">
        <div className="flex items-center gap-1 md:gap-2">
          <span className="text-[10px] md:text-xs font-bold text-retro-pink tracking-widest animate-pulse">
            BGM
          </span>
          {isPlaying && (
            <div className="flex items-end gap-[2px] h-2 md:h-3">
              <div className="w-1 bg-retro-pink animate-[bounce_1s_infinite_0.1s]"></div>
              <div className="w-1 bg-retro-purple animate-[bounce_1s_infinite_0.3s]"></div>
              <div className="w-1 bg-retro-blue animate-[bounce_1s_infinite_0.2s]"></div>
            </div>
          )}
        </div>
        <span className="text-[10px] md:text-xs font-bold text-retro-text truncate">
          {isPlaying ? "PLAYING" : "PAUSED"}
        </span>
      </div>

      {/* 静音控制 */}
      <button onClick={toggleMute} className="text-retro-text hover:text-retro-purple transition-colors ml-1 md:ml-2 flex-shrink-0" title={isMuted ? "Unmute" : "Mute"}>
        {isMuted ? <FiVolumeX className="text-lg md:text-xl" /> : <FiVolume2 className="text-lg md:text-xl" />}
      </button>
    </div>
  );
}