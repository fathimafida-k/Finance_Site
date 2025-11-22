import React from 'react'
import Header from './Header'
import { Link } from 'react-router-dom'
function AboutUs() {
  return (
    <div>
        <Header/>
            {/* hero section */}
<div style={{marginTop:"60px"}}>
        <div  style={{height:"14rem",width:"100vw",backgroundColor:"#1A73E8"}}>
    <div >
       <div className="ms-2 d-flex justify-content-center align-items-center flex-column"> <h1 className='text-center mt-5' style={{fontFamily:"Lora",color:"white",fontWeight:"bold"}}>About Raynott FinTech</h1>
         <p className='text-center' style={{ fontFamily: "Poppins", color: "#dfd4d4ff", fontSize: "1.1rem" }}>
                We are committed to delivering secure, smart, and simple financial solutions
                for everyone. Our mission is to help you manage money with confidence.
                Raynott Fintech helps you manage money effortlessly with secure payments, real-time tracking, and smart financial tools
              </p></div>
     
    </div>
 
    </div>
    {/*  */}
    <div style={{ backgroundColor: "#F3F8FF" }} className="py-5 mt-5 ">
          <div className="container d-flex justify-content-center align-items-center flex-column">
            <h2 style={{ fontFamily: "Lora", fontWeight: "600", color: "#1A73E8" }}>
              Our Mission
            </h2>
            <p style={{ fontFamily: "Poppins", color: "#555", width: "70%" }}>
              To simplify financial management through innovation, transparency, and trust.
              We aim to empower individuals and businesses with easy-to-use, secure, and
              powerful digital financial tools.
            </p>
          </div>
        </div>
        {/*  */}


         <div className="container py-5">
          <h2 className='text-center' style={{ fontFamily: "Lora", fontWeight: "600", color: "#1A73E8" }}>
            Our Core Values
          </h2>

          <div className="row mt-4">
            <div className="col-md-4">
              <div className="p-4 shadow-sm rounded" style={{ backgroundColor: "white" }}>
                <h4 style={{ color: "#1A73E8", fontFamily: "Lora" }}>Security First</h4>
                <p style={{ fontFamily: "Poppins", color: "#666" }}>
                  Your data and transactions are protected with bank-level encryption.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 shadow-sm rounded" style={{ backgroundColor: "white" }}>
                <h4 style={{ color: "#00C9A7", fontFamily: "Lora" }}>Transparency</h4>
                <p style={{ fontFamily: "Poppins", color: "#666" }}>
                  No hidden fees. Everything you see is what you get.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 shadow-sm rounded" style={{ backgroundColor: "white" }}>
                <h4 style={{ color: "#FF6B6B", fontFamily: "Lora" }}>Innovation</h4>
                <p style={{ fontFamily: "Poppins", color: "#666" }}>
                  We continuously build new tools to help you manage money smarter.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: "#F8FFFB" }} className="py-5 ">
          <div className="container">
            <h2 style={{ fontFamily: "Lora", fontWeight: "600", color: "#1A73E8" }}>
              Why Choose Raynott Fintech?
            </h2>

            <ul style={{ fontFamily: "Poppins", color: "#444", fontSize: "1.1rem" }}>
              <li>Fast and secure transactions</li>
              <li>Real-time spending insights</li>
              <li>Clean and intuitive UI for all ages</li>
              <li>Trusted by thousands of users</li>
              <li>24/7 customer support</li>
            </ul>
          </div>
        </div>

</div>
    </div>
  )
}

export default AboutUs