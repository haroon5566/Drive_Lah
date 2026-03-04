import React from 'react'
import "./Navbar.css"
import img from "../Assets/drive.png"
import image from "../Assets/img.png"
import { LuCircleUser } from "react-icons/lu";

const Navbar = () => {
  return (
    <>
     <div className="mobile-header">
  

    <div className="mh-center">
        <img src={img} className="mh-logo" alt="logo" />
        <span className="mh-title">Drivelah</span>
    </div>

   
</div>

   
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid">

        <a className="navbar-brand d-flex align-items-center gap-2 text-white mt-3">
          <div className='logo-text'>
              <img src={img} alt="" className="logo-img" />
          <h4 className="brand-text mt-3" style={{fontSize:"20px"}}>Drivelah</h4>
          </div>
        </a>

       
        <button
          className="navbar-toggler bg-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>


        <div className="collapse navbar-collapse" id="navbarSupportedContent">


          <ul className="navbar-nav me-auto mb-2 mb-lg-0"></ul>


          <ul className="navbar-nav mb-2 mb-lg-0 align-items-center gap-3">

            <li className="nav-item mt-3">
              <p className="nav-link text-white">Learn more</p>
            </li>

            <li className="nav-item mt-3">
              <p className="nav-link text-white">List your car</p>
            </li>

            <li className="nav-item mt-3">
              <p className="nav-link text-white">Inbox</p>
            </li>

            <li className="nav-item">
              <img src={image} alt="" className="profile-img" />
            </li>

          </ul>

        </div>
      </div>
    </nav>
    </>
  )
}

export default Navbar
