import type { TimelineEvent } from "../../data/days";
import type { RsvpStatus, Rsvp } from "../../hooks/useRsvps";
import { TYPE_COLORS, TYPE_LABELS } from "../../lib/constants";
import { RsvpDots } from "./RsvpDots";

interface TimelineItemProps {
  item: TimelineEvent;
  rsvps: Rsvp[];
  myStatus: RsvpStatus | null;
  onVote: (status: RsvpStatus | null) => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export function TimelineItem({
  item,
  rsvps,
  myStatus,
  onVote,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
}: TimelineItemProps) {
  const color = TYPE_COLORS[item.type];

  return (
    <div className="flex gap-3.5 py-2.5 border-b border-border last:border-b-0 group">
      <div className="w-17 shrink-0 text-[11px] text-muted-2 pt-0.5 font-sans flex flex-col items-center gap-1">
        <span>{item.time}</span>
        <div
          className="flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => e.stopPropagation()}
        >
          {canMoveUp && (
            <button
              onClick={onMoveUp}
              className="w-5 h-5 rounded bg-surface-2 border border-border text-muted text-[10px] flex items-center justify-center cursor-pointer hover:text-accent hover:border-accent transition-colors"
            >
              ↑
            </button>
          )}
          {canMoveDown && (
            <button
              onClick={onMoveDown}
              className="w-5 h-5 rounded bg-surface-2 border border-border text-muted text-[10px] flex items-center justify-center cursor-pointer hover:text-accent hover:border-accent transition-colors"
            >
              ↓
            </button>
          )}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <span
          className="inline-block text-[9px] tracking-[1.5px] px-1.5 py-0.5 rounded-sm font-semibold font-sans mb-1"
          style={{ background: `${color}18`, color }}
        >
          {TYPE_LABELS[item.type]}
        </span>
        <div className="text-[13.5px] font-semibold text-text mb-0.5 font-sans">
          {item.event}
        </div>
        <div className="text-xs text-muted leading-relaxed font-sans">
          {item.detail}
        </div>
        <RsvpDots rsvps={rsvps} myStatus={myStatus} onVote={onVote} />
      </div>
    </div>
  );
}
