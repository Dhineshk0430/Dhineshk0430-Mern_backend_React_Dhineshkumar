import React from 'react'
import Card from './components/Card'
import ActionButton from './components/ActionButton'

const App = () => {
  return (
    <>
     <div className="min-h-screen bg-gray-100 p-10">
       <div className="grid grid-cols-2 gap-4">
        <Card title="Student Details">
          <p>Name : Dhinesh Kumar</p>
          <p>Course : MERN</p>
      </Card>
      <Card title="Batch Timing">
        <p>12Pm to 2Pm</p>
      </Card>
      <Card title="Student Details">
          <p>Name : Ajith Kumar</p>
          <p>Course : MERN</p>
      </Card>
       <Card title="Batch Timing">
        <p>12Pm to 2Pm</p>
      </Card>
      
      </div>
      <div className="mt-6 flex gap-4">
        
        <ActionButton btn="save">
            Save
        </ActionButton>
         
        <ActionButton btn="delete">
            Delete
        </ActionButton>

      </div>
     </div>
    </>
  )
}

export default App
