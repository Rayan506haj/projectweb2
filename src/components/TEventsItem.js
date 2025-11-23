import React from "react";

function TEventsItem({name, Description,date }) {
  return (
    
      <tr>
      <td> {name} </td>
      <td> {Description} </td>
      <td>{date}</td>
      </tr>
    
  );             
}

export default TEventsItem;