import { Link } from 'react-router-dom';
import TaskForm from '../components/TaskForm';

function AddTask() {
  return (
    <div className="page-container">
      <h1>Add Task</h1>
      <p className="page-subtitle">
        Fill out the form below to create a new task.
      </p>

      <TaskForm submitLabel="Create Task" />

      <div className="back-link-row">
        <Link to="/tasks">Back to All Tasks</Link>
      </div>
    </div>
  );
}

export default AddTask;
