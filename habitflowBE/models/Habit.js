import mongoose from "mongoose";

// One entry per day a habit was marked done
const logSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
  },
  { _id: false }
);

const habitSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    habitName: 
    { type: String, 
      required: true, 
      trim: true },

    category: 
    { type: String, 
      trim: true, 
      default: "" },

    frequency: {
      type: String,
      enum: ["daily", "weekly"],
      default: "daily",
    },

    logs: 
    { type: [logSchema], default: []},
    
  },
  { timestamps: true }
);

export default mongoose.model("Habit", habitSchema);
