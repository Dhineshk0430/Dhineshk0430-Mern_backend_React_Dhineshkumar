
import React, { useState } from 'react'

const App = () => {

  const [fruit, setFruit] = useState("")
  const [fruits, setFruits] = useState([])
  const [editId, setEditId] = useState(null)

  // Add / Update Fruit
  const handleSubmit = () => {

    if (fruit.trim() === "") {
      return
    }

    if (editId !== null) {

      const updatedFruits = fruits.map((item, index) =>
        index === editId ? fruit : item
      )

      setFruits(updatedFruits)
      setEditId(null)

    } else {

      setFruits([...fruits, fruit])

    }

    setFruit("")
  }

  // Delete Fruit
  const handleDelete = (id) => {

    const filteredFruits = fruits.filter(
      (item, index) => index !== id
    )

    setFruits(filteredFruits)
  }

  // Edit Fruit
  const handleEdit = (id) => {

    setFruit(fruits[id])
    setEditId(id)

  }

  return (
    <div className="p-10">

      <h1 className="text-2xl font-bold mb-5">
        Fruit Management
      </h1>

      <input
        type="text"
        placeholder="Enter fruit name"
        value={fruit}
        onChange={(e) => setFruit(e.target.value)}
        className="border p-2 rounded mr-2"
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {editId !== null ? "Update" : "Add"}
      </button>

      <ul className="mt-5">

        {fruits.map((item, index) => (

          <li key={index} className="flex gap-3 mb-3">

            <span>{item}</span>

            <button
              onClick={() => handleEdit(index)}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(index)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>

          </li>

        ))}

      </ul>

    </div>
  )
}

export default App
