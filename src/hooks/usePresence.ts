import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { Person } from "../data/costs";

interface PresencePayload {
  user_name: Person;
  online_at: string;
}

export function usePresence(identity: Person) {
  const [onlineUsers, setOnlineUsers] = useState<Person[]>([]);

  useEffect(() => {
    const channel = supabase.channel("online-users");

    channel
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState<PresencePayload>();
        const users = new Set<Person>();
        for (const presences of Object.values(state)) {
          for (const p of presences) {
            users.add(p.user_name);
          }
        }
        setOnlineUsers([...users]);
      })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel.track({
            user_name: identity,
            online_at: new Date().toISOString(),
          });
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [identity]);

  return onlineUsers;
}
