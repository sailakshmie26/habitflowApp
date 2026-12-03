import Habit from "../models/Habit.js";

const todayStr = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).pasStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0")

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
    const { title, description, frequency } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const habit = await Habit.create({
      user: req.user._id,
      title,
      description,
      frequency,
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

    const { title, description, frequency } = req.body;
    if (title !== undefined) habit.title = title;
    if (description !== undefined) habit.description = description;
    if (frequency !== undefined) habit.frequency = frequency;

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
    const existingIndex = habit.logs.findIndex((log) => log.date === date);

    if (existingIndex >= 0) {
      habit.logs.splice(existingIndex, 1);
    } else {
      habit.logs.push({ date });
    }

    await habit.save();
    res.json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Returns { "2026-09-16": 3, ... } - no.of habits completed each day,
// used to color the calendar heatmap on the dashboard
export const getHabitStats = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user._id });
    const counts = {};

    habits.forEach((habit) => {
      habit.logs.forEach((log) => {
        counts[log.date] = (counts[log.date] || 0) + 1;
      });
    });

    res.json(counts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
