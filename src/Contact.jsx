import React from 'react'
import Header from './Header'

function Contact() {
  return (
    <div>

        <Header/>
        <div style={{marginTop:"1rem"}}>
                 <div  style={{height:"14rem",width:"100vw",backgroundColor:"#1A73E8"}}>
    <div >
       <div className="ms-2 d-flex justify-content-center align-items-center flex-column"> <h1 className='text-center mt-5' style={{fontFamily:"Lora",color:"white",fontWeight:"bold"}}>Contact Us</h1>
         <p className='text-center' style={{ fontFamily: "Poppins", color: "#dfd4d4ff", fontSize: "1.1rem" }}>
              Need help? Reach out to our support team
              </p></div>

       
     
    </div>
 
    </div>

            <div className='ms-5 mt-5' >
          <p><strong>Email:</strong> <a href="mailto:support@raynottfintech.com">support@raynottfintech.com</a></p>
          <p><strong>Phone:</strong> <a href="tel:+919876543210">+91 98765 43210</a></p>
          <p><strong>Working Hours:</strong> Mon-Fri, 9:00 AM – 6:00 PM IST</p>
        </div>

          <div
        style={{
          padding: "4rem 2rem",
          backgroundColor: "#f0f0f0",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <form
          style={{
            maxWidth: "500px",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            backgroundColor: "white",
            padding: "3rem",
            borderRadius: "10px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ textAlign: "center", color: "#00C9A7", marginBottom: "1rem" }}>
          Get in Touch
          </h3>
          <input
            type="text"
            placeholder="Your Name"
            style={{
              padding: "0.8rem",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <input
            type="email"
            placeholder="Your Email"
            style={{
              padding: "0.8rem",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
      
          <button
            type="submit"
            style={{
              padding: "0.8rem",
              borderRadius: "5px",
              border: "none",
              backgroundColor: "#00C9A7",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Submit
          </button>
        </form>
      </div>
    
            
        </div>
    </div>
  )
}

export default Contact