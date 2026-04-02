import { BOOKING_ACTIONS } from "../../data/bookings";
import { useBookings } from "../../hooks/useBookings";
import { BookingRow } from "./BookingRow";
import type { Person } from "../../data/costs";

export function BookingsTab({ identity }: { identity: Person }) {
  const { bookings, toggleBooking } = useBookings(identity);

  const completedCount = Array.from(bookings.values()).filter(
    (b) => b.completed,
  ).length;

  return (
    <div>
      <div className="font-sans text-xs text-muted-2 mb-3.5">
        🔴 Now &nbsp; 🟡 This week &nbsp; 🟢 48hrs before
        <span className="float-right text-accent">
          {completedCount}/{BOOKING_ACTIONS.length} done
        </span>
      </div>
      <div className="border border-border rounded-xl overflow-hidden">
        {BOOKING_ACTIONS.map((b, i) => {
          const state = bookings.get(i);
          return (
            <BookingRow
              key={i}
              booking={b}
              completed={state?.completed ?? false}
              completedBy={state?.completed_by}
              onToggle={() => toggleBooking(i, state?.completed ?? false)}
            />
          );
        })}
      </div>
    </div>
  );
}
