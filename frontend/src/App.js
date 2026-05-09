import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE = 'http://localhost:5000/api/v1';

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState({ title: '', description: '' });
  const [editingTask, setEditingTask] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      getTasks();
    }
  }, [token]);

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const res = await axios.post(`${API_BASE}${endpoint}`, form);
      setToken(res.data.token);
      setUser(res.data.user);
      localStorage.setItem('token', res.data.token);
      setMessage('Success!');
      setForm({ name: '', email: '', password: '' });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error');
    }
  };

  const logout = () => {
    setToken('');
    setUser(null);
    setTasks([]);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
  };

  const getTasks = async () => {
    try {
      const res = await axios.get(`${API_BASE}/tasks`);
      setTasks(res.data);
    } catch (err) {
      setMessage('Error loading tasks');
    }
  };

  const handleTask = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await axios.put(`${API_BASE}/tasks/${editingTask.id}`, taskForm);
        setMessage('Task updated!');
      } else {
        await axios.post(`${API_BASE}/tasks`, taskForm);
        setMessage('Task created!');
      }
      setTaskForm({ title: '', description: '' });
      setEditingTask(null);
      getTasks();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error');
    }
  };

  const editTask = (task) => {
    setTaskForm({ title: task.title, description: task.description });
    setEditingTask(task);
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_BASE}/tasks/${id}`);
      setMessage('Task deleted!');
      getTasks();
    } catch (err) {
      setMessage('Error deleting task');
    }
  };

  return (
    <div className="App">
      <h1>Task Management</h1>
      {message && <p className="message">{message}</p>}
      {!token ? (
        <div className="auth">
          <h2>{isLogin ? 'Login' : 'Register'}</h2>
          <form onSubmit={handleAuth}>
            {!isLogin && (
              <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
          </form>
          <button onClick={() => setIsLogin(!isLogin)}>
            Switch to {isLogin ? 'Register' : 'Login'}
          </button>
        </div>
      ) : (
        <div className="dashboard">
          <p>Welcome, {user?.name} ({user?.role})</p>
          <button onClick={logout}>Logout</button>
          <h2>My Tasks</h2>
          <form onSubmit={handleTask}>
            <input
              type="text"
              placeholder="Title"
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Description"
              value={taskForm.description}
              onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
            />
            <button type="submit">{editingTask ? 'Update' : 'Create'} Task</button>
            {editingTask && <button onClick={() => { setEditingTask(null); setTaskForm({ title: '', description: '' }); }}>Cancel</button>}
          </form>
          <ul>
            {tasks.map((t) => (
              <li key={t.id}>
                <strong>{t.title}</strong> - {t.description}
                <button onClick={() => editTask(t)}>Edit</button>
                <button onClick={() => deleteTask(t.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
