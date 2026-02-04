
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import { Button, Card, Nav } from 'react-bootstrap';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { cardHoverSmall, fadeInDown, fadeInUp } from '../../utilis/animation';

const drawerWidth = 240;

function Dashboard() {

  
  return (
    <>

    <motion.nav  className=' d-flex align-items-center justify-content-between bg-dark ' >

           <div style={{marginLeft:'320px'}}>
             <motion.h2  {...fadeInUp}
                         transition={{ delay: 0.5 }} style={{fontFamily:'Abril Fatface'}}>Admin</motion.h2>
             </div>
         <div style={{marginRight:'100px'}}>
          <Link to={'/'}><motion.button  whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }} {...fadeInDown} className='btn btn-danger'>Logout</motion.button></Link>
         </div>
            
                
              </motion.nav>
              
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
     
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        variant="permanent"
        anchor="left"
      >

     <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}  className='text-center border rounded shadow mt-2 bg-danger ' >
     <div className='mt-2 '>
                    <h4 className=''  style={{fontFamily:'Berkshire Swash', color:'black'}}>Eventure</h4>
     </div>
    
              </motion.div>
        <Toolbar />
        <Divider />
        
        <List>
          
           
         <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}   className='text-center '> 
         <Link to={'/dashboard'}> <button className='btn btn'>Dahboard</button></Link><br />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className='text-center '>
           <Link to={'/eventlist'}> <button className='btn btn'>Event List</button></Link><br />
            </motion.div>
          <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className='text-center'>
           <Link to={'/userlist'}> <button className='btn btn'>User List</button></Link><br />
            </motion.div>
          <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className='text-center'>
            <Link to={'/bookinglist'}><button className='btn btn'>Booking List</button></Link><br />
            </motion.div>
         
        </List>
        <Divider />
        
      </Drawer>
      
      <Box
        component="main"
       
      >
       {/* <div className='d-flex align-items-center justify-content-between m-3'>  
        <h1 style={{fontFamily:'serif'}}>Dashboard</h1>
        <AddEvent/>
        </div> */}
        <Toolbar />
        <Typography  className='ps-5'>
         <motion.h4  {...fadeInDown}  className='m-2'style={{fontFamily:'Nosifer'}}>Welcome to Dashboard</motion.h4>
          <motion.div initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                duration: 0.8,
                delay: 0.5,
                ease: [0, 0.71, 0.2, 1.01],
            }}  className='d-flex align-items-center justify-content-around'>
            
               <Card style={{ width: '18rem' }} className='m-5'>
        <Card.Body>
          <Card.Title> Upcoming Events</Card.Title>
         <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className='d-flex align-items-center justify-content-between'> 
          <Card.Subtitle className="mb-2 text-muted">5</Card.Subtitle>
         <i class="fa-solid fa-store"></i>
          </motion.div>
          <Card.Text>
           
          </Card.Text>
        
        </Card.Body>
      </Card>
            
            
               <Card style={{ width: '18rem' }} className='m-5'>
        <Card.Body>
          <Card.Title>Total Guests</Card.Title>
         <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className='d-flex align-items-center justify-content-between'> 
          <Card.Subtitle className="mb-2 text-muted">500</Card.Subtitle>
          <i class="fa-solid fa-users"></i>
          </motion.div>
          <Card.Text>
           
          </Card.Text>
        
        </Card.Body>
      </Card>

 <motion.div whileHover={{ scale: 1.05 }}
               transition={{ type: "spring", stiffness: 300 }}  {...cardHoverSmall} class="card shadow p-3  m-4 " style={{width:'250px'}}>

  <motion.div whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}  {...cardHoverSmall} class="d-flex justify-content-between align-items-center mb-2">
    <button class="btn btn-outline-secondary btn-sm"></button>
    <h6 class="m-0">December 2025</h6>
    <button class="btn btn-outline-secondary btn-sm"></button>
  </motion.div>

 
  <motion.div whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}  {...cardHoverSmall} class="row text-center  small fw-bold mb-1">
    <div class="col p-0">Sun</div>
    <div class="col p-0">Mon</div>
    <div class="col p-0">Tue</div>
    <div class="col p-0">Wed</div>
    <div class="col p-0">Thu</div>
    <div class="col p-0">Fri</div>
    <div class="col p-0">Sat</div>
  </motion.div>

 
  <motion.div whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}  {...cardHoverSmall} class="row text-center  small">
 
    <div class="col p-2 t">30</div>
    <div class="col p-2">1</div>
    <div class="col p-2">2</div>
    <div class="col p-2">3</div>
    <div class="col p-2">4</div>
    <div class="col p-2">5</div>
    <div class="col p-2">6</div>

   
    <div class="col p-2">7</div>
    <div class="col p-2">8</div>
    <div class="col p-2">9</div>
    <div class="col p-2">10</div>
    <div class="col p-2">11</div>
    <div class="col p-2">12</div>
    <div class="col p-2">13</div>

    <div class="col p-2">14</div>
    <div class="col p-2">15</div>
    <div class="col p-2">16</div>
    <div class="col p-2">17</div>
    <div class="col p-2">18</div>
    <div class="col p-2">19</div>
    <div class="col p-2">20</div>

   
    <div class="col p-2">21</div>
    <div class="col p-2">22</div>
    <div class="col p-2">23</div>
    <div class="col p-2">24</div>
    <div class="col p-2 fw-bold text-danger">25</div>
    <div class="col p-2">26</div>
    <div class="col p-2">27</div>

   
    <div class="col p-2">28</div>
    <div class="col p-2">29</div>
   
  </motion.div>
</motion.div>
   
          </motion.div>
          
        </Typography>

        <motion.div initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className='ps-5'>
          <div className='m-2'>
            <h5 style={{fontFamily:'Nosifer'}}>Reviews</h5>
            </div><br />
        <motion.div  whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}  {...cardHoverSmall} className='d-flex align-items-center justify-content-around'>
          
           <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Card.Title className='text-center fw-bold'>JOAHN</Card.Title>
          <Card.Text className='text-center' style={{textAlign:'justify'}}>
           A promising and reliable for event hosting platform for event hosting and managing smooth rollout of entry passess.very much impressed <br />
           <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
              <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                  <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                   <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
          </Card.Text>
         
        </Card.Body>
      </Card>
  
        
         
    
  
         <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Card.Title className='text-center'>ARJUN</Card.Title>
          
          <Card.Text className='text-center'>
        Event management review systems are platforms with features like registration, budgeting, and attendee engagement <br />
        <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
              <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                  <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
          </Card.Text>
         
        </Card.Body>
      </Card>
      
  
       <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Card.Title className='text-center'>NASEEF</Card.Title>
          <Card.Text className='text-center'>
           which offers robust marketing and management tools. Other popular choices are vFairs, specializing in virtual events, and Eventbrite, known for ticketing. <br />
            <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
              <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                  <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
                    <i class="fa-solid fa-star fa-lg" style={{color:'green'}}></i>
          </Card.Text>
        
        </Card.Body>
      </Card>
           
        </motion.div>
        </motion.div>
          
      </Box>
     
    </Box>
    
  
    </>
  )
}

export default Dashboard