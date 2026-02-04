import React, { createContext, useState } from 'react'

export const addEventResponseContext=createContext()

export const deleteEventResponseContext=createContext()

export const editEventResponseContext=createContext()

export const authorizationContext=createContext()


function ContextAPI({children}) {

    const [addResponse,setAddResponse]=useState({})

    const [deleteResponse,setDeleteResponse]=useState({})

    const [editResponse,setEditResponse]=useState({})

     const [isAuthorized,setAuthorized]=useState(sessionStorage.getItem('token'))


  return (
    <>

    <authorizationContext.Provider value={{isAuthorized}}>
      <addEventResponseContext.Provider value={{addResponse,setAddResponse}}>
        <deleteEventResponseContext.Provider value={{deleteResponse,setDeleteResponse}}> 
          <editEventResponseContext.Provider value={{editResponse,setEditResponse}}> 
            {children}
            </editEventResponseContext.Provider>
        </deleteEventResponseContext.Provider>
          </addEventResponseContext.Provider>
    </authorizationContext.Provider>

    </>
  )
}

export default ContextAPI