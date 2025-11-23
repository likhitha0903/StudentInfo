import React from 'react'
import StudentData from '../data/StudentData'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Attendance = () => {
    let navigate=useNavigate()
    let {sid}=useParams()
    let attdata=StudentData.find(ele=>ele.id==sid)
    let {id,name,attendance}=attdata

  return (
    <>
    <div className="card m-5">
  <div className="card-body">
    <h5 className="card-title">{name}</h5>
    <h6 className="card-subtitle mb-2 text-body-secondary">Attendance: {attendance}</h6>
  </div>
</div>
<button className='btn btn-outline-primary mx-5' onClick={()=>navigate(`/students/${id}`)}>⬅️StudentDetails</button>
</>
  )
}

export default Attendance
