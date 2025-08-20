import clsx from 'clsx';
import { Todo } from '../model/Todo';
import style from './ui.module.css';
import Link from 'next/link';
import { useTodoContext } from '@/TodoContext';

export default function TodoItem({todoObj}: {todoObj:Todo}){
   
   const {toggleTodo, removeTodo} = useTodoContext()
   
   return (
   <div className={style.todoItem}>
      <div className={style.checkBox} onClick={() => toggleTodo(todoObj.id)}>
        {todoObj.done && <div className={style.checked}></div>}
      </div>
      <div className={clsx(style.item, {[style.textDone]: todoObj.done })}>
         <Link href={`/edit?id=${todoObj.id}`}>
            {todoObj.text.slice(0, 50)}
         </Link>
      </div>
      <div className={style.removeButton} onClick={() => removeTodo(todoObj.id)}></div>
   </div>
   );
}