import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useSelector } from "react-redux";
import { useState } from "react";

const HabitCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const currentUser = useSelector((state) => state.users.loggedinUser);
  const allHabits = useSelector((state) => state.habits.habits);
  const habits = allHabits.filter((habit) => habit.userId === currentUser?.id);
  const completedDates = habits.flatMap((habit) => habit.completedDates || []);
  const dateCounts = {};
  completedDates.forEach((date) => {
    if (dateCounts[date]) {
      dateCounts[date]++;
    } else {
      dateCounts[date] = 1;
    }
  });

  const tileClassName = ({ date, view }) => {
    if (view === "month") {
      const d =
        date.getFullYear() +
        "-" +
        String(date.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(date.getDate()).padStart(2, "0");

      const count = dateCounts[d];

      if (count === 1) return "level1";
      if (count === 2) return "level2";
      if (count >= 3) return "level3";
    }
  };

  const handleClickDay = (date) => {
    const d =
      date.getFullYear() +
      "-" +
      String(date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(date.getDate()).padStart(2, "0");
    setSelectedDate(d);
  };
  return (
    <div className="w-full min-w-0 bg-green-50 p-4 sm:p-6 rounded-lg shadow">
      <h2 className="text-lg sm:text-xl font-bold text-purple-900 mb-4">
        Habit Check-in Calendar
      </h2>

      <div className="w-full min-w-0">
        <Calendar
          className="habit-calendar"
          tileClassName={tileClassName}
          onClickDay={handleClickDay}
        />
      </div>

      {selectedDate && (
        <div className="mt-4 p-3 sm:p-4 bg-white rounded shadow">
          <h3 className=" text-green-900 font-semibold mb-2 break-words">
            Habits completed on {selectedDate}
          </h3>
          {habits
            .filter((habit) => habit.completedDates?.includes(selectedDate))
            .map((habit) => (
              <p key={habit.id} className="text-sm sm:text-base">✅{habit.habitName}</p>
            ))}
        </div>
      )}
    </div>
  );
};

export default HabitCalendar;
