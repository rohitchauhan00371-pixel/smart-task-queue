import {deleteTask,updateTask} from "../Services/taskApi";


function TaskCard({
  task,
  onRefresh
}) {


  const handleDelete = async () => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this task?"
      );
    if (!confirmDelete) {
      return;
    }
    try {
      await deleteTask(task.id);
      onRefresh();
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to delete task"
      );

    }

  };
  const handleStatusChange = async (e) => {
      try {
        await updateTask(
          task.id,
          {
            status: e.target.value
          }
        );
        onRefresh();
      } catch (error) {
        alert(
          error.response?.data?.message ||
          "Failed to update task"
        );

      }

    };
  return (
    <div className="task-card">
      <div className="task-header">
        <h3>
          {task.title}
        </h3>

        <span className={`priority ${task.priority}`}>
          {task.priority}
        </span>

      </div>
      <p>
        <strong>ID:</strong>{" "}
        {task.id}
      </p>
      <p>
        <strong>Due:</strong>{" "}
        {new Date(task.due_date).toLocaleDateString()}
      </p>
      <p>
        <strong>Estimated:</strong>{" "}
        {task.estimated_hours} hours
      </p>
      <div className="task-actions">
        <select
          value={task.status}
          onChange={handleStatusChange}
        >
          <option value="pending">
            Pending
          </option>

          <option value="in_progress">
            In Progress
          </option>

          <option value="completed">
            Completed
          </option>

        </select>
        <button onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}


export default TaskCard;