import React, { useState } from 'react'

const App = () => {

  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false)
  const handleClick =(value)=>{
    if(value==="AC"){
      setInput("");
      setShowHistory([]);
    }else if(value === "DEL"){
      setInput(input.slice(0,-1))
    }else if(value==="="){
      try{
        const result=eval(input);
        setHistory((prev)=>[...prev,`${input} = ${result}`]);
        setInput(eval(input).toString());
      }catch{
        setInput("Error")
      }
    }else if(value ==="HIS"){
      setShowHistory(!showHistory);
    }
    else{
      setInput(input+value);
    }
  }
  const buttons=[
    "AC","DEL","HIS","%","/","7","8","9","*","4","5","6","-","1","2","3","+","0",".","="
  ]
  return (
    <div className='h-screen flex justify-center items-center bg-gray-800 felx flex-col'>
      <div className='w-80 bg-gray-900 p-4 rounded-xl flex flex-col'>
        <div className='text-white text-right text-2xl mb-4 p-2 bg-black rounded'>
            {input || "0"}
          
        </div>

        <div className='grid grid-cols-4 gap-3'>

          {buttons.map((btn,index)=>(
             <button key={index} onClick={()=>
            handleClick(btn)} 
            className='bg-gray-700 text-white p-3 rounded hover:bg-gray-600'
            >
               {btn}
            </button>
          ))}
          

        </div>
        {showHistory && (
            <div className="mt-4 bg-black text-white p-2 rounded w-full flex flex-col">
              <h3 className='text-xl text-gary-500 mb-1'>History</h3>
              <div className='max-h-40 overflow-auto custom-scrollbar '>
                   {history.length === 0 ? (
                    <p className="text-gray-400 text-center text-sm">No History</p>
                  ) : (
                    history.map((item, index) => (
                      <div key={index} className="text-sm ">
                        {item}
                      </div>
                    ))
                  )}
              </div>
             
            </div>
          )}
      </div>

    </div>
  )
}

export default App