import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import Card from '../components/Card'
import {
  INITIAL_REGISTER_DATA,
  REGISTER_FIELDS,
  STORAGE_KEYS,
} from '../constants/authFields'
import { getStoredJson } from '../utils/storage'

const Register = () => {
  const [formData, setFormData] = useState(INITIAL_REGISTER_DATA)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setError('')
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleRegister = (e) => {
    e.preventDefault()

    const userName = formData.userName.trim()
    const userEmail = formData.userEmail.trim()
    const userPassword = formData.userPassword

    if (!userName || !userEmail || !userPassword) {
      setError('Please fill in all fields.')
      return
    }

    const data = getStoredJson(STORAGE_KEYS.USERS, [])
    const existing = data.find((user) => user.userEmail === userEmail)
    if (existing) {
      setError('An account with this email is already registered.')
      return
    }

    const newUser = {
      id: Date.now(),
      userName,
      userEmail,
      userPassword,
    }

    const updatedData = [...data, newUser]
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(updatedData))

    setFormData(INITIAL_REGISTER_DATA)
    alert('Registration successful! Please login.')
    navigate('/login')
  }

  return (
    <div className="mx-auto max-w-md">
      <Card
        title="Register"
        subtitle="Create an account to save your details in local storage."
      >
        <AuthForm
          fields={REGISTER_FIELDS}
          formData={formData}
          onChange={handleChange}
          onSubmit={handleRegister}
          submitLabel="Register"
          error={error}
          footer={
            <>
              Already registered?{' '}
              <Link to="/login" className="font-semibold text-blue-600 hover:underline">
                Go to Login
              </Link>
            </>
          }
        />
      </Card>
    </div>
  )
}

export default Register
