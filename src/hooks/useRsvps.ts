import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { Person } from "../data/costs";

export type RsvpStatus = "in" | "maybe" | "skip";

export interface Rsvp {
  id: string;
  day_index: number;
  event_index: number;
  user_name: string;
  status: RsvpStatus;
  updated_at: string;
}

function rsvpKey(dayIndex: number, eventIndex: number, userName: string) {
  return `${dayIndex}-${eventIndex}-${userName}`;
}

export function useRsvps(identity: Person) {
  const [rsvps, setRsvps] = useState<Map<string, Rsvp>>(new Map());

  useEffect(() => {
    supabase
      .from("event_rsvps")
      .select("*")
      .then(({ data }) => {
        if (data) {
          setRsvps(
            new Map(
              data.map((r) => [
                rsvpKey(r.day_index, r.event_index, r.user_name),
                r,
              ]),
            ),
          );
        }
      });

    const channel = supabase
      .channel("rsvp-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "event_rsvps" },
        (payload) => {
          setRsvps((prev) => {
            const next = new Map(prev);
            if (payload.eventType === "DELETE") {
              const old = payload.old as Rsvp;
              next.delete(rsvpKey(old.day_index, old.event_index, old.user_name));
            } else {
              const row = payload.new as Rsvp;
              next.set(
                rsvpKey(row.day_index, row.event_index, row.user_name),
                row,
              );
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

  const setRsvp = useCallback(
    async (
      dayIndex: number,
      eventIndex: number,
      status: RsvpStatus | null,
    ) => {
      if (status === null) {
        await supabase
          .from("event_rsvps")
          .delete()
          .eq("day_index", dayIndex)
          .eq("event_index", eventIndex)
          .eq("user_name", identity);
      } else {
        await supabase.from("event_rsvps").upsert(
          {
            day_index: dayIndex,
            event_index: eventIndex,
            user_name: identity,
            status,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "day_index,event_index,user_name" },
        );
      }
    },
    [identity],
  );

  const getRsvpsForEvent = useCallback(
    (dayIndex: number, eventIndex: number) => {
      const result: Rsvp[] = [];
      for (const r of rsvps.values()) {
        if (r.day_index === dayIndex && r.event_index === eventIndex) {
          result.push(r);
        }
      }
      return result;
    },
    [rsvps],
  );

  const getMyRsvp = useCallback(
    (dayIndex: number, eventIndex: number): RsvpStatus | null => {
      const r = rsvps.get(rsvpKey(dayIndex, eventIndex, identity));
      return r?.status ?? null;
    },
    [rsvps, identity],
  );

  return { rsvps, setRsvp, getRsvpsForEvent, getMyRsvp };
}
