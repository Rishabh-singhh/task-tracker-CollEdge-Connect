import { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // 1. Fetch tasks from your Backend
  const fetchTasks = async () => {
    try {
      const response = await fetch('https://task-tracker-colledge-connect.onrender.com/api/tasks');
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 2. Add a new Task
  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const response = await fetch('https://task-tracker-colledge-connect.onrender.com/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      });
      const newTask = await response.json();
      setTasks([newTask, ...tasks]);
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  // 3. Toggle Complete Status
  const toggleComplete = async (id, currentStatus) => {
    try {
      const response = await fetch(`https://task-tracker-colledge-connect.onrender.com/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !currentStatus }),
      });
      const updatedTask = await response.json();
      setTasks(tasks.map((task) => (task._id === id ? updatedTask : task)));
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  // 4. Delete a Task
  const deleteTask = async (id) => {
    try {
      await fetch(`
https://task-tracker-colledge-connect.onrender.com/api/tasks/${id}`, {
        method: 'DELETE',
      });
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 py-10 px-4 font-sans">
      <div className="max-w-xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Focus & Track</h1>
          <p className="text-gray-400 text-sm">Manage your tasks seamlessly.</p>
        </div>

        {/* Input Form */}
        <form onSubmit={addTask} className="bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-800 mb-8">
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-gray-950 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
              required
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-gray-950 border border-gray-700 text-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            <button 
              type="submit" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors mt-2"
            >
              Add Task
            </button>
          </div>
        </form>

        {/* Task List */}
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <p className="text-center text-gray-500 mt-10">No tasks yet. Start building!</p>
          ) : (
            tasks.map((task) => (
              <div 
                key={task._id} 
                className={`flex items-start justify-between p-5 rounded-2xl border transition-all ${
                  task.completed ? 'bg-gray-900/50 border-gray-800 opacity-60' : 'bg-gray-900 border-gray-700 shadow-md'
                }`}
              >
                <div className="flex-1 cursor-pointer" onClick={() => toggleComplete(task._id, task.completed)}>
                  <h3 className={`text-lg font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-100'}`}>
                    {task.title}
                  </h3>
                  {task.description && (
                    <p className={`text-sm mt-1 ${task.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                      {task.description}
                    </p>
                  )}
                </div>
                
                <div className="flex gap-3 ml-4">
                  <button 
                    onClick={() => toggleComplete(task._id, task.completed)}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      task.completed ? 'bg-green-900/30 text-green-400 hover:bg-green-900/50' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {task.completed ? 'Undo' : 'Done'}
                  </button>
                  <button 
                    onClick={() => deleteTask(task._id)}
                    className="px-3 py-1 text-sm bg-red-900/20 text-red-400 rounded-md hover:bg-red-900/40 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;