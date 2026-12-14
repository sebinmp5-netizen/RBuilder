import React from 'react'
import { FaTrashAlt } from 'react-icons/fa'
import { IoIosArrowBack } from 'react-icons/io'
import { Link } from 'react-router-dom'

function Download() {
  return (
    <div className='container my-5'>
      <div className="d-flex justify-content-between align-items-center">
        <h2>Download Resume History</h2>
        <Link to={'/resume-details'}><IoIosArrowBack />Back</Link>
      </div>
      <div className="row">
        {/* duplicat Resume */}
        <div className="col-lg-4 mb-3">
          <div style={{height:'300px'}} className="shadow p-3 rounded">
            <div className="d-flex justify-content-between align-items-center">
              <h6>Review at : Time stamp</h6>
              <button className='btn text-danger'><FaTrashAlt /></button>
            </div>
            <div className="mt-3 text-center">
              <img className='w-100' height={'210px'} src="https://www.resumebuilder.com/wp-content/uploads/theme-img/home/resume-preview-green.png" alt="CV" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Download