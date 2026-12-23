
import React, { useState } from 'react'

const UserList = () => {

  const [users, setUsers] = useState([
    { id: 1, name: "Dhinesh", email: "dhinesh@gmail.com" },
    { id: 2, name: "Arun", email: "arun@gmail.com" },
    { id: 3, name: "Kumar", email: "kumar@gmail.com" }
  ])

  const [editId, setEditId] = useState(null)

  const [editData, setEditData] = useState({
    name: "",
    email: ""
  })

  // Edit function
  const handleEdit = (user) => {
    setEditId(user.id)
    setEditData({
      name: user.name,
      email: user.email
    })
  }

  // Delete function
  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id))
  }

  // Input change function
  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    })
  }

  // Update function
  const handleUpdate = (e) => {
    e.preventDefault()

    setUsers(users.map(user =>
      user.id === editId
        ? { ...user, ...editData }
        : user
    ))

    setEditId(null)
    setEditData({ name: "", email: "" })
  }

  return (
    <div>
      <h2>User List</h2>

      {users.map(user => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>

          <button onClick={() => handleEdit(user)}>
            Edit
          </button>

          <button onClick={() => handleDelete(user.id)}>
            Delete
          </button>

          {editId === user.id && (
            <form onSubmit={handleUpdate}>
              <input
                type="text"
                name="name"
                value={editData.name}
                onChange={handleChange}
                placeholder="Enter name"
              />

              <input
                type="email"
                name="email"
                value={editData.email}
                onChange={handleChange}
                placeholder="Enter email"
              />

              <button type="submit">Save</button>
            </form>
          )}
        </div>
      ))}
    </div>
  )
}

export default UserList
