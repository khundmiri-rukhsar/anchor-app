// src/App.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { designTokens, containerVariants, itemVariants } from './constants';
import TaskCard from './components/TaskCard';

// Mock Data for demonstration
const MOCK_TASKS = [
    { id: 1, text: "Finalize Q3 deck for marketing", businessImpact: "Critical for securing next quarter's budget.", priority: 'high', timeEstimate: '4h', deadline: 'Friday', completed: false },
    { id: 2, text: "Design new onboarding flow", businessImpact: "Improve user activation rates by 10%.", priority: 'high', timeEstimate: '16h', deadline: 'Next Wed', completed: false },
    { id: 3, text: "Update brand illustration style", businessImpact: "Modernize look and feel for 2026.", priority: 'medium', timeEstimate: '8h', deadline: 'TBD', completed: true },
    { id: 4, text: "Organize Figma component library", businessImpact: "Increase design team velocity.", priority: 'low', timeEstimate: '2h', deadline: 'TBD', completed: false },
];

function App() {
  const [tasks, setTasks] = useState(MOCK_TASKS);

  const toggleComplete = (taskId) => {
    setTasks(currentTasks =>
      currentTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="font-sans min-h-screen p-8" style={{ backgroundColor: designTokens.ui.background }}>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-light mb-8" style={{ color: designTokens.brand.primary }}>
          Anchor Task Board
        </h1>

        <div className="space-y-10">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {tasks.map(task => (
              <motion.div key={task.id} variants={itemVariants} className="h-full">
                <TaskCard
                  task={task}
                  onToggleComplete={toggleComplete}
                  onClick={() => console.log("Task clicked:", task.id)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default App;