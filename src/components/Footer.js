import React from 'react'
import "./Footer.css"
import { NavLink } from 'react-router-dom';

const Footer = () => {
    return (
        <div>

            <div className="footer">
                <div className="footer-btn-wrapper">
                    <NavLink to="/device">
                        <button className="footer-btn" style={{fontFamily:"Museo-sans",fontWeight:"700"}}>Next</button>
                    </NavLink>
                </div>
            </div>



        </div>
    )
}

export default Footer
