/*import {use,useState} from "react";

let App=()=>{
  let[task,setTask]=useState("")
  let[arr,setArr]=useState([])
  let[ind,setInd]=useState(-1)
  let fun=(e)=>{
    setTask(e.target.value)
  }
  let add=()=>{
    setArr([...arr,task])
    setTask("")
  }
  return(<div>
    <input type="text" placeholder="enter task" value={task} onChange={fun}/>
    <button onClick={add}>Add</button>
    <ul>
      {arr.map((str,i)=><li>{str}
      </li>)}
    </ul>
  </div>)

}
export default App*/





import { useState } from "react"

let App=()=>{
    let[rupees,setRupees]=useState("")
    let[dollars,setDollars]=useState("")
    let convert=(e)=>{
        const rate=83
        setDollars(rupees/rate)
        
    }
    return(<div>
        <input type="number" placeholder="enter rupees" value={rupees}  onChange={(e) => setRupees(e.target.value)} />

        <button onClick={convert}>convert to dollars</button>

        <h3>Dollars:{dollars}</h3>
    </div>)
}
export default App

/*let data = [
  {
    "id": 101,
    "name": "Akhila",
    "age": 20,
    "course": "B.Tech",
    "branch": "CSE",
    "marks": { "maths": 85, "physics": 78, "computer": 92 }
  },
  {
    "id": 102,
    "name": "Rahul",
    "age": 21,
    "course": "B.Sc",
    "branch": "Electronics",
    "marks": { "maths": 75, "physics": 82, "computer": 80 }
  },
  {
    "id": 103,
    "name": "Sneha",
    "age": 19,
    "course": "BCA",
    "branch": "IT",
    "marks": { "maths": 88, "physics": 70, "computer": 95 }
  },
  {
    "id": 104,
    "name": "Arjun",
    "age": 22,
    "course": "B.Tech",
    "branch": "Mechanical",
    "marks": { "maths": 65, "physics": 72, "computer": 60 }
  },
  {
    "id": 105,
    "name": "Divya",
    "age": 20,
    "course": "B.Com",
    "branch": "Finance",
    "marks": { "maths": 90, "physics": 68, "computer": 85 }
  }

  
]
let App = () => {
  return (<table border={1} >
    <tr><th rowSpan={2}>id</th>  <th rowSpan={2}>name</th>  <th rowSpan={2}>age</th> <th rowSpan={2}>course</th> <th colSpan={3}>marks</th></tr> <tr><th >maths</th>  <th>phyics</th>  <th>computer</th></tr>
    {
      data.map((obj) => {
        return (<tr>
          <td>{obj.id}</td>
          <td>{obj.name}</td>
          <td>{obj.age}</td>
          <td>{obj.course}</td>
          <td>{obj.marks.maths}</td>
          <td>{obj.marks.physics}</td>
          <td>{obj.marks.computer}</td>
        
          
        </tr>)
      })
    }
  </table>)
}
export default App*/



  