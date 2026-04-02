import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { Person } from "../data/costs";

interface EventOrder {
  day_index: number;
  order_indices: number[];
  updated_by: string | null;
  updated_at: string;
}

export function useEventOrder(identity: Person) {
  const [orders, setOrders] = useState<Map<number, number[]>>(new Map());

  useEffect(() => {
    supabase
      .from("event_order")
      .select("*")
      .then(({ data }) => {
        if (data) {
          setOrders(
            new Map(data.map((o) => [o.day_index, o.order_indices])),
          );
        }
      });

    const channel = supabase
      .channel("event-order-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "event_order" },
        (payload) => {
          setOrders((prev) => {
            const next = new Map(prev);
            if (payload.eventType === "DELETE") {
              next.delete((payload.old as EventOrder).day_index);
            } else {
              const row = payload.new as EventOrder;
              next.set(row.day_index, row.order_indices);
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

  const getOrder = useCallback(
    (dayIndex: number, eventCount: number): number[] => {
      const stored = orders.get(dayIndex);
      if (stored && stored.length === eventCount) return stored;
      return Array.from({ length: eventCount }, (_, i) => i);
    },
    [orders],
  );

  const moveEvent = useCallback(
    async (dayIndex: number, currentOrder: number[], fromIdx: number, toIdx: number) => {
      const newOrder = [...currentOrder];
      const [moved] = newOrder.splice(fromIdx, 1);
      newOrder.splice(toIdx, 0, moved);
      setOrders((prev) => new Map(prev).set(dayIndex, newOrder));
      await supabase.from("event_order").upsert({
        day_index: dayIndex,
        order_indices: newOrder,
        updated_by: identity,
        updated_at: new Date().toISOString(),
      });
    },
    [identity],
  );

  return { getOrder, moveEvent };
}
