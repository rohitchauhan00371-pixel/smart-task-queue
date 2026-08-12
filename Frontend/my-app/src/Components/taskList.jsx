import { useEffect, useState } from "react";
import taskApi from "../Services/taskApi";
import taskCard from "./taskCard";

function taskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await taskApi.getQueue();
      setTasks(response.data.data || []);
    } catch (error) {
      console.error("Error loading tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <section>
      <div className="section-title">
        <h2>Smart Task Queue</h2>

        <button onClick={loadTasks}>
          Refresh
        </button>
      </div>

      {tasks.length === 0 ? (
        <p>No pending tasks.</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onRefresh={loadTasks}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default taskList;