import { useState } from "react";
import { DAYS } from "../../data/days";
import type { Person } from "../../data/costs";
import { useRsvps } from "../../hooks/useRsvps";
import { useEventOrder } from "../../hooks/useEventOrder";
import { DayPicker } from "./DayPicker";
import { DayCard } from "./DayCard";

export function ScheduleTab({ identity }: { identity: Person }) {
  const [expandedDay, setExpandedDay] = useState(0);
  const { setRsvp, getRsvpsForEvent, getMyRsvp } = useRsvps(identity);
  const { getOrder, moveEvent } = useEventOrder(identity);

  return (
    <div>
      <DayPicker
        activeDay={expandedDay}
        onSelect={(i) => setExpandedDay(expandedDay === i ? -1 : i)}
      />
      {DAYS.map((day, i) => {
        const order = getOrder(i, day.timeline.length);
        return (
          <DayCard
            key={i}
            day={day}
            dayIndex={i}
            expanded={expandedDay === i}
            onToggle={() => setExpandedDay(expandedDay === i ? -1 : i)}
            getRsvpsForEvent={getRsvpsForEvent}
            getMyRsvp={getMyRsvp}
            onVote={(dayIdx, evtIdx, status) =>
              setRsvp(dayIdx, evtIdx, status)
            }
            eventOrder={order}
            onMoveEvent={(fromIdx, toIdx) => moveEvent(i, order, fromIdx, toIdx)}
          />
        );
      })}
    </div>
  );
}
