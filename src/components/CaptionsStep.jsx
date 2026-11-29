import { formatTime } from '../lib/captions';
import CaptionRow from './CaptionRow';
import StatusBanner from './StatusBanner';
import StepCard from './StepCard';
import Waveform from './Waveform';

export default function CaptionsStep({
  captions,
  status,
  canGenerate,
  onGenerate,
  onDistributeEvenly,
  onDurationChange,
  onResetDuration,
  onClearCaptions,
  activeCaptionId,
  isPlaying,
  onDelete,
  onMoveUp,
  onMoveDown,
  waveformPeaks,
  currentTime,
  audioDuration,
  gap,
  startPad,
  endPad = startPad,
  tapState,
  onStartTap,
  onRecordTap,
  onCancelTap,
}) {
  const isTapping = Boolean(tapState && tapState.active);
  const captionsTotal =
    captions.length > 0
      ? captions.reduce((sum, c) => sum + c.duration, 0) +
        Math.max(0, captions.length - 1) * gap +
        startPad +
        endPad
      : 0;
  const durationDiff = audioDuration > 0 ? captionsTotal - audioDuration : 0;

  return (
    <StepCard number={4} title="Generate & fine-tune captions">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!canGenerate || isTapping}
          onClick={onGenerate}
          className="rounded-lg bg-gold-dark px-[18px] py-2.5 text-sm font-semibold text-white transition-opacity hover:bg-gold disabled:cursor-not-allowed disabled:opacity-40"
        >
          Generate captions
        </button>
        <button
          type="button"
          disabled={captions.length === 0 || isTapping}
          onClick={onDistributeEvenly}
          className="rounded-lg border border-line bg-card px-[18px] py-2.5 text-sm font-semibold text-ink hover:border-gold disabled:cursor-not-allowed disabled:opacity-40"
        >
          Distribute evenly
        </button>
        <button
          type="button"
          disabled={captions.length === 0 || isTapping}
          onClick={onClearCaptions}
          className="rounded-lg border border-line bg-card px-[18px] py-2.5 text-sm font-semibold text-ink-soft hover:border-danger hover:text-danger disabled:cursor-not-allowed disabled:opacity-40"
        >
          Clear captions
        </button>
        <button
          type="button"
          disabled={!canGenerate || isTapping}
          onClick={onStartTap}
          className="rounded-lg border border-dashed border-gold px-[18px] py-2.5 text-sm font-semibold text-gold-dark hover:bg-gold-tint disabled:cursor-not-allowed disabled:opacity-40"
        >
          Tap along
        </button>
      </div>

      {isTapping && (
        <div className="mt-3.5 flex flex-col items-center gap-3 rounded-lg border-2 border-gold bg-gold-tint p-5">
          <div className="text-sm font-semibold text-gold-dark">
            Tap at each caption boundary — {tapState.currentIndex + 1} of{' '}
            {tapState.chunks.length}
          </div>
          <div className="max-w-md text-center text-[13px] leading-relaxed text-ink">
            "{tapState.chunks[tapState.currentIndex]}"
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onRecordTap}
              className="rounded-xl bg-gold-dark px-8 py-4 text-lg font-bold text-white shadow-lg hover:bg-gold active:scale-95"
            >
              Tap
            </button>
            <button
              type="button"
              onClick={onCancelTap}
              className="rounded-xl border border-line bg-card px-5 py-4 text-sm font-semibold text-ink-soft hover:text-ink"
            >
              Cancel
            </button>
          </div>
          <div className="text-[11px] text-ink-soft">Or press Space to tap</div>
        </div>
      )}

      <StatusBanner status={status} />

      {waveformPeaks.length > 0 && audioDuration > 0 && (
        <Waveform
          peaks={waveformPeaks}
          currentTime={currentTime}
          duration={audioDuration}
          captions={captions}
          gap={gap}
          startPad={startPad}
        />
      )}

      {captions.length > 0 ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-paper px-3 py-1.5 text-xs tabular-nums">
          <span className="text-ink-soft">
            Captions total:{' '}
            <strong className="font-semibold text-ink">
              {formatTime(captionsTotal)}
            </strong>{' '}
            ({captionsTotal.toFixed(1)}s)
          </span>
          {audioDuration > 0 ? (
            Math.abs(durationDiff) <= 1.5 ? (
              <span className="text-ink-soft">
                Synced with audio ({formatTime(audioDuration)})
              </span>
            ) : durationDiff > 0 ? (
              <span className="font-semibold text-gold-dark">
                +{durationDiff.toFixed(1)}s past audio (
                {formatTime(audioDuration)})
              </span>
            ) : (
              <span className="font-semibold text-gold-dark">
                {Math.abs(durationDiff).toFixed(1)}s shorter than audio (
                {formatTime(audioDuration)})
              </span>
            )
          ) : null}
        </div>
      ) : null}

      <div className="mt-2.5 max-h-96 overflow-y-auto pr-1">
        {captions.map((caption, i) => (
          <CaptionRow
            key={caption.id}
            caption={caption}
            isActive={caption.id === activeCaptionId}
            isPlaying={isPlaying}
            isFirst={i === 0}
            isLast={i === captions.length - 1}
            onDurationChange={onDurationChange}
            onResetDuration={onResetDuration}
            onDelete={onDelete}
            onMoveUp={onMoveUp}
            onMoveDown={onMoveDown}
          />
        ))}
      </div>
    </StepCard>
  );
}
