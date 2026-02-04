import { motion } from 'framer-motion';
import React, { useEffect, useState } from 'react'
import {  Button, Container, Nav } from 'react-bootstrap'
import { Link } from 'react-router'
import { fadeInDown, fadeInUp } from '../../utilis/animation';


function Header() {
  const [theme, setTheme] = useState('light'); 

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  
  return (
    <>


     <div className='bg-light ' style={{height:'60px'}}>
          <Nav  className='d-flex align-items-center justify-content-between '>
              <motion.div  {...fadeInUp}
            transition={{ delay: 0.5 }} className='d-flex  '>
                <img src="https://thumbs.dreamstime.com/b/people-wellness-senior-woman-children-charity-orphanage-health-care-logo-people-care-logo-senior-woman-children-charity-118297662.jpg" alt="" style={{width:'50px', borderRadius:'50%'}} />
                  <h4  className='m-2'  style={{fontFamily:'Berkshire Swash', color:'black'}}>Eventure</h4>
              </motion.div>
           
                <div style={{marginRight:'100px' }} className='rounded '>
                   <motion.button  whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }} {...fadeInDown} onClick={toggleTheme} className="my-4 mt-2 m-2 btn btn-primary">
       <i className="fa-regular fa-moon fa-lg"></i>
      </motion.button>
                  <Link to={'./login'}> 
                  <motion.button whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }} {...fadeInDown} className='btn  btn-outline-success  my-4 mt-2 m-2' style={{color:'black'}}  type='button'>Login</motion.button>
                  </Link>
                    
                     <Link to={'./register'}>
                     <motion.button whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }} {...fadeInDown} className='btn btn-outline-danger  my-4 mt-2 m-2' style={{color:'black'}} >Register</motion.button>
                     </Link>
                </div>
           
              </Nav>
     </div>
  
    </>
  )
}

export default Header