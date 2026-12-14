import React from 'react'
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';

function Preview({resumeDetails}) {
  console.log(resumeDetails);
  

  return (
    <div className='w-100'>
      <h2>{resumeDetails?.fullName}</h2>
      <p className="fs-6 1h-1">Phone : {resumeDetails?.contact}</p>
      <p className="fs-6 1h-1">Email : {resumeDetails?.email}</p>
      <p className="fs-6 1h-1">Linked In : {resumeDetails?.linkedin}</p>
      <p className="fs-6 1h-1">GitHub : {resumeDetails?.github}</p>
      <p className="fs-6 1h-1">Location : {resumeDetails?.location}</p>
      <Divider className='bg-dark my-3'/>
      <h4>Professional Summary</h4>
      <p>{resumeDetails?.summary}</p>
      <Divider className='bg-dark my-3'/>
      <h4>Technical Skills</h4>
      {/* duplicate */}
      {
        resumeDetails?.skills.map(skill=>(
          <span key={skill}><Button variant="text" className='text-dark'>{skill}</Button></span>
        ))
      }
      <Divider className='bg-dark my-3'/>
      <h4>Education</h4>
      <p className="fs-6 1h-1">Bachelor's Degree : {resumeDetails?.degree}</p>
      <p className="fs-6 1h-1">College/University Name : {resumeDetails?.college}</p>
      <p className="fs-6 1h-1">Year of Greduation : {resumeDetails?.year}</p>
    </div>
  )
}

export default Preview