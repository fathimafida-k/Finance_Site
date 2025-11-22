import React, { useContext, useEffect, useState } from 'react'
import Header from './Header'
import { Link } from 'react-router-dom';
import { getTansferAPI } from './AllAPI';
import { gettransactionDetailsContext } from './ContextApi';

function User() {
const user = JSON.parse(sessionStorage.getItem("user")) || {}

const {setTranfer} = useContext(gettransactionDetailsContext)
 const [transferDetails,settransferDetails] = useState([])
console.log(transferDetails);
const recentTransfer = transferDetails.transactions ? transferDetails.transactions.slice(-5) : [];


    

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
<div className='ms-5' style={{marginTop:"80px"}}> <h2 style={{fontFamily:"lora",color:"#00C9A7"}}>Welcome {user.name}!</h2></div>

<div style={{ background: "linear-gradient(135deg, #1A73E8, #4FC3F7)" ,width:"100vw",height:"14rem",borderRadius:"14px"}}>

  <div style={{height:"100%"}} className='d-flex align-items-center justify-content-center flex-column'>
       <h2 style={{color:"white",fontFamily:"lora"}}>Acc No: <span>{transferDetails.accNo}</span></h2>
      <h2 style={{color:"white",fontFamily:"lora"}}>Total Balance: <span>₹{transferDetails.balance}</span></h2>
 
  </div>


</div>
{/* card */}
<div className='d-lg-flex justify-content-around  mt-5'>
   <Link className='btn' to={'/send'}>
    <div className=" mb-4">
        <div
          style={{
            backgroundColor: "#00C9A7",
            borderRadius: "20px",
            padding: "1.5rem",
           boxShadow: "rgba(0, 0, 0, 0.15) 0px 4px 12px",
            textAlign: "center",
            width:"220px"
          }}
        >
        
          <h4
            style={{
              marginTop: "1rem",
              fontFamily: "poppins",
              color: "#fefefeff",
              fontSize:"16px",
               fontWeight:"600"
            }}
          >
           <i class="fa-solid fa-arrow-up"></i> Send Money 
          </h4>
        
        </div>
      </div></Link>

      {/* card 2 */}

       {/* <div className=" mb-4">
        <div
          style={{
            backgroundColor: "#7C3AED",
            borderRadius: "20px",
            padding: "1.5rem",
             boxShadow: "rgba(0, 0, 0, 0.15) 0px 4px 12px",
            textAlign: "center",
            width:"220px"
          }}
        >
        
          <h4
            style={{
              marginTop: "1rem",
              fontFamily: "poppins",
              color: "#fefefeff",
               fontSize:"16px",
                fontWeight:"600"
            }}
          >
          <i class="fa-solid fa-arrow-down"></i> Recieve Money 
          </h4>
        
        </div>
      </div> */}
      {/* card 3*/}
<Link className='btn' to={'/view'}>
         <div className=" mb-4">
        <div
          style={{
            backgroundColor: "#FB923C",
            borderRadius: "20px",
            padding: "1.5rem",
            boxShadow: "rgba(0, 0, 0, 0.15) 0px 4px 12px",
            textAlign: "center",
            width:"220px"
            
          }}
        >
        
          <h4
            style={{
              marginTop: "1rem",
              fontFamily: "poppins",
              color: "#fefefeff",
               fontSize:"16px",
               fontWeight:"600"
            }}
          >
          <i class="fa-solid fa-indian-rupee-sign"></i>All Transactions
          </h4>
        
        </div>
      </div></Link>

    

</div>

  {/* recent transaction */}

       <div className="recent-card">
      <h3 className="recent-title text-center">Recent Transactions</h3>


  {transferDetails.transactions?.length>0 ? recentTransfer.map((item,index)=>(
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
      <hr className="divider" />

      
 
    </div>
 

    </div>
  )
}

export default User