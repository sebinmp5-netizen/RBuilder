import React from 'react'
import { CiFacebook, CiPhone, CiTwitter } from 'react-icons/ci'
import { FaInstagram } from 'react-icons/fa'
import { MdOutlineEmail } from 'react-icons/md'

function Footer() {
  return (
    <div style={{height:'350px',backgroundColor:'black'}} className='container-fluid text-light p-5'>
      <div className='row'>
          <div className="col-lg-4">
            <h4>AI rBuilder</h4>
            <p style={{textAlign:'justify'}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure commodi nemo consectetur repellat, omnis facere libero quae, optio id, culpa pariatur ea! Vel dignissimos consequuntur facere, earum modi numquam doloremque.
            Ducimus dolorem quo consequuntur voluptate ex temporibus, quae sit doloremque accusantium eligendi repellendus debitis quas dicta sed nemo totam vitae vero. Sapiente optio, voluptates delectus perferendis dolores voluptatum eos veritatis.</p>
          </div>
          <div className="col-lg-4"></div>
          <div className="col-lg-4">
            <h4>Contact Us</h4>
            <p><MdOutlineEmail /> resumebuider@gmail.com</p>
            <p><CiPhone /> 866634845</p>
            <h5 className='my-3'>Connect with us</h5>
            <div className="fs-5">
              <FaInstagram />
              <CiFacebook className='mx-2'/>
              <CiTwitter />
            </div>
          </div>
      </div>
      <h6 className='text-center'>Designed and built by s using React</h6>
    </div>
  )
}

export default Footer