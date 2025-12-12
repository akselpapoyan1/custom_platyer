import { Play, Pause, Maximize, Minimize, Loader2 } from "lucide-react";
import { Timeline } from "./Timeline";
import { VolumeControl } from "./VolumeControl";
import { SettingsMenu } from "./SettingsMenu";
import { formatTime } from "@/lib/formatTime";
import type { Chapter } from "@/types/video";
import type { QualityLevel } from "@/hooks/useVideoPlayer";

interface ControlBarProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isFullscreen: boolean;
  isBuffering: boolean;
  chapters: Chapter[];
  qualityLevels: QualityLevel[];
  currentQuality: number;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onQualityChange: (level: number) => void;
}

export function ControlBar({
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  isFullscreen,
  isBuffering,
  chapters,
  qualityLevels,
  currentQuality,
  onTogglePlay,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleFullscreen,
  onQualityChange,
}: ControlBarProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-player-overlay/90 to-transparent pt-16 pb-4 px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      {/* Timeline */}
      <div className="mb-3">
        <Timeline
          currentTime={currentTime}
          duration={duration}
          chapters={chapters}
          onSeek={onSeek}
        />
      </div>

      {/* Controls Row */}
      <div className="flex items-center justify-between gap-4">
        {/* Left Controls */}
        <div className="flex items-center gap-2">
          {/* Play/Pause */}
          <button
            onClick={onTogglePlay}
            className="p-2 rounded-lg text-player-foreground hover:bg-player-hover transition-colors"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isBuffering ? (
              <Loader2 size={24} className="animate-spin" />
            ) : isPlaying ? (
              <Pause size={24} />
            ) : (
              <Play size={24} />
            )}
          </button>

          {/* Volume */}
          <VolumeControl
            volume={volume}
            isMuted={isMuted}
            onVolumeChange={onVolumeChange}
            onToggleMute={onToggleMute}
          />

          {/* Time Display */}
          <div className="text-player-foreground text-sm font-medium ml-2">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1">
          {/* Settings */}
          <SettingsMenu
            qualityLevels={qualityLevels}
            currentQuality={currentQuality}
            onQualityChange={onQualityChange}
          />

          {/* Fullscreen */}
          <button
            onClick={onToggleFullscreen}
            className="p-2 rounded-lg text-player-foreground hover:bg-player-hover transition-colors"
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}
