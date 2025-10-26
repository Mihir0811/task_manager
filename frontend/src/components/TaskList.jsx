import React from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash, FaCheck } from 'react-icons/fa';
import { motion } from 'framer-motion';

const TaskList = ({ tasks, fetchTasks, setTaskToEdit }) => {

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success('Task deleted successfully!');
      fetchTasks();
    } catch (error) {
      toast.error('Failed to delete task.');
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      await api.put(`/tasks/${task.id}`, { ...task, completed: !task.completed });
      toast.success('Task status updated!');
      fetchTasks();
    } catch (error) {
      toast.error('Failed to update task status.');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  console.log('Rendering tasks:', tasks);
  const pendingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-background shadow-lg rounded-2xl p-8"
    >
      <h2 className="text-2xl font-bold text-text-primary mb-6">Your Tasks</h2>
      {tasks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-text-secondary text-lg">You have no tasks yet. Add one to get started!</p>
        </div>
      ) : (
        <div className="space-y-6">
          <ul className="space-y-4">
            {pendingTasks.map(task => (
              <motion.li 
                key={task.id} 
                variants={itemVariants}
                className={`flex items-center justify-between p-4 rounded-lg border bg-white hover:bg-gray-50 transition-all duration-300`}>
                <div className="flex items-center space-x-4">
                  <button onClick={() => handleToggleComplete(task)} className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-300 border-gray-300`}>
                  </button>
                  <div>
                    <h3 className={`font-semibold text-lg text-text-primary`}>{task.title}</h3>
                    <p className={`text-sm text-text-secondary`}>{task.description}</p>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button onClick={() => setTaskToEdit(task)} className="text-gray-600 hover:text-primary transition-colors duration-300">
                    <FaEdit size={18} />
                  </button>
                  <button onClick={() => handleDelete(task.id)} className="text-gray-600 hover:text-error transition-colors duration-300">
                    <FaTrash size={18} />
                  </button>
                </div>
              </motion.li>
            ))}
          </ul>

          {completedTasks.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: pendingTasks.length * 0.1 }}
            >
              <h3 className="text-xl font-bold text-text-primary mt-8 mb-4 border-t pt-4">Completed</h3>
              <ul className="space-y-4">
                {completedTasks.map(task => (
                  <motion.li 
                    key={task.id} 
                    variants={itemVariants}
                    className={`flex items-center justify-between p-4 rounded-lg border bg-gray-50 transition-all duration-300`}>
                    <div className="flex items-center space-x-4">
                      <button onClick={() => handleToggleComplete(task)} className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-300 border-primary bg-primary`}>
                        <FaCheck className="text-white" size={12} />
                      </button>
                      <div>
                        <h3 className={`font-semibold text-lg line-through text-text-secondary`}>{task.title}</h3>
                        <p className={`text-sm line-through text-gray-400`}>{task.description}</p>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <button onClick={() => setTaskToEdit(task)} className="text-gray-600 hover:text-primary transition-colors duration-300">
                        <FaEdit size={18} />
                      </button>
                      <button onClick={() => handleDelete(task.id)} className="text-gray-600 hover:text-error transition-colors duration-300">
                        <FaTrash size={18} />
                      </button>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default TaskList;
