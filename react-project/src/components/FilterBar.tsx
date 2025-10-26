import React from 'react';
import type { FilterType, Task, Theme } from '../types/todoTypes';

interface Props {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  tasks: Task[];
  remainingCount: number;
  currentTheme: Theme;
}

const FilterBar: React.FC<Props> = ({ filter, setFilter, tasks, remainingCount, currentTheme }) => (
  <div className="filter-bar">
    <div className="filter-buttons">
      {['all', 'todo', 'done'].map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f as FilterType)}
          className={`filter-btn ${
            filter === f ? `${currentTheme.accent} text-white` : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {f === 'all' && `Toutes (${tasks.length})`}
          {f === 'todo' && `À faire (${remainingCount})`}
          {f === 'done' && `Faites (${tasks.length - remainingCount})`}
        </button>
      ))}
    </div>
    <div className="filter-summary">
      {remainingCount} tâche{remainingCount !== 1 ? 's' : ''} restante{remainingCount !== 1 ? 's' : ''}
    </div>
  </div>
);

export default FilterBar;
