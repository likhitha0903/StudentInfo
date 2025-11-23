import React from 'react'

const Contact = () => {
  return (
    <div className="container mt-3">
      <h1 className=''>Contact Us</h1>

       
      <form className="mt-3 w-75">
          <div className="mb-3">
          <label className="form-label">Your Name</label>
          <input type="text" className="form-control" placeholder="Enter name" />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" placeholder="Enter email"/>
        </div>
        <div className="mb-3">
          <label className="form-label mt-3">Message</label>
          <textarea className="form-control" rows="4" placeholder="Enter message" style={{resize:"none"}} ></textarea>
        </div>

        <button type="submit" className="btn btn-primary mt-3">Submit</button>
      </form>
     
      </div>
  
  )
}

export default Contact
