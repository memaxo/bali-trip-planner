import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";

export interface CostToggle {
  item_id: string;
  enabled: boolean;
  updated_at: string;
}

export function useCosts() {
  const [costToggles, setCostToggles] = useState<Map<string, CostToggle>>(
    new Map(),
  );

  useEffect(() => {
    supabase
      .from("cost_toggles")
      .select("*")
      .then(({ data }) => {
        if (data) {
          setCostToggles(new Map(data.map((c) => [c.item_id, c])));
        }
      });

    const channel = supabase
      .channel("cost-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "cost_toggles" },
        (payload) => {
          setCostToggles((prev) => {
            const next = new Map(prev);
            if (payload.eventType === "DELETE") {
              next.delete((payload.old as CostToggle).item_id);
            } else {
              const row = payload.new as CostToggle;
              next.set(row.item_id, row);
            }
            return next;
          });
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const toggleCost = useCallback(async (itemId: string, currentEnabled: boolean) => {
    await supabase.from("cost_toggles").upsert({
      item_id: itemId,
      enabled: !currentEnabled,
      updated_at: new Date().toISOString(),
    });
  }, []);

  return { costToggles, toggleCost };
}
