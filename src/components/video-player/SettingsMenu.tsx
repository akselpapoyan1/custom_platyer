import { useState, useRef, useEffect } from "react";
import { Settings } from "lucide-react";
import type { QualityLevel } from "@/hooks/useVideoPlayer";

interface SettingsMenuProps {
  qualityLevels: QualityLevel[];
  currentQuality: number;
  onQualityChange: (level: number) => void;
}

export function SettingsMenu({
  qualityLevels,
  currentQuality,
  onQualityChange,
}: SettingsMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  // Sort quality levels by resolution (highest first)
  const sortedLevels = [...qualityLevels].sort((a, b) => b.height - a.height);

  const getCurrentLabel = () => {
    if (currentQuality === -1) return "Auto";
    const level = qualityLevels.find((l) => l.index === currentQuality);
    return level ? level.label : "Auto";
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg text-player-foreground hover:bg-player-hover transition-colors"
        aria-label="Settings"
      >
        <Settings size={20} className={isOpen ? "animate-spin-slow" : ""} />
      </button>

      {isOpen && (
        <div className="absolute bottom-full right-0 mb-2 bg-player-menu rounded-lg shadow-xl overflow-hidden min-w-36">
          <div className="px-3 py-2 text-xs text-player-foreground/60 uppercase tracking-wide border-b border-player-foreground/10">
            Quality
          </div>

          <div className="py-1">
            {/* Auto option */}
            <button
              onClick={() => {
                onQualityChange(-1);
                setIsOpen(false);
              }}
              className={`w-full px-3 py-2 text-left text-sm flex items-center justify-between hover:bg-player-hover transition-colors ${
                currentQuality === -1
                  ? "text-player-accent"
                  : "text-player-foreground"
              }`}
            >
              <span>Auto</span>
              {currentQuality === -1 && <span className="text-xs">✓</span>}
            </button>

            {/* Quality levels */}
            {sortedLevels.map((level) => (
              <button
                key={level.index}
                onClick={() => {
                  onQualityChange(level.index);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-sm flex items-center justify-between hover:bg-player-hover transition-colors ${
                  currentQuality === level.index
                    ? "text-player-accent"
                    : "text-player-foreground"
                }`}
              >
                <span>{level.label}</span>
                {currentQuality === level.index && (
                  <span className="text-xs">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
