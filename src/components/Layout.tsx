import type { ReactNode } from "react";
import type { TabId } from "../lib/constants";
import type { Person } from "../data/costs";
import { USER_COLORS } from "../lib/constants";

interface LayoutProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  identity: Person;
  onChangeIdentity: () => void;
  children: ReactNode;
}

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: "schedule", label: "Schedule", icon: "📅" },
  { id: "bookings", label: "Bookings", icon: "✅" },
  { id: "costs", label: "Costs", icon: "💰" },
  { id: "notes", label: "Notes", icon: "📝" },
  { id: "whatsapp", label: "WhatsApp", icon: "💬" },
];

export function Layout({
  activeTab,
  onTabChange,
  identity,
  onChangeIdentity,
  children,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-bg text-text font-serif">
      {/* Header */}
      <div className="px-5 pt-9 pb-2 text-center relative">
        {/* Identity Badge */}
        <button
          onClick={onChangeIdentity}
          className="absolute top-4 right-4 flex items-center gap-2 bg-surface border border-border rounded-full px-3 py-1.5 cursor-pointer transition-colors hover:border-accent"
          title="Switch user"
        >
          <span
            className="w-6 h-6 rounded-full flex items-center justify-center text-bg font-bold text-[10px] font-sans"
            style={{ background: USER_COLORS[identity] }}
          >
            {identity[0]}
          </span>
          <span className="font-sans text-xs text-muted">{identity}</span>
        </button>

        <div className="font-sans text-[10px] tracking-[4px] text-muted-2 uppercase mb-2">
          April 21–28, 2026 · Ubud, Bali
        </div>
        <h1 className="text-[clamp(32px,7vw,52px)] font-normal leading-tight mb-1.5 font-serif">
          Bali <em className="italic text-accent">Trip Planner</em>
        </h1>
        <div className="font-sans text-[13px] text-muted mb-0.5">
          Jack · Kaylyn · Julia · Thor · Lucas
        </div>
        <div className="font-sans text-[11px] text-muted-3">
          Villa HMEWNZRWRW · BaliSuperHost
        </div>
      </div>

      {/* Content */}
      <div className="px-3.5 pb-24 max-w-[680px] mx-auto mt-4">{children}</div>

      {/* Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-bg/95 backdrop-blur-md border-t border-border z-50 pb-[env(safe-area-inset-bottom)]">
        <div className="flex justify-around max-w-[680px] mx-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 px-1 border-none bg-transparent cursor-pointer transition-colors ${
                activeTab === tab.id ? "text-accent" : "text-muted-2"
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="text-[10px] font-sans tracking-wider uppercase font-medium">
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
