import Habit from "../models/Habit.js";

const todayStr = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).pasStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createHabit = async (req, res) => {
  try {
    const { habitName, category } = req.body;

    if (!habitName || !habitName.trim()) {
      return res.status(400).json({ message: "Habit name is required" });
    }

    const habit = await Habit.create({
      user: req.user._id,
      habitName,
      category,
    });

    res.status(201).json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateHabit = async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    const { habitName, category } = req.body;
    if (habitName !== undefined) habit.habitName = habitName;
    if (category !== undefined) habit.category = category;

    await habit.save();
    res.json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    res.json({ message: "Habit deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Toggle whether a habit is marked done for a given date (default-today)
export const toggleHabitLog = async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    const date = req.body.date || todayStr();
    const alreadyCompleted = habit.completedDates.includes(date);

    if (alreadyCompleted) {
      habit.completedDates = habit.completedDates.filter(
        (d) => d!== date
      )
    } else {
      habit.completedDates.push(date);
    }

    await habit.save();
    res.json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Habit Statistics
export const getHabitStats = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user._id });
    const counts = {};

    habits.forEach((habit) => {
      habit.completedDates.forEach((date) => {
        counts[date] = (counts[date] || 0) + 1;
      });
    });

    res.json(counts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
