import TaskForm from "../Components/taskForm";
import TaskList from "../Components/taskList";
import DependencyPlanner from "../Components/dependencyPlanner";

function Dashboard() {

  return (

    <main className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>
            Smart Task Queue
          </h1>
          <p>Manage and prioritise development tasks
          </p>

        </div>

      </div>
      <div className="dashboard-grid">
        <TaskForm
          onTaskCreated={() => {
            window.location.reload();
          }}
        />
        <TaskList />
      </div>
      <DependencyPlanner />
    </main>
  );

}

export default Dashboard;