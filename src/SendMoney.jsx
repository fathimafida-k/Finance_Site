import React, { useContext, useState } from 'react'
import Header from './Header'
import { sendMoneyAPI } from './AllAPI';
import { gettransactionDetailsContext } from './ContextApi';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function SendMoney() {
    const user = JSON.parse(sessionStorage.getItem("user"));
  const [moneyTransfer,setMoneyTransfer] = useState({phone:"",amount:""})
  const navigate = useNavigate()
const {tranfer} = useContext(gettransactionDetailsContext)

  console.log(moneyTransfer);

  const handleTransfer=async()=>{
    const {phone,amount} = moneyTransfer
    if(phone&&amount){
         const reqBody = new FormData()
        reqBody.append("phone",phone)
        reqBody.append("amount",amount)

        //reqheader
        const token = sessionStorage.getItem("token")
        if(token){
                const reqHeader = {
            "content-type":"application/json",
            "authorization":`Bearer ${token}`
          }
            try{
              const result = await sendMoneyAPI(reqBody,reqHeader)
              console.log("Money transfer",result);
              if(result.status==200){
                   navigate('/user')
                toast.success(`₹${amount} transfered successfully`)
                setMoneyTransfer({phone:"",amount:""})
              }
              else if(result.status==404){
                toast.error(result.response.data)
              }
                else if(result.status==406){
                toast.error(result.response.data)
              }
              
            }
            catch(err){
                console.log(err);
                
            }
        }
 
    }
    else{
        toast.error("Enter the field completely")
    }
  }
  
  return (
    <div>

        <Header/>
       <div style={{marginTop:"8rem"}}>
         <h2 className='text-center' style={{fontFamily:"lora",color:"#1A73E8"}}>Transfer Money</h2>

<div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
  <div
    className="moneyForm p-4 d-flex flex-column"
    style={{
      width: "50vw",
      backgroundColor: "rgba(220, 223, 226, 1)",
      borderRadius: "16px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
    }}
  >
    <h3 className="mb-4 text-center" style={{ color: "#333" }}>Payment Details</h3>

       <h3 className="mb-4 text-center" style={{ color: "#00C9A7" ,fontFamily:"lora"}}>Available Balance: ₹{tranfer.balance}</h3>

    <div className="mb-3" style={{ width: "100%" }}>
      <label htmlFor="receiptName" className="form-label fw-semibold">Receipt Phone Number:</label>
      <input onChange={(e)=>setMoneyTransfer({...moneyTransfer,phone:e.target.value})}
        id="receiptName"
        type="text"
        className="form-control"
        placeholder="Enter number"
      />
    </div>

    {/* <div className="mb-3" style={{ width: "100%" }}>
      <label htmlFor="accountNumber" className="form-label fw-semibold">Account Number:</label>
      <input
        id="accountNumber"
        type="number"
        className="form-control"
        placeholder="Enter account number"
      />
    </div> */}

    <div className="mb-3" style={{ width: "100%" }}>
      <label htmlFor="amount" className="form-label fw-semibold">Amount:</label>
      <input onChange={(e)=>setMoneyTransfer({...moneyTransfer,amount:e.target.value})}
        id="amount"
        type="number"
        className="form-control"
        placeholder="0"
      />
    </div>

    {/* <div className="mb-3" style={{ width: "100%" }}>
      <label htmlFor="note" className="form-label fw-semibold">Add a Note:</label>
      <textarea
        id="note"
        className="form-control"
        rows="3"
        placeholder="Write something..."
      ></textarea>
    </div> */}
<div className='d-flex justify-content-around '>
    
    <button
    onClick={handleTransfer}
      className="btn btn-primary mt-3 "
      style={{  width:"30%",alignSelf: "center" }}
    >
     Transfer
    </button>
       <button
      className="btn text-light  mt-3"
      style={{width:"30%", alignSelf: "center",backgroundColor:"rgba(84, 87, 91, 1)" }}
    >
      Cancel
    </button>
</div>
  </div>
</div>

       </div>
    </div>
  )
}

export default SendMoney