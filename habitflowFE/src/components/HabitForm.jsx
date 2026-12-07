import { useDispatch } from "react-redux";
import { addHabit } from "../features/habits/habitSlice";
import { useState } from "react";
import toast from "react-hot-toast";

const HabitForm = () => {
  const [habitName, setHabitName] = useState("");
  const [category, setCategory] = useState("");
  const dispatch = useDispatch();
  return (
    <>
      <div className="w-full">
        <h2 className="text-xl font-bold text-purple-900 mb-3">Add a habit</h2>
      </div>
      <div>
        <form className="w-full max-w-2xl">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              onChange={(e) => setHabitName(e.target.value)}
              value={habitName}
              className="w-full min-w-0 flex-1 px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              placeholder="Habit name"
              aria-label="Habit name"
            />

            <select
              name=""
              id=""
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full sm:w-auto border border-gray-300 rounded-lg px-3 py-2 bg-white"
            >
              <option value="">Select a category</option>
              <option value="Health">Health</option>
              <option value="Fitness">Fitness</option>
              <option value="Learning">Learning</option>
              <option value="Productivity">Productivity</option>
              <option value="Mindfulness">Mindfulness</option>
              <option value="Finance">Finance</option>
              <option value="Personal">Personal</option>
              <option value="Other">Other</option>
            </select>

            <div className="flex gap-2">
            <button
              onClick={async () => {
                if (!habitName.trim()) {
                  return toast.error("Habit cannot be empty!");
                }

                if (!category) {
                  return toast.error("Please select a category!");
                }

                try {
                  await dispatch(
                    addHabit({
                      habitName: habitName.trim(),
                      category,
                    }),
                  ).unwrap();

                  setHabitName("");
                  setCategory("");

                  toast.success("Habit added successfully!");
                } catch (error) {
                  toast.error(error);
                }
              }}
              className="flex-1 sm:flex-none bg-blue-400 hover:bg-blue-800 text-white px-4 py-3 rounded-lg shadow transition hover:scale-105"
              type="button"
            >
              Add
            </button>
            <button
              onClick={() => {
                setHabitName("");
                setCategory("");
              }}
              className="flex-1 sm:flex-none bg-gray-400 hover:bg-gray-300 px-4 py-3 rounded-lg transition hover:scale-105"
              type="button"
            >
              Cancel
            </button>
            </div>

          </div>
        </form>
      </div>
    </>
  );
};

export default HabitForm;
