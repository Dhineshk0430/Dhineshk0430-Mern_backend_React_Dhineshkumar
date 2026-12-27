import { useState } from 'react'
import Card from '../components/Card'
import UserFormFields from '../components/UserFormFields'
import { INITIAL_USER_DATA } from '../constants/userFields'

const Task2 = () => {
  const [userData, setUserData] = useState(INITIAL_USER_DATA)
  const [arr, setArr] = useState([])

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    })
  }

  const handleClick = (e) => {
    e.preventDefault()

    const obj = {
      id: Date.now(),
      userName: userData.userName,
      userEmail: userData.userEmail,
      userAge: userData.userAge,
    }

    setArr((prev) => [...prev, obj])
    setUserData(INITIAL_USER_DATA)
    alert('Task Added Successfully!')
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <Card
        title="Task 2: Create a Record with Add Task"
        subtitle="Prevent default reload, append record with unique id, and reset inputs."
      >
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <UserFormFields userData={userData} onChange={handleChange} />
          <button
            type="submit"
            onClick={handleClick}
            className="w-full cursor-pointer rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Add Task
          </button>
        </form>
      </Card>

      <Card title={`Saved Records (${arr.length})`}>
        {arr.length === 0 ? (
          <p className="text-sm text-gray-500">No records added yet.</p>
        ) : (
          <div className="space-y-3">
            {arr.map((item) => (
              <div
                key={item.id}
                className="rounded border border-gray-200 bg-gray-50 p-3 text-sm text-gray-800"
              >
                <p className="text-xs text-gray-500">ID: {item.id}</p>
                <p>
                  <span className="font-semibold">Name:</span> {item.userName}
                </p>
                <p>
                  <span className="font-semibold">Email:</span> {item.userEmail}
                </p>
                <p>
                  <span className="font-semibold">Age:</span> {item.userAge}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}

export default Task2
