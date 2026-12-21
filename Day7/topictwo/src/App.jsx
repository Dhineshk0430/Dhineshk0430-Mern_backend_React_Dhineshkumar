import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { UserProfile, ProductManagement, EmployeeEditor } from './Tasks.jsx'

const tasks = [
  { path: '/profile', title: 'User Profile', component: UserProfile },
  { path: '/product', title: 'Product Management', component: ProductManagement },
  { path: '/employee', title: 'Employee Editor', component: EmployeeEditor },
]

const App = () => {
  return (
    <>
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">React state practice</p>
        <h1 className="mt-2 text-3xl font-bold">Objects</h1>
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
          <Route path="/" element={<Navigate to="/profile" replace />} />
          {tasks.map(({ path, component: Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<Navigate to="/profile" replace />} />
        </Routes>
      </div>
    </>
  )
}

export default App



