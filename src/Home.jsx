import React from "react";
import Header from "./Header";
import { Link } from "react-router-dom";
import Card from 'react-bootstrap/Card';
import image from "./assets/image.png";

function Home() {
  return (
    <>
      <Header insideHome={true} />

    {/* hero section */}
<div style={{marginTop:"60px"}}>
        <div className="row" style={{height:"30rem",width:"100vw",backgroundColor:"#1A73E8"}}>
    <div className="col-lg-6 d-flex flex-column justify-content-center align-items-center ">
       <div className="ms-2"> <h1 style={{fontFamily:"Lora",color:"white",fontWeight:"bold"}}>Smart, Secure & Simple Financial Solutions</h1>
        <p style={{fontFamily:"poppins",color:"rgba(245, 246, 248, 0.83)",fontWeight:"bold"}}>Raynott Fintech helps you manage money effortlessly with secure payments, real-time tracking, and smart financial tools</p></div>
        <div>
         {sessionStorage.getItem("token") ? 
           <Link to={'/user'}>
            <button  style={{backgroundColor:"#00C9A7",color:"white",fontFamily:"lora"}} className="btn me-2">Transfer Money<i class="fa-solid fa-money-bill-transfer"></i></button></Link> :
             <Link to={'/login'}>
            <button  style={{backgroundColor:"#00C9A7",color:"white",fontFamily:"lora"}} className="btn me-2">Get Started</button></Link> 
        }
                   <button style={{border:"2px solid white",color:"white",fontFamily:"lora"}} className="btn">Learn More</button>
        </div>
    </div>
    <div className="col-lg-6">
        <img className="img-fluid mt-5" src={image} alt="" />
    </div>
    </div>
</div>
      {/* hero section */}

  



{/* card */}
<div className='mt-5 w-100' 
  style={{
   
    padding: "55px 0",
  }}
>

  <div className="container">

    <div className="row justify-content-center">

      
      {[
        {
        
          title: "Secure Payments",
          icon: "fa-solid fa-wallet",
          desc: "Fast, reliable, and highly secure payment solutions for all your financial needs."
        },
        {
        
          title: "Investments",
          icon:"fa-solid fa-chart-bar",
          desc: "Grow your wealth with our personalized investment plans and real-time monitoring."
        },
        {
         
          title: "Consultancy",
          icon: "fa-solid fa-lightbulb",
          desc: "Get expert financial advice to plan your future and manage your money wisely.."
        },
        
      ].map((item, index) => (
        
        <div key={index} className='col-12 col-sm-6 col-md-6 col-lg-4 mb-4'>
          <div className="card" style={{
            background: "#ffffff",
            height: "100%",
            minHeight: "16rem",
            borderRadius: "16px",
            padding: "1.5rem",
            boxShadow: "0 8px 26px rgba(0,0,0,0.12)"
          }}>

          

            <h2
              className='text-center'
              style={{
                fontFamily: "Merriweather, serif",
                fontSize: "1.5rem",
                color: "#00C9A7",
                marginTop: "0.6rem"
              }}
            >
              <i className={`${item.icon} me-2`}></i> 
              <span style={{color:"#1A73E8"}}>   {item.title}</span>
           
            </h2>

            <p 
              className='text-center'
              style={{
                fontFamily: "Inter",
                color: "#4B5563",
                fontSize: "0.95rem",
                marginTop: "0.7rem",
                lineHeight: 1.6
              }}
            >
              {item.desc}
            </p>

          </div>
        </div>

      ))}

    </div>

  </div>
</div>
{/*  */}

      {/* why choose us */}


   
      {/* dept */}
      <div className='mt-5' style={{backgroundColor:"#F4F4F7",width:"100vw",height:"34rem"}}>
  <h2 className="text-center mt-5 "
    style={{ fontFamily: "lora", fontWeight: 600, color: "#1A73E8" }}>
    Why Choose Us?
  </h2>

  <h6 className='text-center' style={{ color:"#5A5A5A", fontFamily:"Inter" }}>
   Experience smart, secure, and seamless financial solutions built for your convenience
  </h6>

  <div className="container mt-4">
    <div className="row g-4 justify-content-center">

      {/* Secure & Trusted */}
      <div className="col-12 col-sm-6 col-md-4 col-lg-3">
        <Card className="h-100 shadow-sm border-0" style={{ borderRadius:"12px" }}>
          <Card.Img style={{ height:"13rem" }}
            src="https://cdn-icons-png.flaticon.com/512/6772/6772240.png"
          />
          <Card.Body>
            <h4 style={{ fontFamily: "inter", color: "#0A2A43" }}>Secure & Trusted</h4>
            <p style={{ color:"#555", fontFamily:"Inter" }}>
              Bank-grade encryption keeps your money and personal data completely protected.
            </p>
          </Card.Body>
        </Card>
      </div>

      {/* Fast Transactions */}
      <div className="col-12 col-sm-6 col-md-4 col-lg-3">
        <Card className="h-100 shadow-sm border-0" style={{ borderRadius:"12px" }}>
          <Card.Img style={{ height:"13rem", objectFit:"cover" }}
            src="https://media.istockphoto.com/id/1386256310/vector/fast-funds-transfer-icon.jpg?s=612x612&w=0&k=20&c=3M7qqbn3cBp0phcyTn-y_ou72HmKmsVM_4bc2ixC5Jo="
          />
          <Card.Body>
            <h4 style={{ fontFamily: "inter", color: "#0A2A43" }}>Fast Transactions</h4>
            <p style={{ color:"#555", fontFamily:"Inter" }}>
              Experience instant money transfers with zero delays and full reliability.
            </p>
          </Card.Body>
        </Card>
      </div>

      {/* Smart Insights */}
      <div className="col-12 col-sm-6 col-md-4 col-lg-3">
        <Card className="h-100 shadow-sm border-0" style={{ borderRadius:"12px" }}>
          <Card.Img style={{ height:"13rem", objectFit:"cover" }}
            src="https://img.freepik.com/premium-vector/vector-illustration-about-concept-financial-analysis-analyzing-company-finances_675567-4979.jpg"
          />
          <Card.Body>
            <h4 style={{ fontFamily: "inter", color: "#0A2A43" }}>Smart Insights</h4>
            <p style={{ color:"#555", fontFamily:"Inter" }}>
              Get real-time dashboards, spending analytics, and personalized financial suggestions.
            </p>
          </Card.Body>
        </Card>
      </div>

            <div className="col-12 col-sm-6 col-md-4 col-lg-3">
        <Card className="h-100 shadow-sm border-0" style={{ borderRadius:"12px" }}>
          <Card.Img style={{ height:"13rem", objectFit:"cover" }}
            src="https://static.vecteezy.com/system/resources/previews/005/747/712/non_2x/24-hours-customer-service-icon-24-7-support-icon-sign-button-customer-service-icon-vector.jpg"
          />
          <Card.Body>
            <h4 style={{ fontFamily: "inter", color: "#0A2A43" }}>24/7 Customer Support</h4>
            <p style={{ color:"#555", fontFamily:"Inter" }}>
              Our team is always available to answer your questions anytime, anywhere.
            </p>
          </Card.Body>
        </Card>
      </div>

 


    </div>
  </div>
</div>


      {/*  */}
    
    </>
  );
}

export default Home;
