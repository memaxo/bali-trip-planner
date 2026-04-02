import { PEOPLE } from "../data/costs";
import type { Person } from "../data/costs";
import { USER_COLORS } from "../lib/constants";

interface IdentityPickerProps {
  onSelect: (name: Person) => void;
}

export function IdentityPicker({ onSelect }: IdentityPickerProps) {
  return (
    <div className="fixed inset-0 z-[100] bg-bg flex items-center justify-center">
      <div className="text-center px-6 max-w-sm w-full">
        <div className="font-sans text-[10px] tracking-[4px] text-muted-2 uppercase mb-3">
          April 21–28, 2026 · Ubud, Bali
        </div>
        <h1 className="text-4xl font-serif mb-2">
          Bali <em className="italic text-accent">Trip Planner</em>
        </h1>
        <p className="font-sans text-sm text-muted mb-8">
          Who are you?
        </p>
        <div className="flex flex-col gap-3">
          {PEOPLE.map((name) => (
            <button
              key={name}
              onClick={() => onSelect(name)}
              className="w-full py-4 px-6 rounded-xl border border-border bg-surface text-text font-sans text-lg font-medium transition-all hover:border-accent hover:bg-surface-2 cursor-pointer flex items-center gap-4 active:scale-[0.98]"
            >
              <span
                className="w-10 h-10 rounded-full flex items-center justify-center text-bg font-bold text-sm shrink-0"
                style={{ background: USER_COLORS[name] }}
              >
                {name[0]}
              </span>
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
