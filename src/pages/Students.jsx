import React from 'react'
import StudentData from '../data/StudentData'
import StudentCard from './StudentCard'

const Students = () => {
  return (
    <div className="contain">
      <div className="row my-5">
        {
          StudentData.map(ele=><StudentCard {...ele}/>)
        }
      </div>
    </div>
    
  )
}

export default Students
