import React from "react";

function Hero() {
  return (
    <div
      className="container-fluid py-5"
      style={{ backgroundColor: "	#0d97ff", color: "white", width: "100%" }}
    >
      <div className="row p-5  mb-4">
        <div className="col-6">
          <h5>Support Portal</h5>
        </div>
        <div className="col-6 text-center">
          <a href="#" style={{ color: "white" }}>
            Track Tickets
          </a>
        </div>
      </div>
      <div className="row ">
        <div className="col-md-6 p-5">
          <h4 className="mb-3">search for an answer or browse help topics to create a ticket</h4>
          <form>
            <input 
                type="text"
                placeholder="Eg:how do i activate F&Q, why is my order getting rejected."
                className="form-control p-3 mb-3"
                style={{ borderRadius: "5px", border: "none" }}
            ></input>
          </form>
          <a href="" style={{ color: "white" }}>
            Track account opening
          </a> &nbsp;&nbsp;&nbsp;
          <a href="" style={{ color: "white" }}>
            Track segment activation
          </a> &nbsp;&nbsp;&nbsp;
          <a href="" style={{ color: "white" }}>
            intradav
          </a> &nbsp;&nbsp;&nbsp;
          <br/>
          <a href="" style={{ color: "white" }}>
            margins
          </a> &nbsp;&nbsp;&nbsp;
          <a href="" style={{ color: "white" }}>
            kite user manual
          </a>&nbsp;&nbsp;&nbsp;
        </div>
        <div className="col-6">
          <h3>Featured</h3>
          <p>
            1.
            <a href="" style={{ color: "white" }}>
              Current Takeover and Delisting-january 2024
            </a>
          </p>
          <p>
            2.
            <a href="" style={{ color: "white" }}>
              Latest Intraday Leverages-MIS&CO
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
