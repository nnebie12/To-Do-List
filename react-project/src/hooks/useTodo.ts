import { useState, useEffect, useMemo } from 'react';
import type { FilterType, Task, Theme, ThemeType } from '../types/todoTypes';

export const useTodo = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState<string>('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [theme, setTheme] = useState<ThemeType>('mission');

  const themes: Record<ThemeType, Theme> = {
    mission: {
      name: '🎯 Planificateur de mission',
      bg: 'from-blue-50 to-indigo-50',
      accent: 'bg-blue-600',
      hover: 'hover:bg-blue-700',
      border: 'border-blue-200'
    },
    routine: {
      name: '☀️ Routine du matin',
      bg: 'from-orange-50 to-amber-50',
      accent: 'bg-orange-600',
      hover: 'hover:bg-orange-700',
      border: 'border-orange-200'
    },
    checklist: {
      name: '✅ Check-list de révision',
      bg: 'from-green-50 to-emerald-50',
      accent: 'bg-green-600',
      hover: 'hover:bg-green-700',
      border: 'border-green-200'
    }
  };

  // 📦 Chargement initial des tâches
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('dailyTasks') || '[]') as Task[];
    setTasks(saved);
  }, []);

  // 💾 Persistance locale
  useEffect(() => {
    localStorage.setItem('dailyTasks', JSON.stringify(tasks));
  }, [tasks]);

  // ➕ Ajout d'une tâche
  const addTask = (): void => {
    if (newTask.trim()) {
      const task: Task = {
        id: Date.now(),
        text: newTask,
        done: false,
        createdAt: new Date().toISOString()
      };
      setTasks([...tasks, task]);
      setNewTask('');
    }
  };

  // ✅ Basculer l'état d'une tâche
  const toggleTask = (id: number): void => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  // ❌ Supprimer une tâche
  const deleteTask = (id: number): void => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // 🔍 Filtrage des tâches
  const filteredTasks: Task[] = useMemo(() => {
    return tasks.filter(task => {
      if (filter === 'done') return task.done;
      if (filter === 'todo') return !task.done;
      return true;
    });
  }, [tasks, filter]);

  // 📊 Calcul du nombre de tâches restantes
  const remainingCount: number = useMemo(() => tasks.filter(t => !t.done).length, [tasks]);

  // 🎨 Thème courant
  const currentTheme: Theme = themes[theme];

  return {
    tasks,
    newTask,
    setNewTask,
    filter,
    setFilter,
    theme,
    setTheme,
    addTask,
    toggleTask,
    deleteTask,
    filteredTasks,
    remainingCount,
    currentTheme,
    allThemes: themes, 
  };
};

export type UseTodoReturnType = ReturnType<typeof useTodo>;
