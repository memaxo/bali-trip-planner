import { useState, useRef, useEffect } from "react";
import { useNotes } from "../../hooks/useNotes";
import type { Person } from "../../data/costs";
import { DAYS } from "../../data/days";

const NOTE_IDS = [
  { id: "general", label: "General Notes", emoji: "📝" },
  ...DAYS.map((d, i) => ({
    id: `day-${i}`,
    label: `${d.emoji} ${d.date}`,
    emoji: d.emoji,
  })),
];

export function NotesTab({ identity }: { identity: Person }) {
  const { updateNote, getNote } = useNotes(identity);
  const [activeNote, setActiveNote] = useState("general");
  const [localContent, setLocalContent] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const note = getNote(activeNote);

  useEffect(() => {
    setLocalContent(note?.content ?? "");
  }, [note?.content, activeNote]);

  const handleChange = (value: string) => {
    setLocalContent(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      updateNote(activeNote, value);
    }, 500);
  };

  return (
    <div>
      <div className="font-sans text-sm text-accent mb-1.5 font-semibold">
        📝 Shared Notes
      </div>
      <div className="font-sans text-xs text-muted leading-relaxed mb-4">
        Write notes visible to everyone. Pick a day or use General Notes.
      </div>

      {/* Note picker */}
      <div className="flex overflow-x-auto gap-1.5 mb-4 no-scrollbar pb-1">
        {NOTE_IDS.map((n) => (
          <button
            key={n.id}
            onClick={() => setActiveNote(n.id)}
            className={`shrink-0 px-3 py-2 rounded-lg font-sans text-xs transition-all cursor-pointer whitespace-nowrap ${
              activeNote === n.id
                ? "bg-accent text-bg font-semibold"
                : "bg-surface border border-border text-muted hover:text-text"
            }`}
          >
            {n.label}
          </button>
        ))}
      </div>

      {/* Textarea */}
      <textarea
        value={localContent}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Start typing... everyone will see your changes in real-time."
        className="w-full min-h-[200px] bg-surface border border-border rounded-xl p-4 font-sans text-sm text-text resize-y focus:outline-none focus:border-accent transition-colors placeholder:text-muted-3"
      />

      {note?.updated_by && (
        <div className="font-sans text-[10px] text-muted-3 mt-2">
          Last edited by {note.updated_by}
        </div>
      )}
    </div>
  );
}
