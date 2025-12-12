import { useState, useRef, useCallback } from "react";
import type { Chapter } from "@/types/video";
import { formatTime } from "@/lib/formatTime";

interface TimelineProps {
  currentTime: number;
  duration: number;
  chapters: Chapter[];
  onSeek: (time: number) => void;
}

// Chapter colors - cycling through these
const CHAPTER_COLORS = [
  "hsl(var(--chapter-1))",
  "hsl(var(--chapter-2))",
  "hsl(var(--chapter-3))",
  "hsl(var(--chapter-4))",
  "hsl(var(--chapter-5))",
  "hsl(var(--chapter-6))",
  "hsl(var(--chapter-7))",
];

export function Timeline({
  currentTime,
  duration,
  chapters,
  onSeek,
}: TimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [hoverPosition, setHoverPosition] = useState<number | null>(null);
  const [hoverTime, setHoverTime] = useState(0);
  const [hoveredChapter, setHoveredChapter] = useState<Chapter | null>(null);

  const getTimeFromPosition = useCallback(
    (clientX: number): number => {
      const timeline = timelineRef.current;
      if (!timeline || duration === 0) return 0;

      const rect = timeline.getBoundingClientRect();
      const position = (clientX - rect.left) / rect.width;
      return Math.max(0, Math.min(position * duration, duration));
    },
    [duration]
  );

  const getChapterAtTime = useCallback(
    (time: number): Chapter | null => {
      return chapters.find((ch) => time >= ch.start && time <= ch.end) || null;
    },
    [chapters]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const timeline = timelineRef.current;
      if (!timeline) return;

      const rect = timeline.getBoundingClientRect();
      const position = (e.clientX - rect.left) / rect.width;
      setHoverPosition(Math.max(0, Math.min(position * 100, 100)));

      const time = getTimeFromPosition(e.clientX);
      setHoverTime(time);
      setHoveredChapter(getChapterAtTime(time));
    },
    [getTimeFromPosition, getChapterAtTime]
  );

  const handleMouseLeave = useCallback(() => {
    setHoverPosition(null);
    setHoveredChapter(null);
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      const time = getTimeFromPosition(e.clientX);
      onSeek(time);
    },
    [getTimeFromPosition, onSeek]
  );

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="relative w-full group">
      {/* Tooltip */}
      {hoverPosition !== null && (
        <div
          className="absolute bottom-full mb-2 transform -translate-x-1/2 pointer-events-none z-10"
          style={{ left: `${hoverPosition}%` }}
        >
          <div className="bg-player-tooltip text-player-tooltip-foreground px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg">
            <div className="font-medium">{formatTime(hoverTime)}</div>
            {hoveredChapter && (
              <div className="text-xs opacity-80 mt-0.5 max-w-48 truncate">
                {hoveredChapter.title}
              </div>
            )}
          </div>
          {/* Arrow */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-player-tooltip rotate-45" />
        </div>
      )}

      {/* Timeline Track */}
      <div
        ref={timelineRef}
        className="relative h-2 cursor-pointer rounded-full overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {/* Chapter Segments Background */}
        <div className="absolute inset-0 flex gap-0.5">
          {chapters.map((chapter, index) => {
            const startPercent = (chapter.start / duration) * 100;
            const widthPercent =
              ((chapter.end - chapter.start) / duration) * 100;
            const color = CHAPTER_COLORS[index % CHAPTER_COLORS.length];

            return (
              <div
                key={index}
                className="h-full opacity-40 transition-opacity group-hover:opacity-60"
                style={{
                  position: "absolute",
                  left: `${startPercent}%`,
                  width: `${widthPercent}%`,
                  backgroundColor: color,
                }}
              />
            );
          })}
        </div>

        {/* Progress Fill */}
        <div className="absolute inset-0 flex gap-0.5">
          {chapters.map((chapter, index) => {
            const startPercent = (chapter.start / duration) * 100;
            const endPercent = (chapter.end / duration) * 100;
            const widthPercent = endPercent - startPercent;
            const color = CHAPTER_COLORS[index % CHAPTER_COLORS.length];

            // Calculate how much of this chapter is filled
            let fillPercent = 0;
            if (progressPercent >= endPercent) {
              fillPercent = 100;
            } else if (progressPercent > startPercent) {
              fillPercent =
                ((progressPercent - startPercent) / widthPercent) * 100;
            }

            return (
              <div
                key={index}
                className="h-full overflow-hidden"
                style={{
                  position: "absolute",
                  left: `${startPercent}%`,
                  width: `${widthPercent}%`,
                }}
              >
                <div
                  className="h-full transition-all duration-100"
                  style={{
                    width: `${fillPercent}%`,
                    backgroundColor: color,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Hover indicator line */}
        {hoverPosition !== null && (
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-player-foreground/50 pointer-events-none"
            style={{ left: `${hoverPosition}%` }}
          />
        )}
      </div>

      {/* Progress dot */}
      <div
        className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-player-foreground rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{ left: `calc(${progressPercent}% - 6px)` }}
      />
    </div>
  );
}
