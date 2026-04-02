import type { Rsvp, RsvpStatus } from "../../hooks/useRsvps";
import { USER_COLORS } from "../../lib/constants";
import type { Person } from "../../data/costs";

interface RsvpDotsProps {
  rsvps: Rsvp[];
  myStatus: RsvpStatus | null;
  onVote: (status: RsvpStatus | null) => void;
}

const STATUS_LABELS: Record<RsvpStatus, string> = {
  in: "✓",
  maybe: "?",
  skip: "✗",
};

const STATUS_LABEL_TEXT: Record<RsvpStatus, string> = {
  in: "In",
  maybe: "Maybe",
  skip: "Skip",
};

export function RsvpDots({ rsvps, myStatus, onVote }: RsvpDotsProps) {
  const inCount = rsvps.filter((r) => r.status === "in").length;
  const maybeCount = rsvps.filter((r) => r.status === "maybe").length;

  return (
    <div
      className="flex items-center gap-2 mt-2"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Vote buttons */}
      <div className="flex gap-1">
        {(["in", "maybe", "skip"] as const).map((status) => (
          <button
            key={status}
            onClick={() => onVote(myStatus === status ? null : status)}
            className={`font-sans text-[10px] px-2 py-1 rounded-md border cursor-pointer transition-all ${
              myStatus === status
                ? status === "in"
                  ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                  : status === "maybe"
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-400"
                    : "bg-red-500/20 border-red-500/50 text-red-400"
                : "bg-transparent border-border text-muted-3 hover:border-muted-2"
            }`}
          >
            {STATUS_LABEL_TEXT[status]}
          </button>
        ))}
      </div>

      {/* Avatar dots for who's in */}
      {rsvps.length > 0 && (
        <div className="flex items-center gap-0.5 ml-1">
          {rsvps.map((r) => (
            <span
              key={r.user_name}
              className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold text-bg font-sans"
              style={{
                background:
                  USER_COLORS[r.user_name as Person] ?? "var(--color-muted)",
              }}
              title={`${r.user_name}: ${STATUS_LABELS[r.status]}`}
            >
              {STATUS_LABELS[r.status]}
            </span>
          ))}
          {inCount > 0 && (
            <span className="font-sans text-[10px] text-emerald-400 ml-1">
              {inCount} in
            </span>
          )}
          {maybeCount > 0 && (
            <span className="font-sans text-[10px] text-amber-400 ml-1">
              {maybeCount} ?
            </span>
          )}
        </div>
      )}
    </div>
  );
}
