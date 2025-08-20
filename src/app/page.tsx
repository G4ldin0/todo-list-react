'use client';
import styles from "./page.module.css";
import Link from "next/link";
import TodoItem from "./ui/todoItem";
import { Todo } from "./model/Todo";
import { useState } from "react";
import { useTodoContext } from "@/TodoContext";

export default function Home() {

  const [myTodo, setMyTodo] = useState<Todo>({id: 0, text:'lavar a louça', done:false});

  const {todos} = useTodoContext();

  return (
    <div className={styles.homeScreen}>
      <header>Todo list</header>
      <main className={styles.mainContent}>
        {todos.map((todo, index) => {
          return <TodoItem key={todo.id} todoObj={todo}></TodoItem> 
        })}
      </main>
      <footer>
      <Link className={styles.linkButton} href={'/add'}>add todo</Link>
      </footer>
    </div>
  );
}
