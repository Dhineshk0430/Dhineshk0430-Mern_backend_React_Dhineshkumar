import React, { useState } from 'react'

const App = () => {

const [data, setData]= useState([1,2,3,4,5,6,7,8,9,10])
const [input, setInput] = useState("")

const handleAdd = ()=>{
setData([...data, input])
setInput("")
}

  return (
    <>
    <div>
        {data.map((e,i)=>(
          <h2 key={i}>{e}</h2>
        ))}
      <input type="text" value={input} onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={handleAdd}>ADD Data</button>
    </div>

    </>
  )
}

export default App
