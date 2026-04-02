import type { Person } from "../data/costs";
import { USER_COLORS } from "../lib/constants";

interface PresenceBarProps {
  onlineUsers: Person[];
}

export function PresenceBar({ onlineUsers }: PresenceBarProps) {
  if (onlineUsers.length === 0) return null;

  return (
    <div className="flex items-center gap-1.5 justify-center mb-3">
      <span className="font-sans text-[10px] text-muted-3 mr-1">Online:</span>
      {onlineUsers.map((user) => (
        <span
          key={user}
          className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-bg font-sans ring-2 ring-bg"
          style={{ background: USER_COLORS[user] }}
          title={`${user} is online`}
        >
          {user[0]}
        </span>
      ))}
    </div>
  );
}
