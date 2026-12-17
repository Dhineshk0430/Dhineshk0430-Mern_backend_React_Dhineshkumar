import { useParams } from 'react-router-dom'

const Student = () => {

  const { id } = useParams()

  return (
    <div className="p-5">

      <h1 className="text-2xl font-bold">
        Student Details
      </h1>

      <h2>Student ID: {id}</h2>

    </div>
  )
}

export default Student