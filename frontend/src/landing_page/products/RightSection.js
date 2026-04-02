import React from "react";

function RightSection({ imageURL, productName, productDescription, tryDemo }) {
  return (
    <div className="container mt-5">
      <div className="row p-5 align-items-center">
        <div className="col-6  p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className="">
            <a
              href={tryDemo}
              className="p-3"
              style={{ textDecoration: "none" }}
            >
              {tryDemo} <i className="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>
        </div>
        <div className="col-6 p-5">
          <img src={imageURL} alt="some-img" className="img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
