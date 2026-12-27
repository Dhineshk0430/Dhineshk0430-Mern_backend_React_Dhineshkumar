import { useState } from 'react'
import Card from '../components/Card'
import UserFormFields from '../components/UserFormFields'
import { INITIAL_USER_DATA } from '../constants/userFields'

const Task1 = () => {
  const [userData, setUserData] = useState(INITIAL_USER_DATA)

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <Card
        title="Task 1: Set Up Controlled Inputs with State"
        subtitle="Controlled text inputs bound to a single userData state object."
      >
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <UserFormFields userData={userData} onChange={handleChange} />
        </form>
      </Card>

      <Card title="Live State (userData)">
        <div className="space-y-1 text-sm text-gray-700">
          <p>
            <span className="font-semibold">userName:</span> {userData.userName || '""'}
          </p>
          <p>
            <span className="font-semibold">userEmail:</span> {userData.userEmail || '""'}
          </p>
          <p>
            <span className="font-semibold">userAge:</span> {userData.userAge || '""'}
          </p>
        </div>
      </Card>
    </div>
  )
}

export default Task1
