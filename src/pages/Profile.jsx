import React from 'react'
import { useParams } from 'react-router-dom'
import StudentData from '../data/StudentData'
import { useNavigate } from 'react-router-dom'

const Profile = () => {
  let navigate=useNavigate()
    const {sid}=useParams()
    console.log(sid)

    let prodata=StudentData.find(ele=>ele.id==sid)
    console.log(prodata)

    let {id,name,email,phone,address,profile}=prodata

  return (
    <>
    <div className="card m-5">
  <div className="card-body">
    <h5 className="card-title">Name: {name}</h5>
    <h6 className="card-subtitle mb-2 text-body-secondary">E-mail: {email}</h6>
    <p className="card-text my-1">Mobile: {phone}</p>
    <p className="card-text my-1">Address: {address}</p>
    <p className="card-text">Bio: {profile}</p>
  </div>
</div>
<button className='btn btn-outline-primary mx-5' onClick={()=>navigate(`/students/${id}`)}>⬅️StudentDetails</button>
</>
  )
}

export default Profile
