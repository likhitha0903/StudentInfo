import React from 'react'
import { useParams } from 'react-router-dom'
import StudentData from '../data/StudentData'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

const StudentDetailPage = () => {

  const {sid}=useParams() //used to get values from the URL
  console.log(typeof parseInt(sid))

  let studata=StudentData.find(ele=>ele.id==sid)
  console.log(studata)
  let {id,name,email,age,profile,marks,attendance}=studata
  let navigate=useNavigate()

  return (
    <>
    <div className="card m-5 p-3">
      <h5 className="card-title">Name: {name}</h5>
      <h6 className="card-subtitle mb-2 text-body-secondary">E-mail: {email}</h6>
      <h6 className="card-subtitle mb-2 text-body-secondary">Age: {age}</h6>
      
      <Link to={`/students/${id}/pro`} className='nav-link'><h6 className="card-subtitle mb-2 text-body-secondary">Profile ➡️</h6></Link>
      <Link to={`/students/${id}/mar`} className='nav-link'><h6 className="card-subtitle mb-2 text-body-secondary">Marks ➡️</h6></Link>
      <Link to={`/students/${id}/att`} className='nav-link'><h6 className="card-subtitle mb-2 text-body-secondary">Attendence ➡️</h6></Link>

      
    </div>
    <button className='btn btn-outline-primary mx-5' onClick={()=>navigate('/students')}>⬅️ StudentList</button>

    </>
  )
}

export default StudentDetailPage
