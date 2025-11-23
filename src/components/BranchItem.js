import React from "react";

function BranchItem({ image, name, location }) {
  return (
    <div className="menuItem">
      <img src={image}/>
      <h1> {name} </h1>
      <p> {location} </p>
    </div>
  );             
}

export default BranchItem;