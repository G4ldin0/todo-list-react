'use client';
import { useTodoContext } from '@/TodoContext';
import style from './page.module.css';
import Link from 'next/link';
import { useRef, useEffect } from 'react';


export default function page(){
   const textAreaRef = useRef<HTMLTextAreaElement>(null);
   useEffect(() => textAreaRef.current?.focus(), []);

   const {addTodoItem} = useTodoContext();

   function handleAdd(){
      if (textAreaRef.current === null) {
         console.log('texto sem nada ....');
         return;
      }
      addTodoItem(textAreaRef.current.value);
   }

   return (
      <>
         <header>
            <h1>PAGINA DE CRIAÇÃO DE NOVO ITEM</h1>
         </header>
          <main className={style.writeBoard}>
            <textarea 
               ref={textAreaRef}
               className={style.textArea}
               placeholder="Digite o novo item aqui..."
            />
          </main>
         <footer>
            <Link href="/" className={style.goBackButton}>{'←'}</Link>
            <Link onClick={handleAdd} href="/" className={style.submitButton}>{'→'}</Link>
         </footer>
      </>
   );
}