import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { Person } from "../data/costs";

export interface SharedNote {
  id: string;
  content: string;
  updated_by: string | null;
  updated_at: string;
}

export function useNotes(identity: Person) {
  const [notes, setNotes] = useState<Map<string, SharedNote>>(new Map());

  useEffect(() => {
    supabase
      .from("shared_notes")
      .select("*")
      .then(({ data }) => {
        if (data) {
          setNotes(new Map(data.map((n) => [n.id, n])));
        }
      });

    const channel = supabase
      .channel("notes-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "shared_notes" },
        (payload) => {
          setNotes((prev) => {
            const next = new Map(prev);
            if (payload.eventType === "DELETE") {
              next.delete((payload.old as SharedNote).id);
            } else {
              const row = payload.new as SharedNote;
              next.set(row.id, row);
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

  const updateNote = useCallback(
    async (noteId: string, content: string) => {
      await supabase.from("shared_notes").upsert({
        id: noteId,
        content,
        updated_by: identity,
        updated_at: new Date().toISOString(),
      });
    },
    [identity],
  );

  const getNote = useCallback(
    (noteId: string) => notes.get(noteId) ?? null,
    [notes],
  );

  return { notes, updateNote, getNote };
}
