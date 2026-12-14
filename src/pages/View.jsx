import React from 'react'
import Preview from '../components/Preview'
import Edit from '../components/Edit'
import { FaBackward, FaFileDownload, FaHistory } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { MdTextSnippet } from 'react-icons/md'

function View() {
  return (
    <div className='container my-5'>
      <div className="row">
        <div className="col-lg-2"></div>
        <div className="col-lg-8">
          {/* navigation icons */}
            <div className='d-flex justify-content-center align-items-center'>
              {/* download */}
              <button style={{color:'brown'}} className='btn me-2'><FaFileDownload />Download CV</button>
              {/* edit */}
              <Edit />
              {/* all resumes */}
              <Link to={'/all-resumes'} style={{color:'brown'}} className='btn mx-2'><MdTextSnippet className='fs-3'/>AllResumes</Link>
              {/* download history */}
              <Link to={'/downloads'} style={{color:'brown'}} className='btn mx-2'><FaHistory className='fs-3'/>Download History</Link>
              {/* back */}
              <Link to={'/downloads'} style={{color:'brown'}} className='btn mx-2'><FaBackward className='fs-3'/>Back</Link>
            </div>
          {/* preview of resume */}
          <div className="p-5">
            <Preview/>
          </div>
        </div>
        <div className="col-lg-2"></div>
      </div>
    </div>
  )
}

export default View