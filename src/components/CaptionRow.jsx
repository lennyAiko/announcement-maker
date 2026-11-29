import { useEffect, useRef, useState } from 'react';

const MIN_DURATION = 0.2;
const DEFAULT_SLIDER_MAX = 12;
const STEP_DELTA = 0.5;
const QUICK_PRESETS = [2, 3, 5, 8];

function roundDuration(value) {
  return Math.round(Math.max(MIN_DURATION, value) * 10) / 10;
}

export default function CaptionRow({
  caption,
  isActive,
  isPlaying,
  isFirst,
  isLast,
  onDurationChange,
  onResetDuration,
  onDelete,
  onMoveUp,
  onMoveDown,
}) {
  const rowRef = useRef(null);
  const [dragMax, setDragMax] = useState(null);

  useEffect(() => {
    if (isActive && isPlaying && rowRef.current) {
      rowRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isActive, isPlaying]);

  const defaultDuration = caption.defaultDuration ?? caption.duration;
  const isModified = Math.abs(caption.duration - defaultDuration) >= 0.05;
  const computedMax = Math.max(
    DEFAULT_SLIDER_MAX,
    Math.ceil(defaultDuration + 3),
    Math.ceil(caption.duration),
  );
  const sliderMax = dragMax ?? computedMax;

  const handleStep = (delta) => {
    onDurationChange(caption.id, roundDuration(caption.duration + delta));
  };

  return (
    <div
      ref={rowRef}
      className={`border-b border-line py-2.5 last:border-b-0 transition-colors ${
        isActive
          ? 'rounded-md border-l-[3px] border-l-gold bg-gold-tint/50 px-2.5'
          : 'px-1'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="text-[13px] leading-snug text-ink">{caption.text}</div>
        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => onMoveUp(caption.id)}
            title="Move up"
            aria-label="Move caption up"
            className="cursor-pointer rounded px-1.5 py-0.5 text-[11px] text-ink-soft hover:bg-line hover:text-ink disabled:cursor-default disabled:opacity-30"
          >
            &#8593;
          </button>
          <button
            type="button"
            disabled={isLast}
            onClick={() => onMoveDown(caption.id)}
            title="Move down"
            aria-label="Move caption down"
            className="cursor-pointer rounded px-1.5 py-0.5 text-[11px] text-ink-soft hover:bg-line hover:text-ink disabled:cursor-default disabled:opacity-30"
          >
            &#8595;
          </button>
          <button
            type="button"
            onClick={() => onDelete(caption.id)}
            title="Delete"
            aria-label="Delete caption"
            className="cursor-pointer rounded px-1.5 py-0.5 text-[11px] text-ink-soft hover:bg-danger/10 hover:text-danger"
          >
            &#10005;
          </button>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <div className="flex min-w-[200px] flex-1 items-center gap-1.5">
          <button
            type="button"
            disabled={caption.duration <= MIN_DURATION}
            onClick={() => handleStep(-STEP_DELTA)}
            title="Subtract 0.5 seconds"
            aria-label="Subtract 0.5 seconds"
            className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded border border-line bg-card text-xs font-semibold text-ink-soft hover:border-gold hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
          >
            &minus;
          </button>
          <input
            type="range"
            min={MIN_DURATION}
            max={sliderMax}
            step="0.1"
            value={caption.duration}
            aria-label={`Duration in seconds for: ${caption.text}`}
            onPointerDown={() => setDragMax(computedMax)}
            onPointerUp={() => setDragMax(null)}
            onPointerCancel={() => setDragMax(null)}
            onBlur={() => setDragMax(null)}
            onChange={(e) =>
              onDurationChange(
                caption.id,
                roundDuration(parseFloat(e.target.value)),
              )
            }
            className="h-1.5 flex-1 cursor-pointer accent-gold-dark"
          />
          <button
            type="button"
            onClick={() => handleStep(STEP_DELTA)}
            title="Add 0.5 seconds"
            aria-label="Add 0.5 seconds"
            className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded border border-line bg-card text-xs font-semibold text-ink-soft hover:border-gold hover:text-ink"
          >
            +
          </button>
          <span
            className={`min-w-[40px] text-right text-xs font-semibold tabular-nums ${
              isModified ? 'text-gold-dark' : 'text-ink'
            }`}
          >
            {caption.duration.toFixed(1)}s
          </span>
        </div>

        <div className="flex items-center gap-1">
          {QUICK_PRESETS.map((preset) => {
            const isSelected = Math.abs(caption.duration - preset) < 0.05;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onDurationChange(caption.id, preset)}
                className={`cursor-pointer rounded border px-1.5 py-0.5 text-[10px] font-medium tabular-nums transition-colors ${
                  isSelected
                    ? 'border-gold bg-gold-tint font-semibold text-gold-dark'
                    : 'border-line bg-card text-ink-soft hover:border-gold hover:text-ink'
                }`}
              >
                {preset}s
              </button>
            );
          })}
          <button
            type="button"
            disabled={!isModified}
            onClick={() => onResetDuration(caption.id)}
            title={`Reset to ${defaultDuration.toFixed(1)}s`}
            className="cursor-pointer rounded border border-line bg-card px-1.5 py-0.5 text-[10px] text-ink-soft hover:border-gold hover:text-ink disabled:cursor-default disabled:opacity-35"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
