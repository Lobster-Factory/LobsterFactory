const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// "12 PM" / "11:30 AM" -> "12:00" / "11:30"
function to24h(text: string) {
  const m = text.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!m) return null;
  const hour = (Number(m[1]) % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0);
  return `${String(hour).padStart(2, "0")}:${m[2] ?? "00"}`;
}

// Turns the hours shown on the page into Google's format, so the two can't disagree.
// Rows it can't read (e.g. "Closed") are left out rather than guessed.
export function toOpeningHours(hours: { day: string; time: string }[]) {
  return hours.flatMap(({ day, time }) => {
    const [from, to = from] = day.split(/\s*[–-]\s*/).map((d) => DAYS.indexOf(d.trim()));
    const [opens, closes] = time.split(/\s*[–-]\s*/).map(to24h);
    if (from < 0 || to < from || !opens || !closes) return [];
    return [
      { "@type": "OpeningHoursSpecification", dayOfWeek: DAYS.slice(from, to + 1), opens, closes },
    ];
  });
}
