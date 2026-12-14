import React from 'react'
import { FaTrashAlt } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Saved() {
  return (
    <div className='my-5 container justify-content-center align-items-center flex-column'>
      <h3>All Saved Resumes</h3>
      <table className='table table-hover table-striped'>
        <thead>
          <tr className='table-dark'>
            <th>#</th>
            <th>Resume</th>
            <th>Job Role</th>
            <th>...</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td><Link to={'/resumes/:id'}>Name</Link></td>
            <td>Job</td>
            <td><button className='btn text-danger'><FaTrashAlt /></button></td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Saved