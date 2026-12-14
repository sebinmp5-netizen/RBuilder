import React from 'react'
import { FaFileDownload } from 'react-icons/fa'
import { IoDocumentText } from 'react-icons/io5'
import { Link } from 'react-router-dom'

function Resume() {
  return (
    <div style={{minHeight:"80vh"}} className='my-5'>
      <h1 className='text-center'>Create a ATS Friendly Resume in Minutes with AI</h1>
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-1"></div>
          <div className="col-md-4 rounded p-5 shadow text-center">
          <IoDocumentText className='fs-1 text-primary mb-3'/>
          <h4>Add your Information</h4>
          <p>Our AI will generate Skills and Summary</p>
          <h5>Step 1</h5>
          </div>

          <div className="col-md-2"></div>
          <div className="col-md-4 rounded p-5 shadow text-center">
          <FaFileDownload className='fs-1 text-danger mb-3' />
          <h4>Download your Resume</h4>
          <p>Download CV as PDF and start Applying</p>
          <h5>Step 2</h5>
          </div>

          <div className="col-md-1"></div>
        </div>
        <div className='text-center mt-5'>
            <Link to={'/resume-details'} style={{backgroundColor:"brown"}} className='btn text-light'>LET'S START</Link>
        </div>
      </div>
    </div>
  )
}

export default Resume