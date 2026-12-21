import { useState } from 'react'

export const FruitManagement = () => {
  const [fruits, setFruits] = useState(["Apple", "Mango", "Banana"])
  const [fruit, setFruit] = useState("")
  const [editIndex, setEditIndex] = useState(null)
  const [editFruit, setEditFruit] = useState("")

  const handleAdd = (e) => {
    e.preventDefault()
    if (!fruit.trim()) return
    setFruits((p) => [...p, fruit.trim()])
    setFruit("")
  }

  const handleUpdate = (index) => {
    setEditIndex(index)
    setEditFruit(fruits[index])
  }

  const handleSave = () => {
    if (!editFruit.trim()) return
    setFruits((p) => [...p].map((e, i) => i === editIndex ? editFruit.trim() : e))
    setEditIndex(null)
  }

  const handleDelete = (index) => {
    setFruits((p) => [...p].filter((e, i) => i !== index))
    setEditIndex(null)
  }

  return (
    <>
      <div className="panel">
        <h2 className="heading">Fruit Management</h2>
        <form className="row" onSubmit={handleAdd}>
          <input className="field" aria-label="New fruit" placeholder="Fruit name" value={fruit} onChange={(e) => setFruit(e.target.value)} />
          <button className="btn">Add Fruit</button>
        </form>
        <p className="muted">Total fruits: {fruits.length}</p>
        {fruits.map((e, i) => (
          <div className="item" key={i}>
            {editIndex === i ? (
              <input className="field" aria-label="Edit fruit" value={editFruit} onChange={(e) => setEditFruit(e.target.value)} />
            ) : <p className="font-medium">{e}</p>}
            <div className="row">
              {editIndex === i ? (
                <><button className="btn" onClick={handleSave}>Save</button><button className="secondary" onClick={() => setEditIndex(null)}>Cancel</button></>
              ) : <button className="secondary" onClick={() => handleUpdate(i)}>Update</button>}
              <button className="danger" onClick={() => handleDelete(i)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

const initialNumbers = [10, 20, 30, 40, 50]

export const NumberManagement = () => {
  const [numbers, setNumbers] = useState(initialNumbers)
  const [number, setNumber] = useState("")
  const [editIndex, setEditIndex] = useState(null)
  const [editNumber, setEditNumber] = useState("")

  const handleAdd = (e) => {
    e.preventDefault()
    if (number === "" || !Number.isFinite(Number(number))) return
    setNumbers((p) => [...p, Number(number)])
    setNumber("")
  }

  const increaseAll = () => {
    setNumbers((p) => [...p].map((e) => e + 10))
  }

  const handleUpdate = (index) => {
    setEditIndex(index)
    setEditNumber(String(numbers[index]))
  }

  const handleSave = () => {
    if (editNumber === "" || !Number.isFinite(Number(editNumber))) return
    setNumbers((p) => [...p].map((e, i) => i === editIndex ? Number(editNumber) : e))
    setEditIndex(null)
  }

  const deleteEven = () => {
    setNumbers((p) => [...p].filter((e) => e % 2 !== 0))
    setEditIndex(null)
  }

  const reset = () => {
    setNumbers([...initialNumbers])
    setEditIndex(null)
    setNumber("")
  }

  const total = numbers.reduce((sum, e) => sum + e, 0)

  return (
    <>
      <div className="panel">
        <h2 className="heading">Number Management</h2>
        <form className="row" onSubmit={handleAdd}>
          <input className="field" type="number" step="any" aria-label="New number" value={number} onChange={(e) => setNumber(e.target.value)} />
          <button className="btn">Add Number</button>
        </form>
        <div className="row">
          <button className="btn" onClick={increaseAll}>Increase All by 10</button>
          <button className="danger" onClick={deleteEven}>Delete Even Numbers</button>
          <button className="secondary" onClick={reset}>Reset</button>
        </div>
        <p className="font-semibold">Sum: {total}</p>
        {numbers.map((e, i) => (
          <div className="item" key={i}>
            {editIndex === i ? <input className="field" type="number" step="any" aria-label="Edit number" value={editNumber} onChange={(e) => setEditNumber(e.target.value)} /> : <p>{e}</p>}
            {editIndex === i ? (
              <div className="row"><button className="btn" onClick={handleSave}>Save</button><button className="secondary" onClick={() => setEditIndex(null)}>Cancel</button></div>
            ) : <button className="secondary" onClick={() => handleUpdate(i)}>Update</button>}
          </div>
        ))}
      </div>
    </>
  )
}

export const ShoppingList = () => {
  const [products, setProducts] = useState(["Milk", "Rice", "Bread"])
  const [product, setProduct] = useState("")
  const [editIndex, setEditIndex] = useState(null)
  const [editProduct, setEditProduct] = useState("")
  const [message, setMessage] = useState("")

  const exists = (list, value) => list.some((e) => e.toLowerCase() === value.toLowerCase())

  const handleAdd = (e) => {
    e.preventDefault()
    const values = product.split(",").map((e) => e.trim()).filter(Boolean)
    if (!values.length) return
    const copy = [...products]
    let duplicates = false
    values.forEach((e) => {
      if (exists(copy, e)) duplicates = true
      else copy.push(e)
    })
    setProducts(copy)
    setMessage(duplicates ? "Duplicate products were skipped." : "")
    setProduct("")
  }

  const handleUpdate = (index) => {
    setEditIndex(index)
    setEditProduct(products[index])
    setMessage("")
  }

  const handleSave = () => {
    const value = editProduct.trim()
    if (!value) return
    if (exists(products.filter((e, i) => i !== editIndex), value)) {
      setMessage("This product already exists.")
      return
    }
    setProducts((p) => [...p].map((e, i) => i === editIndex ? value : e))
    setEditIndex(null)
    setMessage("")
  }

  const handleDelete = (index) => {
    setProducts((p) => [...p].filter((e, i) => i !== index))
    setEditIndex(null)
  }

  const handleSort = () => {
    setProducts((p) => [...p].sort((a, b) => a.localeCompare(b)))
    setEditIndex(null)
  }

  return (
    <>
      <div className="panel">
        <h2 className="heading">Shopping List</h2>
        <form className="row" onSubmit={handleAdd}>
          <input className="field" aria-label="Products" placeholder="Eggs, Tea, Sugar" value={product} onChange={(e) => setProduct(e.target.value)} />
          <button className="btn">Add Products</button>
        </form>
        <p className="muted">Enter multiple products separated by commas.</p>
        {message && <p role="status" className="text-red-700">{message}</p>}
        <div className="row">
          <button className="secondary" onClick={handleSort}>Sort A–Z</button>
          <button className="danger" onClick={() => { setProducts([]); setEditIndex(null); setMessage("") }}>Clear List</button>
        </div>
        {products.map((e, i) => (
          <div className="item" key={i}>
            {editIndex === i ? <input className="field" aria-label="Edit product" value={editProduct} onChange={(e) => setEditProduct(e.target.value)} /> : <p>{e}</p>}
            <div className="row">
              {editIndex === i ? (
                <><button className="btn" onClick={handleSave}>Save</button><button className="secondary" onClick={() => setEditIndex(null)}>Cancel</button></>
              ) : <button className="secondary" onClick={() => handleUpdate(i)}>Edit</button>}
              <button className="danger" onClick={() => handleDelete(i)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}



