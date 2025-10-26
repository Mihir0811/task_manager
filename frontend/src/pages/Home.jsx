import React, { useState, useEffect } from 'react';
import api from '../api/api';
import Navbar from '../components/Navbar';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const fetchTasks = async () => {
    try {
      const response = await api.get('/tasks/');
      console.log('API Response:', response.data);
      setTasks(response.data);
    } catch (error) {
      console.error('Failed to fetch tasks', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-secondary">
      <Navbar />
      <main className="container mx-auto p-8">
        <TaskForm fetchTasks={fetchTasks} taskToEdit={taskToEdit} setTaskToEdit={setTaskToEdit} />
        <TaskList tasks={tasks} fetchTasks={fetchTasks} setTaskToEdit={setTaskToEdit} />
      </main>
    </div>
  );
};

export default Home;
