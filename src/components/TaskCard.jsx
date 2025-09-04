// src/components/TaskCard.jsx
import React from 'react';
import { designTokens } from '../constants';
import { normalizePriority, formatTimeEstimate, formatDueDate } from '../utils/formatters';
import { Clock, Check } from 'lucide-react';

const TaskCard = ({ task, onToggleComplete, onClick }) => {
  const priorityKey = normalizePriority(task.priority);
  const priorityStyle = designTokens.priority[priorityKey];

  return (
    <div
      onClick={onClick}
      className="w-full h-full cursor-pointer rounded-lg border-2 p-4 flex flex-col gap-3 transition-shadow hover:shadow-lg"
      style={{ backgroundColor: priorityStyle.bg, borderColor: priorityStyle.color }}
    >
      <div className="flex justify-between items-center">
        <div className="text-xs font-bold uppercase px-3 py-1 border rounded-full" style={{ color: priorityStyle.color, borderColor: priorityStyle.color }}>
          {task.priority} Priority
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleComplete(task.id); }}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center`}
          style={{ backgroundColor: task.completed ? priorityStyle.color : 'transparent', borderColor: priorityStyle.color }}
        >
          {task.completed && <Check size={16} style={{ color: priorityStyle.bg }} />}
        </button>
      </div>
      <div className="flex-grow">
        <h4 className="font-bold text-base" style={{ color: designTokens.ui.text.primary }}>
          {task.text || task.shortText}
        </h4>
        <p className="text-sm mt-1" style={{ color: designTokens.ui.text.secondary }}>
          {task.businessImpact}
        </p>
      </div>
      <div className="border-t mt-auto pt-2 flex justify-between items-center text-xs" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
        <div className="flex items-center gap-1.5" style={{ color: designTokens.ui.text.secondary }}>
          <Clock size={14} />
          <span>{formatTimeEstimate(task.timeEstimate)} Estimate</span>
        </div>
        <div className="font-semibold" style={{ color: designTokens.ui.text.primary }}>
          {formatDueDate(task.deadline)}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;