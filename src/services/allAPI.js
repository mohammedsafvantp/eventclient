import commonAPI from "./commonAPI";
import SERVER_URL from "./server_url";


export const registerAPI=async(reqBody)=>{
    
    return await commonAPI("POST",`${SERVER_URL}/register`,reqBody)
}

export const loginAPI=async(reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/login`,reqBody)
 }

 export const addeventAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${SERVER_URL}/add-event`, reqBody, reqHeader)
}

 export const viewAlleventAPI = async (reqBody, reqHeader) => {
    return await commonAPI("GET", `${SERVER_URL}/get-event`, reqBody, reqHeader)
}

export const deleteEventAPI = async (pid,reqHeader) => {
    return await commonAPI("DELETE", `${SERVER_URL}/delete-event/${pid}`,{},reqHeader)
}


export const viewHomeEventAPI=async()=>{
    return await commonAPI('GET',`${SERVER_URL}/get-homeevent`)
}

export const addBookingAPI = async (reqBody) => {
    return await commonAPI('POST', `${SERVER_URL}/add-booking`, reqBody)
}

export const editEventAPI=async(pid,reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${SERVER_URL}/edit-event/${pid}`,reqBody,reqHeader)
}

export const getRegisterEventAPI=async()=>{
    return await commonAPI('GET',`${SERVER_URL}/get-register`)
}

export const getBookingEventAPI=async()=>{
    return await commonAPI('GET',`${SERVER_URL}/get-booking`)
}