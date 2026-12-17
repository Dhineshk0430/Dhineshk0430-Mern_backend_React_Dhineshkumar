import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="flex gap-6 bg-blue-600 p-4 text-white">

      <NavLink to="/">Home</NavLink>

      <NavLink to="/login">Login</NavLink>

      <NavLink to="/dashboard">Dashboard</NavLink>

      <NavLink to="/student/101">Student</NavLink>

    </nav>
  )
}

export default Navbar