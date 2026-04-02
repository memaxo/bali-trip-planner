import type { Day } from "../../data/days";
import type { RsvpStatus, Rsvp } from "../../hooks/useRsvps";
import { TimelineItem } from "./TimelineItem";

interface DayCardProps {
  day: Day;
  dayIndex: number;
  expanded: boolean;
  onToggle: () => void;
  getRsvpsForEvent: (dayIndex: number, eventIndex: number) => Rsvp[];
  getMyRsvp: (dayIndex: number, eventIndex: number) => RsvpStatus | null;
  onVote: (dayIndex: number, eventIndex: number, status: RsvpStatus | null) => void;
  eventOrder: number[];
  onMoveEvent: (fromIdx: number, toIdx: number) => void;
}

export function DayCard({
  day,
  dayIndex,
  expanded,
  onToggle,
  getRsvpsForEvent,
  getMyRsvp,
  onVote,
  eventOrder,
  onMoveEvent,
}: DayCardProps) {
  const orderedTimeline = eventOrder.map((idx) => ({
    item: day.timeline[idx],
    originalIndex: idx,
  }));

  return (
    <div
      className="border border-border rounded-xl mb-2.5 overflow-hidden transition-all cursor-pointer hover:border-border-2"
      onClick={onToggle}
    >
      <div
        className="px-4.5 py-3.5 flex justify-between items-center transition-colors"
        style={{ background: expanded ? "#0F0F0F" : "transparent" }}
      >
        <div className="flex items-center gap-3">
          <span className="text-[26px]">{day.emoji}</span>
          <div>
            <div className="font-sans text-[10px] text-muted tracking-[1.5px] uppercase">
              {day.date}
            </div>
            <div className="text-xl font-serif">{day.title}</div>
            {day.subtitle && (
              <div className="font-sans text-[11px] text-muted-2 mt-0.5">
                {day.subtitle}
              </div>
            )}
          </div>
        </div>
        <span
          className="text-muted-3 text-lg transition-transform duration-300"
          style={{
            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          ▾
        </span>
      </div>

      {expanded && (
        <div className="px-4.5 pb-4.5">
          {orderedTimeline.map(({ item, originalIndex }, displayIdx) => (
            <TimelineItem
              key={originalIndex}
              item={item}
              rsvps={getRsvpsForEvent(dayIndex, originalIndex)}
              myStatus={getMyRsvp(dayIndex, originalIndex)}
              onVote={(status) => onVote(dayIndex, originalIndex, status)}
              canMoveUp={displayIdx > 0}
              canMoveDown={displayIdx < orderedTimeline.length - 1}
              onMoveUp={() => onMoveEvent(displayIdx, displayIdx - 1)}
              onMoveDown={() => onMoveEvent(displayIdx, displayIdx + 1)}
            />
          ))}
          {day.notes && (
            <div className="mt-3.5 px-4 py-3 bg-[#0D1117] rounded-lg font-sans text-xs text-accent leading-relaxed border-l-3 border-accent">
              💡 {day.notes}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
