import { useState } from "react"


const App = () => {

const [data , setData] =  useState({username:"",userage:"",useremail:""})
const [arr, setArr] = useState([])
const [editid , setEditId] = useState(null)

const handleChange = (e)=>{

  const copy = {...data,[e.target.name]:e.target.value}
  setData(copy)
}

const handleSubmit =(e)=>{
  e.preventDefault()
  const obj = {id:Date.now(),username:data.username,userage:data.userage,useremail:data.useremail}
  setArr((p)=>[...p,obj])
  setData({username:"",userage:"",useremail:""})
}


const handleEdit = (datas)=>{
setData({
    username: datas.username,
    userage: datas.userage,
    useremail: datas.useremail
  })
setEditId(datas.id)

}

const handleDelete =(dataid)=>{
  setArr((p)=>[...p].filter((e)=>e.id !== dataid))
}


const handleUpdate =(e)=>{
  e.preventDefault()
  setArr((p)=>[...p].map((e)=>e.id == editid ?{...e,...data}:e))
  setData({username:"",userage:"",useremail:""})
  setEditId(null)
}

  return (
    <>
      <form onSubmit={editid === null ? handleSubmit : handleUpdate}>
      <label>NAME:</label>
      <input type="text" onChange={handleChange} name="username" placeholder="Enter The Name" value={data.username}/>
      <label>AGE:</label>
      <input type="text" onChange={handleChange} name="userage" placeholder="Enter The age" value={data.userage}/>
      <label>EMAIL:</label>
      <input type="text" onChange={handleChange} name="useremail" placeholder="Enter The email" value={data.useremail}/>
      <button type="submit">
  {editid === null ? "Save" : "Update"}
</button>
      </form>

        <div>
        {arr.length==0?"No Data found":arr.map((e)=>(
          <div key={e.id}>
            <h1>{e.username}</h1>
            <h2>{e.userage}</h2>
            <h3>{e.useremail}</h3>
            <button onClick={()=>{handleEdit(e)}}>Edit</button>
            <button onClick={()=>{handleDelete(e.id)}}>Delete</button>
          </div>
        ))}
        </div>




    </>
  )
}

export default App
