import React, { useState } from 'react';
import Sidebar from './Sidebar'
import "./Device.css"
const Device = () => {
  const [showImgBox, setShowImgBox] = useState(true);
  const [showImgBox2, setShowImgBox2] = useState(true);
  const [showImgBox3, setShowImgBox3] = useState(true);

  return (
    <>


      <div className='Layout2' style={{ display: "flex" }}>
        <Sidebar />
        <div className="main2">
          <div className='main-text' style={{ borderBottom: "1px solid #E6E6E6" }}>
            <h4 >Device management</h4>
            <p style={{ fontFamily: "Museo-sans", fontWeight: "500", fontSize: "13px" }}>Add details of the device,if any already installed on your car.If none,then continue to next step.</p>
          </div>
          <div className="row">
            <div className='section1' style={{ display: "flex" }}>
              <div className="col">
                <h6 style={{ fontFamily: "Museo-sans", fontWeight: "500" }}>Device 1</h6>
                <div class="mb-3">
                  <label for="exampleFormControlInput1" class="form-label" style={{ fontFamily: "Museo-sans", fontWeight: "300" }}>Device type</label>
                  <input style={{ fontFamily: "Museo-sans", fontWeight: "500", fontSize: "13px" }} type="email" class="form-control" id="exampleFormControlInput1" value="Primary GPS" />
                </div>
                {!showImgBox && (
                  <div class="mb-3">
                    <label class="form-label" style={{ fontFamily: "Museo-sans", fontWeight: "300" }}>Serial number</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Enter the serial number of the device"
                    />
                  </div>
                )}
              </div>
              <div className='col'>
                <div className="bringing">
                  <h6 className='toggle' style={{ cursor: "pointer", fontFamily: "Museo-sans", fontWeight: "500" }} onClick={() => { setShowImgBox(!showImgBox) }}>Bringing your own device?
                    <div class="form-check form-switch">
                      <input class="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />

                    </div>
                  </h6>
                  <p style={{ fontFamily: "Museo-sans", fontWeight: "500" }}>Toggle this one if you're bringing your own device.Leave it off <br />
                    if Drive mate is to provide the device. </p>
                  {!showImgBox && (
                    <div className='img-box'>
                      <p>Upload an image of the device</p>
                      <div className='box'>
                        <a href="" style={{ fontFamily: "Museo-sans", fontWeight: "700" }}>Click to upload</a>
                      </div>
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
          <hr />

          <div className="row">
            <div className='section1' style={{ display: "flex" }}>
              <div className="col">
                <h6 style={{ fontFamily: "Museo-sans", fontWeight: "500" }}>Device 2</h6>
                <div class="mb-3">
                  <label for="exampleFormControlInput1" class="form-label" style={{ fontFamily: "Museo-sans", fontWeight: "300" }}>Device type</label>
                  <input style={{ fontFamily: "Museo-sans", fontWeight: "500", fontSize: "13px" }} type="email" class="form-control" id="exampleFormControlInput1" value="Secondary GPS" />
                </div>
                {!showImgBox2 && (
                  <div class="mb-3">
                    <label class="form-label" style={{ fontFamily: "Museo-sans", fontWeight: "300" }}>Serial number</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Enter the serial number of the device"
                    />
                  </div>
                )}
              </div>
              <div className='col'>
                <div className="bringing">
                  <h6 className='toggle' style={{ cursor: "pointer", fontFamily: "Museo-sans", fontWeight: "500" }} onClick={() => { setShowImgBox2(!showImgBox2) }}>Bringing your own device?
                    <div class="form-check form-switch">
                      <input class="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />

                    </div>
                  </h6>
                  <p style={{ fontFamily: "Museo-sans", fontWeight: "500" }}>Toggle this one if you're bringing your own device.Leave it off <br />
                    if Drive mate is to provide the device. </p>
                  {!showImgBox2 && (
                    <div className='img-box'>
                      <p>Upload an image of the device</p>
                      <div className='box'>
                        <a href="" style={{ fontFamily: "Museo-sans", fontWeight: "700" }}>Click to upload</a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <hr />
          <div className="row">
            <div className='section1' style={{ display: "flex" }}>
              <div className="col">
                <h6 style={{ fontFamily: "Museo-sans", fontWeight: "500" }}>Device 3</h6>
                <div class="mb-3">
                  <label for="exampleFormControlInput1" class="form-label" style={{ fontFamily: "Museo-sans", fontWeight: "300" }}>Device type</label>
                  <input style={{ fontFamily: "Museo-sans", fontWeight: "500", fontSize: "13px" }} type="email" class="form-control" id="exampleFormControlInput1" value="Drive mate Go" />
                </div>
                {!showImgBox3 && (
                  <div class="mb-3">
                    <label class="form-label" style={{ fontFamily: "Museo-sans", fontWeight: "300" }}>Serial number</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Enter the serial number of the device"
                    />
                  </div>
                )}
              </div>
              <div className='col'>
                <div className="bringing">
                  <h6 className='toggle' style={{ cursor: "pointer", fontFamily: "Museo-sans", fontWeight: "500" }} onClick={() => { setShowImgBox3(!showImgBox3) }}>Bringing your own device?
                    <div class="form-check form-switch">
                      <input class="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />

                    </div>
                  </h6>
                  <p style={{ fontFamily: "Museo-sans", fontWeight: "500" }}>Toggle this one if you're bringing your own device.Leave it off <br />
                    if Drive mate is to provide the device. </p>
                  {!showImgBox3 && (
                    <div className='img-box'>
                      <p style={{ fontFamily: "Museo-sans", fontWeight: "300" }}>Upload an image of the device</p>
                      <div className='box'>
                        <a href="" style={{ fontFamily: "Museo-sans", fontWeight: "700" }}>Click to upload</a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
          <hr />
          <div className="row">
            <div className='section1' style={{ display: "flex", paddingBottom: "15px" }}>
              <div className="col">
                <h6 style={{ fontFamily: "Museo-sans", fontWeight: "500" }}>Device 4</h6>
                <div class="mb-3">
                  <label for="exampleFormControlInput1" class="form-label" style={{ fontFamily: "Museo-sans", fontWeight: "300" }}>Device type</label>
                  <input style={{ fontFamily: "Museo-sans", fontWeight: "500", fontSize: "13px" }} type="email" class="form-control" id="exampleFormControlInput1" value="Lock box" />
                </div>
                <div class="mb-3">
                  <label class="form-label" style={{ fontFamily: "Museo-sans", fontWeight: "300" }}>Serial number</label>
                  <input
                    type="text"
                    class="form-control"
                    placeholder="Enter the serial number of the device"
                  />
                </div>

              </div>
              <div className='col'>
                <div className='bringing'>
                  <div className='img-box'>
                    <p style={{ fontFamily: "Museo-sans", fontWeight: "300" }}>Upload an image of the device</p>
                    <div className='box'>
                      <a href="" style={{ fontFamily: "Museo-sans", fontWeight: "700" }}>Click to upload</a>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Device
