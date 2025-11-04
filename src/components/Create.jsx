import React from 'react'
import { useState } from 'react';
import { nanoid } from 'nanoid';
import { useForm, } from "react-hook-form"
import { toast } from 'react-toastify';



const Create = (props) => {


    const todos = props.todos;
    const settodos = props.settodos;
    // const [title, settitle] = useState("");


    const {
         register,
         handleSubmit,
         reset,
         formState:{ errors },
         
    } = useForm();



    const submitHandler = (data) => {
        

        // const newtodo = {
        //     id: nanoid(),
        //     title,
        //     isCompeted: false,
        // } 

        data.id=nanoid();
        data.isCompeted = false;


        let copytodo = [...todos];
        copytodo.push(data)
        settodos(copytodo)
        // console.log(todos)

        toast.success(' Todo Created ')
       reset();
    }



    return (
        <div className='lg:w-[70%] lg:px-20 lg:py-20  '>

            <form onSubmit={handleSubmit(submitHandler)} className=' flex  flex-col lg:gap-10  relative' > 
                <h1 className='lg:text-7xl text-4xl font-thin'> Set <span className='text-green-500'>Remainders </span> for <br /> tasks  </h1>
                <input

                  className='lg:w-[30rem] text-2xl px-1 py-1 border-b mt-5  text-emerald-400'
                    {...register('title' ,{required:'title can not be empty '})} 
                    type="text"
                    placeholder='+ Add Tasks'
                    


                />
                
                <small className='text-red-600 text-xl  '>{errors?.title?.message}</small>
               
                <button className='w-45 text-2xl px-2 py-2 mt-10 rounded-[5px] bg-green-500'>Create Todo </button>
            </form>
        </div>

    )
}

export default Create