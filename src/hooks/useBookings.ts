import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { Person } from "../data/costs";

export interface BookingState {
  item_index: number;
  completed: boolean;
  completed_by: string | null;
  updated_at: string;
}

export function useBookings(identity: Person) {
  const [bookings, setBookings] = useState<Map<number, BookingState>>(
    new Map(),
  );

  useEffect(() => {
    supabase
      .from("booking_states")
      .select("*")
      .then(({ data }) => {
        if (data) {
          setBookings(new Map(data.map((b) => [b.item_index, b])));
        }
      });

    const channel = supabase
      .channel("booking-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "booking_states" },
        (payload) => {
          setBookings((prev) => {
            const next = new Map(prev);
            if (payload.eventType === "DELETE") {
              next.delete(
                (payload.old as BookingState).item_index,
              );
            } else {
              const row = payload.new as BookingState;
              next.set(row.item_index, row);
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

  const toggleBooking = useCallback(
    async (index: number, currentCompleted: boolean) => {
      const newCompleted = !currentCompleted;
      await supabase.from("booking_states").upsert({
        item_index: index,
        completed: newCompleted,
        completed_by: newCompleted ? identity : null,
        updated_at: new Date().toISOString(),
      });
    },
    [identity],
  );

  return { bookings, toggleBooking };
}
