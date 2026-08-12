import { useState } from "react";

function DependencyPlanner() {

    const [tasks, setTasks] = useState([
        {
            id: "design",
            depends_on: []
        },

        {
            id: "api",
            depends_on: ["design"]
        },

        {
            id: "ui",
            depends_on: ["design"]
        },

        {
            id: "release",
            depends_on: ["api", "ui"]
        }

    ]);


    const [result, setResult] = useState([]);
    const [error, setError] = useState("");

    const calculateOrder = () => {
        setError("");
        try {
            const taskMap =
                new Map();

            for (const task of tasks) {

                if (taskMap.has(task.id)) {

                    throw new Error(
                        `Duplicate task ID: ${task.id}`
                    );
                }
                taskMap.set(
                    task.id,
                    task
                );
            }

            for (const task of tasks) {

                for (
                    const dependency of task.depends_on
                ) {
                    if (!taskMap.has(dependency)) {
                        throw new Error(
                            `Missing dependency: ${dependency}`
                        );
                    }
                }
            }
            const indegree = new Map();
            tasks.forEach((task) => {
                indegree.set(
                    task.id,
                    task.depends_on.length
                );
            });
            const graph = new Map();
            tasks.forEach((task) => {
                graph.set(
                    task.id,
                    []
                );
            });
            tasks.forEach((task) => {
                task.depends_on.forEach(
                    (dependency) => {

                        graph
                            .get(dependency)
                            .push(task.id);

                    }
                );

            });

            const queue = [];
            for (
                const [id, count] of indegree
            ) {
                if (count === 0) {
                    queue.push(id);
                }
            }
            const order = [];
            let index = 0;
            while (
                index < queue.length
            ) {
                const current = queue[index];
                index++;
                order.push(current);
                for (
                    const dependent of graph.get(current)
                ) {
                    const count =
                        indegree.get(dependent) - 1;
                    indegree.set(
                        dependent,
                        count
                    );
                    if (count === 0) {

                        queue.push(
                            dependent
                        );

                    }

                }

            }
            if (
                order.length !== tasks.length
            ) {
                throw new Error(
                    "Circular dependency detected"
                );

            }
            setResult(order);
        } catch (error) {

            setResult([]);

            setError(
                error.message
            );

        }

    };


    return (

        <section className="planner">

            <h2>
                Dependency Planner
            </h2>


            <p>
                Example dependency graph:
            </p>


            <div className="dependency-list">

                {tasks.map((task) => (

                    <div key={task.id} className="dependency-item">
                        <strong>
                            {task.id}
                        </strong>

                        <span>
                            depends on:{" "}
                            {task.depends_on.length ? task.depends_on.join(", ") : "nothing"}
                        </span>

                    </div>

                ))}

            </div>
            <button
                className="primary-btn"
                onClick={calculateOrder}
            >
                Generate Execution Order
            </button>
            {error && (
                <div className="error">
                    {error}

                </div>
            )}
            {result.length > 0 && (
                <div className="result">
                    <h3>
                        Valid Execution Order
                    </h3>

                    <ol>

                        {result.map(
                            (task) => (
                                <li key={task}>
                                    {task}
                                </li>

                            )
                        )}

                    </ol>

                </div>

            )}

        </section>

    );

}
export default DependencyPlanner;