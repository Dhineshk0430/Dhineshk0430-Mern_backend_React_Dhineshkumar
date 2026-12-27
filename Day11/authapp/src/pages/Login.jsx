import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import Card from '../components/Card'
import {
  INITIAL_LOGIN_DATA,
  LOGIN_FIELDS,
  STORAGE_KEYS,
} from '../constants/authFields'
import { getStoredJson } from '../utils/storage'

const Login = () => {
  const [formData, setFormData] = useState(INITIAL_LOGIN_DATA)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setError('')
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleLogin = (e) => {
    e.preventDefault()

    const userEmail = formData.userEmail.trim()
    const userPassword = formData.userPassword

    if (!userEmail || !userPassword) {
      setError('Please enter both email and password.')
      return
    }

    const data = getStoredJson(STORAGE_KEYS.USERS, [])
    const matchedUser = data.find(
      (user) => user.userEmail === userEmail && user.userPassword === userPassword,
    )

    if (!matchedUser) {
      setError('Invalid email or password.')
      return
    }

    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(matchedUser))
    setFormData(INITIAL_LOGIN_DATA)
    navigate('/dashboard')
  }

  return (
    <div className="mx-auto max-w-md">
      <Card
        title="Login"
        subtitle="Sign in with your registered email and password."
      >
        <AuthForm
          fields={LOGIN_FIELDS}
          formData={formData}
          onChange={handleChange}
          onSubmit={handleLogin}
          submitLabel="Login"
          error={error}
          footer={
            <>
              New user?{' '}
              <Link to="/register" className="font-semibold text-blue-600 hover:underline">
                Create an account
              </Link>
            </>
          }
        />
      </Card>
    </div>
  )
}

export default Login
