import { DAYS } from "../../data/days";

interface DayPickerProps {
  activeDay: number;
  onSelect: (index: number) => void;
}

export function DayPicker({ activeDay, onSelect }: DayPickerProps) {
  return (
    <div className="sticky top-0 z-10 bg-bg/95 backdrop-blur-sm border-b border-border mb-4">
      <div className="flex overflow-x-auto gap-1 px-2 py-2 no-scrollbar">
        {DAYS.map((day, i) => (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(i);
            }}
            className={`shrink-0 px-3 py-2 rounded-lg text-center transition-all font-sans min-w-[64px] ${
              activeDay === i
                ? "bg-accent text-bg font-semibold"
                : "bg-surface text-muted hover:text-text hover:bg-surface-2"
            }`}
          >
            <div className="text-[10px] tracking-wider uppercase">
              {day.date.split(",")[0]}
            </div>
            <div className="text-lg">{day.emoji}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
