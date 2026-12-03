const todayStr = () => new Date().toISOString().slice(0, 10);

function HabitCard({ habit, onToggle, onDelete }) {
  const doneToday = habit.logs.some((log) => log.date === todayStr());
  const streak = habit.logs.length;

  return (
    <div className="flex items-center justify-between bg-white border border-[#DCE3DC] rounded-xl px-4 py-3">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(habit._id)}
          aria-label={doneToday ? "Mark as not done today" : "Mark as done today"}
          className={`h-8 w-8 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
            doneToday
              ? "bg-[#16A34A] border-[#16A34A] text-white"
              : "border-[#DCE3DC] text-transparent hover:border-[#16A34A]"
          }`}
        >
          ✓
        </button>
        <div>
          <p className="text-sm font-medium text-[#1C2620]">{habit.title}</p>
          {habit.description && (
            <p className="text-xs text-[#5B6B5F]">{habit.description}</p>
          )}
          <p className="text-xs text-[#5B6B5F] mt-0.5">
            {streak} {streak === 1 ? "day" : "days"} logged · {habit.frequency}
          </p>
        </div>
      </div>

      <button
        onClick={() => onDelete(habit._id)}
        className="text-xs text-[#5B6B5F] hover:text-red-600 transition-colors"
      >
        Remove
      </button>
    </div>
  );
}

export default HabitCard;
