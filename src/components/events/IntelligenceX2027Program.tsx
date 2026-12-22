import { intelligenceX2027Program } from "@/data/intelligenceX2027Program";

export function IntelligenceX2027Program() {
  if (intelligenceX2027Program.length === 0) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { day: "Day 1", date: "Wednesday, 29 September" },
          { day: "Day 2", date: "Thursday, 30 September" },
          { day: "Day 3", date: "Friday, 1 October" },
        ].map(({ day, date }) => (
          <article key={day} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="bg-[#003d7b] px-5 py-4 text-white">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#ffcf8c]">{day}</p>
              <h3 className="mt-1 font-semibold">{date}</h3>
            </div>
            <div className="space-y-3 p-5">
              <p className="text-sm leading-relaxed text-gray-700">
                Conference sessions, presentations, and networking.
              </p>
              <p className="text-xs font-medium text-gray-500">Detailed schedule to be announced</p>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {intelligenceX2027Program.map((day) => (
        <section key={day.id} className="overflow-hidden rounded-xl border border-gray-200">
          <div className="bg-[#003d7b] px-5 py-4 text-white">
            <h3 className="font-semibold">{day.label}</h3>
            <p className="text-sm text-white/80">{day.date}</p>
          </div>
          <ol className="divide-y divide-gray-100">
            {day.sessions.map((session, index) => (
              <li key={`${day.id}-${session.time}-${index}`} className="grid gap-2 p-5 sm:grid-cols-[7rem_1fr]">
                <p className="text-sm font-semibold text-[#003d7b]">{session.time}</p>
                <div>
                  <h4 className="font-medium text-gray-900">{session.title}</h4>
                  {session.lead && <p className="mt-1 text-sm text-gray-600">{session.lead}</p>}
                  {session.venue && <p className="mt-1 text-sm text-gray-500">{session.venue}</p>}
                  {session.speakers && session.speakers.length > 0 && (
                    <p className="mt-1 text-sm text-gray-600">{session.speakers.join(", ")}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
