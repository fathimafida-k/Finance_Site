import React, { useEffect, useState } from 'react'
import Header from './Header'
import { getTansferAPI } from './AllAPI';

function ViewTransaction() {
  
     const [transferDetails,settransferDetails] = useState([])
    console.log(transferDetails);
  
    
        
    
          const getTransferDetails=async()=>{
            const token = sessionStorage.getItem("token")
             
         
         if(token){
          const reqHeader={
             "content-type" : "application/json",
             "authorization": `Bearer ${token}`
         }
            try{
              const result= await getTansferAPI(reqHeader)
              console.log("get transfer",result);
              settransferDetails(result.data)
              setTranfer(result.data)
              
            }
            catch(err){
              console.log(err);
              
            }
          }
        }
           useEffect(() => {
           getTransferDetails()
           }, [])
       
    
  return (
    <div>
        <Header/>
        <div style={{marginTop:"10rem"}}>
               <h2 className='text-center' style={{fontFamily:"lora",color:"#1A73E8"}}>All Transactions</h2>

               <div className="d-flex justify-content-center mb-5 " >
  <div
    className="moneyForm p-4 d-flex flex-column"
    style={{
      width: "50vw",
      backgroundColor: "rgba(220, 223, 226, 1)",
      borderRadius: "16px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
    }}
  >
    {transferDetails.transactions?.length>0 ? transferDetails.transactions.map((item,index)=>(
 <div  key={index} className="transaction-row">
       {item.type=="debit" ? 
         <div className="icon-circle green-bg">
        <i class="fa-solid fa-arrow-up"></i>
        </div>:
          <div className="icon-circle green-bg">
        <i class="fa-solid fa-arrow-down"></i>
        </div>
        }
        <div className="text-section">
          <p className="t-title">{item.title} </p>
          <p className="t-date">{item.date}</p>
        </div>
      {item.type=="debit"?
       <p className='text-danger'>-₹{item.amount}</p>:
        <p className='text-success'>+₹{item.amount}</p>
      }
      </div>
  ))   
      
      :
      <div>
        <p className='text-center' style={{fontFamily:"lora"}} >No transaction yet</p>
      </div> 
      }
      <hr />

    

 

  </div>
</div>


        </div>
    </div>
  )
}

export default ViewTransaction