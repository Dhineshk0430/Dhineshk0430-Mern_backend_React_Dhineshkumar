import React from 'react'

const ActionButton = ({btn,children}) => {
  return (
    <>
    <div>
        <button className={`rounded-lg px-4 py-2 font-bold text-white ${btn === "save" ? "bg-blue-600" : "bg-red-600"}`}>
          {children}
        </button>
    </div>
      
    </>
  )
}

export default ActionButton
