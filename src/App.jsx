import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import { TaskProvider } from './context/TaskContext';
import Dashboard from './pages/Dashboard';
import AllTasks from './pages/AllTasks';
import AddTask from './pages/AddTask';
import TaskDetails from './pages/TaskDetails';
import CompletedTasks from './pages/CompletedTasks';
import About from './pages/About';

function App() {
  return (
    <BrowserRouter>
      <TaskProvider>
        <div className="app-shell">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<AllTasks />} />
              <Route path="/add-task" element={<AddTask />} />
              <Route path="/tasks/:id" element={<TaskDetails />} />
              <Route path="/completed" element={<CompletedTasks />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
        </div>
      </TaskProvider>
    </BrowserRouter>
  );
}

export default App;
