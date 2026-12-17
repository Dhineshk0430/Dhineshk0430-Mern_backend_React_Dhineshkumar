import React from 'react'
import { useNavigate } from 'react-router-dom'

const Product = () => {
const goback = useNavigate()

const handleClick = ()=>{
    goback(-1)
}


  return (
    <>
    <div className="bg-amber-400 h-screen flex flex-col justify-center items-center">
    <h2 className="text-2xl font-bold">Products</h2>
    <button  className='bg-blue-600 p-3 w-50 rounded-2xl text-white' onClick={handleClick}>GO Back</button>
   </div>
    </>
    
  )
}

export default Product
