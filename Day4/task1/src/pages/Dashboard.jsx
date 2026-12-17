import { Link, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div className="p-5">

      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <div className="flex gap-5 mt-5">

        <Link to="profile">Profile</Link>

        <Link to="settings">Settings</Link>

      </div>

      <hr className="my-5" />

      <Outlet />

    </div>
  )
}

export default Dashboard