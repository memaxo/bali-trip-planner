import type { BookingAction } from "../../data/bookings";

interface BookingRowProps {
  booking: BookingAction;
  completed: boolean;
  completedBy?: string | null;
  onToggle: () => void;
}

export function BookingRow({
  booking,
  completed,
  completedBy,
  onToggle,
}: BookingRowProps) {
  return (
    <div
      className="flex items-start gap-3 px-4 py-3 border-b border-border transition-colors hover:bg-surface"
      style={{ opacity: completed ? 0.4 : 1 }}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className={`w-5 h-5 rounded-full border-2 shrink-0 mt-0.5 flex items-center justify-center transition-all text-[11px] cursor-pointer ${
          completed
            ? "bg-accent border-accent text-bg"
            : "border-muted-4 bg-transparent text-transparent"
        }`}
      >
        {completed ? "✓" : ""}
      </button>
      <div className="flex-1 min-w-0">
        <div
          className={`font-sans text-[13px] font-semibold text-text ${completed ? "line-through" : ""}`}
        >
          {booking.priority} {booking.item}
        </div>
        <div className="font-sans text-[11px] text-muted mt-0.5 leading-snug">
          {booking.detail}
        </div>
        {completed && completedBy && (
          <div className="font-sans text-[10px] text-accent mt-1">
            ✓ Done by {completedBy}
          </div>
        )}
      </div>
      <div className="font-sans text-[9px] text-muted-3 tracking-wider uppercase whitespace-nowrap pt-0.5">
        {booking.deadline}
      </div>
    </div>
  );
}
