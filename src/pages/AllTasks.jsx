import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import TaskList from '../components/TaskList';
import { TASK_CATEGORIES, TASK_PRIORITIES } from '../data/sampleTasks';
import { useTasks } from '../context/TaskContext';

function AllTasks() {
  const { tasks } = useTasks();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');

  const displayedTasks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesCategory =
        selectedCategory === 'All' || task.category === selectedCategory;
      const matchesPriority =
        selectedPriority === 'All' || (task.priority || 'Medium') === selectedPriority;

      if (!matchesCategory || !matchesPriority) return false;
      if (!normalizedQuery) return true;

      const titleMatch = task.title.toLowerCase().includes(normalizedQuery);
      const descriptionMatch = (task.description || '')
        .toLowerCase()
        .includes(normalizedQuery);

      return titleMatch || descriptionMatch;
    });
  }, [tasks, searchQuery, selectedCategory, selectedPriority]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'All' || selectedPriority !== 'All';

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedPriority('All');
  };

  return (
    <div className="page-container">
      <h1>All Tasks</h1>
      <p className="page-subtitle">Browse all assignments, exams, projects, and personal tasks.</p>

      <div className="filters-bar">
        <div className="filter-control">
          <label htmlFor="task-search">
            <Search size={14} /> Search
          </label>
          <input
            id="task-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or description..."
          />
        </div>

        <div className="filter-control">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {TASK_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-control">
          <label htmlFor="priority-filter">Priority</label>
          <select
            id="priority-filter"
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
          >
            <option value="All">All Priorities</option>
            {TASK_PRIORITIES.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <div className="filter-control filter-reset">
            <button type="button" onClick={handleClearFilters} className="btn-basic">
              Clear Filters
            </button>
          </div>
        )}
      </div>

      <TaskList
        tasks={displayedTasks}
        emptyMessage={
          hasActiveFilters
            ? 'No tasks match your current search or filter criteria.'
            : 'No tasks have been created yet.'
        }
        emptyActionLabel="Add New Task"
        emptyActionTo="/add-task"
      />
    </div>
  );
}

export default AllTasks;
