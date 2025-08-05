import React from 'react';

const TaskList = ({ tasks, toggleTask, deleteTask }) => {
  return (
    <ul className="list-group">
      {tasks.length === 0 ? (
        <li className="list-group-item text-center">No tasks yet.</li>
      ) : (
        tasks.map((task) => (
          <li
            key={task._id}
            className={`list-group-item d-flex justify-content-between align-items-center ${
              task.completed ? 'list-group-item-success' : ''
            }`}
          >
            <div>
              <input
                type="checkbox"
                className="form-check-input me-2"
                checked={task.completed}
                onChange={() => toggleTask(task._id)}
              />
              <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                {task.title}
              </span>
            </div>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => deleteTask(task._id)}
            >
              Delete
            </button>
          </li>
        ))
      )}
    </ul>
  );
};

export default TaskList;
