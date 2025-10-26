import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const TaskForm = ({ fetchTasks, taskToEdit, setTaskToEdit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
    }
  }, [taskToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const taskData = { title, description };

    try {
      if (taskToEdit) {
        await api.put(`/tasks/${taskToEdit.id}`, { ...taskData, completed: taskToEdit.completed });
        toast.success('Task updated successfully!');
      } else {
        await api.post('/tasks/', taskData);
        toast.success('Task added successfully!');
      }
      fetchTasks();
      resetForm();
    } catch (error) {
      toast.error('Failed to save task.');
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setTaskToEdit(null);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-background shadow-lg rounded-2xl p-8 mb-8"
    >
      <h2 className="text-2xl font-bold text-text-primary mb-6">{taskToEdit ? 'Edit Task' : 'Add a New Task'}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="Task Title"
            className="w-full bg-secondary border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-light text-text-primary"
            required
          />
        </div>
        <div>
          <textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Task Description"
            className="w-full bg-secondary border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-light text-text-primary"
            rows="3"
          />
        </div>
        <div className="flex justify-end space-x-4">
          {taskToEdit && (
            <button 
              type="button" 
              onClick={resetForm} 
              className="bg-gray-200 hover:bg-gray-300 text-text-primary font-bold py-2 px-6 rounded-lg shadow-md transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Cancel
            </button>
          )}
          <button 
            type="submit" 
            className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-6 rounded-lg shadow-md transform hover:-translate-y-0.5 transition-all duration-300"
          >
            {taskToEdit ? 'Update Task' : 'Add Task'}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default TaskForm;
