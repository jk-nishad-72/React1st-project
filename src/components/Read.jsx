import React from 'react'
import { toast } from 'react-toastify';

const Read = (props) => {



  const todos = props.todos;
  const settodos = props.settodos;
  // delete handlre  ( that is delet button that delet tasks )  
  const DeletHandler = (id) => {
    // console.log(id);
    const filtedtodo = todos.filter((todo) => todo.id != id);
    // console.log(filtedtodo)
    settodos(filtedtodo)
    toast.error('Todo Deleted ') 
  };



  const renderData = todos.map((todo) => { 
    return (
      <li className='w-full   flex  gap-5 justify-between bg-gray-900 px-5 py-5 rounded-xl'>
        {todo.title}   <span onClick={() => DeletHandler(todo.id)} className='text-red-400' >Delete</span>
      </li>)

  })

  return (
    <div className='lg:w-[40%] border rounded-xl bg-emerald-200 lg:px-10 lg:py-10 p-[1rem] flex flex-col gap-5'>
      <h1 className='text-pink-400 lg:text-8xl text-6xl  font-thin border-b-2 '> Todo List  </h1> 
      <ul className='w-full  flex flex-col gap-5  '> {renderData} </ul>
    </div> 
  )
}

export default Read