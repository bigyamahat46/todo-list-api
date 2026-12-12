
const mongoose = require("mongoose");

// Define Task Schema
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"]
    },

    description: {
      type: String,
      trim: true
    },

    isCompleted: {
      type: Boolean,
      default: false
    },

    dueDate: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Create Task Model
const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
