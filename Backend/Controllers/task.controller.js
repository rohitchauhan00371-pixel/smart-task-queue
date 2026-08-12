const mongoose = require("mongoose");

const Task = require("../models/task.model");

const {getSmartQueue,getNextTask} = require("../services/task.service");

const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      status,
      dueDate,
    } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required",
      });
    }
    if (
      priority &&
      !["critical", "high", "medium", "low"].includes(
        priority
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Priority must be critical, high, medium or low",
      });
    }
    if (
      status && ![
        "pending",
        "in-progress",
        "completed",
      ].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Status must be pending, in-progress or completed",
      });
    }
    if (dueDate && isNaN(Date.parse(dueDate))) {
      return res.status(400).json({
        success: false,
        message: "Invalid dueDate",
      });
    }
    const task = await Task.create({
      title,
      description,
      priority,
      status,
      dueDate,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getTasks = async (req, res) => {
  try {
    const { status } = req.query;
    if (
      status && ![
        "pending",
        "in-progress",
        "completed",
      ].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Status must be pending, in-progress or completed",
      });
    }

    const filter = {};

    if (status) {
      filter.status = status;
    }

    const tasks = await Task.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }
    if ( !status ||  ![
        "pending",
        "in-progress",
        "completed",
      ].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Status must be pending, in-progress or completed",
      });
    }
    const task = await Task.findByIdAndUpdate(
      id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task status updated successfully",
      data: task,
    });
  } catch (error) {
    console.error(error);

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getQueue = async (req, res) => {
  try {
    const tasks = await getSmartQueue();

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getNext = async (req, res) => {
  try {
    const task = await getNextTask();

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "No pending tasks available",
      });
    }

    res.status(200).json({
      success: true,
      message: "Next recommended task",
      data: task,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  getQueue,
  getNext,
};