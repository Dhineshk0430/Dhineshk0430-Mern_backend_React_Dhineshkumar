import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const prodcutnav = useNavigate()

    const handleclick = ()=>{
            prodcutnav("/product")
    }

  return (
    <>
      <div className="bg-amber-400 h-screen flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold">Home</h2>
      <button className='bg-blue-600 p-3 w-50 rounded-2xl text-white' onClick={handleclick}>Click to product</button>
      </div>
    </>
  )
}

export default Home
