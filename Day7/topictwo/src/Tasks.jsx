import { useState } from 'react'

export const UserProfile = () => {
  const [user, setUser] = useState({ name: "Bala", age: 22, city: "Chennai" })
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [email, setEmail] = useState("")

  const adding = () => {
    if (!email.trim()) return
    setUser((p) => ({ ...p, email: email.trim() }))
  }

  const updateName = () => {
    if (!name.trim()) return
    setUser((p) => ({ ...p, name: name.trim() }))
  }

  const updateAge = () => {
    if (age === "" || Number(age) < 0) return
    setUser((p) => ({ ...p, age: Number(age) }))
  }

  const deleteData = () => {
    setUser((p) => {
      const { city, ...e } = p
      void city
      return e
    })
  }

  const updateMultiple = () => {
    const updated = {}
    if (name.trim()) updated.name = name.trim()
    if (age !== "" && Number(age) >= 0) updated.age = Number(age)
    if (email.trim()) updated.email = email.trim()
    setUser((p) => ({ ...p, ...updated }))
  }

  return (
    <>
      <div className="panel">
        <h2 className="heading">User Profile Management</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="grid gap-1">Name<input className="field" value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label className="grid gap-1">Age<input className="field" type="number" min="0" value={age} onChange={(e) => setAge(e.target.value)} /></label>
          <label className="grid gap-1">Email<input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        </div>
        <div className="row">
          <button className="btn" onClick={adding}>Add Email</button>
          <button className="secondary" onClick={updateName}>Update Name</button>
          <button className="secondary" onClick={updateAge}>Update Age</button>
          <button className="danger" onClick={deleteData}>Delete City</button>
          <button className="btn" onClick={updateMultiple}>Update Multiple</button>
        </div>
        <pre className="item overflow-auto">{JSON.stringify(user, null, 2)}</pre>
      </div>
    </>
  )
}

export const ProductManagement = () => {
  const [product, setProduct] = useState({ name: "Laptop", price: 45000, stock: 10 })
  const [brand, setBrand] = useState("")
  const [price, setPrice] = useState("")

  const adding = () => {
    if (!brand.trim()) return
    setProduct((p) => ({ ...p, brand: brand.trim() }))
  }

  const updatePrice = () => {
    if (price === "" || Number(price) < 0) return
    setProduct((p) => ({ ...p, price: Number(price) }))
  }

  const increaseStock = () => {
    setProduct((p) => ({ ...p, stock: p.stock + 1 }))
  }

  const decreaseStock = () => {
    setProduct((p) => ({ ...p, stock: Math.max(0, p.stock - 1) }))
  }

  const discount = () => {
    setProduct((p) => ({ ...p, price: Math.round(p.price * 0.9 * 100) / 100 }))
  }

  const deleteBrand = () => {
    setProduct((p) => {
      const { brand, ...e } = p
      void brand
      return e
    })
  }

  return (
    <>
      <div className="panel">
        <h2 className="heading">Product Management</h2>
        <div className="row">
          <input className="field" aria-label="Brand" placeholder="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} />
          <button className="btn" onClick={adding}>Add Brand</button>
        </div>
        <div className="row">
          <input className="field" aria-label="Price" type="number" min="0" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
          <button className="btn" onClick={updatePrice}>Update Price</button>
        </div>
        <div className="row">
          <button className="secondary" onClick={increaseStock}>Increase Stock</button>
          <button className="secondary" disabled={product.stock === 0} onClick={decreaseStock}>Decrease Stock</button>
          <button className="btn" onClick={discount}>Apply 10% Discount</button>
          <button className="danger" onClick={deleteBrand}>Delete Brand</button>
        </div>
        <pre className="item overflow-auto">{JSON.stringify(product, null, 2)}</pre>
      </div>
    </>
  )
}

const initialEmployee = { name: "Arun", role: "Developer", salary: 25000, department: "IT" }

export const EmployeeEditor = () => {
  const [employee, setEmployee] = useState({ ...initialEmployee })
  const [updated, setUpdated] = useState({ ...initialEmployee })
  const [experience, setExperience] = useState("")

  const handleChange = (e) => {
    const { name, value, type } = e.target
    setUpdated((p) => ({ ...p, [name]: type === "number" && value !== "" ? Number(value) : value }))
  }

  const updateProperty = (key) => {
    if (updated[key] === "") return
    if (["salary", "experience"].includes(key) && Number(updated[key]) < 0) return
    setEmployee((p) => ({ ...p, [key]: updated[key] }))
  }

  const save = () => {
    if (Object.values(updated).some((e) => e === "")) return
    if (Number(updated.salary) < 0 || Number(updated.experience ?? 0) < 0) return
    setEmployee(prev => ({
      ...prev,
      ...updated
    }));
  }

  const addExperience = () => {
    if (experience === "" || Number(experience) < 0) return
    const value = Number(experience)
    setEmployee((p) => ({ ...p, experience: value }))
    setUpdated((p) => ({ ...p, experience: value }))
  }

  const deleteDepartment = () => {
    setEmployee((p) => {
      const { department, ...e } = p
      void department
      return e
    })
    setUpdated((p) => {
      const { department, ...e } = p
      void department
      return e
    })
  }

  const reset = () => {
    setEmployee({ ...initialEmployee })
    setUpdated({ ...initialEmployee })
    setExperience("")
  }

  return (
    <>
      <div className="panel">
        <h2 className="heading">Employee Profile Editor</h2>
        {Object.keys(updated).map((key) => (
          <div className="row" key={key}>
            <label className="grid flex-1 gap-1 capitalize">{key}
              <input className="field" name={key} type={["salary", "experience"].includes(key) ? "number" : "text"} min="0" value={updated[key]} onChange={handleChange} />
            </label>
            <button className="secondary" onClick={() => updateProperty(key)}>Update</button>
          </div>
        ))}
        <div className="row">
          <input className="field" aria-label="Experience in years" type="number" min="0" placeholder="Experience in years" value={experience} onChange={(e) => setExperience(e.target.value)} />
          <button className="secondary" onClick={addExperience}>Add Experience</button>
        </div>
        <div className="row">
          <button className="btn" onClick={save}>Save All</button>
          <button className="danger" onClick={deleteDepartment}>Delete Department</button>
          <button className="secondary" onClick={reset}>Reset</button>
        </div>
        <pre className="item overflow-auto">{JSON.stringify(employee, null, 2)}</pre>
      </div>
    </>
  )
}



