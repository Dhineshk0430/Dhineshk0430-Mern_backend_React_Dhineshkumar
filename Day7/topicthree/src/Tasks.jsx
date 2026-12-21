import { useRef, useState } from 'react'

export const StudentManagement = () => {
  const [students, setStudents] = useState([
    { id: 1, name: "Bala", marks: 80 },
    { id: 2, name: "Arun", marks: 65 },
    { id: 3, name: "Priya", marks: 90 }
  ])
  const nextId = useRef(4)
  const [name, setName] = useState("")
  const [marks, setMarks] = useState("")
  const [editId, setEditId] = useState(null)
  const [updated, setUpdated] = useState({ name: "", marks: "" })

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim() || marks === "" || Number(marks) < 0 || Number(marks) > 100) return
    const student = { id: nextId.current++, name: name.trim(), marks: Number(marks) }
    setStudents((p) => [...p, student])
    setName("")
    setMarks("")
  }

  const handleUpdate = (id) => {
    const student = students.find((e) => e.id === id)
    setUpdated({ name: student.name, marks: student.marks })
    setEditId(id)
  }

  const handleSave = () => {
    if (!updated.name.trim() || updated.marks === "" || Number(updated.marks) < 0 || Number(updated.marks) > 100) return
    setStudents((p) => [...p].map((e) => e.id === editId
      ? { ...e, name: updated.name.trim(), marks: Number(updated.marks) } : e))
    setEditId(null)
  }

  const handleDelete = (id) => {
    setStudents((p) => [...p].filter((e) => e.id !== id))
    setEditId(null)
  }

  const increaseMarks = () => {
    setStudents((p) => [...p].map((e) => ({ ...e, marks: Math.min(100, e.marks + 5) })))
  }

  const above75 = students.filter((e) => e.marks > 75)

  return (
    <>
      <div className="panel">
        <h2 className="heading">Student Management System</h2>
        <form className="row" onSubmit={handleAdd}>
          <input className="field" aria-label="Student name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className="field" aria-label="Student marks" type="number" min="0" max="100" placeholder="Marks" value={marks} onChange={(e) => setMarks(e.target.value)} required />
          <button className="btn">Add Student</button>
        </form>
        <button className="btn" onClick={increaseMarks}>Increase All Marks by 5</button>
        <p className="muted">Total students: {students.length}</p>
        {students.map((e) => (
          <div className="item" key={e.id}>
            {editId === e.id ? (
              <div className="row">
                <input className="field" aria-label="Edit student name" value={updated.name} onChange={(ev) => setUpdated((p) => ({ ...p, name: ev.target.value }))} />
                <input className="field" aria-label="Edit student marks" type="number" min="0" max="100" value={updated.marks} onChange={(ev) => setUpdated((p) => ({ ...p, marks: ev.target.value }))} />
              </div>
            ) : <p>#{e.id} · {e.name} · {e.marks} marks</p>}
            <div className="row">
              {editId === e.id ? (
                <><button className="btn" onClick={handleSave}>Save</button><button className="secondary" onClick={() => setEditId(null)}>Cancel</button></>
              ) : <button className="secondary" onClick={() => handleUpdate(e.id)}>Update</button>}
              <button className="danger" onClick={() => handleDelete(e.id)}>Delete</button>
            </div>
          </div>
        ))}
        <div>
          <h3 className="font-semibold">Students scoring above 75</h3>
          {above75.length ? above75.map((e) => <p key={e.id}>{e.name} · {e.marks}</p>) : <p className="muted">No students yet.</p>}
        </div>
      </div>
    </>
  )
}

export const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Arun", salary: 25000 },
    { id: 2, name: "Kumar", salary: 30000 },
    { id: 3, name: "Priya", salary: 35000 }
  ])
  const nextId = useRef(4)
  const [name, setName] = useState("")
  const [salary, setSalary] = useState("")
  const [department, setDepartment] = useState("")
  const [editId, setEditId] = useState(null)
  const [updated, setUpdated] = useState({ name: "", salary: "" })

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim() || salary === "" || Number(salary) < 0) return
    const employee = { id: nextId.current++, name: name.trim(), salary: Number(salary) }
    setEmployees((p) => [...p, employee])
    setName("")
    setSalary("")
  }

  const handleUpdate = (id) => {
    const employee = employees.find((e) => e.id === id)
    setUpdated({ name: employee.name, salary: employee.salary, department: employee.department ?? "" })
    setEditId(id)
  }

  const handleSave = () => {
    if (!updated.name.trim() || updated.salary === "" || Number(updated.salary) < 0) return
    setEmployees((p) => [...p].map((e) => e.id === editId
      ? { ...e, name: updated.name.trim(), salary: Number(updated.salary), ...(updated.department.trim() ? { department: updated.department.trim() } : {}) } : e))
    setEditId(null)
  }

  const handleDelete = (id) => {
    setEmployees((p) => [...p].filter((e) => e.id !== id))
    setEditId(null)
  }

  const increaseSalary = () => {
    setEmployees((p) => [...p].map((e) => ({ ...e, salary: Math.round(e.salary * 1.1 * 100) / 100 })))
  }

  const addDepartment = () => {
    if (!department.trim()) return
    setEmployees((p) => [...p].map((e) => ({ ...e, department: department.trim() })))
    setDepartment("")
  }

  const deleteLowSalary = () => {
    setEmployees((p) => [...p].filter((e) => e.salary >= 30000))
    setEditId(null)
  }

  const total = employees.reduce((sum, e) => sum + e.salary, 0)

  return (
    <>
      <div className="panel">
        <h2 className="heading">Employee Management System</h2>
        <form className="row" onSubmit={handleAdd}>
          <input className="field" aria-label="Employee name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className="field" aria-label="Employee salary" type="number" min="0" placeholder="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} required />
          <button className="btn">Add Employee</button>
        </form>
        <div className="row">
          <input className="field" aria-label="Department" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />
          <button className="secondary" onClick={addDepartment}>Add Department to All</button>
        </div>
        <div className="row">
          <button className="btn" onClick={increaseSalary}>Increase Salaries by 10%</button>
          <button className="danger" onClick={deleteLowSalary}>Delete Salaries Below ₹30,000</button>
        </div>
        <p className="font-semibold">Total salary expenditure: ₹{total.toLocaleString("en-IN")}</p>
        {employees.map((e) => (
          <div className="item" key={e.id}>
            {editId === e.id ? (
              <div className="row">
                <input className="field" aria-label="Edit employee name" value={updated.name} onChange={(ev) => setUpdated((p) => ({ ...p, name: ev.target.value }))} />
                <input className="field" aria-label="Edit employee salary" type="number" min="0" value={updated.salary} onChange={(ev) => setUpdated((p) => ({ ...p, salary: ev.target.value }))} />
                <input className="field" aria-label="Edit employee department" placeholder="Department" value={updated.department} onChange={(ev) => setUpdated((p) => ({ ...p, department: ev.target.value }))} />
              </div>
            ) : <p>#{e.id} · {e.name} · ₹{e.salary.toLocaleString("en-IN")}{e.department ? ` · ${e.department}` : ""}</p>}
            <div className="row">
              {editId === e.id ? (
                <><button className="btn" onClick={handleSave}>Save</button><button className="secondary" onClick={() => setEditId(null)}>Cancel</button></>
              ) : <button className="secondary" onClick={() => handleUpdate(e.id)}>Update</button>}
              <button className="danger" onClick={() => handleDelete(e.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export const ShoppingCart = () => {
  const [cart, setCart] = useState([
    { id: 1, name: "Laptop", price: 45000, qty: 1 },
    { id: 2, name: "Mouse", price: 500, qty: 2 }
  ])
  const nextId = useRef(3)
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [editId, setEditId] = useState(null)
  const [editPrice, setEditPrice] = useState("")

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim() || price === "" || Number(price) < 0) return
    const product = { id: nextId.current++, name: name.trim(), price: Number(price), qty: 1 }
    setCart((p) => [...p, product])
    setName("")
    setPrice("")
  }

  const increaseQty = (id) => {
    setCart((p) => [...p].map((e) => e.id === id ? { ...e, qty: e.qty + 1 } : e))
  }

  const decreaseQty = (id) => {
    setCart((p) => [...p].map((e) => e.id === id ? { ...e, qty: Math.max(1, e.qty - 1) } : e))
  }

  const handleUpdate = (id) => {
    setEditId(id)
    setEditPrice(cart.find((e) => e.id === id).price)
  }

  const updatePrice = () => {
    if (editPrice === "" || Number(editPrice) < 0) return
    setCart((p) => [...p].map((e) => e.id === editId ? { ...e, price: Number(editPrice) } : e))
    setEditId(null)
  }

  const handleDelete = (id) => {
    setCart((p) => [...p].filter((e) => e.id !== id))
    setEditId(null)
  }

  const discount = () => {
    setCart((p) => [...p].map((e) => ({ ...e, price: Math.round(e.price * 0.9 * 100) / 100 })))
  }

  const total = cart.reduce((sum, e) => sum + e.price * e.qty, 0)

  return (
    <>
      <div className="panel">
        <h2 className="heading">E-commerce Shopping Cart</h2>
        <form className="row" onSubmit={handleAdd}>
          <input className="field" aria-label="Product name" placeholder="Product name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input className="field" aria-label="Product price" type="number" step="any" min="0" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
          <button className="btn">Add Product</button>
        </form>
        <div className="row">
          <button className="btn" onClick={discount}>Apply 10% Discount to All</button>
          <button className="danger" onClick={() => { setCart([]); setEditId(null) }}>Clear Cart</button>
        </div>
        <p className="font-semibold">Total cart amount: ₹{total.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</p>
        {cart.map((e) => (
          <div className="item" key={e.id}>
            <div>
              <h3 className="font-semibold">{e.name}</h3>
              {editId === e.id ? (
                <div className="row">
                  <input className="field" aria-label="Edit product price" type="number" min="0" step="any" value={editPrice} onChange={(ev) => setEditPrice(ev.target.value)} />
                  <button className="btn" onClick={updatePrice}>Save Price</button>
                  <button className="secondary" onClick={() => setEditId(null)}>Cancel</button>
                </div>
              ) : <p className="muted">₹{e.price.toLocaleString("en-IN")} each · Qty {e.qty}</p>}
            </div>
            <div className="row">
              <button className="secondary" disabled={e.qty === 1} onClick={() => decreaseQty(e.id)}>−</button>
              <button className="secondary" onClick={() => increaseQty(e.id)}>+</button>
              <button className="secondary" onClick={() => handleUpdate(e.id)}>Update Price</button>
              <button className="danger" onClick={() => handleDelete(e.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}



