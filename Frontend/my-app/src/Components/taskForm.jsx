import {useState} from "react";
import { createTask } from "../services/taskApi";
const initialForm = {

  id: "",

  title: "",

  priority: "medium",

  status: "pending",

  due_date: "",

  estimated_hours: ""

};
function TaskForm({
  onTaskCreated
}) {
  const [form, setForm] = useState(initialForm);
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
       e.target.value
    });

  };
  const handleSubmit = async (e) => {
      e.preventDefault();
      try { await createTask({
          ...form,
          estimated_hours: Number(form.estimated_hours)
        });
        alert(
          "Task created successfully"
        );
        setForm(initialForm);
        onTaskCreated();
      } catch (error) {
        alert(error.response?.data?.message ||"Failed to create task");
      }
    };

  return (
    <form
      className="task-form"
      onSubmit={handleSubmit}
    >

      <h2>
        Create New Task
      </h2>


      <input

        type="text"

        name="id"

        placeholder="Task ID"

        value={form.id}

        onChange={handleChange}

        required

      />

      <input

        type="text"

        name="title"

        placeholder="Task title"

        value={form.title}

        onChange={handleChange}

        required

      />

      <div className="form-row">

        <select

          name="priority"

          value={form.priority}

          onChange={handleChange}

        >

          <option value="low">
            Low
          </option>

          <option value="medium">
            Medium
          </option>

          <option value="high">
            High
          </option>

          <option value="critical">
            Critical
          </option>

        </select>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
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

      </div>


      <div className="form-row">

        <input

          type="date"

          name="due_date"

          value={form.due_date}

          onChange={handleChange}

          required

        />


        <input

          type="number"

          name="estimated_hours"

          placeholder="Estimated hours"

          value={
            form.estimated_hours
          }
          onChange={handleChange}
          min="0"
          required
        />

      </div>
      <button
        type="submit"
        className="primary-btn"
      >
        Create Task
      </button>

    </form>

  );

}


export default TaskForm;