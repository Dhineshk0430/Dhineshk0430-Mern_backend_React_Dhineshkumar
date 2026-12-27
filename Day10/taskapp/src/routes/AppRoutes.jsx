import { Navigate, Route, Routes } from 'react-router-dom'
import Task1 from '../pages/Task1'
import Task2 from '../pages/Task2'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/task1" replace />} />
      <Route path="/task1" element={<Task1 />} />
      <Route path="/task2" element={<Task2 />} />
      <Route path="*" element={<Navigate to="/task1" replace />} />
    </Routes>
  )
}

export default AppRoutes
