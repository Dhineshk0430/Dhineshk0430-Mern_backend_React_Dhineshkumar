import React from 'react'

const Card = ({title,children}) => {
  return (
    <>
      <div className="rounded-lg border bg-white p-4 shadow-md">
        <h2 className="text-xl font-bold">{title}</h2>
        {children}
      </div>
    </>
  )
}

export default Card
