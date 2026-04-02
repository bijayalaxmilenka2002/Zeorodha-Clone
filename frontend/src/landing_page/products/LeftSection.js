import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googleplay,
  appstore,
}) {
  return (
    <div className="container mt-5">
      <div className="row p-5">
        <div className="col-6 p-5">
          <img src={imageURL} alt="some-img" />
        </div>
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className="">
            <a href={tryDemo} className="p-3" style={{textDecoration : "none"}}>Try Demo <i class="fa-solid fa-arrow-right-long"></i></a>
            <a href={learnMore} style={{textDecoration : "none"}} >Learn More <i class="fa-solid fa-arrow-right-long"></i></a>
          </div>
          <div className="mt-3 ">
            <a href={googleplay} className="p-3">
              <img src="media/images/googlePlayBadge.svg" alt="some-img" />
            </a>
            <a href={appstore}>
              <img src="media/images/appstoreBadge.svg" alt="some-img" style={{marginLeft:"50px"}}/>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
