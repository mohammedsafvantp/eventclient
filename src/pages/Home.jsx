
import React, { useEffect, useState } from 'react'
import { Card, Form, Nav } from 'react-bootstrap'
import Footer from '../components/Footer'
import { Link } from 'react-router'
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import UserEventCard from '../components/UserEventCard';
import { viewHomeEventAPI } from '../services/allAPI';
import SERVER_URL from '../services/server_url';
import { motion } from 'framer-motion';
import { cardHover, fadeInDown } from '../../utilis/animation';


function Home() {

  
   const [startDate, setStartDate] = useState(new Date());


   const [eventDetails, setEventDetails] = useState()
    console.log(eventDetails);


    const getEventDetails = async () => {
        try {
            const result = await viewHomeEventAPI()
            if (result) {
                setEventDetails(result.data)
            }


        }
        catch (err) {
            console.log(err);

        }
    }
    const eventInfo = (info) => {
        const result = sessionStorage.setItem('eventInfo', JSON.stringify(info))
    }

    useEffect(() => {
        sessionStorage.removeItem('eventInfo')
    }, [])


    useEffect(() => {
        getEventDetails()
    }, [])
  return (
    <>
    <Nav  className='  bg-dark d-flex align-items-center justify-content-between' >
              <motion.div {...fadeInDown} className=' d-flex m-2'>
                <img className='m-1'   src="https://thumbs.dreamstime.com/b/people-wellness-senior-woman-children-charity-orphanage-health-care-logo-people-care-logo-senior-woman-children-charity-118297662.jpg" alt="" style={{width:'50px', borderRadius:'50%'}} />
                  <h4 className='mt-3'   style={{fontFamily:'Berkshire Swash', color:'black'}}>Eventure</h4>
              </motion.div>
              <motion.div {...fadeInDown}>
                <Link to={'/'}><button className='btn btn-danger' style={{marginRight:'100px'}}>Log Out</button></Link>
              </motion.div>
           
              </Nav>

         
                <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className=' mt-5'>
                  <h1 className='fw-bold text-center' style={{fontFamily:'DM Serif Text'}}>Events</h1>
                
                  <br />
                 
                  </motion.div>
                   
         
                <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className='d-flex align-items-center justify-content-around'>
                 <motion.div {...cardHover} className='row'>
                  
                      {
                          eventDetails?.length>0 ?
                          eventDetails.map(pro=>(
                         <Card style={{ width: '20rem' }} className='m-4'>
          
            <Card.Body> 
               <Card.Img  className='' variant="top" src={`${SERVER_URL}/eventImages/${pro.eventImg}`} /> 
              <Card.Title className='text-center m-1'>{pro.eventname}</Card.Title>
              <p className='text-center ' style={{textAlign:'justify'}}>{pro.description}</p>
           
              <Card.Text className='mt-2'>
               <p> <i class="fa-solid fa-calendar me-2"></i>{new Date(pro.eventdate).toLocaleDateString()}</p>
                <p> <i class="fa-solid fa-location-dot me-2"></i>{pro.eventlocation}</p>
              </Card.Text>
            <div className='d-flex align-item-center justify-content-between'> 
               <div>
                   <p><i class="fa-solid fa-money-bill-wave me-2"></i>{pro.price}</p>
                </div>
              <div className=''>
                <UserEventCard onClick={() => eventInfo(pro)}/>
                </div>
               
            
               </div>
            </Card.Body>
          </Card>
          ))
          :
          <div className='terxt-danger fw-bold mt-3'>no event added yet</div>
                      }
                  
                 </motion.div>
    
     
                </motion.div>
               
    <Footer/>
    </>
  )
}

export default Home