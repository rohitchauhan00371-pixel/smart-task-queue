const Task = require("../models/task.model");

const priorityRank = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

const getSmartQueue = async () => {
  const tasks = await Task.find({
    status: "pending",
  });

  tasks.sort((a, b) => {
    const priorityDifference =
      priorityRank[b.priority] -
      priorityRank[a.priority];

    if (priorityDifference !== 0) {
      return priorityDifference;
    }
    if (a.dueDate && !b.dueDate) {
      return -1;
    }

    if (!a.dueDate && b.dueDate) {
      return 1;
    }
    if (a.dueDate && b.dueDate) {
      const dueDateDifference =
        new Date(a.dueDate) -
        new Date(b.dueDate);

      if (dueDateDifference !== 0) {
        return dueDateDifference;
      }
    }
    const createdDifference =
      new Date(a.createdAt) -
      new Date(b.createdAt);

    if (createdDifference !== 0) {
      return createdDifference;
    }
    return String(a._id).localeCompare(
      String(b._id)
    );
  });

  return tasks;
};

const getNextTask = async () => {
  const tasks = await getSmartQueue();
  return tasks.length > 0 ? tasks[0] : null;
};

module.exports = {
  getSmartQueue,
  getNextTask,
};