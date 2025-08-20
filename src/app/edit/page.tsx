'use client';
import { useTodoContext } from '@/TodoContext';
import style from './page.module.css';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';


export default function page(){
   const searchParams = useSearchParams();
   const {todos, updateTodo, removeTodo} = useTodoContext();

   const todo = todos.find((value, index, obj) => value.id === Number(searchParams.get('id')!))

   const textAreaRef = useRef<HTMLTextAreaElement>(null);
   useEffect(() => textAreaRef.current?.focus(), []);

   function handleEdit(){
      if (todo === undefined) return;
      if (textAreaRef.current === null || 
         textAreaRef.current!.value === ""){ 
         removeTodo(todo!.id);
         return;
      }
      if (textAreaRef.current!.value === todo?.text) return;

      updateTodo(todo.id, {text: textAreaRef.current!.value, done: todo.done});
   }

   return (
      <>
         <header>
            <h1>PAGINA DE EDIÇÃO DE ITENS</h1>
         </header>
          <main className={style.writeBoard}>
            <textarea 
               defaultValue={todo?.text}
               ref={textAreaRef}
               className={style.textArea}
               placeholder="Digite o novo item aqui..."
            />
          </main>
         <footer>
            <Link href="/" className={style.goBackButton}>{'←'}</Link>
            <Link onClick={handleEdit} href="/" className={style.submitButton}>{'→'}</Link>
         </footer>
      </>
   );
}