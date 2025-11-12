import React, { useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const handleShowForm = () => setShowForm(true);
  const handleCloseForm = () => { setShowForm(false); setTaskToEdit(null); };

  const addTask = task => setTasks([...tasks, { ...task, id: Date.now() }]);
  const editTask = updatedTask => setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
  const deleteTask = id => setTasks(tasks.filter(task => task.id !== id));
  const showEditForm = t => { setTaskToEdit(t); setShowForm(true); };

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary">✨ Modern Todo List</h2>
        <Button variant="primary" onClick={handleShowForm}>+ Add Task</Button>
      </div>
      <TaskList tasks={tasks} deleteTask={deleteTask} showEditForm={showEditForm} />
      <TaskForm show={showForm} handleClose={handleCloseForm} addTask={addTask} editTask={editTask} taskToEdit={taskToEdit} />
    </Container>
  );
}
export default App;
