import React, { useState } from 'react';
import "./Sidebar.css";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { useLocation } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";

const Sidebar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className='sidebar'>
        <ul className='list'>
          <li>
            <p style={{fontFamily:"Museo-sans",fontWeight:"700"}}> Location</p> <IoMdCheckmarkCircle />
          </li>

          <li>
            <p style={{fontFamily:"Museo-sans",fontWeight:"700"}}> About </p><IoMdCheckmarkCircle />
          </li>

          <li>
            <p style={{fontFamily:"Museo-sans",fontWeight:"700"}}> Features </p><IoMdCheckmarkCircle />
          </li>

          <li>
            <p style={{fontFamily:"Museo-sans",fontWeight:"700"}}> Rules</p> <IoMdCheckmarkCircle />
          </li>

          <li>
            <p style={{fontFamily:"Museo-sans",fontWeight:"700"}}> Pricing</p> <IoMdCheckmarkCircle />
          </li>

          <li>
            <p style={{fontFamily:"Museo-sans",fontWeight:"700"}}> Promotion </p><IoMdCheckmarkCircle />
          </li>

          <li>
            <p style={{fontFamily:"Museo-sans",fontWeight:"700"}}>  Pictures</p> <IoMdCheckmarkCircle />
          </li>

          <li>
            <p style={{fontFamily:"Museo-sans",fontWeight:"700"}}>Insurance</p> <IoMdCheckmarkCircle />
          </li>

          <li className={location.pathname === "/" ? "active" : ""}>
            <p className='subscription'>Subscription</p>

            {location.pathname !== "/" && (
              <IoMdCheckmarkCircle />
            )}
          </li>


          <li className={location.pathname === "/device" ? "active" : ""}>
            <p className='device' >Device</p>
            
          </li>

          <li>
            <p style={{ color: "#B2B2B2",fontFamily:"Museo-sans",fontWeight:"500" }}> Easy Access</p>
          </li>
        </ul>
      </div>

      {/* Mobile Sidebar - Compact Box - Now below navbar */}
      <div className='mobile-sidebar'>
        <div className='mobile-sidebar-header' onClick={toggleMobileMenu}>
          <span>Navigation Menu</span>
          <span className={`mobile-arrow ${isMobileMenuOpen ? 'open' : ''}`}>
            <IoIosArrowDown />
          </span>
        </div>

        <div className={`mobile-sidebar-content ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul className='mobile-list'>
            <li>
              Location <IoMdCheckmarkCircle />
            </li>

            <li>
              About <IoMdCheckmarkCircle />
            </li>

            <li>
              Features <IoMdCheckmarkCircle />
            </li>

            <li>
              Rules <IoMdCheckmarkCircle />
            </li>

            <li>
              Pricing <IoMdCheckmarkCircle />
            </li>

            <li>
              Promotion <IoMdCheckmarkCircle />
            </li>

            <li>
              Pictures <IoMdCheckmarkCircle />
            </li>

            <li>
              Insurance <IoMdCheckmarkCircle />
            </li>

            <li className={location.pathname === "/" ? "active" : ""}>
              Subscription
            </li>

            <li className={location.pathname === "/device" ? "active" : ""}>
              Device
            </li>

            <li>
              Easy Access
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Sidebar;