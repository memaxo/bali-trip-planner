import type { CostItem as CostItemType } from "../../data/costs";

interface CostItemProps {
  item: CostItemType;
  enabled: boolean;
  onToggle: () => void;
  formatCurrency: (idr: number) => string;
}

export function CostItemRow({
  item,
  enabled,
  onToggle,
  formatCurrency,
}: CostItemProps) {
  const perPerson = item.perPerson
    ? item.costIDR
    : item.costIDR / item.participants.length;
  const itemTotal = item.perPerson
    ? item.costIDR * item.participants.length
    : item.costIDR;

  return (
    <div
      className="flex items-start gap-3 px-3 py-2 border-b border-border transition-colors hover:bg-surface"
      style={{ opacity: enabled ? 1 : 0.35 }}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className={`w-5 h-5 rounded-full border-2 shrink-0 mt-0.5 flex items-center justify-center transition-all text-[11px] cursor-pointer ${
          enabled
            ? "bg-accent border-accent text-bg"
            : "border-muted-4 bg-transparent text-transparent"
        }`}
      >
        {enabled ? "✓" : ""}
      </button>
      <div className="flex-1 min-w-0">
        <div
          className={`font-sans text-[13px] font-medium text-text ${!enabled ? "line-through" : ""}`}
        >
          {item.name}
        </div>
        <div className="font-sans text-[10px] text-muted-2 mt-0.5">
          {item.participants.length === 1
            ? item.participants[0]
            : `${item.participants.length} people`}
          {!item.perPerson && " · shared cost"}
        </div>
      </div>
      <div className="text-right shrink-0">
        <div
          className={`font-sans text-[13px] font-semibold ${enabled ? "text-accent" : "text-muted-2"}`}
        >
          {formatCurrency(perPerson)}
          <span className="text-[9px] text-muted-2 font-normal">/pp</span>
        </div>
        <div className="font-sans text-[10px] text-muted-3">
          {formatCurrency(itemTotal)} total
        </div>
      </div>
    </div>
  );
}
