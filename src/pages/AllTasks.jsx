import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import TaskList from '../components/TaskList';
import { TASK_CATEGORIES } from '../data/sampleTasks';
import { useTasks } from '../context/TaskContext';

function AllTasks() {
  const { tasks } = useTasks();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const displayedTasks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesCategory =
        selectedCategory === 'All' || task.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const titleMatch = task.title.toLowerCase().includes(normalizedQuery);
      const descriptionMatch = (task.description || '')
        .toLowerCase()
        .includes(normalizedQuery);

      return titleMatch || descriptionMatch;
    });
  }, [tasks, searchQuery, selectedCategory]);

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'All';

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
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
            ? 'No tasks match your current search or category filter.'
            : 'No tasks have been created yet.'
        }
        emptyActionLabel="Add New Task"
        emptyActionTo="/add-task"
      />
    </div>
  );
}

export default AllTasks;
