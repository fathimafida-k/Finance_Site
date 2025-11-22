import commonAPI from "./commomApi";
import SERVER_URL from "./SERVER_URL";

export const registerUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${SERVER_URL}/register`,reqBody)
}
export const loginUserAPI=async(reqBody)=>{
    return await commonAPI('POST',`${SERVER_URL}/login`,reqBody)
}
export const sendMoneyAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${SERVER_URL}/sendMoney`,reqBody,reqHeader)
}
export const getTansferAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${SERVER_URL}/transferData`,{},reqHeader)
}