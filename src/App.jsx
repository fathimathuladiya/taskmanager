import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:3000/api/tasks');
    setTasks(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (title) => {
    if (!title.trim()) return;
    const res = await axios.post('http://localhost:3000/api/tasks', { title });
    setTasks([res.data, ...tasks]);
  };

  const toggleTask = async (id) => {
    const res = await axios.put(`http://localhost:3000/api/tasks/${id}`);
    setTasks(tasks.map(task => (task._id === id ? res.data : task)));
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:3000/api/tasks/${id}`);
    setTasks(tasks.filter(task => task._id !== id));
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4"><i className="fa-solid fa-pen-nib" style={{color:'black'}}></i> Task Manager</h2>
      <TaskForm addTask={addTask} />
      {loading ? (
        <div className="text-center mt-3">Loading tasks...</div>
      ) : (
        <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
      )}
    </div>
  );
}

export default App;
