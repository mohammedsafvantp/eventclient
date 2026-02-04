import React, { useContext, useEffect, useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import { toast } from 'react-toastify';
import { editEventAPI } from '../services/allAPI';
import SERVER_URL from '../services/server_url';
import { editEventResponseContext } from '../ContextAPI/ContextAPI';
import Eventlist from '../adminpage/Eventlist';



function Edit({pro}) {

 const [eventList,setEventList]=useState({eventname:pro.eventname,participantlimit:pro.participantlimit,eventdate:pro.eventdate,eventlocation:pro?.eventlocation,price:pro.price, description:pro.description,eventImg:pro.eventImg})
 console.log(eventList);
 
 const {setEditResponse} = useContext(editEventResponseContext)

 const [preview, setPreview] = useState("")

    const {eventImg}= eventList
   
     

    
      

 
   const handleUpload=async(id)=>{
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
                     "content-type":preview ? "multipart/form-data" : "application/json",
                     "authorization": `Bearer ${token}`
                 }
                 try {
                     const result = await editEventAPI(id,reqBody,reqHeader)
                     console.log(result);
 
                     if (result.status == 200) {
                         toast.success("Event edit succesfully")
                        setEditResponse(result.data)
                        handleClose()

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

const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
      const handleShow = () =>  setShow(true);

          useEffect(() => {
         if(eventImg.type=="image/png" || eventImg.type=="image/jpg" || eventImg.type=="image/jpeg")
             setPreview(URL.createObjectURL(eventList.eventImg))
        
 
 
     }, [eventList.eventImg])
       
  return (
    <>
    <button onClick={handleShow}  className='btn btn-success'><i class="fa-solid fa-pen-to-square"></i></button>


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
             
                  <label> <input onChange={(e) => setEventList({ ...eventList, eventImg: e.target.files[0] })}  type="file" name="" id="" hidden /> <img style={{ width: "90%", height: "90%" }}  src={preview ? preview : `${SERVER_URL}/eventImages/${eventList.eventImg}`} alt="" />   
                     {/* <p className='text-warning mt-1'>*Upload image (jpg/jpeg/png) files only</p> */}

                     </label>

                <input type="file" style={{ display: 'none' }} />
               
            
              
            </div>




            <div className='col-lg-9'>
              <div className='m-2 mt-2'>
                <input onChange={(e) => setEventList({ ...eventList, eventname: e.target.value })}  type="text" className='form-control' placeholder='Event Title' value={eventList?.eventname} />

              </div>

             
              <div className='m-2 '>
               
           
            <div className=' '>
               <input onChange={(e) => setEventList({ ...eventList, eventdate: e.target.value })}     className='form-control ' style={{width:'330px'}} type=""  value={eventList?.eventdate} />
    
            </div>
              </div>
              <div className='m-2'>
                <input onChange={(e) => setEventList({ ...eventList, eventlocation: e.target.value })}    type="text" className='form-control' placeholder='Venue' value={eventList?.eventlocation}  />

              </div>
              <div className='m-2'>
                <input onChange={(e) => setEventList({ ...eventList, price: e.target.value })}   type="text" className='form-control' placeholder='Ticket Price' value={eventList?.price} />

              </div>
            </div>
            <div className='mb-2'>
              <textarea onChange={(e) => setEventList({ ...eventList, description: e.target.value })}    type="text" className='form-control' placeholder='Project Description' value={eventList?.description} />

            </div>
          </div>



      
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpload} >Update Event</Button>
        </Modal.Footer>
      </Modal>


    </>
  )
}

export default Edit