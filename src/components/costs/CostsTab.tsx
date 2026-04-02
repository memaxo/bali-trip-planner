import { useState } from "react";
import { COST_ITEMS, PEOPLE, IDR_TO_USD } from "../../data/costs";
import { DAYS, DAY_LABELS } from "../../data/days";
import { CostItemRow } from "./CostItem";
import { useCosts } from "../../hooks/useCosts";

export function CostsTab() {
  const { costToggles, toggleCost } = useCosts();
  const [currency, setCurrency] = useState<"USD" | "IDR">("USD");

  const isEnabled = (id: string) => {
    const toggle = costToggles.get(id);
    return toggle ? toggle.enabled : true;
  };

  const fmtCur = (idr: number) => {
    if (currency === "IDR") return `Rp ${Math.round(idr).toLocaleString()}`;
    return `$${Math.round(idr / IDR_TO_USD).toLocaleString()}`;
  };

  const personTotals = PEOPLE.map((person) => {
    const total = COST_ITEMS.reduce((sum, item) => {
      if (!isEnabled(item.id) || !item.participants.includes(person))
        return sum;
      return (
        sum +
        (item.perPerson
          ? item.costIDR
          : item.costIDR / item.participants.length)
      );
    }, 0);
    return { person, total };
  });

  const groupTotal = COST_ITEMS.reduce((sum, item) => {
    if (!isEnabled(item.id)) return sum;
    return (
      sum +
      (item.perPerson ? item.costIDR * item.participants.length : item.costIDR)
    );
  }, 0);

  const activeCount = COST_ITEMS.filter((i) => isEnabled(i.id)).length;

  const setAllEnabled = async (enabled: boolean) => {
    for (const item of COST_ITEMS) {
      if (isEnabled(item.id) !== enabled) {
        await toggleCost(item.id, !enabled);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div className="font-sans text-xs text-muted-2">
          Toggle activities to adjust the split
        </div>
        <div className="flex rounded-md overflow-hidden border border-border-2">
          {(["USD", "IDR"] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              className={`font-sans text-[11px] font-semibold px-3.5 py-1.5 border-none cursor-pointer tracking-wider transition-all ${
                currency === c
                  ? "bg-accent text-bg"
                  : "bg-surface-2 text-muted-2"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#0D1117] border border-border rounded-xl p-5 mb-4">
        <div className="font-sans text-[10px] tracking-[2px] text-muted-2 uppercase mb-2">
          Group Total
        </div>
        <div className="text-[32px] text-accent font-serif">
          {fmtCur(groupTotal)}
        </div>
        <div className="font-sans text-[11px] text-muted-3 mt-1">
          {activeCount} of {COST_ITEMS.length} activities selected
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(110px,1fr))] gap-2 mb-6">
        {personTotals.map(({ person, total }) => (
          <div
            key={person}
            className="bg-surface-2 border border-border rounded-xl px-3 py-3.5 text-center"
          >
            <div className="font-sans text-[11px] text-muted mb-1.5">
              {person}
            </div>
            <div className="font-sans text-lg font-semibold text-text">
              {fmtCur(total)}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setAllEnabled(true)}
          className="font-sans text-[11px] text-accent bg-transparent border-none cursor-pointer underline"
        >
          Select All
        </button>
        <button
          onClick={() => setAllEnabled(false)}
          className="font-sans text-[11px] text-muted-2 bg-transparent border-none cursor-pointer underline"
        >
          Deselect All
        </button>
      </div>

      {DAY_LABELS.map((label, dayIdx) => {
        const items = COST_ITEMS.filter((i) => i.day === dayIdx);
        if (items.length === 0) return null;
        const dayEnabled = items.every((i) => isEnabled(i.id));
        const dayTotal = items.reduce((sum, item) => {
          if (!isEnabled(item.id)) return sum;
          return (
            sum +
            (item.perPerson
              ? item.costIDR * item.participants.length
              : item.costIDR)
          );
        }, 0);
        return (
          <div key={dayIdx} className="mb-4">
            <div
              onClick={() => {
                for (const i of items) {
                  if (isEnabled(i.id) === dayEnabled) {
                    toggleCost(i.id, dayEnabled);
                  }
                }
              }}
              className="flex justify-between items-center py-2.5 border-b border-border mb-1 cursor-pointer"
            >
              <div className="font-sans text-[11px] font-semibold text-muted tracking-wider uppercase">
                {DAYS[dayIdx]?.emoji} {label}
              </div>
              <div
                className={`font-sans text-xs font-semibold ${dayTotal > 0 ? "text-accent" : "text-muted-4"}`}
              >
                {fmtCur(dayTotal)}
              </div>
            </div>
            {items.map((item) => (
              <CostItemRow
                key={item.id}
                item={item}
                enabled={isEnabled(item.id)}
                onToggle={() => toggleCost(item.id, isEnabled(item.id))}
                formatCurrency={fmtCur}
              />
            ))}
          </div>
        );
      })}

      <div className="mt-2 px-4 py-3 bg-[#0D1117] rounded-lg font-sans text-xs text-accent leading-relaxed border-l-3 border-accent">
        💡 <strong>Not included:</strong> Villa accommodation, flights,
        restaurant meals in Canggu (Day 4), Finn's Beach Club, Muay Thai class,
        Black Sand Brewery, Atlas Beach Fest / birthday dinner, Ulu Cliffhouse
        lunch, drinks, souvenirs, and tips. Budget extra for those. Exchange rate
        used: IDR 16,000 = $1 USD.
      </div>
    </div>
  );
}
