import React from "react";

function Button(props) {
  return (
    <div className="box">
      {/* <h2>Senior UI/UX Designer</h2> */}
      <h2>{props.post}</h2>
      <h3>Company Name :{props.companyName}</h3>
      <h4 style={{ color: "blue" }}>{props.location}</h4>
      <button id="apply">Apply Now</button>
    </div>
  );
}

export default Button;
