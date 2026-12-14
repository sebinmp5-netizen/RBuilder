import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
    {/* landing */}
    <div style={{height:'100vh',backgroundImage:'url("/landing.png")',backgroundSize:'cover',backgroundAttachment:'fixed'}} className='d-flex justify-content-center align-items-center'>
      <div className='w-50 p-5 rounded text-light text-center'>
          <h2>Designed to get hired</h2>
          <Link to={'/resume'} className='btn text-light mt-3'>Make your resume with AI</Link>
      </div>
    </div>

    {/* about */}
    <div className="container my-5">
      <h1 className="text-center mb-5">Whats AI RBuilder</h1>
      <div className="row">
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <h6>Resume</h6>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis a quam quae facere iure, cum maiores quas magni, suscipit illum, est corporis corrupti iusto explicabo voluptatum consectetur dignissimos assumenda totam!</p>

          <h6>Cover Letters</h6>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Amet, perspiciatis, id libero cupiditate aliquid odio consequuntur animi minus eligendi ea esse voluptate, corrupti eum sed necessitatibus quidem ipsum! Itaque, voluptates!</p>

          <h6>Jobs</h6>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quam assumenda quis excepturi praesentium provident! Tempora at molestias minima hic autem voluptatibus doloribus quam aperiam ea, aspernatur voluptas aliquid maiores odit.</p>

          <h6>Applications</h6>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque sapiente vitae fugit maiores expedita, quos, eos cumque, tempora nisi fuga voluptatum recusandae! Voluptatem, quam nam fuga reiciendis quaerat cumque veniam?</p>
        </div>
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <img width={'100%'} height={'400px'} src="/about.png" alt="resume" />
        </div>
      </div>
    </div>

    {/* banner */}
    <div style={{height:'80vh',backgroundImage:'url("/banner.png")',backgroundSize:'cover',backgroundPosition:'center',backgroundAttachment:'fixed'}}></div>

    {/* testimony */}
    <div className='container my-5'>
      <h1 className='text-center mb-5'>Testimony</h1>
      <div className="row align-items-center">
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <h5>Trusted by professional worldwide.</h5>
          <p style={{textAlign:'justify'}}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque sapiente vitae fugit maiores expedita, quos, eos cumque, tempora nisi fuga voluptatum recusandae! Voluptatem, quam nam fuga reiciendis quaerat cumque veniam?</p>
          <p style={{textAlign:'justify'}}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque sapiente vitae fugit maiores expedita, quos, eos cumque, tempora nisi fuga voluptatum recusandae! Voluptatem, quam nam fuga reiciendis quaerat cumque veniam?</p>
          <p style={{textAlign:'justify'}}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque sapiente vitae fugit maiores expedita, quos, eos cumque, tempora nisi fuga voluptatum recusandae! Voluptatem, quam nam fuga reiciendis quaerat cumque veniam?</p>
        </div>
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <div className="row">
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.magnific.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Home