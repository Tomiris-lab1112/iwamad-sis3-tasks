import React, {
  createContext,
  useContext,
  useState,
} from 'react';

export type Task = {
  id: number;
  title: string;
};

type TasksContextType = {
  tasks: Task[];
  addTask: (title: string) => boolean;
  deleteTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextType | undefined>(
  undefined
);

export function TasksProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Complete SIS 3 project' },
    { id: 2, title: 'Prepare for endterm' },
    { id: 3, title: 'Review lecture notes' },
  ]);

  const addTask = (title: string): boolean => {
    const cleanTitle = title.trim();

    if (!cleanTitle) return false;

    setTasks((previous) => {
      if (
        previous.some(
          (task) =>
            task.title.toLowerCase() === cleanTitle.toLowerCase()
        )
      ) {
        return previous;
      }

      return [
        ...previous,
        { id: Date.now(), title: cleanTitle },
      ];
    });

    return true;
  };

  const deleteTask = (id: number) => {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  };

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error('useTasks must be used inside TasksProvider');
  }

  return context;
}
