import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import 'react-datepicker/dist/react-datepicker.css';
import { addeventAPI } from '../services/allAPI';
import { toast } from 'react-toastify';
import { addEventResponseContext } from '../ContextAPI/ContextAPI';
import { motion } from 'framer-motion';
import { cardHover, fadeInUp } from '../../utilis/animation';


function AddEvent() {

const [eventList,setEventList]=useState({eventname:" ",eventdate:" ",eventlocation:" ",  price:" ", description:" ",eventImg:" "})
console.log(eventList);


    const [preview,setPreview]=useState("https://www.svgrepo.com/show/447637/file-upload.svg")

     const {setAddResponse}=useContext(addEventResponseContext)

    
       
  
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);





   useEffect(() => {
        if(eventList.eventImg.type=="image/png" || eventList.eventImg.type=="image/jpg" || eventList.eventImg.type=="image/jpeg"){
            setPreview(URL.createObjectURL(eventList.eventImg))
        }
        else{
            setPreview("https://www.svgrepo.com/show/447637/file-upload.svg")
        }


    }, [eventList.eventImg])

  const handleUpload=async()=>{
    const {eventname,eventdate,eventlocation,price,description,eventImg}=eventList
    if(eventname  && eventdate && eventlocation && price && description && eventImg){

      const reqBody =new FormData()
      reqBody.append("eventname",eventname)
    
      reqBody.append("eventdate",eventdate)
      reqBody.append("eventlocation",eventlocation)
      reqBody.append("price",price)
      reqBody.append("description",description)
      reqBody.append("eventImg",eventImg)

      const token =sessionStorage.getItem("token")
        if (token) {
                const reqHeader = {
                    "content-type": "multipart/form-data",
                    "authorization": `Bearer ${token}`
                }
                try {
                    const result = await addeventAPI(reqBody, reqHeader)
                    console.log(result);

                    if (result.status == 200) {
                        handleClose()
                        toast.success("Event added succesfully")
                        setPreview("https://www.svgrepo.com/show/447637/file-upload.svg")
                        setAddResponse(result.data)
                    }
                    else if (result.status == 403) {
                        toast.error(result.response.data)
                    }


                }
                catch (err) {
                    console.log(err);

                }
            }



        }
        else {
            toast.warning("Please fill the form !!!")
        }

  }

 
  return (
    <>
      <motion.div  {...fadeInUp}
             transition={{ delay: 0.5 }} className='d-flex '>
       <div>
          <motion.button {...cardHover} onClick={handleShow} className=' me-4 btn btn-info text-center ms-3 m-3 p-3'>create event +</motion.button>
    
       </div>
      
      </motion.div>
      

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Create New Event</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className='row '>
            <div className='col-lg-3 '>
             
                  <label> <input onChange={(e) => setEventList({ ...eventList, eventImg: e.target.files[0] })}  type="file" name="" id="" hidden /> <img style={{ width: "90%", height: "90%" }} src={preview} alt="" />   <p className='text-warning mt-1'>*Upload image (jpg/jpeg/png) files only</p></label>
                <input type="file" style={{ display: 'none' }} />
               
            
              
            </div>




            <div className='col-lg-9'>
              <div className='m-2 mt-2'>
                <input onChange={(e) => setEventList({ ...eventList, eventname: e.target.value })}  type="text" className='form-control' placeholder='Event Title' />

              </div>

              <div className='m-2 '>
               
           
            <div className=' '>
               <input onChange={(e) => setEventList({ ...eventList, eventdate: e.target.value })}     className='form-control ' style={{width:'330px'}} type="" placeholder='enter date' />
    
            </div>
              </div>
              <div className='m-2'>
                <input onChange={(e) => setEventList({ ...eventList, eventlocation: e.target.value })}    type="text" className='form-control' placeholder='Venue' />

              </div>
              <div className='m-2'>
                <input onChange={(e) => setEventList({ ...eventList, price: e.target.value })}   type="text" className='form-control' placeholder='Ticket Price' />

              </div>
            </div>
            <div className='mb-2'>
              <textarea onChange={(e) => setEventList({ ...eventList, description: e.target.value })}    type="text" className='form-control' placeholder='Project Description' />

            </div>
          </div>



      
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpload} >Create Event</Button>
        </Modal.Footer>
      </Modal>
      
    </>
  )
}

export default AddEvent