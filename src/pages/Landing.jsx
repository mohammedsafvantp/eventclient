import { Stack } from '@mui/material'
import React, { useState } from 'react'
import { Button, Card, Modal, Nav } from 'react-bootstrap'
import { Link } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'
import { cardHoverSmall, fadeInDown, fadeInUp, pageTransition, scaleIn, slideInRight } from '../../utilis/animation'


function Landing() {
  const [show, setShow] = useState(false);
  
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
   
  return (
    <>
<Header/>
      <div  className='d-flex align-items-center justify-content-between'>

        <motion.div  className='m-5'>
          <motion.h1 {...fadeInDown} 
      style={{  fontFamily: 'Nosifer', color: '' }}>Eventure Your Event <br /> Management <br /> Revolution</motion.h1><br />
          <motion.h5  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }} style={{ fontFamily: 'Girasso' }}>Plan organize and Exicute Stunning Events with our all- <br />in-oneplatform .Form guet Management to vendoor <br /> coordination - we'ave got your covered</motion.h5>
          <Link to={'/register'}> <motion.button  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }} className='btn btn bg-info ' style={{ fontFamily: 'Fredericka the Great', color:'black' }}>Create Your Event Today <i class="fa-solid fa-arrow-right"></i> </motion.button></Link>
          <motion.button  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}  onClick={handleShow} className='m-3 btn btn-danger' style={{ fontFamily: 'Berkshire Swash' }}>Live Demo</motion.button>
        </motion.div>
        <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Demo</Modal.Title>
        </Modal.Header>
        <Modal.Body>
         
      <iframe className='w-100 autoplay '  style={{height:'300px'}} src="https://www.youtube.com/embed/Wf2LqaMkPI4?si=6TJDdvyYqbumTpa8" title="The Event Promo ( After Effects Template ) ★ AE Templates" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share " referrerpolicy="strict-origin-when-cross-origin" allowfullscreen ></iframe>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" className='btn-danger' onClick={handleClose}>
            Close
          </Button>
      
        </Modal.Footer>
      </Modal>

        <div className='col-lg-6 '>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                duration: 0.8,
                delay: 0.5,
                ease: [0, 0.71, 0.2, 1.01],
            }} 
           >
            <img   className='m-5 rounded' src="https://cdn.dribbble.com/userupload/14512947/file/original-eeec5b2c55413b14d6c00e9dfa99b6ed.png?resize=1504x1128&vertical=center" alt="" style={{ width: '600px'}} />

          </motion.div>

        </div>


      </div><br /><br /><br />

      <div >
        <motion.h1 initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}  className='text-center' style={{ fontFamily: 'Jacques Francois Shadow', color: 'red' }}>Everithing You Need To Create <br /> Amazing Events</motion.h1>
        <motion.h4  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}  className='text-center m-4' style={{ fontFamily: 'dancing script' }}>Our comprehencive platform offers all the tools you need to plan,manage and exicute <br /> successfull event of any size</motion.h4>

      </div><br />
      <motion.div whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}  {...cardHoverSmall} className='container d-flex align-items-center justify-content-center '>


        <Card style={{ width: '22rem' }} className='m-3 ' >
          <Card.Body>
            <Card.Title><i class="fa-solid fa-calendar"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning " style={{  fontFamily:'DM Serif Text' }}>Event Creation Wizard</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify' , fontFamily:'Roboto Slab'}}>
              Create Beautifull events in Minutes with Our step-by-step wizard From basic details to complex timelines
            </Card.Text>
          </Card.Body>
        </Card>


        <Card style={{ width: '22rem' }} className='m-3 ' >
          <Card.Body >
            <Card.Title ><i class="fa-solid fa-users-line"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning" style={{  fontFamily:'DM Serif Text' }}>Guest Management</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify' , fontFamily:'Roboto Slab'}}>
              Manage Invitations,track RSVPs and assign seating with our initiative guest management system
            </Card.Text>
          </Card.Body>
        </Card>


        <Card style={{ width: '22rem' }} className='m-3 '>
          <Card.Body>
            <Card.Title><i class="fa-solid fa-store"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning" style={{  fontFamily:'DM Serif Text' }}>Vendor MarketPlace</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify' , fontFamily:'Roboto Slab'}}>
              Find and Book trusted Vendor for your event,Read review and get qoutes all in one place
            </Card.Text>
          </Card.Body>
        </Card>


      </motion.div>

      <motion.div whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}  {...cardHoverSmall} className='container d-flex align-items-center justify-content-center'>
        <Card style={{ width: '22rem' }} className='m-3 '>
          <Card.Body>
            <Card.Title><i class="fa-solid fa-dollar-sign"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning" style={{  fontFamily:'DM Serif Text' }}>Budget Planning</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify' , fontFamily:'Roboto Slab'}}>
              Budgeting in event management is the process of creating a financial plan that estimates all expenses and potential income
            </Card.Text>
          </Card.Body>
        </Card>


        <Card style={{ width: '22rem' }} className='m-3 '>
          <Card.Body>
            <Card.Title><i class="fa-solid fa-share-nodes"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning"  style={{  fontFamily:'DM Serif Text' }}>Promotion Tools</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify' , fontFamily:'Roboto Slab'}}>
              All-in-one platforms like Eventbrite and Cvent, social media schedulers such as Hootsuite and Buffer, email marketing tools
            </Card.Text>

          </Card.Body>
        </Card>


        <Card style={{ width: '22rem' }} className='m-3 '>
          <Card.Body>
            <Card.Title><i class="fa-solid fa-clock"></i></Card.Title>
            <Card.Subtitle className="mb-2  text-warning" style={{  fontFamily:'DM Serif Text' }}>Timeline Management</Card.Subtitle>
            <Card.Text style={{ textAlign: 'justify', fontFamily:'Roboto Slab' }}>
              A chronological checklist that breaks down all the steps involved in planning an event, from initial concept to post-event evaluation.
            </Card.Text>

          </Card.Body>
        </Card>


      </motion.div><br /><br /><br /><br />

      
        <motion.div {...fadeInDown} whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}  {...cardHoverSmall}
       
        className=' container d-flex align-items-center justify-content-center '>
          <Card style={{ width: '18rem' }} className='m-3'>
            <Card.Img variant="top" src="https://thumbs.dreamstime.com/b/vibrant-new-year-s-eve-party-spectacular-laser-show-get-ready-to-celebrate-style-image-featuring-multiple-292649526.jpg" />
            <Card.Body>
              <Card.Title className='text-center fw-bold' style={{fontFamily:'Gravitas One' }}>Events</Card.Title>
              <Card.Text>
               
              </Card.Text>
  
            </Card.Body>
          </Card>
          <Card style={{ width: '18rem' }} className='m-3'>
            <Card.Img variant="top" src="https://images.stockcake.com/public/2/4/3/24342627-479a-477b-9b4b-a4f13842808f_medium/vibrant-trade-show-stockcake.jpg" />
            <Card.Body>
              <Card.Title className='text-center fw-bold'  style={{fontFamily:'Gravitas One'}}>Exhibition</Card.Title>
              <Card.Text>
              
              </Card.Text>
  
            </Card.Body>
          </Card>
          <Card style={{ width: '18rem' }} className='m-3'>
            <Card.Img variant="top" src="https://blog.exoptions.com/hubfs/tradeshow_experiential-marketing_brand-activation.jpg" />
            <Card.Body>
              <Card.Title className='text-center fw-bold'  style={{fontFamily:'Gravitas One'}}>Brand Activation</Card.Title>
              <Card.Text>
               
              </Card.Text>
  
            </Card.Body>
          </Card>
        </motion.div>
      <br /><br /><br /><br />
    
     <motion.div className='border shadow m-4 rounded' whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}  {...cardHoverSmall}  >
        <motion.div  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}>
          <motion.h2 className='text-center fw-bold' style={{fontFamily:'Roboto Slab'}}>Join Our Comunity</motion.h2>
          </motion.div><br />
       <motion.div  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}>
         <h5 className='text-center' style={{fontFamily:'Kaushan Script'}}>EventHub is more than just an event platform - it's a community of passionate students, innovative thinkers, and <br /> future leaders. Connect with like-minded peers, discover new interests, and build lasting relationships that will <br /> shape your college experience</h5><br />
  
        <motion.div  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }} className='d-flex align-items-center justify-content-around '>
          <motion.div  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}>
             <h1 className=' text-info text-center' style={{fontFamily:'Girassol'}}>5000+</h1>
             <h4 style={{fontFamily:'Girassol'}}>active events</h4>
            
          </motion.div>
           <motion.div  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}>
            <h1 className='fw-bold text-info text-center' style={{fontFamily:'Girassol'}}>150+</h1>
            <h4 style={{fontFamily:'Girassol'}}>Event Monthly</h4>
            </motion.div>
          <motion.div  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}>
             <h1 className='fw-bold text-info text-center' style={{fontFamily:'Girassol'}}>95%</h1>
             <h4 style={{fontFamily:'Girassol'}}>Satisfication Rate</h4>
             </motion.div>
    
        </motion.div>
         </motion.div>
     </motion.div><br />
<motion.div  variants={fadeInUp}
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 300 }}  className='d-flex align-items-center justify-content-around '>
  <motion.div {... scaleIn}>
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4016727.033476322!2d73.49602153006171!3d10.533316397034037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0812ffd49cf55b%3A0x64bd90fbed387c99!2sKerala!5e0!3m2!1sen!2sin!4v1763362337409!5m2!1sen!2sin" style={{width:'900px', height:'600px'}} className='p-5 shadow'></iframe>
    </motion.div>
    <motion.div  className='col-lg-4  '>
      <motion.h1 initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }} style={{fontFamily:'Great Vibes'}} className='text-center'>Explore More Events</motion.h1><br />
    <motion.h4 initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }} style={{fontFamily:'Cookie'}}>We love talking events. Contact one of the Eventures Team Members to discuss your event today.
Provide a short brief of your requirement and we’ll be in touch to discuss your plan and other details and send you a proposal with creative design concepts, suggestions OR venue options.</motion.h4>
    </motion.div>
</motion.div><br /> <br />
    
<Footer />


  


    </>
  )
}

export default Landing



