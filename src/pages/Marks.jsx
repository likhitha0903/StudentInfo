import React from 'react'
import StudentData from '../data/StudentData'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Marks = () => {
  let navigate= useNavigate()
  let {sid}=useParams()
  let mardata=StudentData.find(ele=>ele.id==sid)
  console.log(mardata)
  let {id,name,marks}=mardata
  return (
    <>
    <div className="card m-5">
  <div className="card-body">
    <h5 className="card-title">{name}</h5>
    <h6>Marks:</h6>
    <h6 className="card-subtitle mb-2 text-body-secondary">Maths: {marks.math}</h6>
    <h6 className="card-subtitle mb-2 text-body-secondary">Science: {marks.science}</h6>
    <h6 className="card-subtitle mb-2 text-body-secondary">English: {marks.english}</h6>

    {/* <p className="card-text">Bio: {profile}</p> */}
  </div>
</div>
<button className='btn btn-outline-primary mx-5' onClick={()=>navigate(`/students/${id}`)}>⬅️StudentDetails</button>
</>
  )
}

export default Marks
