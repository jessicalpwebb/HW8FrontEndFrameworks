import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("All");

  const FILTER_MAP = {
    All: () => true,
    Active: (task) => !task.completed,
    Completed: (task) => task.completed,
  };

  const FILTER_NAMES = Object.keys(FILTER_MAP);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const newItem = {
      id: Date.now(),
      name: newTask.trim(),
      completed: false,
    };
    setTasks([...tasks, newItem]);
    setNewTask("");
  };

  const toggleTaskCompleted = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const tasksNoun = tasks.length !== 1 ? "tasks" : "task";
  const headingText = `${tasks.filter((t) => !t.completed).length} ${tasksNoun} remaining`;

  const filteredTasks = tasks.filter(FILTER_MAP[filter]);

  const taskList = filteredTasks.map((task) => (
    <li key={task.id} className="todo stack-small">
      <div className="c-cb">
        <input
          id={`todo-${task.id}`}
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTaskCompleted(task.id)}
        />
        <label className="todo-label" htmlFor={`todo-${task.id}`}>
          {task.name}
        </label>
      </div>
      <div className="btn-group">
        <button
          type="button"
          className="btn btn__danger"
          onClick={() => deleteTask(task.id)}
        >
          Delete <span className="visually-hidden">{task.name}</span>
        </button>
      </div>
    </li>
  ));

  const filterButtons = FILTER_NAMES.map((name) => (
    <button
      key={name}
      type="button"
      className="btn toggle-btn"
      aria-pressed={filter === name}
      onClick={() => setFilter(name)}
    >
      <span className="visually-hidden">Show </span>
      <span>{name}</span>
      <span className="visually-hidden"> tasks</span>
    </button>
  ));

  return (
    <div className="todoapp stack-large">
      <h1>My Personal To-Do List</h1>
      <form onSubmit={handleSubmit}>
        <h2 className="label-wrapper">
          <label htmlFor="new-todo-input" className="label__lg">
            What needs to be done?
          </label>
        </h2>
        <input
          type="text"
          id="new-todo-input"
          className="input input__lg"
          name="text"
          autoComplete="off"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit" className="btn btn__primary btn__lg">
          Add
        </button>
      </form>

      <div className="filters btn-group stack-exception">{filterButtons}</div>

      <h2 id="list-heading">{headingText}</h2>
      <ul
        role="list"
        className="todo-list stack-large stack-exception"
        aria-labelledby="list-heading"
      >
        {taskList}
      </ul>
    </div>
  );
}

export default App;
