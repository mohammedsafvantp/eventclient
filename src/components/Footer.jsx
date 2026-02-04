import { motion } from 'framer-motion'
import React from 'react'
import { Link } from 'react-router'
import { fadeInDown } from '../../utilis/animation'



function Footer() {
  return (
    <>
    <div  className='row  p-5 m-2 g-5 border border-dark'>
        <div className='col-lg-4 ps-5'>
          <div className='d-flex text-light'>
             <img src="https://thumbs.dreamstime.com/b/people-wellness-senior-woman-children-charity-orphanage-health-care-logo-people-care-logo-senior-woman-children-charity-118297662.jpg" alt="" style={{width:'60px', borderRadius:'50%'}} />
            <h3 className='ps-2 text-danger' style={{fontFamily:'Dancing Script'}}>Eventure</h3>
          </div>
          <p style={{fontFamily:'Roboto Slab', textAlign:'justify'}} >Your gateway to amazing events experiences. Discover, participate, and connect with events that matter.</p>
           <div className='d-flex fs-3'>
            
           <div  className='text-success ps-2'>
            <i className="fa-brands fa-facebook"></i>
           </div>
            <div  className='text-success ps-2'>
              <i className="fa-brands fa-linkedin"></i>
           </div>
             <div  className='text-success ps-2'>
           <i className="fa-brands fa-twitter"></i>
         </div>
          <div  className='text-success ps-2'>
            <i className="fa-brands fa-instagram"></i>
          </div>
       
           </div>
        </div>
        <div className='col-lg-4 ps-5 text-center' style={{textAlign:'justify'}}>
          <h2 className='text-success'>Links</h2>
          <Link className='text-decoration-none text-info d-block' to={'/'}><h4>Landing</h4></Link>
           <Link className='text-decoration-none text-info d-block' to={'/home'}><h4>Home</h4></Link>
            <Link className='text-decoration-none text-info d-block' to={'/register'}><h4>Events</h4></Link>

        </div>
       
        <div className='col-lg-4'>
          <h4 className='text-success'>Contact Us</h4>
          <div className='mt-4 d-flex'>
            <input  className='py-1 form-control' type="text" placeholder='enter email' style={{width:'300px',borderRadius:'10px',}} />
           <button  className='btn btn-info ms-2'> <i class="fa-solid fa-arrow-right"></i></button>
              
          </div><br />
          <div  className='text-success ps-2 fs-3 d-flex  '>
           <i className="fa-solid fa-phone mt-5"></i>
          <div className='m-2'>
             <p>Call us Now</p>
             <p>+91 7894567346</p>
          </div>
         </div>
        
        </div>
      </div>
     
       <h6 className='text-center'>© 2025 EVENTURE Events</h6>
       
      
    </>
  )
}

export default Footer