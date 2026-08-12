const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      minlength: [1, "Task title cannot be empty"],
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    priority: {
      type: String,
      enum: {
        values: ["critical", "high", "medium", "low"],
        message:
          "Priority must be critical, high, medium or low",
      },
      default: "medium",
    },

    status: {
      type: String,
      enum: {
        values: ["pending", "in-progress", "completed"],
        message:
          "Status must be pending, in-progress or completed",
      },
      default: "pending",
    },

    dueDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;