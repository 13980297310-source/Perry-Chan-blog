"use client";

import { createContext, useContext, useState, useRef, useEffect, ReactNode } from "react";

interface AudioContextType {
  isPlaying: boolean;
  isMuted: boolean;
  progress: number;
  togglePlay: () => void;
  toggleMute: () => void;
  pause: () => void;
}

const AudioContext = createContext<AudioContextType | null>(null);

export function AudioProvider({ children, audioUrl }: { children: ReactNode, audioUrl?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current && audioUrl) {
      audioRef.current.volume = 0.3;
      // 尝试自动播放
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [audioUrl]);

  // 全局拦截其他媒体播放事件
  useEffect(() => {
    const handleOtherMediaPlay = (e: Event) => {
      const target = e.target as HTMLElement;
      // 如果触发 play 事件的不是全局背景音乐播放器，则暂停全局背景音乐
      if (target !== audioRef.current && (target.tagName === 'AUDIO' || target.tagName === 'VIDEO')) {
        pause();
      }
    };

    // 监听捕获阶段的 play 事件，确保在其他媒体播放前触发
    document.addEventListener('play', handleOtherMediaPlay, true);

    return () => {
      document.removeEventListener('play', handleOtherMediaPlay, true);
    };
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

  const pause = () => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsPlaying(false);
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
      setProgress(currentProgress || 0);
    }
  };

  return (
    <AudioContext.Provider value={{ isPlaying, isMuted, progress, togglePlay, toggleMute, pause }}>
      {audioUrl && (
        <audio 
          ref={audioRef} 
          src={audioUrl} 
          loop 
          onTimeUpdate={handleTimeUpdate}
        />
      )}
      {children}
    </AudioContext.Provider>
  );
}

export const useAudio = () => {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
};