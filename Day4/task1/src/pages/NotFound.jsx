import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="text-center p-10">

      <h1 className="text-5xl font-bold text-red-600">
        404
      </h1>

      <h2>Page Not Found</h2>

      <Link to="/" className="text-blue-600 underline">
        Go Home
      </Link>

    </div>
  )
}

export default NotFound