import { useNavigate } from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate()

  const handleLogin = () => {
    navigate('/dashboard')
  }

  return (
    <div className="p-5">

      <h1 className="text-2xl font-bold">Login Page</h1>

      <input
        type="text"
        placeholder="Enter Username"
        className="border p-2 m-2"
      />

      <input
        type="password"
        placeholder="Enter Password"
        className="border p-2 m-2"
      />

      <button
        onClick={handleLogin}
        className="bg-blue-600 text-white p-2 rounded"
      >
        Login
      </button>

    </div>
  )
}

export default Login