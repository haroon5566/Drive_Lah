import "./Home.css"
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { IoLocationOutline, IoSpeedometerOutline } from "react-icons/io5";
import { CiLock } from "react-icons/ci";
import { FaDollarSign, FaRegCircle } from "react-icons/fa";
import { CiCreditCard1 } from "react-icons/ci";

const Home = () => {
  const [showdiv1, setShowdiv1] = useState(false);
  const [showdiv2, setShowdiv2] = useState(false);

  const [thirdClick, setThirdClick] = useState(0);
  const [byo2Text, setByo2Text] = useState("BYO lockbox - $10/month");
  const [showLabel, setShowLabel] = useState(false);  

  return (
    <>
      <div className="layout" style={{ display: "flex" }}>
        <Sidebar />

        <div className="main">
          <div className="colo-12">
            <div className='head-text'>
              <h4 className="subs-text" style={{ color: "#026786" }}>Subscription plan</h4>
              <p style={{ marginBottom: "0px", fontFamily: "Museo-sans", fontSize: "15px" }}>
                Select the ideal subscription plan for your listing.
              </p>
            </div>

            <div className="syp">
              <p style={{ fontFamily: "Museo-sans", fontWeight: "500" }}>Select your plan</p>
            </div>

            <div className="row">
              <div className="wraper-div">

                {/* 1st Wrapper */}
                <div className="wraper" onClick={() => setShowdiv1(!showdiv1)}>
                  <h5 style={{ color: "#026786" }}>Just mates</h5>
                  <p><IoLocationOutline /> Bring your own GPS</p>
                  <p><IoSpeedometerOutline /> Mileage reporting to be done by you</p>
                  <p><CiLock /> In-person key handover to guests</p>
                  <span className="price" style={{color:"#026786"}}>Free</span>
                </div>

                {/* 2nd Wrapper */}
                <div className="wraper" onClick={() => setShowdiv2(!showdiv2)}>
                  <h5 style={{ color: "#026786" }}>Good mates</h5>
                  <p><IoLocationOutline /> Primary GPS included</p>
                  <p><IoSpeedometerOutline /> Automated mileage calculations</p>
                  <p><CiLock /> In-person key handover to guests</p>
                  <span className="price" style={{color:"#026786"}}><FaDollarSign />10</span>
                  <span className="month" style={{color:"#00A3AD",fontFamily: "Museo-sans", fontWeight: "300" }}>/month</span>
                </div>

                {/* 3rd Wrapper */}
                <div
                  className="wraper"
                  onClick={() => {
                    if (thirdClick === 0) {
                      // 1st click → text change + label show
                      setByo2Text("Between trip insurance");
                      setShowLabel(true);
                      setShowdiv2(true);  // ensure BYO2 visible
                      setThirdClick(1);
                    }
                    else if (thirdClick === 1) {
                      // 2nd click → hide both addons
                      setShowdiv1(false);
                      setShowdiv2(false);
                      setThirdClick(2);
                    }
                  }}
                >
                  <h5 style={{ color: "#026786" }}>Best mates</h5>
                  <p><IoLocationOutline /> Keyless access technology</p>
                  <p><IoSpeedometerOutline /> Automated mileage calculations</p>
                  <p><CiLock /> Remote handover to guests</p>
                  <span className="price" style={{color:"#026786"}}><FaDollarSign />30</span>
                  <span className="month"style={{color:"#00A3AD",fontFamily: "Museo-sans", fontWeight: "300" }}>/month</span>
                </div>

              </div>
            </div>

            {/* Addons Section */}
            <div className="select-adds">
              <div className="row">

                {showdiv1 && (
                  <div className="col">
                    <p className="sub-title" style={{fontFamily: "Museo-sans", fontWeight: "500" }}>Select add-ons for your subscription</p>

                    <div className='byo1'>
                      <p className="addon-text"style={{fontFamily: "Museo-sans", fontWeight: "500",color:"#026786" }}>BYO secondary GPS - $5/month</p>
                      <FaRegCircle color='#1cc4adff' />
                    </div>
                  </div>
                )}

                {showdiv2 && (
                  <div className="col">
                    <div className="byo2">

                    
                      {showLabel && (
                        <span className="coming-label">Coming Soon</span>
                      )}

                      <p className="addon-text" style={{fontFamily: "Museo-sans", fontWeight: "500",color:"#026786" }}>{byo2Text}</p>
                      <FaRegCircle color='#1cc4adff' />
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Card Section */}
            {showdiv2 && (
              <div className="add-card" style={{ borderBottom: "1px solid #E6E6E6" }}>
                <p className="sub-title" style={{fontFamily: "Museo-sans", fontWeight: "500" }}>Add card details</p>

                <div className="col">
                  <div className='add'style={{fontFamily: "Museo-sans", fontWeight: "500",fontSize:"12px" }}>
                    <ul>
                      <li><CiCreditCard1 size="25px" /></li>
                      <li>1234.5678.1234.5678</li>
                      <li>MM/YY</li>
                      <li>CVC</li>
                    </ul>
                  </div>
                </div>

                <p className="note"style={{fontFamily: "Museo-sans", fontWeight: "500",fontSize:"13px",marginTop:"5px",color:"#B2B2B2" }}>
                  You will not be charged right now. Subscription will only start once your listing is published and live.
                </p>
              </div>
            )}

          </div>

          <div className='footer-text' style={{fontFamily: "Museo-sans", fontWeight: "500",fontSize:"15px"}}>
            <p>Learn more about the plans here - <a href="#" style={{ color: "#1cc4adff" }}>What is the right plan for me?</a></p>
            <p>You will be able to switch between plans easily later as well. Speak to our host success team if you need any clarifications.</p>
          </div>

        </div>
      </div>
    </>
  );
};

export default Home;
