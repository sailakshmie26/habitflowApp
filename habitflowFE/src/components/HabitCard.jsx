
import { useDispatch, useSelector } from "react-redux";
import {
  completedHabit,
  deleteHabit,
  undoCompletedHabit,
} from "../features/habits/habitSlice";
import { calculateStreak } from "../utils/streakCalculator";

const getToday = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

const HabitCard = () => {
  const dispatch = useDispatch();

  const currentUser = useSelector(
    (state) => state.users.loggedinUser
  );

  const allHabits = useSelector(
    (state) => state.habits.habits
  );

  // Display only the logged-in user's habits
  const habits = allHabits.filter(
    (habit) => habit.userId === currentUser?.id
  );

  const today = getToday();

  const handleToggle = (habit) => {
    if (habit.completedDates.includes(today)) {
      dispatch(undoCompletedHabit(habit.id));
    } else {
      dispatch(completedHabit(habit.id));
    }
  };

  return (
    <div className="w-full min-w-0 bg-white border border-gray-300 rounded-xl p-4 sm:p-5">

      <h2 className="text-xl font-bold text-purple-900 mb-4">
        My Habits
      </h2>

      {habits.length === 0 ? (
        <p className="text-gray-500 text-sm sm:text-base">
          No habits added yet. Start by adding one!
        </p>
      ) : (
        <div className="space-y-3">

          {habits.map((habit) => {
            const doneToday = habit.completedDates.includes(today);

            const streak = calculateStreak(habit.completedDates);

            return (
              <div
                key={habit.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-yellow-50 border rounded-xl p-3 sm:px-4 sm:py-3 shadow-sm"
              >

                <div className="flex items-center gap-3 min-w-0">

                  <button
                    onClick={() => handleToggle(habit)}
                    aria-label={
                      doneToday
                        ? "Undo completion"
                        : "Complete habit"
                    }
                    className={`shrink-0 h-8 w-8 rounded-full border-2 ${
                      doneToday
                        ? "bg-green-400 text-white border-green-900"
                        : "border-green-900"
                    }`}
                  >
                    ✓
                  </button>

                  <div className="min-w-0">
                    <p className="font-medium break-words">
                      {habit.habitName}
                    </p>

                    <p className="text-xs text-gray-500">
                      {habit.category}
                    </p>

                    <p className="text-xs text-gray-500">
                      {streak} day streak!
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => dispatch(deleteHabit(habit.id))}
                  className="self-end sm:self-auto shrink-0 text-sm h-9 px-4 rounded-full border bg-red-50 font-semibold text-red-900 hover:text-red-700"
                >
                  Remove
                </button>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
};

export default HabitCard;
