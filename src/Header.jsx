import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";


function Header({insideHome}) {
const navigate = useNavigate()
const handleLogout=()=>{
    sessionStorage.clear()
    navigate('/')
}
     
  return (
    <Navbar
      expand="lg"
      style={{
        padding: "0.7rem 2rem",
        backgroundColor: "#1A73E8",
        boxShadow: "0 1px 6px rgba(0,0,0,0.1)",
      }}
      fixed="top"
    >
      <Container fluid className="d-flex align-items-center">

        <div className="d-flex align-items-center">
          <Link to="/" className="d-flex align-items-center" style={{ textDecoration: "none" }}>
           <h3 style={{fontFamily:"Stack Sans Notch",color:"white"}}>
            <i class="fa-solid fa-dollar-sign"></i>Raynott Fintech
           </h3>
          </Link>
        </div>

        <Navbar.Toggle aria-controls="main-navbar" className="ms-auto" />

        <Navbar.Collapse
          id="main-navbar"
          className="justify-content-center"
          style={{ flexGrow: 1 }}
        >
          <Nav style={{ gap: "2rem", fontWeight: 500 }}>

            <Nav.Link as={Link} to="/" style={{ color: "white" }}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/about" style={{ color: "white" }}>
              About
            </Nav.Link>
           
       



            <Nav.Link as={Link} to="/contact" style={{ color: "white" }}>
              Contact
            </Nav.Link>

          </Nav>
        </Navbar.Collapse>

        <div>

            {sessionStorage.getItem("token")&&   <button
         onClick={handleLogout}
        className="btn"
        style={{
          backgroundColor: "#00C9A7",
          color: "white",
          padding: "0.45rem 1.2rem",
          borderRadius: "6px",
          fontWeight: "600",
          letterSpacing: "0.3px",
        }}
      >
        Logout <i className="fa-solid fa-arrow-right-from-bracket"></i>
      </button>}
        {/* { insideHome ? null : (
    sessionStorage.getItem("token") ? (
      <button
         onClick={handleLogout}
        className="btn"
        style={{
          backgroundColor: "#00C9A7",
          color: "white",
          padding: "0.45rem 1.2rem",
          borderRadius: "6px",
          fontWeight: "600",
          letterSpacing: "0.3px",
        }}
      >
        Logout <i className="fa-solid fa-arrow-right-from-bracket"></i>
      </button>
    ) : (
      <Link
        to="/"
        className="btn"
        style={{
          backgroundColor: "#00C9A7",
          color: "white",
          padding: "0.45rem 1.2rem",
          borderRadius: "6px",
          fontWeight: "600",
          letterSpacing: "0.3px",
        }}
      >
        Login
      </Link>
    )
)} */}

        </div>
      </Container>
    </Navbar>
  );
}

export default Header;
