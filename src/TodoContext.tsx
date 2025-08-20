'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Todo = {
  id: number;
  text: string;
  done: boolean;
};
interface TodoContextType {
   todos: Todo[];
   addTodoItem: (text: string) => void;
   toggleTodo: (id: number) => void;
   updateTodo: (id: number, newData: Partial<Omit<Todo, 'id'>>) => void;
   removeTodo: (id: number) => void;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const useTodoContext = () => {
   const context = useContext(TodoContext);
   if (!context) {
      throw new Error('useTodoContext must be used within a TodoProvider');
   }
   return context;
};

export const TodoProvider = ({ children }: { children: ReactNode }) => {
   const [todos, setTodos] = useState<Todo[]>([]);

   const addTodoItem = (text: string) => {
      setTodos(prev => [
         ...prev,
         { id: Date.now(), text, done: false }
      ]);
   };

   const toggleTodo = (id: number) => {
      setTodos(prev =>
         prev.map(todo =>
            todo.id === id ? { ...todo, done: !todo.done } : todo
         )
      );
   };

   const updateTodo = (id: number, newData: Partial<Omit<Todo, 'id'>>) => {
      setTodos(prev =>
         prev.map(todo =>
            todo.id === id ? { ...todo, ...newData } : todo
         )
      );
   };

   const removeTodo = (id: number) => {
      setTodos(prev => prev.filter(todo => todo.id !== id));
   };

   return (
      <TodoContext.Provider value={{ todos, addTodoItem, toggleTodo, updateTodo, removeTodo }}>
         {children}
      </TodoContext.Provider>
   );
};
