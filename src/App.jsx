import { CopyPlus } from 'lucide-react';
import { X } from 'lucide-react';
import React, { useState } from 'react'

const App = () => {


  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [task, setTask] = useState([]);

  const submitHandler = (e)=>{
    e.preventDefault();
    
    const copyTask = [...task];

    copyTask.push({title, details});

    setTask(copyTask);
    

    setTitle('');
    setDetails('');
  }

  const deleteNode = (idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  }


  return (
    <div className='h-screen bg-black text-white lg:flex'>

      <form onSubmit={(e)=>{
        submitHandler(e);
      }} className='flex gap-4 lg:w-1/2 p-10 flex-col items-start '>

        <h1 className='text-3xl font-bold'>Notes</h1>

          {/* HEADING INPUT */}

          <input type="text" placeholder='Enter Notes Heading'
          className='px-5 w-full py-2 font-medium border-2 rounded ' 
          value={title} 
          onChange={(e)=>{
             setTitle(e.target.value);
          }} />
        
          {/* DETAIL INPUT */}

          <textarea type="text" placeholder='Enter Details'
          className='px-5 w-full h-20 py-2 font-medium flex items-start flex-row border-2 rounded '
          value={details} onChange={(e)=>{
            setDetails(e.target.value);
          }}/>
      
          <button className='bg-white w-full font-medium text-black px-5 py-2 rounded active:bg-gray-400 '>Add Notes</button>
        
      </form>
 
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-3xl font-bold'>Your Notes</h1>
        <div className='flex flex-wrap justify-start items-start gap-5 mt-5 h-[90%] overflow-auto'>
          
          {task.map(function(ele, idx){

            return <div key={idx} className='flex justify-between items-start flex-col relative pt-9 pb-4 px-4 h-52 w-40 rounded-xl text-black bg-[url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)] bg-cover'>
              {/* <h2 className='absolute top-5 right-3 bg-red-400 p-1 text-xs rounded-full'><X size={15}/></h2> */}
              
              <div>
                <h3 className='leading-tight text-lg font-bold'>{ele.title}</h3>
                <p className='mt-3 leading-tight text-sm font-medium text-gray-600'>{ele.details}</p>
              </div>

               <button onClick={()=>{
                deleteNode(idx);
               }} className='py-1 cursor-pointer active:scale-95 text-xs w-full rounded-full font-bold bg-red-600 text-white '>Delete</button>
            </div>

          })}


        </div>
      </div>

    </div>
  )
}

export default App