import { useDispatch, useSelector } from "react-redux";
import { completedHabit, deleteHabit, undoCompletedHabit } from "../features/habits/habitSlice";
import { calculateStreak } from "../utils/streakCalculator";

const getToday = () => {
const today = new Date();
  
return[
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-")

}

const HabitCard = () => {

  const dispatch = useDispatch();
  const habits = useSelector((state) => state.habits.habits)
  
  const today = getToday();

  const handleToggle = (habit) => {
    if(habit.completedDates.includes(today)){
      dispatch(undoCompletedHabit(habit.id));
    } else{
      dispatch(completedHabit(habit.id))
    }
  };

return (
  <div className="flex items-center justify-between bg-white border border-[#DCE3DC] rounded-xl px-4 py-3">
  <div className="space-y-3">
  <h2 className="text-xl font-bold text-purple-900">
    My Habits  
  </h2>

  {habits.length === 0 ? (
    <p className="text-grey-500">
     No habits added yet. Start by adding one! 
    </p>
  ) : (
    habits.map((habit) => {
    const doneToday = habit.completedDates.includes(today);

    const streak = calculateStreak(habit.completedDates);

    return(
    <div
    key={habit.id}
    className="flex items-center justify-between bg-yellow-50 border rounded-xl px-4 py-3 shadow-cm"
    >
    <div className="flex items-center gap-3">
    <button
    onClick={() => handleToggle(habit)}
    className={`h-8 w-8 rounded-full border-2 ${
      doneToday
      ? "bg-green-400 text-white border-green-900"
      : "border-green-900"
    }`}
    >
    ✓
    </button>
  
  <div>
  <p className="fonr-medium">
  {habit.habitName}
  </p>

  <p className="text-xs text-grey-500">
  {habit.category}
  </p>

  <p className="text-xs text-grey-500">
    {streak} day streak!
  </p>
  </div>
  </div>

  <button
  onClick={() => dispatch(deleteHabit(habit.id))}
  className="ms-3 text-sm h-8 w-20 rounded-full border bg-red-50 font-semibold text-red-900 hover:text-red-700">
    Remove
  </button>
  </div>
    )
    })
  )}
  </div>
  </div>
);
}

export default HabitCard;
