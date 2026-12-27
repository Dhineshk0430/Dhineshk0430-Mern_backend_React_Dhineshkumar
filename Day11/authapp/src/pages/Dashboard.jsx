import { Link, useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import { STORAGE_KEYS } from '../constants/authFields'
import { getStoredJson } from '../utils/storage'

const Dashboard = () => {
  const navigate = useNavigate()
  const currentUser = getStoredJson(STORAGE_KEYS.CURRENT_USER, null)

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER)
    navigate('/login')
  }

  return (
    <div className="mx-auto max-w-md">
      <Card title="Dashboard" subtitle="User profile loaded from localStorage">
        {currentUser ? (
          <div className="space-y-4">
            <div className="space-y-2 rounded border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800">
              <p>
                <span className="font-semibold">Name:</span> {currentUser.userName}
              </p>
              <p>
                <span className="font-semibold">Email:</span> {currentUser.userEmail}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full cursor-pointer rounded bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="space-y-3 text-sm text-gray-600">
            <p>No active user found. Please register and log in first.</p>
            <div className="flex gap-3">
              <Link
                to="/register"
                className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
              >
                Register
              </Link>
              <Link
                to="/login"
                className="rounded border border-gray-300 px-4 py-2 font-semibold text-gray-700 hover:bg-gray-100"
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

export default Dashboard
