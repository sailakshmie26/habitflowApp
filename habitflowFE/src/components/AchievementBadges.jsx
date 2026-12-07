import { useSelector } from "react-redux";

const AchievementBadges = () => {
  const currentUser = useSelector((state) => state.users.loggedinUser);

  const allHabits = useSelector((state) => state.habits.habits);

  const habits = allHabits.filter(
    (habit) => habit.userInd === currentUser?.id
  )

  let totalCompletions = 0;
  let maxStreak = 0;

  habits.forEach((habit) => {
    totalCompletions += habit.completedDates?.length || 0;
    if (habit.streak > maxStreak) {
      maxStreak = habit.streak;
    }
  });

  const badges = [];
  if (maxStreak >= 3) badges.push("🔥3 Day Streak!");
  if (maxStreak >= 7) badges.push("💪7 Day Warrior!");
  if (totalCompletions >= 20) badges.push("🏆20 Completions!");
  if (totalCompletions >= 50) badges.push("👑Habit Master!");
  return (
    <div className="w-full min-w-0 bg-pink-50 p-4 sm:p-5 rounded-xl shadow">
      <h2 className="font-bold text-xl mb-3 text-purple-900">
        Achievements</h2>
      {badges.length === 0 ? (
        <p className="text-gray-500 text-sm sm:text-base">
        No badges yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {badges.map((badge, index) => (
            <span
              key={index}
              className="bg-purple-100 text-purple-900 px-3 py-2 rounded-full text-xs sm:text-sm break-words"
            >
              {badge}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default AchievementBadges;
