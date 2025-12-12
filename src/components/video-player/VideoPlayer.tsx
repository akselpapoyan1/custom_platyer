import { useEffect, useCallback } from "react";
import { useVideoPlayer } from "@/hooks/useVideoPlayer";
import { ControlBar } from "./ControlBar";
import type { Chapter } from "@/types/video";

interface VideoPlayerProps {
  hlsUrl: string;
  chapters: Chapter[];
}

export function VideoPlayer({ hlsUrl, chapters }: VideoPlayerProps) {
  const {
    videoRef,
    containerRef,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isFullscreen,
    qualityLevels,
    currentQuality,
    isBuffering,
    togglePlay,
    seek,
    seekRelative,
    toggleMute,
    setVolume,
    setQuality,
    toggleFullscreen,
  } = useVideoPlayer({ hlsUrl });

  // Keyboard shortcuts
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case " ":
        case "k":
          e.preventDefault();
          togglePlay();
          break;
        case "arrowleft":
          e.preventDefault();
          seekRelative(-10);
          break;
        case "arrowright":
          e.preventDefault();
          seekRelative(10);
          break;
        case "arrowup":
          e.preventDefault();
          setVolume(Math.min(1, volume + 0.1));
          break;
        case "arrowdown":
          e.preventDefault();
          setVolume(Math.max(0, volume - 0.1));
          break;
        case "m":
          e.preventDefault();
          toggleMute();
          break;
        case "f":
          e.preventDefault();
          toggleFullscreen();
          break;
      }
    },
    [togglePlay, seekRelative, toggleMute, toggleFullscreen, setVolume, volume]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Click on video to toggle play
  const handleVideoClick = useCallback(() => {
    togglePlay();
  }, [togglePlay]);

  // Double click to toggle fullscreen
  const handleDoubleClick = useCallback(() => {
    toggleFullscreen();
  }, [toggleFullscreen]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video bg-player-background rounded-xl overflow-hidden group"
    >
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        onClick={handleVideoClick}
        onDoubleClick={handleDoubleClick}
        playsInline
      />

      {/* Large center play button when paused */}
      {!isPlaying && !isBuffering && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          onClick={handleVideoClick}
        >
          <div className="w-20 h-20 bg-player-foreground/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-10 h-10 text-player-foreground ml-1"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* Buffering indicator */}
      {isBuffering && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 border-4 border-player-foreground/20 border-t-player-foreground rounded-full animate-spin" />
        </div>
      )}

      {/* Control Bar */}
      <ControlBar
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isMuted={isMuted}
        isFullscreen={isFullscreen}
        isBuffering={isBuffering}
        chapters={chapters}
        qualityLevels={qualityLevels}
        currentQuality={currentQuality}
        onTogglePlay={togglePlay}
        onSeek={seek}
        onVolumeChange={setVolume}
        onToggleMute={toggleMute}
        onToggleFullscreen={toggleFullscreen}
        onQualityChange={setQuality}
      />
    </div>
  );
}
