function getExecutionOrder(tasks) {
  const taskMap = new Map();

  for (const task of tasks) {

    if (!task.id) {
      throw new Error("Task ID is required");
    }

    if (taskMap.has(task.id)) {
      throw new Error(
        `Duplicate task ID: ${task.id}`
      );
    }

    taskMap.set(task.id, task);
  }

  for (const task of tasks) {
    const dependencies = task.depends_on || [];
    for (const dependency of dependencies) {
      if (!taskMap.has(dependency)) {
        throw new Error(
          `Missing dependency: ${dependency} required by ${task.id}`
        );

      }
    }
  }

  const indegree = new Map();
  for (const task of tasks) {
    const dependencies = task.depends_on || [];
    indegree.set(
      task.id,
      dependencies.length
    );
  }

  const graph = new Map();
  for (const task of tasks) {
    graph.set(task.id, []);
  }

  for (const task of tasks) {

    const dependencies = task.depends_on || [];
    for (const dependency of dependencies) {
      graph
        .get(dependency)
        .push(task.id);

    }
  }

  const queue = [];
  for (const [taskId, count] of indegree) {
    if (count === 0) {
      queue.push(taskId);
    }

  }

  const order = [];
  let queueIndex = 0;
  while (queueIndex < queue.length) {

    const currentTask = queue[queueIndex];
    queueIndex++;
    order.push(currentTask);

    const dependentTasks = graph.get(currentTask);
    for (const dependentTask of dependentTasks) {

      const newCount = indegree.get(dependentTask) - 1;
      indegree.set(
        dependentTask,
        newCount
      );
      if (newCount === 0) {
        queue.push(dependentTask);
      }

    }
  }

  if (order.length !== tasks.length) {

    throw new Error(
      "Circular dependency detected"
    );

  }

  return order;
}

module.exports = {getExecutionOrder};