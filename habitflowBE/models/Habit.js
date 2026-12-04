import mongoose from "mongoose";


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

    completedDates: { 
      type: [String], default: []},
    
  },
  { timestamps: true }
);

export default mongoose.model("Habit", habitSchema);
