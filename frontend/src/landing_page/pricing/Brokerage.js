import React from "react";

function Brokerage() {
  return (
    <div className="container ">
      <div className="row p-4 mt-5 text-center border-top">
        <div className="col-8 p-4 ">
          <a href="" style={{ textDecoration: "none" }}>
            <h3 className="fs-5 mb-5">Brokarage calculator</h3>
          </a>
          <ul style={{textAlign:"left" , lineHeight:"2.5" , fontSize:"13px"}} className="text-muted fs-6">
                <li>Additional charges of ₹50 per ordr for orders placed through a dealer at Zerodha including auto square off orders.</li>
                <li>digital contract will be sent via e-mail</li>
                <li>Physical copies of contract notes,if required,shall be charged 20Rs. per contract note.Courier charges apply</li>
                <li>For NRI account (non-pis),0.5% or 100Rs. per executed order for equity(whichever is lower)</li>
                <li>For NRI account (pis),0.5% or 200Rs. per executed order for equity(whichever is lower)</li>
          </ul>
        </div>
        <div className="col-4 p-4">
          <a href="" style={{ textDecoration: "none" }}>
            <h3 className="fs-5">List of charges</h3>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
