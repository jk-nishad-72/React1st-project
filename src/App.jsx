
import React from 'react'
import { useState } from 'react';
import Read from './components/Read';
import Create from './components/Create';

const App = () => {

  const [todos, settodos] = useState([

    { id:1, title: "Are bhai kam krle", isCompeted: false }

  ]);


  return (
    <div className='lg:w-screen h-screen   flex flex-col lg:flex-row gap-10 lg:px-10 lg:py-10 px-[2rem] py-[3rem] bg-gray-800 text-white'>

    <Create todos={todos}  settodos={settodos} />
    <Read   todos={todos}  settodos={settodos}  />
    </div>
  )
}

export default App