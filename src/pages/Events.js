import React, { useState } from "react";
import  '../styles/Events.css';
import { TEventsList } from '../data/TEventsList';
import TEventsItem from '../components/TEventsItem';
import { BEventsList } from '../data/BEventsList';
import BEventsItem from '../components/BEventsItem';
import SelectItem from "../components/SelectItem";
import { SelectList } from "../data/SelectList";

function Events() {
  const [selectedBranch, setSelectedBranch] = useState("");
  const handelAdd=()=>{
    alert(`Are you sure you want to Add an event`);
}
const handelDelete=()=>{
  alert(`Are you sure you want to delete an event`);
}

const [isVisible, setIsVisible] = useState(false);
 

  return (
    <div style={{ padding: "20px" }}>
      <p className="title">Select a Branch:</p>

      <select value={selectedBranch}
        onChange={(e) => setSelectedBranch(e.target.value)}
        
     >
        <option value="" className="sel">Select</option>
        {SelectList.map((branch, key) => {
            return (
              <SelectItem
                key={key}
                name={branch.name}
              />
            );
          })}
        
      </select>
      <br/><br/>
      {selectedBranch==="Tripoli"&&(
        <div className="Tevents">
        <table>
        <thead>
          <tr>
            <th>Name of event</th>
            <th>Description</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
    {TEventsList.map((event, key) => (
      <TEventsItem
        key={key}
        name={event.name}
        Description={event.Description}
        date={event.date}
      />
    ))}
  </tbody>
</table>
        </div>
      )
        }
        {selectedBranch==="Beirut"&&(
          <div className="Bevents">
            <table>
        <thead>
          <tr>
            <th>Name of event</th>
            <th>Description</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {BEventsList.map((event, key) => {
            return (
              <BEventsItem
                key={key}
                name={event.name}
                Description={event.Description}
                date={event.date}
                
              />
            );
          })}
          </tbody>
          </table>
          </div>
        )
      }
      <br/>
      <br/>
      <br/>
      <button onClick={handelAdd}>Add</button> {"     "}
      

      <button onClick={handelDelete}>Delete</button>{"      "}

      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? 'Cancel'  :'Book now' }
      </button>

      {isVisible && <div id="formContainer" >
            <h2>Booking</h2>
            <form id="bookingForm" className="booking-form">
            <label htmlFor="user-name">Enter your name:</label>
            <input type="text" id="user-name" name="user-name" placeholder="Name" required/>

            <label htmlFor="event-name">Enter event's name:</label>
            <input type="text" id="event-name" name="event-name" placeholder="Event" required/>

            <label htmlFor="nb-of-guest">Enter number of guests:</label>
            <input type="text" id="nb-of-guest" name="nb-of-guest" placeholder="Guest's number" required/>

            <label htmlFor="phone-number">Enter your phone number:</label>
            <input type="text" id="phone-number" name="phone-number" placeholder="Phone number" required/>

            <input type="submit" value="Book"/>
      </form>
      </div>}



      
      </div>
      
      
    );
  }


export default Events;
