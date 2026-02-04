import React, { useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import { addBookingAPI } from '../services/allAPI';
import { toast } from 'react-toastify';
import { Link } from 'react-router';



function UserEventCard() {
    
 const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

 const [eventInfo, seteventInfo] = useState(JSON.parse(sessionStorage.getItem('EventInfo')))
    console.log(eventInfo);

    const [userInfo, setUserInfo] = useState(JSON.parse(sessionStorage.getItem('user')))
    console.log(userInfo);

    const  [bookingDetails,setBookingDetails]=useState({...eventInfo,...userInfo, bookingname:"",phoneno:"",email:"",address:""})
      console.log(bookingDetails);

      const {bookingname,phoneno,email,address}=bookingDetails
      
    const addBooking = async () => {
        if (bookingname && phoneno && email && address ) {
            try {
                const result = await addBookingAPI(bookingDetails)
                console.log(result);
                if (result.status == 200) {
                    toast.success("Event Booked Successfull.Thank You!!!")
                 handleClose()

                }
                else if (result.status == 403) {
                    toast.error(result.response.data)
                    navigate('/all-cars')
                }


            }
            catch (err) {
                console.log(err);

            }
        }
        else {
            toast.warning("Please Fill The Form")

        }
    }
    
  return (
    <>
    <button  onClick={handleShow}   className='btn btn-success'>Book Now</button>
  

      <Modal
        show={show}
        onHide={handleClose}
        keyboard={false}
         aria-labelledby="contained-modal-title-vcenter"
      centered
      >
        <Modal.Header closeButton>
          <Modal.Title>BOOK EVENT</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <p>Please Fill The Field</p>
         <div className='m-3'>
            <input  onChange={(e)=>setBookingDetails({...bookingDetails,bookingname:e.target.value})} type="text" className='form-control' placeholder='Username'/>
         </div>
         <div className='m-3'>
            <input onChange={(e)=>setBookingDetails({...bookingDetails,phoneno:e.target.value})} type="text" className='form-control' placeholder='PhoneNo'/>
         </div>
         <div className='m-3'>
            <input onChange={(e)=>setBookingDetails({...bookingDetails,email:e.target.value})} type="text" className='form-control' placeholder='Email'/>
         </div>
         <div className='m-3'>
            <input onChange={(e)=>setBookingDetails({...bookingDetails,address:e.target.value})} type="text" className='form-control' placeholder='Address'/>
         </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Link to={'/home'}><Button variant="primary" onClick={addBooking}>BOOK EVENT</Button></Link>
        </Modal.Footer>
      </Modal>
    </>
   
  )
}

export default UserEventCard