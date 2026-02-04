import React, { useContext, useState } from 'react'
import { Button, Col, Form, Row } from 'react-bootstrap'
import { Link } from 'react-router'
import { toast } from 'react-toastify'
import { loginAPI, registerAPI } from '../services/allAPI'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cardHoverSmall, fadeIn, fadeInUp, slideInLeft, slideInRight, staggerContainer } from '../../utilis/animation'




function Auth({insideRegister}) {

  const navigate = useNavigate()

 

    const [userDetails, setUserDetails] = useState({ name: "", email: "", password: "" })
    console.log(userDetails);


    const handleRegister = async () => {
        try {
            const result = await registerAPI(userDetails)
            console.log(result);
            if (result.status == 200) {
                toast.success("Registered Succesfully , Please Login to explore!")
                navigate('/login')
                setUserDetails({ name: "", email: "", password: "" })
            }
            else if (result.status == 403) {
                toast.warning(result.response.data)
            }
        } catch (err) {
            console.log(err);

        }

    }

      const handleLogin = async () => {
        try {
            const result = await loginAPI(userDetails)
            console.log(result);
            if (result.status == 200) {
                sessionStorage.setItem("token", result.data.token)
                sessionStorage.setItem("user", JSON.stringify(result.data.user))
               
                const user = JSON.parse(sessionStorage.getItem("user"))
                if (user.role == "admin") {                 
                    navigate('/dashboard')
                    window.location.reload();
                   

                }
                else if (user.role == "user") {
                    navigate('/home')
                    window.location.reload();
                    

                }
                else {
                    navigate('/')
                    toast.error("Please login again !!!")
                }
            }
            else {
                if (result.status == 404) {
                    toast.error(result.response.data)
                }
            }

        }
        catch (err) {
            console.log(err);

        }

    }


  return (
    <>
    
   <motion.div className='min-h-screen bg-cover' {...cardHoverSmall}
              >
      <motion.div  className='d-flex align-items-center justify-content-center ' style={{minHeight:'90vh'}}>
        <motion.div {...slideInLeft}  className='shadow col-lg-4 rounded ' >
        
     
        
           
            
               <motion.h2 style={{fontFamily:"Rubik Wet Paint"}}  {...fadeInUp} className='text-danger text-center'>Eventure</motion.h2>
             <motion.h4 {...fadeInUp} style={{color:'black', fontFamily:'monospace'}} className='text-center'>Sign {insideRegister ? 'Up' :'In'} To Your Account</motion.h4>
            
             <motion.div variants={fadeIn}
            initial="initial"
            animate="animate" className='m-3 shadow  rounded' style={{backgroundColor:'white'}}><br />
              
              {   
              insideRegister &&
              
    
               <motion.div whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }} className=" m-4  " >
            
            <motion.input {...fadeInUp} className='form-control ' value={userDetails.name} onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })}  type="" placeholder="Enter Name" />
          </motion.div>}  
          <motion.div whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }} className=" m-4" >
            
            <motion.input {...fadeInUp} className='form-control' value={userDetails.email} onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}  type="" placeholder="Enter email" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }} className=" m-4">
            
            <motion.input {...fadeInUp} className='form-control'  value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}  type="" placeholder="Enter Password" />
          </motion.div>
       
                
    
               <motion.div whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }} className='me-5 m-4'>
               {  
    
                insideRegister?
                <button onClick={handleRegister} className='btn btn w-100  bg-success m-2 fw-bold' style={{color:'black'}}>Register</button>:
                  <button onClick={handleLogin} className='btn btn w-100   bg-success m-2 fw-bold' style={{color:'black'}}>Login</button>
    }
               </motion.div>
                {
                  insideRegister?
                  <p className='mt-2 text-center ' style={{color:'black'}}>Already have an account? <Link to={'/login'} style={{color:'green'}}> Login</Link></p>:
                 <p className='mt-2 text-center' style={{color:'black'}}>Don't  have an account? <Link to={'/register'}  style={{color:'green'}}>Register</Link></p>}
    
               
         
         </motion.div> 
          
        </motion.div>
           
    
          
             </motion.div>
       
   </motion.div>

    
    </>
  )
}

export default Auth