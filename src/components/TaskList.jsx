import { Link } from 'react-router-dom';
import TaskCard from './TaskCard';

function TaskList({
  tasks,
  title,
  emptyMessage = 'No tasks found.',
  emptyActionLabel = 'Add a Task',
  emptyActionTo = '/add-task',
}) {
  return (
    <section className="task-list-section">
      {title && <h2>{title}</h2>}

      {tasks.length === 0 ? (
        <div className="empty-state">
          <p className="placeholder-text">{emptyMessage}</p>
          {emptyActionTo && (
            <Link to={emptyActionTo} className="btn-primary">
              {emptyActionLabel}
            </Link>
          )}
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;
