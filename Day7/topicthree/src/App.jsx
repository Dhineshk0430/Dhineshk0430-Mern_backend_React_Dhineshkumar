import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { StudentManagement, EmployeeManagement, ShoppingCart } from './Tasks.jsx'

const tasks = [
  { path: '/students', title: 'Student Management', component: StudentManagement },
  { path: '/employees', title: 'Employee Management', component: EmployeeManagement },
  { path: '/cart', title: 'Shopping Cart', component: ShoppingCart },
]

const App = () => {
  return (
    <>
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">React state practice</p>
        <h1 className="mt-2 text-3xl font-bold">Arrays of Objects</h1>
        <nav className="my-6 flex flex-wrap gap-2" aria-label="Tasks">
          {tasks.map((e, i) => (
            <NavLink key={e.path} to={e.path} className={({ isActive }) =>
              isActive ? 'tab active' : 'tab'
            }>
              {i + 1}. {e.title}
            </NavLink>
          ))}
        </nav>
        <Routes>
          <Route path="/" element={<Navigate to="/students" replace />} />
          {tasks.map(({ path, component: Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<Navigate to="/students" replace />} />
        </Routes>
      </div>
    </>
  )
}

export default App



