import React, { useContext } from 'react'
import { Card, Row } from 'react-bootstrap'
import { Link } from 'react-router'
import SERVER_URL from '../services/server_url'
import { deleteEventAPI } from '../services/allAPI'
import { deleteEventResponseContext } from '../ContextAPI/ContextAPI'
import { toast } from 'react-toastify'
import Edit from './Edit'
import { motion } from 'framer-motion'
import { cardHover } from '../../utilis/animation'


function AdminEventCard({eventDetails}) {

  const { setDeleteResponse } = useContext(deleteEventResponseContext)


   const deleteEvent=async(id)=>{

    const token=sessionStorage.getItem("token")
    if(token){
      const reqHeader={
        "content-type":"application/json",
        "Authorization":`Berear ${token}`

      }
    try{
      const result=await deleteEventAPI(id,reqHeader)
      console.log(result);
      if(result.status==200){
          toast.success("event Deleted Succesfully")
        setDeleteResponse()
      }
        
      


    }
    catch(err){
      console.log(err);
      

    }
  }
}


  
  return (
    <>
     <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className=' d-flex align-items-center justify-content-around'>
            
             <motion.div {...cardHover} className='row'>
                 {
                eventDetails?.length>0 ?
                eventDetails.map(pro => (
                   <Card style={{ width: '21rem' }} className='m-5'>
                <Card.Img className='img-thumbnail' variant="top" src={`${SERVER_URL}/eventImages/${pro.eventImg}`}/>
          
            <Card.Body>
              
              <Card.Title className='text-center' style={{fontFamily:'Abril Fatface', }}>{pro.eventname}</Card.Title>
              <hr />
              <Card.Text className='mt-2'>
                <h6 className='text-center' style={{fontFamily:'Berkshire Swash'}}>{pro.description}</h6>
                  <h6 style={{fontFamily:'Lora'}}>EVENT ON:{new Date(pro.eventdate).toLocaleDateString()}</h6>
                  <h6 style={{fontFamily:'Lora'}}>LOCATION:{pro.eventlocation}</h6>
                  <h6 style={{fontFamily:'Lora'}}>TICKET PRICE:{pro.price}</h6>
              
               
              </Card.Text>
           
              <div className='d-flex align-items-center justify-content-between'>
              <div>
                 <Edit pro={pro}/>
              </div>
              <div>
                  <button className='btn btn-danger' onClick={()=>deleteEvent(pro?._id)}><i class="fa-solid fa-trash"></i></button>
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

      
    </>
  )
}

export default AdminEventCard