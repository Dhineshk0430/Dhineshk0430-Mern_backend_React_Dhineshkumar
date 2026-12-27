import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `rounded px-4 py-1.5 text-sm font-semibold transition ${
      isActive
        ? 'bg-white text-blue-600'
        : 'text-white hover:bg-blue-500'
    }`

  return (
    <nav className="flex items-center justify-between bg-blue-600 px-6 py-3 text-white shadow">
      <h1 className="text-base font-bold">React Day 10</h1>
      <div className="flex gap-3">
        <NavLink to="/task1" className={linkClass}>
          Task 1
        </NavLink>
        <NavLink to="/task2" className={linkClass}>
          Task 2
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
