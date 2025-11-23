import React from 'react'
import { Link } from 'react-router-dom'

const StudentCard = (props) => {
    let {id,name}=props
    

  return (
    <div className="col-sm-12 col-md-4 col-lg-4">
      <Link to={`/students/${id}`} className='nav-link'>
        <div className="card my-2 p-3 ">
          <h4>{name}</h4>
        </div>
      </Link>
    </div>
  )
}
export default StudentCard
