import { useState } from "react"

const App = () => {

const [count , setCount] = useState(0)
const [value, setValue] = useState("Click Button for counter")

const handleIncrement = ()=>{
      setCount(count+1)
      setValue("Value increased by 1")

}

const handleDecrement = ()=>{
      setCount(count-1)
      setValue("Value Decreased by 1")

}

const handleRest = ()=>{
      setCount(0)
      setValue("Rest Done")

}

  return (
    <>
      <div className="bg-amber-500 h-screen gap-5 flex flex-col justify-center items-center">
        <div>
        <h1 className="font-bold text-3xl">Count : {count}</h1>
      </div>
      <div className="flex justify-between gap-7 font-medium">
        <button className="bg-blue-600 text-amber-50 w-30 rounded-2xl" onClick={handleIncrement}>Increment</button>
        <button className="bg-blue-600 text-amber-50 w-30 rounded-2xl" onClick={handleDecrement}>Decrement</button>
        <button className="bg-blue-600 text-amber-50 w-30 rounded-2xl" onClick={handleRest}>Rest</button>
      </div>
      <div>
        <p className="font-medium">{value}</p>
      </div>
      </div>
    </>
  )
}

export default App
